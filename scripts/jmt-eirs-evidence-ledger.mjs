#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyGitHubEvidence } from './jmt-eirs-github-evidence.mjs';

const SHA_PATTERN = /^[a-f0-9]{40}$/i;
const CLAIM_TYPES = new Set([
  'build', 'unit-tests', 'source-contract', 'security', 'authorization', 'rls',
  'browser', 'accessibility', 'mobile', 'recovery',
  'domain-correctness', 'performance', 'data-integrity', 'privacy', 'production-observation',
]);
const EVIDENCE_CLASSES = new Set([
  'source-inspected', 'locally-tested', 'ci-tested', 'test-environment-tested',
  'browser-tested', 'real-device-tested', 'production-observed',
  'human-reviewed', 'inferred', 'unknown',
]);
const RESULTS = new Set(['passed', 'failed', 'skipped', 'flaky', 'unavailable', 'inconclusive']);
const RECORD_STATUSES = new Set(['active', 'archived']);
const ENVIRONMENTS = new Set(['source', 'local', 'ci', 'test', 'browser', 'real-device', 'production', 'review']);
const CLASS_ENVIRONMENT = {
  'source-inspected': 'source',
  'locally-tested': 'local',
  'ci-tested': 'ci',
  'test-environment-tested': 'test',
  'browser-tested': 'browser',
  'real-device-tested': 'real-device',
  'production-observed': 'production',
  'human-reviewed': 'review',
  inferred: 'source',
  unknown: 'source',
};
const MAX_EVIDENCE_AGE_MS = {
  'source-inspected': 7 * 24 * 60 * 60 * 1000,
  'locally-tested': 3 * 24 * 60 * 60 * 1000,
  'ci-tested': 7 * 24 * 60 * 60 * 1000,
  'test-environment-tested': 7 * 24 * 60 * 60 * 1000,
  'browser-tested': 14 * 24 * 60 * 60 * 1000,
  'real-device-tested': 30 * 24 * 60 * 60 * 1000,
  'production-observed': 7 * 24 * 60 * 60 * 1000,
  'human-reviewed': 30 * 24 * 60 * 60 * 1000,
  inferred: 24 * 60 * 60 * 1000,
  unknown: 24 * 60 * 60 * 1000,
};
const REQUIRED_CLASSES = {
  build: ['ci-tested'],
  'unit-tests': ['ci-tested'],
  'source-contract': ['source-inspected'],
  security: ['ci-tested', 'test-environment-tested'],
  authorization: ['test-environment-tested'],
  rls: ['test-environment-tested'],
  browser: ['browser-tested'],
  accessibility: ['browser-tested', 'human-reviewed'],
  mobile: ['real-device-tested'],
  'production-observation': ['production-observed'],
  recovery: ['test-environment-tested', 'human-reviewed'],
  'domain-correctness': ['human-reviewed'],
  performance: ['real-device-tested'],
  'data-integrity': ['test-environment-tested'],
  privacy: ['test-environment-tested', 'human-reviewed'],
};

function nonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function parseTimestamp(value) {
  if (!nonEmptyString(value) || !/(Z|[+-]\d{2}:\d{2})$/i.test(value)) return null;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? timestamp : null;
}

export function validateEvidenceRecord(record) {
  const errors = [];
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    return ['Evidence record must be a JSON object.'];
  }
  for (const field of [
    'evidence_id', 'claim_id', 'claim_type', 'repository', 'commit_sha',
    'branch', 'command', 'environment', 'environment_id', 'evidence_class', 'observed_at',
    'result', 'artifact_ref', 'scope', 'verifier', 'expires_at',
  ]) {
    if (!nonEmptyString(record[field])) errors.push(field + ' is required.');
  }
  if (!/^[A-Z0-9][A-Z0-9._-]{2,63}$/.test(record.evidence_id ?? '')) {
    errors.push('evidence_id must be 3–64 uppercase letters, numbers, dot, underscore or hyphen.');
  }
  if (!/^[A-Z0-9][A-Z0-9._-]{2,63}$/.test(record.claim_id ?? '')) {
    errors.push('claim_id must be 3–64 uppercase letters, numbers, dot, underscore or hyphen.');
  }
  if (!CLAIM_TYPES.has(record.claim_type)) errors.push('claim_type is unsupported.');
  if (!/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(record.repository ?? '')) errors.push('repository must be owner/repository.');
  if (!SHA_PATTERN.test(record.commit_sha ?? '')) errors.push('commit_sha must be a 40-character Git SHA.');
  if (!EVIDENCE_CLASSES.has(record.evidence_class)) errors.push('evidence_class is unsupported.');
  if (!RESULTS.has(record.result)) errors.push('result is unsupported.');
  if (!ENVIRONMENTS.has(record.environment)) errors.push('environment is unsupported.');
  if (!/^[a-z0-9][a-z0-9._:/-]{1,159}$/i.test(record.environment_id ?? '')) {
    errors.push('environment_id must identify the specific runner, service or environment without whitespace.');
  }
  if (CLASS_ENVIRONMENT[record.evidence_class] && record.environment !== CLASS_ENVIRONMENT[record.evidence_class]) {
    errors.push('environment does not match evidence_class.');
  }
  if (parseTimestamp(record.observed_at) === null) errors.push('observed_at must be a timestamp with an explicit timezone.');
  if (parseTimestamp(record.expires_at) === null) errors.push('expires_at must be a timestamp with an explicit timezone.');
  const recordStatus = record.record_status === undefined ? 'active' : record.record_status;
  if (!RECORD_STATUSES.has(recordStatus)) errors.push('record_status must be active or archived.');
  if (recordStatus === 'archived') {
    if (parseTimestamp(record.archived_at) === null) errors.push('archived_at must be a timestamp with an explicit timezone for archived evidence.');
    if (!nonEmptyString(record.archived_reason)) errors.push('archived_reason is required for archived evidence.');
    if (parseTimestamp(record.archived_at) !== null && parseTimestamp(record.observed_at) !== null &&
        parseTimestamp(record.archived_at) < parseTimestamp(record.observed_at)) {
      errors.push('archived_at cannot be earlier than observed_at.');
    }
  } else if (record.archived_at !== undefined || record.archived_reason !== undefined) {
    errors.push('archive metadata is only valid when record_status is archived.');
  }
  if (parseTimestamp(record.observed_at) !== null && parseTimestamp(record.expires_at) !== null) {
    const observed = parseTimestamp(record.observed_at);
    const expires = parseTimestamp(record.expires_at);
    if (expires <= observed) errors.push('expires_at must be later than observed_at.');
    const maxAge = MAX_EVIDENCE_AGE_MS[record.evidence_class];
    if (maxAge && expires - observed > maxAge) {
      errors.push('expires_at exceeds the maximum freshness window for evidence_class.');
    }
  }
  if (!Array.isArray(record.limitations) || !record.limitations.every(nonEmptyString)) {
    errors.push('limitations must be an array of non-empty strings (use [] when none are known).');
  }
  if (record.pull_request_number !== undefined &&
      (!Number.isInteger(record.pull_request_number) || record.pull_request_number < 1)) {
    errors.push('pull_request_number must be a positive integer when provided.');
  }
  if (record.evidence_class === 'ci-tested') {
    if (!record.workflow || typeof record.workflow !== 'object' || Array.isArray(record.workflow)) {
      errors.push('CI evidence requires workflow metadata.');
    } else {
      if (!nonEmptyString(record.workflow.name)) errors.push('workflow.name is required for CI evidence.');
      if (!Number.isSafeInteger(record.workflow.workflow_id) || record.workflow.workflow_id < 1) {
        errors.push('workflow.workflow_id must be a positive integer for CI evidence.');
      }
      if (!Number.isSafeInteger(record.workflow.run_attempt) || record.workflow.run_attempt < 1) {
        errors.push('workflow.run_attempt must be a positive integer for CI evidence.');
      }
      if (!Number.isInteger(record.pull_request_number) || record.pull_request_number < 1) {
        errors.push('pull_request_number must be a positive integer for CI evidence.');
      }
      if (!Number.isSafeInteger(record.workflow.run_id) || record.workflow.run_id < 1) {
        errors.push('workflow.run_id must be a positive integer for CI evidence.');
      }
      if (!Number.isSafeInteger(record.workflow.check_run_id) || record.workflow.check_run_id < 1) {
        errors.push('workflow.check_run_id must be a positive integer for CI evidence.');
      }
      if (!nonEmptyString(record.workflow.check_name)) errors.push('workflow.check_name is required for CI evidence.');
    }
  }
  return errors;
}

export function validateLedger(ledger) {
  if (!ledger || typeof ledger !== 'object' || Array.isArray(ledger)) {
    return ['Ledger root must be a JSON object.'];
  }
  const errors = [];
  if (ledger.version !== 1) errors.push('Ledger version must be 1.');
  if (!Array.isArray(ledger.records)) return errors.concat('Ledger records must be an array.');
  const seen = new Set();
  for (let index = 0; index < ledger.records.length; index += 1) {
    const record = ledger.records[index];
    const recordErrors = validateEvidenceRecord(record);
    for (const error of recordErrors) errors.push('records[' + index + ']: ' + error);
    if (nonEmptyString(record?.evidence_id)) {
      if (seen.has(record.evidence_id)) errors.push('Duplicate evidence_id: ' + record.evidence_id + '.');
      seen.add(record.evidence_id);
    }
  }
  return errors;
}

export function verifyClaim({
  ledger,
  claimId,
  claimType,
  repository,
  commitSha,
  branch,
  now = new Date().toISOString(),
}) {
  const errors = validateLedger(ledger);
  if (errors.length) return { ok: false, errors, evidence: [] };
  if (!nonEmptyString(claimId)) return { ok: false, errors: ['claimId is required.'], evidence: [] };
  if (!CLAIM_TYPES.has(claimType)) return { ok: false, errors: ['Unsupported claim type: ' + claimType + '.'], evidence: [] };
  if (!/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(repository ?? '')) return { ok: false, errors: ['Expected repository must be owner/repository.'], evidence: [] };
  if (!SHA_PATTERN.test(commitSha ?? '')) return { ok: false, errors: ['Expected commitSha must be a 40-character Git SHA.'], evidence: [] };
  const nowMs = parseTimestamp(now);
  if (nowMs === null) return { ok: false, errors: ['now must be a timestamp with an explicit timezone.'], evidence: [] };

  const related = ledger.records.filter((record) =>
    record.claim_id === claimId && record.claim_type === claimType && record.repository.toLowerCase() === repository.toLowerCase()
  );
  if (related.length === 0) return { ok: false, errors: ['No evidence records exist for this claim and repository.'], evidence: [], archivedEvidence: [] };
  const archivedEvidence = related.filter((record) => record.record_status === 'archived');
  const activeRelated = related.filter((record) => record.record_status === undefined || record.record_status === 'active');
  if (activeRelated.length === 0) {
    return {
      ok: false,
      errors: ['No active evidence records exist for this claim and repository; archived history is audit-only.'],
      evidence: [],
      archivedEvidence,
    };
  }

  let exact = activeRelated.filter((record) => record.commit_sha.toLowerCase() === commitSha.toLowerCase());
  if (exact.length === 0) {
    return {
      ok: false,
      errors: ['No active evidence matches the required commit SHA; archived or wrong-commit evidence cannot satisfy this claim.'],
      evidence: activeRelated,
      archivedEvidence,
    };
  }
  if (branch) {
    const branchMatches = exact.filter((record) => record.branch === branch);
    if (branchMatches.length === 0) {
      return { ok: false, errors: ['Evidence branch does not match the required branch.'], evidence: exact, archivedEvidence };
    }
    exact = branchMatches;
  }

  const required = REQUIRED_CLASSES[claimType];
  for (const evidenceClass of required) {
    const classRecords = exact
      .filter((record) => record.evidence_class === evidenceClass)
      .sort((a, b) => parseTimestamp(b.observed_at) - parseTimestamp(a.observed_at));
    if (classRecords.length === 0) {
      errors.push('Missing required evidence class: ' + evidenceClass + '.');
      continue;
    }
    const latestTimestamp = parseTimestamp(classRecords[0].observed_at);
    const latestAtSameTime = classRecords.filter((record) => parseTimestamp(record.observed_at) === latestTimestamp);
    const latestResults = new Set(latestAtSameTime.map((record) => record.result));
    if (latestResults.size > 1) {
      errors.push('Conflicting results share the latest timestamp for ' + evidenceClass + '; claim is blocked.');
      continue;
    }
    const latest = latestAtSameTime[0];
    if (parseTimestamp(latest.observed_at) > nowMs) {
      errors.push('Latest ' + evidenceClass + ' evidence is from the future.');
      continue;
    }
    if (latest.result !== 'passed') {
      errors.push('Latest ' + evidenceClass + ' evidence result is ' + latest.result + ', not passed.');
      continue;
    }
    if (parseTimestamp(latest.expires_at) <= nowMs) {
      errors.push('Latest ' + evidenceClass + ' evidence is stale/expired.');
    }
  }

  return { ok: errors.length === 0, errors, evidence: exact, archivedEvidence };
}

async function readLedger(path) {
  return JSON.parse(await readFile(resolve(path), 'utf8'));
}

async function main(argv) {
  if (argv.includes('--help') || argv.includes('-h') || argv.length === 0) {
    process.stdout.write('Usage:\n  npm run eirs:evidence:validate -- [--ledger path]\n  npm run eirs:evidence:verify -- --claim ID --type TYPE --repo owner/repository --commit SHA [--branch name] [--ledger path] [--now ISO]\n  npm run eirs:evidence:verify-github -- [--ledger path]\n');
    return 0;
  }
  const command = argv[0];
  const allowedOptions = command === 'validate'
    ? new Set(['ledger'])
    : command === 'verify'
      ? new Set(['ledger', 'claim', 'type', 'repo', 'commit', 'branch', 'now'])
      : command === 'verify-github'
        ? new Set(['ledger'])
        : new Set();
  if (allowedOptions.size === 0) {
    process.stderr.write('Unknown command: ' + command + '\n');
    return 2;
  }
  const options = {};
  for (let index = 1; index < argv.length; index += 1) {
    if (!argv[index].startsWith('--') || !argv[index + 1]) {
      process.stderr.write('Unknown or incomplete argument: ' + argv[index] + '\n');
      return 2;
    }
    const key = argv[index].slice(2);
    if (!allowedOptions.has(key)) {
      process.stderr.write('Unknown option: ' + argv[index] + '\n');
      return 2;
    }
    options[key] = argv[index + 1];
    index += 1;
  }
  const ledgerPath = options.ledger ?? '.jmt/evidence-ledger.json';
  let ledger;
  try {
    ledger = await readLedger(ledgerPath);
  } catch (error) {
    process.stderr.write('BLOCKED: cannot read evidence ledger: ' + error.message + '\n');
    return 1;
  }

  if (command === 'verify-github') {
    const result = await verifyGitHubEvidence({
      ledger,
      validateLedger,
      now: new Date().toISOString(),
    });
    if (!result.ok) {
      for (const error of result.errors) process.stderr.write('BLOCKED: ' + error + '\n');
      return 1;
    }
    process.stdout.write(
      'GITHUB API VERIFIED: ' + result.verifiedCiCount + '/' + result.totalCiCount +
      ' active CI evidence records. Archived historical CI records retained for audit, not reverified: ' + result.archivedCiCount +
      '. Non-CI records not authenticated: ' + result.unverifiedNonCiCount + '. ' + result.note + '\n'
    );
    return 0;
  }
  if (command === 'validate') {
    const errors = validateLedger(ledger);
    if (errors.length) {
      for (const error of errors) process.stderr.write('BLOCKED: ' + error + '\n');
      return 1;
    }
    process.stdout.write('Evidence ledger valid: ' + ledger.records.length + ' record(s).\n');
    return 0;
  }
  if (command === 'verify') {
    const result = verifyClaim({
      ledger,
      claimId: options.claim,
      claimType: options.type,
      repository: options.repo,
      commitSha: options.commit,
      branch: options.branch,
      now: options.now ?? new Date().toISOString(),
    });
    if (!result.ok) {
      for (const error of result.errors) process.stderr.write('BLOCKED: ' + error + '\n');
      return 1;
    }
    process.stdout.write('CLAIM POLICY SATISFIED (record authenticity not checked): ' + options.claim + ' (' + options.type + ') on ' + options.commit + '.\n');
    return 0;
  }
  process.stderr.write('Unknown command: ' + command + '\n');
  return 2;
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === currentFile) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code; });
}
