import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRepositoryState, validateCapsule } from '../scripts/jmt-eirs-preflight.mjs';

const validCapsule = () => ({
  version: 1,
  task_id: 'EIRS-001',
  created_at: '2026-12-08T18:00:00.000Z',
  objective: 'Build a safe task continuity preflight.',
  repository: {
    branch: 'feat/jmt-eirs-continuity-mvp',
    starting_commit: 'da34ecc404e25a0462570682e95838cbfa4446b7',
  },
  scope: {
    allowed_paths: ['scripts/jmt-eirs-preflight.mjs', 'tests/jmt-eirs-preflight.test.mjs', 'package.json', '.jmt/**'],
    prohibited_paths: ['supabase/**', '.env*', 'render.yaml'],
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

test('blocks a branch mismatch', () => {
  const errors = checkRepositoryState(validCapsule(), {
    branch: 'main',
    head: 'da34ecc404e25a0462570682e95838cbfa4446b7',
    startingCommitIsAncestor: true,
  });
  assert.ok(errors.some((error) => error.includes('Branch mismatch')));
});

test('blocks stale or rewritten starting commits', () => {
  const errors = checkRepositoryState(validCapsule(), {
    branch: 'feat/jmt-eirs-continuity-mvp',
    head: 'f'.repeat(40),
    startingCommitIsAncestor: false,
  });
  assert.ok(errors.some((error) => error.includes('not an ancestor')));
});

test('blocks detached HEAD and unreadable commit state', () => {
  const errors = checkRepositoryState(validCapsule(), {
    branch: '',
    head: '',
    startingCommitIsAncestor: false,
  });
  assert.ok(errors.some((error) => error.includes('detached HEAD')));
  assert.ok(errors.some((error) => error.includes('HEAD could not be read')));
});
