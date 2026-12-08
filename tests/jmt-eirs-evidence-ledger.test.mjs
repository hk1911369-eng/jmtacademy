import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  validateEvidenceRecord,
  validateLedger,
  verifyClaim,
} from '../scripts/jmt-eirs-evidence-ledger.mjs';
import { verifyGitHubEvidence } from '../scripts/jmt-eirs-github-evidence.mjs';

const commit = 'a'.repeat(40);
const validEvidence = (overrides = {}) => ({
  evidence_id: 'EVD-001',
  claim_id: 'BUILD-001',
  claim_type: 'build',
  repository: 'hk1911369-eng/jmtacademy',
  commit_sha: commit,
  branch: 'feat/jmt-eirs-evidence-ledger',
  workflow: {
    name: 'Quality checks',
    workflow_id: 411121607,
    run_id: 123,
    run_attempt: 1,
    check_run_id: 456,
    check_name: 'Test, lint, typecheck and build',
  },
  command: 'npm run build',
  environment: 'ci',
  environment_id: 'github-actions:ubuntu-latest',
  evidence_class: 'ci-tested',
  observed_at: '2026-12-08T18:00:00.000Z',
  result: 'passed',
  artifact_ref: 'https://example.invalid/workflows/123/check-runs/456',
  scope: 'Typecheck, regression tests, lint and production build.',
  limitations: ['No browser, real-device or Production functional testing.'],
  expires_at: '2026-12-15T18:00:00.000Z',
  verifier: 'GitHub Actions workflow',
  ...overrides,
});

const validLedger = (records = [validEvidence()]) => ({ version: 1, records });
const verify = (overrides = {}) => verifyClaim({
  ledger: validLedger(),
  claimId: 'BUILD-001',
  claimType: 'build',
  repository: 'hk1911369-eng/jmtacademy',
  commitSha: commit,
  branch: 'feat/jmt-eirs-evidence-ledger',
  now: '2026-12-09T00:00:00.000Z',
  ...overrides,
});

test('accepts a complete evidence record', () => {
  assert.deepEqual(validateEvidenceRecord(validEvidence()), []);
});

test('rejects missing artifact references and timezone-free timestamps', () => {
  const record = validEvidence({ artifact_ref: '', observed_at: '2026-12-08T18:00:00' });
  const errors = validateEvidenceRecord(record);
  assert.ok(errors.some((error) => error.includes('artifact_ref')));
  assert.ok(errors.some((error) => error.includes('observed_at')));
});

test('rejects CI evidence without workflow identity', () => {
  const record = validEvidence({ workflow: undefined });
  assert.ok(validateEvidenceRecord(record).some((error) => error.includes('workflow metadata')));
});

test('rejects CI evidence without the exact check-run ID', () => {
  const record = validEvidence({
    workflow: { name: 'CI', run_id: 10, check_name: 'Tests' },
  });
  assert.ok(validateEvidenceRecord(record).some((error) => error.includes('workflow.check_run_id')));
});

test('rejects environment/class mismatches', () => {
  const record = validEvidence({ environment: 'production' });
  assert.ok(validateEvidenceRecord(record).some((error) => error.includes('does not match evidence_class')));
});

test('requires a specific environment identity, not only a generic environment class', () => {
  const record = validEvidence({ environment_id: '' });
  assert.ok(validateEvidenceRecord(record).some((error) => error.includes('environment_id')));
});

test('rejects duplicate evidence identifiers', () => {
  assert.ok(validateLedger(validLedger([validEvidence(), validEvidence()]))
    .some((error) => error.includes('Duplicate evidence_id')));
});

test('supports a build claim only with fresh CI evidence for the exact commit', () => {
  const result = verify();
  assert.equal(result.ok, true, result.errors.join('; '));
});

test('rejects evidence from a different commit SHA', () => {
  const result = verify({ commitSha: 'b'.repeat(40) });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('wrong-commit evidence')));
});

test('rejects expired evidence', () => {
  const result = verify({ now: '2026-12-16T00:00:00.000Z' });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('stale/expired')));
});

test('caps the maximum freshness window so evidence cannot self-extend indefinitely', () => {
  const record = validEvidence({ expires_at: '2027-01-01T00:00:00.000Z' });
  assert.ok(validateEvidenceRecord(record).some((error) => error.includes('maximum freshness window')));
});

test('blocks conflicting pass/fail evidence with the same latest timestamp', () => {
  const failed = validEvidence({ evidence_id: 'EVD-FAIL', result: 'failed' });
  const passed = validEvidence({ evidence_id: 'EVD-PASS', result: 'passed' });
  const result = verify({ ledger: validLedger([failed, passed]) });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Conflicting results share the latest timestamp')));
});

for (const outcome of ['failed', 'skipped', 'flaky', 'unavailable', 'inconclusive']) {
  test('does not accept latest evidence with result ' + outcome, () => {
    const ledger = validLedger([validEvidence({ result: outcome })]);
    const result = verify({ ledger });
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.includes('result is ' + outcome)));
  });
}

test('requires Test-environment evidence for authorization claims', () => {
  const ciOnly = validEvidence({
    evidence_id: 'EVD-AUTH-CI',
    claim_id: 'AUTH-001',
    claim_type: 'authorization',
  });
  const result = verify({
    ledger: validLedger([ciOnly]),
    claimId: 'AUTH-001',
    claimType: 'authorization',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Missing required evidence class: test-environment-tested')));
});

test('requires both browser and human review evidence for accessibility claims', () => {
  const browser = validEvidence({
    evidence_id: 'EVD-BROWSER',
    claim_id: 'A11Y-001',
    claim_type: 'accessibility',
    environment: 'browser',
    environment_id: 'browser:chromium-ci',
    evidence_class: 'browser-tested',
    workflow: undefined,
  });
  const result = verify({
    ledger: validLedger([browser]),
    claimId: 'A11Y-001',
    claimType: 'accessibility',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Missing required evidence class: human-reviewed')));
});

test('a newer passed result supersedes an older failed result of the same class', () => {
  const failed = validEvidence({
    evidence_id: 'EVD-OLD',
    result: 'failed',
    observed_at: '2026-12-08T17:00:00.000Z',
    expires_at: '2026-12-15T17:00:00.000Z',
  });
  const passed = validEvidence({
    evidence_id: 'EVD-NEW',
    observed_at: '2026-12-08T18:00:00.000Z',
  });
  const result = verify({ ledger: validLedger([failed, passed]) });
  assert.equal(result.ok, true, result.errors.join('; '));
});

test('rejects future-dated evidence', () => {
  const result = verify({
    ledger: validLedger([validEvidence({ observed_at: '2026-12-10T00:00:00.000Z' })]),
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('from the future')));
});

test('rejects unsupported and overbroad claim types', () => {
  for (const claimType of ['world-class', 'production']) {
    const result = verify({ claimType });
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.includes('Unsupported claim type')));
  }
});

test('rejects an invalid ledger version', () => {
  assert.ok(validateLedger({ version: 99, records: [] }).some((error) => error.includes('version must be 1')));
});


test('CLI validates an empty ledger and verifies a fresh exact-commit claim', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'jmt-eirs-ledger-'));
  const ledgerPath = join(directory, 'ledger.json');
  const scriptPath = fileURLToPath(new URL('../scripts/jmt-eirs-evidence-ledger.mjs', import.meta.url));
  try {
    await writeFile(ledgerPath, JSON.stringify({ version: 1, records: [] }));
    const validate = spawnSync(process.execPath, [scriptPath, 'validate', '--ledger', ledgerPath], { encoding: 'utf8' });
    assert.equal(validate.status, 0, validate.stderr);
    assert.match(validate.stdout, /Evidence ledger valid: 0 record/);

    await writeFile(ledgerPath, JSON.stringify(validLedger()));
    const verifyResult = spawnSync(process.execPath, [
      scriptPath, 'verify', '--ledger', ledgerPath,
      '--claim', 'BUILD-001', '--type', 'build',
      '--repo', 'hk1911369-eng/jmtacademy', '--commit', commit,
      '--branch', 'feat/jmt-eirs-evidence-ledger',
      '--now', '2026-12-09T00:00:00.000Z',
    ], { encoding: 'utf8' });
    assert.equal(verifyResult.status, 0, verifyResult.stderr);
    assert.match(verifyResult.stdout, /CLAIM POLICY SATISFIED/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('CLI rejects unknown options instead of silently ignoring typos', () => {
  const scriptPath = fileURLToPath(new URL('../scripts/jmt-eirs-evidence-ledger.mjs', import.meta.url));
  const result = spawnSync(process.execPath, [scriptPath, 'validate', '--ledgr', 'missing.json'], { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Unknown option/);
});


test('validates and verifies the real exact-head PR #107 CI records in the project ledger', async () => {
  const ledgerPath = new URL('../.jmt/evidence-ledger.json', import.meta.url);
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  assert.deepEqual(validateLedger(ledger), []);
  const result = verifyClaim({
    ledger,
    claimId: 'PR107-CI-BASELINE',
    claimType: 'build',
    repository: 'hk1911369-eng/jmtacademy',
    commitSha: 'a1010252a64fe373771850957741f4adf8c05798',
    branch: 'feat/jmt-eirs-continuity-mvp',
    now: '2026-12-09T18:20:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.evidence.length, 3);
});


test('validates and verifies the real exact-head PR #108 CI records in the project ledger', async () => {
  const ledgerPath = new URL('../.jmt/evidence-ledger.json', import.meta.url);
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  assert.deepEqual(validateLedger(ledger), []);
  const result = verifyClaim({
    ledger,
    claimId: 'PR108-CI-BASELINE',
    claimType: 'build',
    repository: 'hk1911369-eng/jmtacademy',
    commitSha: 'cb81afa008d2491af763c317f318ced5c5da8b70',
    branch: 'feat/jmt-eirs-evidence-ledger',
    now: '2026-12-09T18:32:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.evidence.length, 3);
});
