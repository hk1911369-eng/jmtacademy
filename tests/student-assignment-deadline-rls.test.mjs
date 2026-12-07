import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('assignment rows are readable by students only when published and actively enrolled', async () => {
  const migration = await read('supabase/migrations/0011_academic_operations.sql');

  assert.match(migration, /alter table public\.assignments enable row level security/i);
  assert.match(
    migration,
    /create policy "assignments scoped read" on public\.assignments for select to authenticated using \([\s\S]*?published[\s\S]*?enrollments[\s\S]*?student_id\s*=\s*auth\.uid\(\)[\s\S]*?status\s*=\s*'active'/i,
  );
});

test('students have no assignment update or delete policy; management is limited to admins and assigned teaching staff', async () => {
  const migration = await read('supabase/migrations/0011_academic_operations.sql');
  const policy = migration.match(
    /create policy "assigned staff manage assignments" on public\.assignments for all[\s\S]*?with check\([\s\S]*?\);/i,
  );

  assert.ok(policy, 'expected the assignment management policy');
  assert.match(policy[0], /public\.current_role\(\)\s*=\s*'admin'/i);
  assert.match(policy[0], /public\.current_role\(\)::text\s+in\s*\('teacher','staff'\)/i);
  assert.match(policy[0], /public\.course_assignments[\s\S]*?teacher_id\s*=\s*auth\.uid\(\)/i);
  assert.doesNotMatch(
    migration,
    /create policy[^;]*on public\.assignments\s+for\s+(?:update|delete)/i,
    'no student-specific UPDATE or DELETE policy may grant assignment mutation',
  );
});

test('Student Today assignment submission actions never mutate the authoritative assignment row', async () => {
  const actions = await read('app/actions/academic.ts');
  const submitStart = actions.indexOf('export async function submitAssignment(');
  const gradeStart = actions.indexOf('export async function gradeAssignment(');
  assert.notEqual(submitStart, -1, 'student submission action must exist');
  assert.ok(gradeStart > submitStart, 'expected grading action after submission action');

  const submitAction = actions.slice(submitStart, gradeStart);
  assert.match(submitAction, /from\('assignment_submissions'\)\.upsert\(/);
  assert.doesNotMatch(submitAction, /from\('assignments'\)\s*\.\s*(?:update|delete)\(/);
  assert.doesNotMatch(submitAction, /due_at\s*:/);
});
