import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('student deactivation is reversible, audited and enforced at database level', async () => {
  const migration = await read('supabase/migrations/0047_course_archive_student_deactivation.sql');
  const middleware = await read('lib/supabase/middleware.ts');
  const disabled = await read('app/account-disabled/page.tsx');
  const publicCopy = await read('components/public-copy.ts');
  const management = await read('app/students/manage/page.tsx');
  assert.ok(migration.includes('is_active boolean not null default true'));
  assert.ok(migration.includes('p_student_id'));
  assert.ok(migration.includes('student_account_deactivated'));
  assert.ok(migration.includes('student_account_reactivated'));
  assert.ok(migration.includes('active accounts only'));
  assert.ok(migration.includes('as restrictive for all to authenticated'));
  assert.ok(migration.includes('p.is_active is true'));
  assert.ok(middleware.includes("select('is_active')"));
  assert.ok(middleware.includes('if (error)'));
  assert.ok(middleware.includes('status: 503'));
  assert.ok(middleware.includes('profile?.is_active !== true'));
  assert.ok(middleware.includes('/account-disabled'));
  assert.ok(disabled.includes('t.disabledIntro'));
  assert.ok(publicCopy.includes('Your enrolment, payment and academic history have not been deleted'));
  assert.ok(publicCopy.includes('আপনার ভর্তি, পেমেন্ট ও শিক্ষাগত ইতিহাস মুছে ফেলা হয়নি'));
  assert.ok(management.includes('setStudentAccountActive'));
  assert.ok(management.includes('t.reactivate'));
  assert.ok(publicCopy.includes('reactivate: "Reactivate student account"'));
});

test('course archive hides and disables new enrolment without deleting records', async () => {
  const migration = await read('supabase/migrations/0047_course_archive_student_deactivation.sql');
  const action = await read('app/actions/course-studio.ts');
  const page = await read('app/admin/courses/page.tsx');
  assert.ok(migration.includes('set_course_archived'));
  assert.ok(migration.includes("is_published = case when p_archived then false"));
  assert.ok(migration.includes("enrollment_open = case when p_archived then false"));
  assert.ok(migration.includes('course_archived'));
  assert.ok(migration.includes('course_restored'));
  assert.ok(action.includes("rpc('set_course_archived'"));
  assert.ok(page.includes('archivedCourses'));
  assert.ok(page.includes('t.restoreCourse'));
  assert.ok(page.includes('t.archiveCourse'));
  const copy = await read('components/public-copy.ts');
  assert.ok(copy.includes('restoreCourse: "Restore course"'));
  assert.ok(copy.includes('restoreCourse: "কোর্স পুনরুদ্ধার করুন"'));
  assert.ok(copy.includes('archiveCourse: "Archive course"'));
  assert.ok(copy.includes('archiveCourse: "কোর্স আর্কাইভ করুন"'));
  const archiveAction = action.slice(action.indexOf('export async function setCourseArchived'));
  assert.ok(archiveAction.includes("rpc('set_course_archived'"));
  assert.equal(archiveAction.includes(".delete()"), false);
});
