const DEFAULT_API_BASE = 'https://api.github.com';
const DEFAULT_REPOSITORY = 'hk1911369-eng/jmtacademy';
const API_VERSION = '2022-11-28';

function parseTimestamp(value) {
  if (typeof value !== 'string' || !/(Z|[+-]\d{2}:\d{2})$/i.test(value)) return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function sameTimestamp(left, right) {
  const a = parseTimestamp(left);
  const b = parseTimestamp(right);
  return a !== null && b !== null && a === b;
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function repositoryReferenceMatches(reference, repository, repositoryApiUrl) {
  return reference?.full_name === repository || reference?.url === repositoryApiUrl;
}

function prAssociationMatches(items, record, repository, repositoryApiUrl) {
  return Array.isArray(items) && items.some((item) =>
    item?.number === record.pull_request_number &&
    item?.head?.ref === record.branch &&
    item?.base?.ref === 'main' &&
    repositoryReferenceMatches(item?.head?.repo, repository, repositoryApiUrl) &&
    repositoryReferenceMatches(item?.base?.repo, repository, repositoryApiUrl)
  );
}

function nextLink(linkHeader) {
  if (typeof linkHeader !== 'string') return null;
  for (const part of linkHeader.split(',')) {
    const match = /^\s*<([^>]+)>\s*;\s*rel="?next"?\s*$/.exec(part);
    if (match) return match[1];
  }
  return null;
}

export async function verifyGitHubEvidence({
  ledger,
  validateLedger,
  fetchImpl = globalThis.fetch,
  apiBaseUrl = DEFAULT_API_BASE,
  token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '',
  expectedRepository = DEFAULT_REPOSITORY,
  now = new Date().toISOString(),
}) {
  if (typeof validateLedger !== 'function') {
    return { ok: false, errors: ['A ledger validator is required.'], records: [], unverifiedNonCiCount: 0 };
  }
  const ledgerErrors = validateLedger(ledger);
  if (ledgerErrors.length) {
    return { ok: false, errors: ledgerErrors, records: [], unverifiedNonCiCount: 0 };
  }
  if (typeof fetchImpl !== 'function') {
    return { ok: false, errors: ['This Node runtime does not provide fetch; GitHub API verification is unavailable.'], records: [], unverifiedNonCiCount: 0 };
  }
  const nowMs = parseTimestamp(now);
  if (nowMs === null) {
    return { ok: false, errors: ['now must be a timestamp with an explicit timezone.'], records: [], unverifiedNonCiCount: 0 };
  }

  let apiBase;
  try {
    apiBase = new URL(apiBaseUrl);
  } catch {
    return { ok: false, errors: ['GitHub API base URL is invalid.'], records: [], unverifiedNonCiCount: 0 };
  }
  if (apiBase.protocol !== 'https:' || apiBase.pathname !== '/' || apiBase.username || apiBase.password || apiBase.search || apiBase.hash) {
    return { ok: false, errors: ['GitHub API base URL must be HTTPS without credentials, query or fragment.'], records: [], unverifiedNonCiCount: 0 };
  }
  const base = apiBase.toString().replace(/\/+$/, '');

  if (expectedRepository !== DEFAULT_REPOSITORY) {
    return { ok: false, errors: ['This verifier is pinned to the canonical JMT Academy repository.'], records: [], unverifiedNonCiCount: 0 };
  }

  const allCiRecords = ledger.records.filter((record) => record.evidence_class === 'ci-tested');
  const ciRecords = allCiRecords.filter((record) => (record.record_status === undefined || record.record_status === 'active'));
  const archivedCiRecords = allCiRecords.filter((record) => record.record_status === 'archived');
  const unverifiedNonCiCount = ledger.records.length - allCiRecords.length;
  const archivedSummaries = archivedCiRecords.map((record) => ({
    evidence_id: record.evidence_id,
    status: 'archived',
    ok: null,
    verified: false,
    errors: [],
    archived_at: record.archived_at,
    archived_reason: record.archived_reason,
  }));
  if (ciRecords.length === 0) {
    return {
      ok: false,
      errors: ['No CI evidence records exist to verify (none are active; archived records are audit-only).'],
      records: archivedSummaries,
      verifiedCiCount: 0,
      totalCiCount: 0,
      archivedCiCount: archivedCiRecords.length,
      unverifiedNonCiCount,
    };
  }

  const owner = DEFAULT_REPOSITORY.split('/')[0];
  const repo = DEFAULT_REPOSITORY.split('/')[1];
  const repoPath = '/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo);
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': API_VERSION,
  };
  if (typeof token === 'string' && token.trim()) headers.Authorization = 'Bearer ' + token.trim();

  async function requestJson(url, expectedPath) {
    const parsed = new URL(url);
    if (parsed.origin !== apiBase.origin || parsed.username || parsed.password || parsed.hash ||
        !(parsed.pathname === expectedPath || (expectedPath.endsWith('/') && parsed.pathname.startsWith(expectedPath)))) {
      throw new Error('GitHub API pagination returned an unexpected URL; verification stopped.');
    }
    let response;
    try {
      response = await fetchImpl(url, {
        method: 'GET',
        headers,
        redirect: 'error',
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      throw new Error('GitHub API request was unavailable; network, TLS or redirect failure.');
    }
    if (!response || response.ok !== true) {
      const status = Number(response?.status) || 0;
      if (status === 403 || status === 429) {
        throw new Error('GitHub API rate limit or permission denial (HTTP ' + status + ').');
      }
      throw new Error('GitHub API request failed (HTTP ' + status + ').');
    }
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('GitHub API returned invalid JSON.');
    }
    if (!isObject(data) && !Array.isArray(data)) throw new Error('GitHub API returned an unexpected response shape.');
    return { data, link: response.headers?.get?.('link') ?? '' };
  }

  async function fetchCollection(url, expectedPath, property) {
    const values = [];
    const visited = new Set();
    let current = url;
    for (let page = 0; page < 100; page += 1) {
      if (visited.has(current)) throw new Error('GitHub API pagination loop detected.');
      visited.add(current);
      const response = await requestJson(current, expectedPath);
      if (!Array.isArray(response.data[property])) {
        throw new Error('GitHub API collection is missing ' + property + '.');
      }
      values.push(...response.data[property]);
      const next = nextLink(response.link);
      if (!next) return values;
      const parsedNext = new URL(next, current);
      if (parsedNext.origin !== apiBase.origin || parsedNext.username || parsedNext.password || parsedNext.hash ||
          !(parsedNext.pathname === expectedPath || (expectedPath.endsWith('/') && parsedNext.pathname.startsWith(expectedPath)))) {
        throw new Error('GitHub API pagination escaped the expected repository endpoint.');
      }
      current = parsedNext.toString();
    }
    throw new Error('GitHub API pagination exceeded 100 pages; verification stopped.');
  }

  async function fetchArrayCollection(url, expectedPath) {
    const values = [];
    const visited = new Set();
    let current = url;
    for (let page = 0; page < 100; page += 1) {
      if (visited.has(current)) throw new Error('GitHub API pagination loop detected.');
      visited.add(current);
      const response = await requestJson(current, expectedPath);
      if (!Array.isArray(response.data)) throw new Error('GitHub API pull-request association endpoint returned an unexpected response shape.');
      values.push(...response.data);
      const next = nextLink(response.link);
      if (!next) return values;
      const parsedNext = new URL(next, current);
      if (parsedNext.origin !== apiBase.origin || parsedNext.username || parsedNext.password || parsedNext.hash || parsedNext.pathname !== expectedPath) {
        throw new Error('GitHub API pagination escaped the commit pull-request association endpoint.');
      }
      current = parsedNext.toString();
    }
    throw new Error('GitHub API pagination exceeded 100 pages; verification stopped.');
  }

  const runCache = new Map();
  const jobsCache = new Map();
  const checksCache = new Map();
  const pullsCache = new Map();
  const cached = (map, key, loader) => {
    if (!map.has(key)) map.set(key, loader());
    return map.get(key);
  };

  async function verifyRecord(record) {
    const errors = [];
    if (record.repository !== DEFAULT_REPOSITORY) {
      return { evidence_id: record.evidence_id, ok: false, errors: ['Record repository is not the canonical JMT Academy repository.'] };
    }
    if (record.result !== 'passed') {
      return { evidence_id: record.evidence_id, ok: false, errors: ['Ledger result is ' + record.result + ', not passed.'] };
    }
    if (!Number.isInteger(record.pull_request_number) || record.pull_request_number < 1) {
      return { evidence_id: record.evidence_id, ok: false, errors: ['CI evidence must identify its pull request.'] };
    }

    const runId = record.workflow.run_id;
    const checkRunId = record.workflow.check_run_id;
    const sha = record.commit_sha;
    const runUrl = base + repoPath + '/actions/runs/' + runId;
    const jobsPath = repoPath + '/actions/runs/' + runId + '/jobs';
    const checksPath = repoPath + '/commits/' + sha + '/check-runs';
    const repositoryApiUrl = base + repoPath;
    const expectedJobUrl = 'https://github.com/' + DEFAULT_REPOSITORY + '/actions/runs/' + runId + '/job/' + checkRunId;
    const expectedCheckRunUrl = base + repoPath + '/check-runs/' + checkRunId;

    try {
      const [run, jobs, checks] = await Promise.all([
        cached(runCache, runId, async () => {
          const response = await requestJson(runUrl, repoPath + '/actions/runs/');
          return response.data;
        }),
        cached(jobsCache, runId, () =>
          fetchCollection(runUrl + '/jobs?per_page=100&page=1', jobsPath, 'jobs')
        ),
        cached(checksCache, sha, () =>
          fetchCollection(base + repoPath + '/commits/' + sha + '/check-runs?per_page=100&page=1', checksPath, 'check_runs')
        ),
      ]);
      const checkForRecord = checks.find((item) => item?.id === checkRunId);
      const runAssociationMatches = prAssociationMatches(run.pull_requests, record, DEFAULT_REPOSITORY, repositoryApiUrl);
      const checkAssociationMatches = prAssociationMatches(checkForRecord?.pull_requests, record, DEFAULT_REPOSITORY, repositoryApiUrl);
      const runAssociationMissing = !Array.isArray(run.pull_requests) || run.pull_requests.length === 0;
      const checkAssociationMissing = !Array.isArray(checkForRecord?.pull_requests) || checkForRecord.pull_requests.length === 0;
      let fallbackAssociationMatches = false;
      if (runAssociationMissing || checkAssociationMissing) {
        const pullsPath = repoPath + '/commits/' + sha + '/pulls';
        const associatedPullRequests = await cached(pullsCache, sha, () =>
          fetchArrayCollection(base + pullsPath + '?per_page=100&page=1', pullsPath)
        );
        fallbackAssociationMatches = prAssociationMatches(associatedPullRequests, record, DEFAULT_REPOSITORY, repositoryApiUrl);
      }

      const job = jobs.find((item) => item?.id === checkRunId);
      const check = checks.find((item) => item?.id === checkRunId);

      if (run.id !== runId) errors.push('Workflow run ID does not match the ledger.');
      if (run.repository?.full_name !== DEFAULT_REPOSITORY) errors.push('Workflow run belongs to a different repository.');
      if (run.head_repository?.full_name !== DEFAULT_REPOSITORY) errors.push('Workflow head repository is not the canonical repository.');
      if (run.head_sha !== sha) errors.push('Workflow run commit SHA does not match the ledger.');
      if (run.head_branch !== record.branch) errors.push('Workflow run branch does not match the ledger.');
      if (run.name !== record.workflow.name) errors.push('Workflow name does not match the ledger.');
      if (run.workflow_id !== record.workflow.workflow_id) errors.push('Workflow ID does not match the ledger.');
      if (run.run_attempt !== record.workflow.run_attempt) errors.push('Workflow run attempt does not match the ledger.');
      if (run.status !== 'completed' || run.conclusion !== 'success') {
        errors.push('Workflow run is not completed successfully.');
      }
      if (run.event !== 'pull_request') errors.push('Workflow run was not triggered by a pull_request event.');
      if (!(runAssociationMatches || (runAssociationMissing && fallbackAssociationMatches))) {
        errors.push('Workflow run is not associated with the recorded pull request, branch and commit.');
      }

      if (!job) {
        errors.push('The exact GitHub Actions job/check-run ID was not found in this workflow run.');
      } else {
        if (job.run_id !== runId) errors.push('Job belongs to a different workflow run.');
        if (job.run_url !== run.url) errors.push('Job API record points to a different workflow run URL.');
        if (job.run_attempt !== record.workflow.run_attempt) errors.push('Job run attempt does not match the ledger.');
        if (job.head_sha !== sha) errors.push('Job commit SHA does not match the ledger.');
        if (job.head_branch !== record.branch) errors.push('Job branch does not match the ledger.');
        if (job.name !== record.workflow.check_name) errors.push('Job/check name does not match the ledger.');
        if (job.status !== 'completed' || job.conclusion !== 'success') errors.push('Job is not completed successfully.');
        if (job.html_url !== expectedJobUrl || record.artifact_ref !== expectedJobUrl) {
          errors.push('Job URL does not exactly match the ledger artifact reference.');
        }
        if (job.check_run_url !== expectedCheckRunUrl) errors.push('Job check_run_url does not identify the recorded check-run ID.');
        if (!sameTimestamp(job.completed_at, record.observed_at)) {
          errors.push('Job completion timestamp does not match observed_at.');
        }
      }

      if (!check) {
        errors.push('The exact check-run ID was not found on the recorded commit.');
      } else {
        if (check.head_sha !== sha) errors.push('Check-run commit SHA does not match the ledger.');
        if (check.name !== record.workflow.check_name) errors.push('Check-run name does not match the ledger.');
        if (check.status !== 'completed' || check.conclusion !== 'success') {
          errors.push('Check run is not completed successfully.');
        }
        if (check.details_url !== expectedJobUrl || check.html_url !== expectedJobUrl) {
          errors.push('Check-run details URL does not match the canonical job URL.');
        }
        if (check.url !== expectedCheckRunUrl) errors.push('Check-run API URL does not match its exact ID.');
        if (check.check_suite?.id !== run.check_suite_id) errors.push('Check run and workflow run belong to different check suites.');
        if (check.app?.slug !== 'github-actions') errors.push('Check run was not created by the GitHub Actions app.');
        if (!(checkAssociationMatches || (checkAssociationMissing && fallbackAssociationMatches))) {
          errors.push('Check run is not associated with the recorded pull request, branch and commit.');
        }
        if (!sameTimestamp(check.completed_at, record.observed_at)) {
          errors.push('Check-run completion timestamp does not match observed_at.');
        }
        if (parseTimestamp(check.started_at) === null || parseTimestamp(check.completed_at) === null ||
            parseTimestamp(check.completed_at) < parseTimestamp(check.started_at)) {
          errors.push('Check-run timestamps are missing or invalid.');
        }
      }

      if (parseTimestamp(record.observed_at) > nowMs) errors.push('Evidence observation timestamp is in the future.');
      if (parseTimestamp(record.expires_at) <= nowMs) errors.push('Evidence record is expired.');
      return {
        evidence_id: record.evidence_id,
        status: 'active',
        ok: errors.length === 0,
        errors,
        verified_at: now,
        workflow_run_url: run.html_url ?? null,
        check_run_id: checkRunId,
      };
    } catch (error) {
      return {
        evidence_id: record.evidence_id,
        status: 'active',
        ok: false,
        errors: [error instanceof Error ? error.message : 'GitHub API verification failed.'],
      };
    }
  }

  const activeResults = await Promise.all(ciRecords.map(verifyRecord));
  const activeById = new Map(activeResults.map((record) => [record.evidence_id, record]));
  const records = allCiRecords.map((record) =>
    record.record_status === 'archived'
      ? archivedSummaries.find((summary) => summary.evidence_id === record.evidence_id)
      : activeById.get(record.evidence_id)
  );
  const failed = activeResults.filter((record) => !record.ok);
  return {
    ok: failed.length === 0,
    errors: failed.flatMap((record) => record.errors.map((error) => record.evidence_id + ': ' + error)),
    records,
    verifiedCiCount: activeResults.length - failed.length,
    totalCiCount: activeResults.length,
    archivedCiCount: archivedCiRecords.length,
    unverifiedNonCiCount,
    note: 'Active GitHub CI metadata was checked. Archived CI records remain visible for audit but are not reverified and cannot satisfy current claims. This does not inspect test-log contents, prove test quality, authenticate non-CI evidence or verify cryptographic build provenance.',
  };
}
