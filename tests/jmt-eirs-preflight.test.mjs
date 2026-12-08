import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { checkRepositoryState, parseGitHubRepository, runPreflight, validateCapsule } from '../scripts/jmt-eirs-preflight.mjs';

const validCapsule = () => ({
  version: 1,
  task_id: 'EIRS-001',
  created_at: '2026-12-08T18:00:00.000Z',
  objective: 'Build a safe task continuity preflight.',
  repository: {
    full_name: 'hk1911369-eng/jmtacademy',
    branch: 'feat/jmt-eirs-continuity-mvp',
    starting_commit: 'da34ecc404e25a0462570682e95838cbfa4446b7',
  },
  scope: {
    allowed_paths: ['scripts/jmt-eirs-preflight.mjs', 'tests/jmt-eirs-preflight.test.mjs', 'package.json', '.jmt/**'],
    prohibited_paths: ['supabase/**', '.env*', 'render.yaml', 'app/**'],
  },
  risk_level: 'low',
  dependencies: [],
  acceptance_criteria: ['Invalid capsules are rejected.', 'Stale or wrong-branch context is blocked.'],
  verification: ['npm test', 'npm run eirs:preflight'],
  recovery_plan: 'Revert this isolated feature branch; no database or Production state is changed.',
  resume_instruction: 'Read the active task capsule, then run npm run eirs:preflight.',
  owner_decisions: [],
});

test('accepts a complete task capsule', () => {
  assert.deepEqual(validateCapsule(validCapsule()), []);
});

test('rejects missing acceptance criteria and invalid risk level', () => {
  const capsule = validCapsule();
  capsule.acceptance_criteria = [];
  capsule.risk_level = 'extreme';
  const errors = validateCapsule(capsule);
  assert.ok(errors.some((error) => error.includes('acceptance_criteria')));
  assert.ok(errors.some((error) => error.includes('risk_level')));
});

test('rejects unsafe paths that escape the repository', () => {
  const capsule = validCapsule();
  capsule.scope.allowed_paths = ['../outside-repository'];
  assert.ok(validateCapsule(capsule).some((error) => error.includes('unsafe path')));
});

test('rejects task capsules that target protected default branches', () => {
  const capsule = validCapsule();
  capsule.repository.branch = 'main';
  assert.ok(validateCapsule(capsule).some((error) => error.includes('direct main/master work is prohibited')));
  capsule.repository.branch = 'master';
  assert.ok(validateCapsule(capsule).some((error) => error.includes('direct main/master work is prohibited')));
});

test('blocks a branch mismatch', () => {
  const errors = checkRepositoryState(validCapsule(), {
    repositoryFullName: 'hk1911369-eng/jmtacademy',
    branch: 'main',
    head: 'da34ecc404e25a0462570682e95838cbfa4446b7',
    startingCommitIsAncestor: true,
    changedFiles: [],
  });
  assert.ok(errors.some((error) => error.includes('Branch mismatch')));
});

test('blocks stale or rewritten starting commits', () => {
  const errors = checkRepositoryState(validCapsule(), {
    repositoryFullName: 'hk1911369-eng/jmtacademy',
    branch: 'feat/jmt-eirs-continuity-mvp',
    head: 'f'.repeat(40),
    startingCommitIsAncestor: false,
    changedFiles: [],
  });
  assert.ok(errors.some((error) => error.includes('not an ancestor')));
});

test('blocks detached HEAD and unreadable commit state', () => {
  const errors = checkRepositoryState(validCapsule(), {
    repositoryFullName: 'hk1911369-eng/jmtacademy',
    branch: '',
    head: '',
    startingCommitIsAncestor: false,
    changedFiles: [],
  });
  assert.ok(errors.some((error) => error.includes('detached HEAD')));
  assert.ok(errors.some((error) => error.includes('HEAD could not be read')));
});

test('preflight accepts a real Git worktree when the recorded starting commit is an ancestor', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'jmt-eirs-'));
  const git = (args) => execFileSync('git', args, { cwd: directory, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  try {
    git(['init', '-b', 'feat/test-task']);
    git(['config', 'user.name', 'JMT EIRS Test']);
    git(['config', 'user.email', 'eirs-test@example.invalid']);
    git(['remote', 'add', 'origin', 'https://github.com/hk1911369-eng/jmtacademy.git']);
    await writeFile(join(directory, 'README.md'), 'initial\n');
    git(['add', 'README.md']);
    git(['commit', '-m', 'initial']);
    const startingCommit = git(['rev-parse', 'HEAD']);
    await mkdir(join(directory, 'scripts'), { recursive: true });
    await writeFile(join(directory, 'scripts/jmt-eirs-preflight.mjs'), 'test fixture\n');
    git(['add', 'scripts/jmt-eirs-preflight.mjs']);
    git(['commit', '-m', 'follow-up']);
    await mkdir(join(directory, '.jmt'), { recursive: true });
    const capsule = validCapsule();
    capsule.repository.branch = 'feat/test-task';
    capsule.repository.starting_commit = startingCommit;
    await writeFile(join(directory, '.jmt/task-capsule.json'), JSON.stringify(capsule));
    const result = await runPreflight('.jmt/task-capsule.json', directory);
    assert.equal(result.ok, true, result.errors?.join('; '));
    assert.equal(result.branch, 'feat/test-task');
    await mkdir(join(directory, 'app'), { recursive: true });
    await writeFile(join(directory, 'app/unauthorized-change.tsx'), 'not allowed\n');
    const blocked = await runPreflight('.jmt/task-capsule.json', directory);
    assert.equal(blocked.ok, false);
    assert.ok(blocked.errors.some((error) => error.includes('Prohibited path changed')));
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('blocks a worktree whose origin is not the canonical JMT repository', () => {
  const errors = checkRepositoryState(validCapsule(), {
    repositoryFullName: 'someone-else/fork',
    branch: 'feat/jmt-eirs-continuity-mvp',
    head: 'da34ecc404e25a0462570682e95838cbfa4446b7',
    startingCommitIsAncestor: true,
    changedFiles: [],
  });
  assert.ok(errors.some((error) => error.includes('Repository mismatch')));
});

test('blocks a non-prohibited file outside the explicit allowlist', () => {
  const errors = checkRepositoryState(validCapsule(), {
    repositoryFullName: 'hk1911369-eng/jmtacademy',
    branch: 'feat/jmt-eirs-continuity-mvp',
    head: 'da34ecc404e25a0462570682e95838cbfa4446b7',
    startingCommitIsAncestor: true,
    changedFiles: ['README.md'],
  });
  assert.ok(errors.some((error) => error.includes('outside allowed scope')));
});


test('parses only exact GitHub hosts for HTTPS and SSH remotes', () => {
  assert.equal(parseGitHubRepository('https://github.com/hk1911369-eng/jmtacademy.git'), 'hk1911369-eng/jmtacademy');
  assert.equal(parseGitHubRepository('git@github.com:hk1911369-eng/jmtacademy.git'), 'hk1911369-eng/jmtacademy');
  assert.equal(parseGitHubRepository('ssh://git@github.com/hk1911369-eng/jmtacademy.git'), 'hk1911369-eng/jmtacademy');
  assert.equal(parseGitHubRepository('https://evilgithub.com/hk1911369-eng/jmtacademy.git'), '');
  assert.equal(parseGitHubRepository('https://github.com.evil.example/hk1911369-eng/jmtacademy.git'), '');
  assert.equal(parseGitHubRepository('https://github.com/other/repository'), 'other/repository');
});

test('supports zero or more directories in a double-star glob', () => {
  const capsule = validCapsule();
  capsule.scope.allowed_paths = ['docs/**/*.md'];
  capsule.scope.prohibited_paths = [];
  const errors = checkRepositoryState(capsule, {
    repositoryFullName: 'hk1911369-eng/jmtacademy',
    branch: 'feat/jmt-eirs-continuity-mvp',
    head: 'da34ecc404e25a0462570682e95838cbfa4446b7',
    startingCommitIsAncestor: true,
    changedFiles: ['docs/README.md', 'docs/nested/guide.md'],
  });
  assert.deepEqual(errors, []);
});

test('blocks a tracked rename out of a prohibited path', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'jmt-eirs-rename-'));
  const git = (args) => execFileSync('git', args, { cwd: directory, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  try {
    git(['init', '-b', 'feat/test-rename']);
    git(['config', 'user.name', 'JMT EIRS Test']);
    git(['config', 'user.email', 'eirs-test@example.invalid']);
    git(['remote', 'add', 'origin', 'https://github.com/hk1911369-eng/jmtacademy.git']);
    await mkdir(join(directory, 'app'), { recursive: true });
    await mkdir(join(directory, 'scripts'), { recursive: true });
    await writeFile(join(directory, 'README.md'), 'initial\n');
    await writeFile(join(directory, 'app/guarded.tsx'), 'protected\n');
    git(['add', 'README.md', 'app/guarded.tsx']);
    git(['commit', '-m', 'initial']);
    const startingCommit = git(['rev-parse', 'HEAD']);
    git(['mv', 'app/guarded.tsx', 'scripts/renamed.ts']);
    git(['commit', '-m', 'move protected file']);
    await mkdir(join(directory, '.jmt'), { recursive: true });
    const capsule = validCapsule();
    capsule.repository.branch = 'feat/test-rename';
    capsule.repository.starting_commit = startingCommit;
    await writeFile(join(directory, '.jmt/task-capsule.json'), JSON.stringify(capsule));
    const result = await runPreflight('.jmt/task-capsule.json', directory);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.includes('Prohibited path changed: app/guarded.tsx')));
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
