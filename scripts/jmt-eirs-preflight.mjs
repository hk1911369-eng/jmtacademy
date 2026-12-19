#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHA_PATTERN = /^[a-f0-9]{40}$/i;
const RISK_LEVELS = new Set(['low', 'medium', 'high', 'critical']);

function nonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function safeRepositoryPath(value) {
  if (!nonEmptyString(value) || isAbsolute(value) || value.includes('\\')) return false;
  const parts = value.split('/');
  return parts.every((part) => part !== '' && part !== '.' && part !== '..');
}

export function parseGitHubRepository(remoteUrl) {
  if (!nonEmptyString(remoteUrl)) return '';
  const value = remoteUrl.trim();
  const scp = /^git@github\.com:([^/]+)\/([^/]+?)(?:\.git)?$/i.exec(value);
  if (scp) return scp[1] + '/' + scp[2];

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return '';
  }
  if (!['https:', 'ssh:'].includes(parsed.protocol) ||
      parsed.hostname.toLowerCase() !== 'github.com' ||
      parsed.port || parsed.search || parsed.hash) return '';
  if (parsed.protocol === 'https:' && (parsed.username || parsed.password)) return '';
  if (parsed.protocol === 'ssh:' && parsed.username && parsed.username.toLowerCase() !== 'git') return '';

  const parts = parsed.pathname.replace(/^\/|\/$/g, '').split('/');
  if (parts.length !== 2) return '';
  const owner = parts[0];
  const repository = parts[1].endsWith('.git') ? parts[1].slice(0, -4) : parts[1];
  if (!/^[a-z0-9_.-]+$/i.test(owner) || !/^[a-z0-9_.-]+$/i.test(repository)) return '';
  return owner + '/' + repository;
}

function matchesPathPattern(filePath, pattern) {
  let expression = '^';
  const special = new Set(['.', '+', '^', '$', '{', '}', '(', ')', '|', '[', ']']);
  const escape = (character) => special.has(character) ? String.fromCharCode(92) + character : character;
  for (let index = 0; index < pattern.length; index += 1) {
    const character = pattern[index];
    if (character === '*' && pattern[index + 1] === '*') {
      if (pattern[index + 2] === '/') {
        expression += '(?:.*/)?';
        index += 2;
      } else {
        expression += '.*';
        index += 1;
      }
    } else if (character === '*') {
      expression += '[^/]*';
    } else if (character === '?') {
      expression += '[^/]';
    } else {
      expression += escape(character);
    }
  }
  expression += '$';
  return new RegExp(expression).test(filePath);
}

export function validateCapsule(capsule) {
  const errors = [];
  if (!capsule || typeof capsule !== 'object' || Array.isArray(capsule)) {
    return ['Capsule root must be a JSON object.'];
  }

  if (capsule.version !== 1) errors.push('version must be 1.');
  if (!nonEmptyString(capsule.task_id) || !/^[A-Z0-9][A-Z0-9._-]{2,63}$/.test(capsule.task_id)) {
    errors.push('task_id must be 3–64 characters using uppercase letters, numbers, dot, underscore or hyphen.');
  }
  if (!nonEmptyString(capsule.objective)) errors.push('objective is required.');
  if (!nonEmptyString(capsule.created_at) || Number.isNaN(Date.parse(capsule.created_at))) {
    errors.push('created_at must be a valid date/time string.');
  }
  if (!capsule.repository || typeof capsule.repository !== 'object') {
    errors.push('repository is required.');
  } else {
    if (!nonEmptyString(capsule.repository.branch)) {
      errors.push('repository.branch is required.');
    } else if (['main', 'master'].includes(capsule.repository.branch.toLowerCase())) {
      errors.push('repository.branch must be a feature or governance branch; direct main/master work is prohibited.');
    }
    if (!nonEmptyString(capsule.repository.full_name) || !/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(capsule.repository.full_name)) {
      errors.push('repository.full_name must identify the owner/repository.');
    }
    if (!SHA_PATTERN.test(capsule.repository.starting_commit ?? '')) {
      errors.push('repository.starting_commit must be a 40-character Git commit SHA.');
    }
  }

  if (!capsule.scope || typeof capsule.scope !== 'object') {
    errors.push('scope is required.');
  } else {
    if (!Array.isArray(capsule.scope.allowed_paths) || capsule.scope.allowed_paths.length === 0) {
      errors.push('scope.allowed_paths must contain at least one repository-relative path or glob.');
    } else if (!capsule.scope.allowed_paths.every(safeRepositoryPath)) {
      errors.push('scope.allowed_paths contains an unsafe path.');
    }
    if (!Array.isArray(capsule.scope.prohibited_paths) ||
        !capsule.scope.prohibited_paths.every(safeRepositoryPath)) {
      errors.push('scope.prohibited_paths must be an array of safe repository-relative paths or globs.');
    }
  }

  if (!RISK_LEVELS.has(capsule.risk_level)) errors.push('risk_level must be low, medium, high or critical.');
  if (!Array.isArray(capsule.dependencies)) errors.push('dependencies must be an array.');
  if (!Array.isArray(capsule.acceptance_criteria) || capsule.acceptance_criteria.length === 0 ||
      !capsule.acceptance_criteria.every(nonEmptyString)) {
    errors.push('acceptance_criteria must contain at least one non-empty criterion.');
  }
  if (!Array.isArray(capsule.verification) || capsule.verification.length === 0 ||
      !capsule.verification.every(nonEmptyString)) {
    errors.push('verification must contain at least one non-empty test or evidence requirement.');
  }
  if (!nonEmptyString(capsule.recovery_plan)) errors.push('recovery_plan is required.');
  if (!nonEmptyString(capsule.resume_instruction)) errors.push('resume_instruction is required.');
  if (capsule.owner_decisions !== undefined && !Array.isArray(capsule.owner_decisions)) {
    errors.push('owner_decisions must be an array when provided.');
  }

  return errors;
}

export function checkRepositoryState(capsule, gitState) {
  const errors = [];
  const expectedBranch = capsule?.repository?.branch;
  if (!nonEmptyString(gitState?.repositoryFullName)) {
    errors.push('Git origin does not identify the expected GitHub repository.');
  } else if (gitState.repositoryFullName.toLowerCase() !== String(capsule?.repository?.full_name ?? '').toLowerCase()) {
    errors.push('Repository mismatch: capsule expects ' + capsule.repository.full_name + ' but origin identifies ' + gitState.repositoryFullName + '.');
  }

  if (!nonEmptyString(gitState?.branch)) {
    errors.push('Git branch is unavailable (detached HEAD or not inside a Git repository).');
  } else if (gitState.branch !== expectedBranch) {
    errors.push('Branch mismatch: capsule expects ' + expectedBranch + ' but current branch is ' + gitState.branch + '.');
  }

  if (!SHA_PATTERN.test(gitState?.head ?? '')) {
    errors.push('Current Git HEAD could not be read.');
  } else if (!gitState.startingCommitIsAncestor) {
    errors.push('Starting commit is not an ancestor of HEAD; the capsule may be stale or the branch was rewritten.');
  }

  if (!Array.isArray(gitState?.changedFiles)) {
    errors.push('Changed-file scope could not be determined.');
  } else {
    for (const changedFile of gitState.changedFiles) {
      const prohibited = capsule.scope.prohibited_paths.some((pattern) => matchesPathPattern(changedFile, pattern));
      if (prohibited) {
        errors.push('Prohibited path changed: ' + changedFile + '.');
        continue;
      }
      const allowed = capsule.scope.allowed_paths.some((pattern) => matchesPathPattern(changedFile, pattern));
      if (!allowed) errors.push('Changed path outside allowed scope: ' + changedFile + '.');
    }
  }

  return errors;
}

function readGitState(cwd, startingCommit) {
  const run = (args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  const root = run(['rev-parse', '--show-toplevel']);
  const branch = run(['branch', '--show-current']);
  const head = run(['rev-parse', 'HEAD']);
  const remoteUrl = run(['remote', 'get-url', 'origin']);
  const repositoryFullName = parseGitHubRepository(remoteUrl);

  const changedFiles = new Set();
  const collectPaths = (args) => {
    const output = execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    for (const filePath of output.split(String.fromCharCode(0))) {
      if (filePath) changedFiles.add(filePath);
    }
  };
  collectPaths(['diff', '--name-only', '--no-renames', '-z', startingCommit, head]);
  collectPaths(['diff', '--name-only', '--no-renames', '-z', 'HEAD']);
  collectPaths(['diff', '--cached', '--name-only', '--no-renames', '-z']);
  collectPaths(['ls-files', '--others', '--exclude-standard', '-z']);

  let startingCommitIsAncestor = false;
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', startingCommit, head], { cwd: root, stdio: 'ignore' });
    startingCommitIsAncestor = true;
  } catch {
    startingCommitIsAncestor = false;
  }
  return { root, branch, head, repositoryFullName, changedFiles: [...changedFiles], startingCommitIsAncestor };
}

export async function runPreflight(capsulePath = '.jmt/task-capsule.json', cwd = process.cwd()) {
  const absolutePath = resolve(cwd, capsulePath);
  let capsule;
  try {
    capsule = JSON.parse(await readFile(absolutePath, 'utf8'));
  } catch (error) {
    return { ok: false, errors: ['Cannot read/parse task capsule at ' + capsulePath + ': ' + error.message] };
  }

  const errors = validateCapsule(capsule);
  if (errors.length) return { ok: false, errors };

  let state;
  try {
    state = readGitState(cwd, capsule.repository.starting_commit);
  } catch {
    return { ok: false, errors: ['Cannot inspect Git state. Run this command inside the JMT repository.'] };
  }

  const gitErrors = checkRepositoryState(capsule, {
    branch: state.branch,
    head: state.head,
    repositoryFullName: state.repositoryFullName,
    changedFiles: state.changedFiles,
    startingCommitIsAncestor: state.startingCommitIsAncestor,
  });
  return { ok: gitErrors.length === 0, errors: gitErrors, branch: state.branch, head: state.head };
}

async function main(argv) {
  if (argv.includes('--help') || argv.includes('-h')) {
    process.stdout.write('Usage: npm run eirs:preflight -- [--capsule path]\n');
    return 0;
  }

  let capsulePath = '.jmt/task-capsule.json';
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--capsule' && argv[index + 1]) {
      capsulePath = argv[index + 1];
      index += 1;
    } else {
      process.stderr.write('Unknown or incomplete argument: ' + argv[index] + '\n');
      return 2;
    }
  }

  const result = await runPreflight(capsulePath);
  if (!result.ok) {
    for (const error of result.errors) process.stderr.write('BLOCKED: ' + error + '\n');
    return 1;
  }
  process.stdout.write('EIRS preflight passed for task capsule on branch ' + result.branch + ' at ' + result.head + '.\n');
  return 0;
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === currentFile) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code; });
}
