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
const freshVerificationTime = (ledger) => {
  const activeObservations = ledger.records
    .filter((record) => record.record_status !== 'archived')
    .map((record) => Date.parse(record.observed_at))
    .filter(Number.isFinite);
  return new Date(Math.max(...activeObservations) + 60_000).toISOString();
};

const validEvidence = (overrides = {}) => ({
  evidence_id: 'EVD-001',
  claim_id: 'BUILD-001',
  claim_type: 'build',
  repository: 'hk1911369-eng/jmtacademy',
  commit_sha: commit,
  branch: 'feat/jmt-eirs-evidence-ledger',
  pull_request_number: 108,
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


test('validates and verifies the fresh exact-head PR #107 unit-test records in the project ledger', async () => {
  const ledgerPath = new URL('../.jmt/evidence-ledger.json', import.meta.url);
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  assert.deepEqual(validateLedger(ledger), []);
  const record = ledger.records.find((item) =>
    item.claim_id === 'PR107-UNIT-TESTS-REFRESH' && item.record_status === 'active'
  );
  assert.ok(record);
  const result = verifyClaim({
    ledger,
    claimId: 'PR107-UNIT-TESTS-REFRESH',
    claimType: 'unit-tests',
    repository: 'hk1911369-eng/jmtacademy',
    commitSha: record.commit_sha,
    branch: record.branch,
    now: freshVerificationTime(ledger),
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.evidence.length, 3);
});


test('validates and verifies the fresh exact-head PR #108 unit-test records in the project ledger', async () => {
  const ledgerPath = new URL('../.jmt/evidence-ledger.json', import.meta.url);
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  assert.deepEqual(validateLedger(ledger), []);
  const record = ledger.records
    .filter((item) => item.claim_id === 'PR108-UNIT-TESTS-ARCHIVE-POLICY' && item.record_status === 'active')
    .sort((a, b) => Date.parse(b.observed_at) - Date.parse(a.observed_at))[0];
  assert.ok(record);
  const result = verifyClaim({
    ledger,
    claimId: 'PR108-UNIT-TESTS-ARCHIVE-POLICY',
    claimType: 'unit-tests',
    repository: 'hk1911369-eng/jmtacademy',
    commitSha: record.commit_sha,
    branch: record.branch,
    now: freshVerificationTime(ledger),
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.evidence.length, 3);
});


function githubApiFixture(record, overrides = {}) {
  const repository = 'hk1911369-eng/jmtacademy';
  const owner = 'hk1911369-eng';
  const repo = 'jmtacademy';
  const runId = record.workflow.run_id;
  const checkId = record.workflow.check_run_id;
  const sha = record.commit_sha;
  const prNumber = record.pull_request_number;
  const runUrl = 'https://api.github.test/repos/' + owner + '/' + repo + '/actions/runs/' + runId;
  const checkUrl = 'https://api.github.test/repos/' + owner + '/' + repo + '/check-runs/' + checkId;
  const jobUrl = 'https://github.com/' + repository + '/actions/runs/' + runId + '/job/' + checkId;
  const repositoryApiUrl = 'https://api.github.test/repos/' + owner + '/' + repo;
  const pr = {
    number: prNumber,
    head: { sha, ref: record.branch, repo: { url: repositoryApiUrl, name: repo } },
    base: { ref: 'main', repo: { url: repositoryApiUrl, name: repo } },
  };
  const completedAt = record.observed_at;
  const startedAt = new Date(Date.parse(completedAt) - 60_000).toISOString();
  return {
    run: {
      id: runId,
      name: record.workflow.name,
      head_branch: record.branch,
      head_sha: sha,
      event: 'pull_request',
      status: 'completed',
      conclusion: 'success',
      workflow_id: record.workflow.workflow_id,
      run_attempt: record.workflow.run_attempt,
      check_suite_id: 777,
      repository: { full_name: repository },
      head_repository: { full_name: repository },
      pull_requests: [pr],
      url: runUrl,
      html_url: 'https://github.com/' + repository + '/actions/runs/' + runId,
      ...overrides.run,
    },
    jobs: {
      total_count: 1,
      jobs: [{
        id: checkId,
        run_id: runId,
        run_attempt: record.workflow.run_attempt,
        head_sha: sha,
        head_branch: record.branch,
        name: record.workflow.check_name,
        status: 'completed',
        conclusion: 'success',
        completed_at: completedAt,
        html_url: jobUrl,
        check_run_url: checkUrl,
        run_url: runUrl,
        ...overrides.job,
      }],
    },
    checks: {
      total_count: 1,
      check_runs: [{
        id: checkId,
        name: record.workflow.check_name,
        head_sha: sha,
        status: 'completed',
        conclusion: 'success',
        started_at: startedAt,
        completed_at: completedAt,
        details_url: jobUrl,
        html_url: jobUrl,
        url: checkUrl,
        check_suite: { id: 777 },
        app: { slug: 'github-actions' },
        pull_requests: [pr],
        ...overrides.check,
      }],
    },
    jobUrl,
    checkUrl,
    runUrl,
    pulls: [pr],
  };
}

function githubFetchFor(record, fixture, options = {}) {
  const owner = 'hk1911369-eng';
  const repo = 'jmtacademy';
  const prefix = '/repos/' + owner + '/' + repo;
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const parsed = new URL(String(url));
    if (options.status && parsed.pathname.includes(options.failPath ?? '/check-runs')) {
      return new Response(JSON.stringify({ message: 'rate limit' }), { status: options.status });
    }
    if (parsed.pathname === prefix + '/actions/runs/' + record.workflow.run_id) {
      return new Response(JSON.stringify(fixture.run), { status: 200 });
    }
    if (parsed.pathname === prefix + '/actions/runs/' + record.workflow.run_id + '/jobs') {
      return new Response(JSON.stringify(fixture.jobs), { status: 200 });
    }
    if (parsed.pathname === prefix + '/commits/' + record.commit_sha + '/pulls') {
      return new Response(JSON.stringify(fixture.pulls ?? []), { status: 200 });
    }
    if (parsed.pathname === prefix + '/commits/' + record.commit_sha + '/check-runs') {
      if (options.paginateChecks && parsed.searchParams.get('page') === '1') {
        const next = 'https://api.github.test' + prefix + '/commits/' + record.commit_sha + '/check-runs?per_page=100&page=2';
        return new Response(JSON.stringify({ total_count: 1, check_runs: [] }), {
          status: 200,
          headers: { link: '<' + next + '>; rel="next"' },
        });
      }
      return new Response(JSON.stringify(fixture.checks), { status: 200 });
    }
    return new Response(JSON.stringify({ message: 'not found' }), { status: 404 });
  };
  return { fetchImpl, calls };
}

test('GitHub API verifier validates run, job and exact check-run metadata for CI evidence', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const { fetchImpl, calls } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]),
    validateLedger,
    fetchImpl,
    apiBaseUrl: 'https://api.github.test',
    now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.verifiedCiCount, 1);
  assert.equal(result.unverifiedNonCiCount, 0);
  assert.equal(calls.length, 3);
  assert.ok(result.note.includes('does not inspect test-log contents'));
});


test('GitHub API verifier falls back to commit-associated pull requests when run/check metadata omits associations', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  fixture.run.pull_requests = [];
  fixture.checks.check_runs[0].pull_requests = [];
  const { fetchImpl, calls } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(calls.length, 4);
  assert.ok(calls.some((call) => call.url.includes('/commits/' + record.commit_sha + '/pulls?')));
});

test('GitHub API verifier rejects a mismatched commit-associated pull request fallback', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  fixture.run.pull_requests = [];
  fixture.checks.check_runs[0].pull_requests = [];
  fixture.pulls = fixture.pulls.map((pr) => ({
    ...pr,
    head: { ...pr.head, ref: 'another-branch' },
  }));
  const { fetchImpl } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('recorded pull request, branch and commit')));
});

test('GitHub API verifier sends an optional read token without exposing it in results', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const { fetchImpl, calls } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]),
    validateLedger,
    fetchImpl,
    apiBaseUrl: 'https://api.github.test',
    token: 'test-token-not-for-output',
    now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(calls[0].init.headers.Authorization, 'Bearer test-token-not-for-output');
  assert.equal(JSON.stringify(result).includes('test-token-not-for-output'), false);
});

test('GitHub API verifier checks paginated check-run collections', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const { fetchImpl, calls } = githubFetchFor(record, fixture, { paginateChecks: true });
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]),
    validateLedger,
    fetchImpl,
    apiBaseUrl: 'https://api.github.test',
    now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(calls.length, 4);
  assert.match(calls[3].url, /page=2$/);
});

test('GitHub API verifier rejects wrong repository, SHA, branch, workflow and PR association', async () => {
  const mutations = [
    { run: { repository: { full_name: 'someone-else/repo' } } },
    { run: { head_sha: 'b'.repeat(40) } },
    { run: { head_branch: 'main' } },
    { run: { workflow_id: 999 } },
    { run: { pull_requests: [{ number: 999 }] } },
  ];
  for (const mutation of mutations) {
    const record = validEvidence({
      pull_request_number: 108,
      artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
    });
    const fixture = githubApiFixture(record, mutation);
    const { fetchImpl } = githubFetchFor(record, fixture);
    const result = await verifyGitHubEvidence({
      ledger: validLedger([record]), validateLedger, fetchImpl,
      apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
    });
    assert.equal(result.ok, false);
  }
});

test('GitHub API verifier rejects a wrong workflow attempt and unsuccessful run', async () => {
  for (const overrides of [
    { run: { run_attempt: 2 } },
    { run: { status: 'in_progress', conclusion: null } },
    { run: { conclusion: 'failure' } },
  ]) {
    const record = validEvidence({
      pull_request_number: 108,
      artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
    });
    const fixture = githubApiFixture(record, overrides);
    const { fetchImpl } = githubFetchFor(record, fixture);
    const result = await verifyGitHubEvidence({
      ledger: validLedger([record]), validateLedger, fetchImpl,
      apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
    });
    assert.equal(result.ok, false);
  }
});

test('GitHub API verifier rejects a missing or mismatched job/check-run', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const missingFixture = githubApiFixture(record);
  missingFixture.checks.check_runs = [];
  const missing = githubFetchFor(record, missingFixture);
  const missingResult = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl: missing.fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(missingResult.ok, false);
  assert.ok(missingResult.errors.some((error) => error.includes('check-run ID was not found')));

  const mismatchFixture = githubApiFixture(record, {
    job: { name: 'different check' },
    check: { check_suite: { id: 999 } },
  });
  const mismatch = githubFetchFor(record, mismatchFixture);
  const mismatchResult = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl: mismatch.fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(mismatchResult.ok, false);
});

test('GitHub API verifier rejects failed checks, wrong URLs and non-GitHub Actions checks', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record, {
    job: { conclusion: 'failure' },
    check: { app: { slug: 'other-app' }, details_url: 'https://evil.example/job' },
  });
  const { fetchImpl } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Job is not completed successfully')));
  assert.ok(result.errors.some((error) => error.includes('not created by the GitHub Actions app')));
});

test('GitHub API verifier rejects mismatched completion timestamps and expired evidence', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record, { check: { completed_at: '2026-12-08T18:01:00.000Z' } });
  const { fetchImpl } = githubFetchFor(record, fixture);
  const mismatch = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(mismatch.ok, false);

  const expired = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-16T00:00:00.000Z',
  });
  assert.equal(expired.ok, false);
  assert.ok(expired.errors.some((error) => error.includes('expired')));
});

test('GitHub API verifier fails closed on API rate limits and unavailable endpoints', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const rateLimited = githubFetchFor(record, fixture, { status: 403 });
  const limitedResult = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl: rateLimited.fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(limitedResult.ok, false);
  assert.ok(limitedResult.errors.some((error) => error.includes('rate limit')));

  const unavailable = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger,
    fetchImpl: async () => { throw new Error('network offline'); },
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(unavailable.ok, false);
  assert.ok(unavailable.errors.some((error) => error.includes('unavailable')));
});

test('GitHub API verifier does not authenticate non-CI evidence or accept an empty CI set', async () => {
  const nonCi = validEvidence({
    evidence_id: 'EVD-TEST',
    evidence_class: 'test-environment-tested',
    environment: 'test',
    workflow: undefined,
  });
  const empty = await verifyGitHubEvidence({
    ledger: validLedger([nonCi]), validateLedger,
    fetchImpl: async () => { throw new Error('should not call'); },
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(empty.ok, false);
  assert.ok(empty.errors.some((error) => error.includes('No CI evidence records')));
  assert.equal(empty.unverifiedNonCiCount, 1);
});

test('GitHub API verifier rejects non-HTTPS API endpoints and a different repository', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const { fetchImpl } = githubFetchFor(record, fixture);
  const insecure = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'http://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(insecure.ok, false);
  const otherRepo = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', expectedRepository: 'other/repo',
    now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(otherRepo.ok, false);
});

test('API verifier keeps non-CI records explicitly outside its verified count', async () => {
  const ci = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const nonCi = validEvidence({
    evidence_id: 'EVD-MANUAL',
    claim_id: 'SECURITY-001',
    claim_type: 'security',
    environment: 'test',
    environment_id: 'supabase-test:project-ref',
    evidence_class: 'test-environment-tested',
    workflow: undefined,
  });
  const fixture = githubApiFixture(ci);
  const { fetchImpl } = githubFetchFor(ci, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([ci, nonCi]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.verifiedCiCount, 1);
  assert.equal(result.unverifiedNonCiCount, 1);
});


test('GitHub API verifier rejects job attempt, run URL and check PR mismatches', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  for (const overrides of [
    { job: { run_attempt: 2 } },
    { job: { run_url: 'https://api.github.test/repos/other/repo/actions/runs/123' } },
    { check: { pull_requests: [{ number: 999 }] } },
  ]) {
    const fixture = githubApiFixture(record, overrides);
    const { fetchImpl } = githubFetchFor(record, fixture);
    const result = await verifyGitHubEvidence({
      ledger: validLedger([record]), validateLedger, fetchImpl,
      apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
    });
    assert.equal(result.ok, false);
  }
});

test('GitHub API verifier checks active exact-head CI records and retains archived history', async () => {
  const ledgerPath = new URL('../.jmt/evidence-ledger.json', import.meta.url);
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  const fixtures = new Map(ledger.records.map((record) => [
    record.workflow.run_id,
    githubApiFixture(record),
  ]));
  const repositoryPath = '/repos/hk1911369-eng/jmtacademy';
  const fetchImpl = async (url) => {
    const parsed = new URL(String(url));
    const runMatch = new RegExp('^' + repositoryPath + '/actions/runs/(\\d+)$').exec(parsed.pathname);
    const jobsMatch = new RegExp('^' + repositoryPath + '/actions/runs/(\\d+)/jobs$').exec(parsed.pathname);
    const checksMatch = new RegExp('^' + repositoryPath + '/commits/([a-f0-9]{40})/check-runs$').exec(parsed.pathname);
    if (runMatch) return new Response(JSON.stringify(fixtures.get(Number(runMatch[1])).run), { status: 200 });
    if (jobsMatch) return new Response(JSON.stringify(fixtures.get(Number(jobsMatch[1])).jobs), { status: 200 });
    if (checksMatch) {
      const checkRuns = ledger.records
        .filter((record) => record.commit_sha === checksMatch[1])
        .map((record) => fixtures.get(record.workflow.run_id).checks.check_runs[0]);
      return new Response(JSON.stringify({ total_count: checkRuns.length, check_runs: checkRuns }), { status: 200 });
    }
    return new Response(JSON.stringify({ message: 'not found' }), { status: 404 });
  };
  const result = await verifyGitHubEvidence({
    ledger, validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test',
    now: freshVerificationTime(ledger),
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  const ciRecords = ledger.records.filter((record) => record.evidence_class === 'ci-tested');
  const activeCiCount = ciRecords.filter((record) => record.record_status !== 'archived').length;
  const archivedCiCount = ciRecords.filter((record) => record.record_status === 'archived').length;
  assert.equal(result.verifiedCiCount, activeCiCount);
  assert.equal(result.totalCiCount, activeCiCount);
  assert.equal(result.archivedCiCount, archivedCiCount);
  assert.equal(result.records.length, ciRecords.length);
  assert.equal(result.records.filter((record) => record.status === 'archived').length, archivedCiCount);
  assert.equal(result.records.filter((record) => record.status === 'active' && record.ok).length, activeCiCount);
});


test('GitHub API verifier rejects a ledger record whose own result is not passed', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    result: 'failed',
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const { fetchImpl } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Ledger result is failed')));
});


test('GitHub API verifier accepts a later PR head while preserving the exact workflow SHA', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const advancedPr = {
    ...fixture.run.pull_requests[0],
    head: { ...fixture.run.pull_requests[0].head, sha: 'c'.repeat(40) },
  };
  fixture.run.pull_requests = [advancedPr];
  fixture.checks.check_runs[0].pull_requests = [advancedPr];
  const { fetchImpl } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
});


test('GitHub API verifier rejects evidence from a PR targeting a non-main base', async () => {
  const record = validEvidence({
    pull_request_number: 108,
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(record);
  const alternateBase = {
    ...fixture.run.pull_requests[0],
    base: { ...fixture.run.pull_requests[0].base, ref: 'release' },
  };
  fixture.run.pull_requests = [alternateBase];
  fixture.checks.check_runs[0].pull_requests = [alternateBase];
  const { fetchImpl } = githubFetchFor(record, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([record]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test', now: '2026-12-09T00:00:00.000Z',
  });
  assert.equal(result.ok, false);
});


test('CLI dispatches verify-github and fails closed when the ledger has no CI evidence', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'jmt-eirs-github-cli-'));
  const ledgerPath = join(directory, 'ledger.json');
  const scriptPath = fileURLToPath(new URL('../scripts/jmt-eirs-evidence-ledger.mjs', import.meta.url));
  try {
    await writeFile(ledgerPath, JSON.stringify({ version: 1, records: [] }));
    const result = spawnSync(process.execPath, [
      scriptPath, 'verify-github', '--ledger', ledgerPath,
    ], { encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /No CI evidence records exist to verify/);
    assert.doesNotMatch(result.stderr, /Unknown command/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});


test('archived evidence requires an explicit timestamp and audit reason', () => {
  const archived = validEvidence({
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Original freshness window expired; retained for audit.',
  });
  assert.deepEqual(validateEvidenceRecord(archived), []);
  assert.ok(validateEvidenceRecord(validEvidence({ record_status: 'archived' }))
    .some((error) => error.includes('archived_at')));
  assert.ok(validateEvidenceRecord(validEvidence({ record_status: null }))
    .some((error) => error.includes('record_status')));
  assert.ok(validateEvidenceRecord(validEvidence({
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
  })).some((error) => error.includes('archived_reason')));
  assert.ok(validateEvidenceRecord(validEvidence({
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Unexpected archive metadata.',
  })).some((error) => error.includes('only valid')));
});

test('archived evidence remains visible but cannot supersede active claim evidence', () => {
  const archived = validEvidence({
    evidence_id: 'EVD-ARCHIVED',
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Expired; retained as historical audit evidence.',
    result: 'passed',
  });
  const active = validEvidence({
    evidence_id: 'EVD-ACTIVE',
    observed_at: '2026-12-19T10:00:00.000Z',
    expires_at: '2026-12-26T10:00:00.000Z',
  });
  const result = verify({
    ledger: validLedger([archived, active]),
    now: '2026-12-19T12:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.deepEqual(result.evidence.map((record) => record.evidence_id), ['EVD-ACTIVE']);
  assert.deepEqual(result.archivedEvidence.map((record) => record.evidence_id), ['EVD-ARCHIVED']);
});

test('archived-only history cannot satisfy a current claim', () => {
  const archived = validEvidence({
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Expired; retained as historical audit evidence.',
  });
  const result = verify({
    ledger: validLedger([archived]),
    now: '2026-12-19T12:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('archived history is audit-only')));
  assert.equal(result.archivedEvidence.length, 1);
});

test('a failed active result blocks a claim even when archived passed history remains', () => {
  const archivedPassed = validEvidence({
    evidence_id: 'EVD-ARCHIVED-PASS',
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Expired; retained for audit.',
    observed_at: '2026-12-08T18:00:00.000Z',
    expires_at: '2026-12-15T18:00:00.000Z',
  });
  const activeFailed = validEvidence({
    evidence_id: 'EVD-ACTIVE-FAIL',
    result: 'failed',
    observed_at: '2026-12-19T10:00:00.000Z',
    expires_at: '2026-12-26T10:00:00.000Z',
  });
  const result = verify({
    ledger: validLedger([archivedPassed, activeFailed]),
    now: '2026-12-19T12:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('result is failed')));
  assert.equal(result.archivedEvidence.length, 1);
});

test('expired active evidence still fails even when archived history is retained', () => {
  const archived = validEvidence({
    evidence_id: 'EVD-ARCHIVED',
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Prior record expired; retained for audit.',
  });
  const activeExpired = validEvidence({
    evidence_id: 'EVD-ACTIVE-EXPIRED',
    observed_at: '2026-12-08T18:00:00.000Z',
    expires_at: '2026-12-15T18:00:00.000Z',
  });
  const result = verify({
    ledger: validLedger([archived, activeExpired]),
    now: '2026-12-19T12:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('stale/expired')));
});

test('GitHub API verifier reports archived records for audit but verifies only active records', async () => {
  const archived = validEvidence({
    evidence_id: 'EVD-ARCHIVED',
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Expired; retained as historical audit evidence.',
  });
  const active = validEvidence({
    evidence_id: 'EVD-ACTIVE',
    observed_at: '2026-12-18T18:00:00.000Z',
    expires_at: '2026-12-25T18:00:00.000Z',
    artifact_ref: 'https://github.com/hk1911369-eng/jmtacademy/actions/runs/123/job/456',
  });
  const fixture = githubApiFixture(active);
  const { fetchImpl } = githubFetchFor(active, fixture);
  const result = await verifyGitHubEvidence({
    ledger: validLedger([archived, active]), validateLedger, fetchImpl,
    apiBaseUrl: 'https://api.github.test',
    now: '2026-12-19T12:00:00.000Z',
  });
  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.verifiedCiCount, 1);
  assert.equal(result.totalCiCount, 1);
  assert.equal(result.archivedCiCount, 1);
  assert.equal(result.records.length, 2);
  assert.equal(result.records[0].status, 'archived');
  assert.equal(result.records[0].ok, null);
  assert.equal(result.records[0].verified, false);
  assert.equal(result.records[1].status, 'active');
  assert.equal(result.records[1].ok, true);
});

test('GitHub API verifier fails closed when all CI records are archived', async () => {
  const archived = validEvidence({
    record_status: 'archived',
    archived_at: '2026-12-16T18:00:00.000Z',
    archived_reason: 'Expired; retained as historical audit evidence.',
  });
  const result = await verifyGitHubEvidence({
    ledger: validLedger([archived]), validateLedger,
    fetchImpl: async () => { throw new Error('archived records must not be fetched'); },
    apiBaseUrl: 'https://api.github.test',
    now: '2026-12-19T12:00:00.000Z',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('No CI evidence records exist')));
  assert.equal(result.archivedCiCount, 1);
  assert.equal(result.records[0].status, 'archived');
});


test('fresh exact-head PR 107 and PR 108 claims pass while old commits remain archived', async () => {
  const ledgerPath = new URL('../.jmt/evidence-ledger.json', import.meta.url);
  const ledger = JSON.parse(await readFile(ledgerPath, 'utf8'));
  const now = freshVerificationTime(ledger);
  const claimIds = [
    ['PR107-UNIT-TESTS-REFRESH', 'unit-tests'],
    ['PR107-BUILD-REFRESH', 'build'],
    ['PR108-UNIT-TESTS-ARCHIVE-POLICY', 'unit-tests'],
    ['PR108-BUILD-ARCHIVE-POLICY', 'build'],
  ];
  const cases = claimIds.map(([claimId, claimType]) => {
    const record = ledger.records
      .filter((item) => item.claim_id === claimId && item.claim_type === claimType && item.record_status === 'active')
      .sort((a, b) => Date.parse(b.observed_at) - Date.parse(a.observed_at))[0];
    assert.ok(record, 'Expected active evidence for ' + claimId);
    return { claimId, claimType, commitSha: record.commit_sha, branch: record.branch };
  });
  for (const item of cases) {
    const result = verifyClaim({
      ledger,
      claimId: item.claimId,
      claimType: item.claimType,
      repository: 'hk1911369-eng/jmtacademy',
      commitSha: item.commitSha,
      branch: item.branch,
      now,
    });
    assert.equal(result.ok, true, item.claimId + ': ' + result.errors.join('; '));
  }
  const oldClaim = verifyClaim({
    ledger,
    claimId: 'PR107-CI-BASELINE',
    claimType: 'build',
    repository: 'hk1911369-eng/jmtacademy',
    commitSha: 'a1010252a64fe373771850957741f4adf8c05798',
    branch: 'feat/jmt-eirs-continuity-mvp',
    now,
  });
  assert.equal(oldClaim.ok, false);
  assert.ok(oldClaim.errors.some((error) => error.includes('archived history is audit-only')));
});
