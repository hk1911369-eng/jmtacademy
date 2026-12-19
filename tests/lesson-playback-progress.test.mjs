import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('playback checkpoint storage is isolated from lesson completion and has strict client grants', async () => {
  const migration = await readFile(new URL('../supabase/migrations/20261114185830_secure_lesson_playback_resume_checkpoints.sql', import.meta.url), 'utf8');
  assert.ok(migration.includes('CREATE TABLE public.lesson_playback_progress'));
  assert.ok(migration.includes('CREATE SCHEMA IF NOT EXISTS private'));
  assert.ok(migration.includes('CREATE OR REPLACE FUNCTION private.save_lesson_playback_checkpoint'));
  assert.ok(migration.includes('CREATE OR REPLACE FUNCTION public.save_lesson_playback_checkpoint'));
  assert.ok(migration.includes('SECURITY INVOKER'));
  assert.ok(migration.includes('ALTER TABLE public.lesson_playback_progress ENABLE ROW LEVEL SECURITY'));
  assert.ok(migration.includes('REVOKE ALL ON TABLE public.lesson_playback_progress FROM PUBLIC, anon, authenticated'));
  assert.ok(migration.includes('GRANT SELECT ON TABLE public.lesson_playback_progress TO authenticated'));
  assert.doesNotMatch(migration, /GRANT\s+(?:INSERT|UPDATE|DELETE)[^;]*lesson_playback_progress/i);
  assert.ok(migration.includes('student_id = (SELECT auth.uid())'));
  assert.ok(migration.includes("p.role::text = 'student'"));
  assert.ok(migration.includes('p.is_active IS TRUE'));
});

test('database checkpoint RPC revalidates lesson, student role, payment and Bangladesh billing entitlement', async () => {
  const migration = await readFile(new URL('../supabase/migrations/20261114185830_secure_lesson_playback_resume_checkpoints.sql', import.meta.url), 'utf8');
  assert.ok(migration.includes('public.save_lesson_playback_checkpoint'));
  assert.ok(migration.includes('SECURITY DEFINER'));
  assert.ok(migration.includes('SET search_path = pg_catalog, public, pg_temp'));
  assert.ok(migration.includes("p.role::text = 'student'"));
  assert.ok(migration.includes('p.is_active IS TRUE'));
  assert.ok(migration.includes('l.is_published IS TRUE'));
  assert.ok(migration.includes("e.status = 'active'"));
  assert.ok(migration.includes('e.admission_fee_paid IS TRUE'));
  assert.ok(migration.includes('e.paid_through >= v_period_end'));
  assert.ok(migration.includes('p_position_seconds BETWEEN 0 AND 86400') || migration.includes('p_position_seconds < 0'));
  assert.ok(migration.includes('REVOKE ALL ON FUNCTION private.save_lesson_playback_checkpoint(uuid, integer, integer)'));
  assert.ok(migration.includes('REVOKE ALL ON FUNCTION public.save_lesson_playback_checkpoint(uuid, integer, integer)'));
  assert.ok(migration.includes('GRANT EXECUTE ON FUNCTION public.save_lesson_playback_checkpoint(uuid, integer, integer)\n  TO authenticated'));
  assert.ok(migration.includes('updated_at <= now() - interval \'2 seconds\''));
  assert.ok(migration.includes('RETURNS boolean'));
  assert.ok(migration.includes('RETURN COALESCE(v_saved, false)'));
  const courseGuard = await readFile(new URL('../supabase/migrations/20261114190505_require_published_unarchived_course_for_playback_resume.sql', import.meta.url), 'utf8');
  assert.ok(courseGuard.includes('JOIN public.courses c ON c.id = l.course_id'));
  assert.ok(courseGuard.includes('c.is_published IS TRUE'));
  assert.ok(courseGuard.includes('c.archived_at IS NULL'));
  assert.ok(courseGuard.includes('DROP POLICY IF EXISTS "students read own entitled lesson playback progress"'));
});

test('verified lesson completion clears its playback checkpoint without changing completion evidence', async () => {
  const migration = await readFile(new URL('../supabase/migrations/20261114185830_secure_lesson_playback_resume_checkpoints.sql', import.meta.url), 'utf8');
  assert.ok(migration.includes('CREATE OR REPLACE FUNCTION private.clear_completed_lesson_playback_checkpoint()'));
  assert.ok(migration.includes('DELETE FROM public.lesson_playback_progress'));
  assert.ok(migration.includes('AFTER INSERT OR UPDATE OF completed ON public.lesson_progress'));
  assert.ok(migration.includes('WHEN (NEW.completed IS TRUE)'));
  assert.ok(migration.includes('REVOKE ALL ON FUNCTION private.clear_completed_lesson_playback_checkpoint()'));
});

test('server action validates untrusted checkpoint values and writes only through the guarded RPC', async () => {
  const action = await readFile(new URL('../app/actions/learning.ts', import.meta.url), 'utf8');
  assert.ok(action.includes('export async function saveLessonPlaybackCheckpoint'));
  assert.ok(action.includes('supabase.auth.getUser()'));
  assert.ok(action.includes("rpc('save_lesson_playback_checkpoint'"));
  assert.ok(action.includes('Number.isFinite(positionSeconds)'));
  assert.ok(action.includes('positionSeconds > 86400'));
  assert.ok(action.includes('durationSeconds < 1 || durationSeconds > 86400'));
  assert.ok(action.includes('const safeDuration = durationSeconds === null ? null : Math.floor(durationSeconds)'));
  assert.ok(action.includes('p_lesson_id: lessonId'));
  assert.ok(action.includes('p_position_seconds: safePosition'));
  assert.ok(action.includes('deferred: !error && data === false'));
});

test('final checkpoint route is same-origin, authenticated and delegates authorization to the database', async () => {
  const route = await readFile(new URL('../app/api/learning/playback-checkpoint/route.ts', import.meta.url), 'utf8');
  assert.ok(route.includes('request.headers.get(\'origin\')'));
  assert.ok(route.includes('originHost.toLowerCase() !== host.toLowerCase()'));
  assert.ok(route.includes('supabase.auth.getUser()'));
  assert.ok(route.includes("rpc('save_lesson_playback_checkpoint'"));
  assert.ok(route.includes('Cache-Control'));
  assert.ok(route.includes('status: 429'));
  assert.ok(route.includes("'Retry-After': '2'"));
});

test('lesson player restores only after metadata, saves periodically and on pause/seek, and does not autoplay', async () => {
  const player = await readFile(new URL('../components/lesson-video-player.tsx', import.meta.url), 'utf8');
  assert.ok(player.includes("'use client'"));
  assert.ok(player.includes('onLoadedMetadata={restorePosition}'));
  assert.ok(player.includes('video.currentTime = position'));
  assert.ok(player.includes('onTimeUpdate'));
  assert.ok(player.includes('difference < 15'));
  assert.ok(player.includes('now - lastAttemptAt.current < 10000'));
  assert.ok(player.includes('pendingCheckpoint.current = checkpoint'));
  assert.ok(player.includes('await new Promise(resolve => window.setTimeout(resolve, 2100))'));
  assert.ok(player.includes('Flush one newer pause/seek point captured while the previous request was pending'));
  assert.ok(player.includes("typeof navigator.sendBeacon === 'function'"));
  assert.ok(player.includes('onPause='));
  assert.ok(player.includes('onSeeked='));
  assert.ok(player.includes("document.addEventListener('visibilitychange'"));
  assert.ok(player.includes('navigator.sendBeacon'));
  assert.ok(player.includes('preload="metadata"'));
  assert.ok(player.includes('playsInline'));
  assert.ok(player.includes('controls'));
  assert.doesNotMatch(player, /autoPlay|localStorage|sessionStorage/);
  assert.ok(player.includes('Progress could not be saved yet'));
});

test('learning page reads only the signed-in student checkpoint and does not resume completed lessons', async () => {
  const page = await readFile(new URL('../app/learn/[courseId]/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes("from('lesson_playback_progress')"));
  assert.ok(page.includes(".in('lesson_id', lessonIds)"));
  assert.ok(page.includes(".eq('student_id', user.id)"));
  assert.ok(page.includes("profile?.role === 'student'"));
  assert.ok(page.includes('const playbackProgressAvailable = !playbackProgressResult.error'));
  assert.ok(page.includes('initialPositionSeconds={!progressAvailable || !playbackProgressAvailable || done.has(l.id) ? 0'));
  assert.ok(page.includes('completed={done.has(l.id)}'));
  assert.ok(page.includes("enabled={profile?.role === 'student' && progressAvailable && playbackProgressAvailable}"));
  assert.ok(page.includes('!playbackProgressAvailable && <p className="form-error" role="status">'));
  assert.ok(page.includes('!progressAvailable && <p className=\"form-error\" role=\"status\">'));
  assert.ok(page.includes('progressAvailable && !done.has(l.id) && <form action={markLessonComplete}>'));
  assert.ok(page.includes('<LessonVideoPlayer'));
});

test('Student Today offers the latest saved lesson only from current paid published courses', async () => {
  const page = await readFile(new URL('../app/student/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes("from('lesson_playback_progress')"));
  assert.ok(page.includes('eligibleCourseIds'));
  assert.ok(page.includes(".eq('is_published', true)"));
  assert.ok(page.includes(".eq('completed', true)"));
  assert.ok(page.includes('Number(row.position_seconds) < Number(row.duration_seconds) - 5'));
  assert.ok(page.includes('continueLesson={continueLesson}'));
  assert.ok(page.includes('error: playbackError'));
  assert.ok(page.includes("if (playbackError)"));
  assert.ok(page.includes("learningDataIssues.add('continueLesson')"));
  assert.ok(page.includes('error: completedPlaybackError'));
  assert.ok(page.includes('if (completedPlaybackError)'));
  const dashboard = await readFile(new URL('../components/learning-os-dashboard.tsx', import.meta.url), 'utf8');
  assert.ok(dashboard.includes('learning-os-continue-card'));
  assert.ok(dashboard.includes('Resume lesson'));
});

test('course completion progress is scoped to published lessons and fails closed when the progress query fails', async () => {
  const page = await readFile(new URL('../app/learn/[courseId]/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes("from('lesson_progress').select('lesson_id')"));
  assert.ok(page.includes(".eq('student_id', user.id).eq('completed', true).in('lesson_id', lessonIds)"));
  assert.ok(page.includes('const progressAvailable = !progressResult.error'));
  assert.ok(page.includes("progressAvailable ? done.size : '—'"));
  assert.ok(page.includes("progressAvailable ? (lessons?.length ? Math.round(done.size / lessons.length * 100) : 0) + '%' : '—'"));
  assert.ok(page.includes('Progress unavailable'));
  assert.ok(page.includes("enabled={profile?.role === 'student' && progressAvailable && playbackProgressAvailable}"));
});


test('learning page distinguishes failed lesson, resource and discussion reads from true empty states', async () => {
  const page = await readFile(new URL('../app/learn/[courseId]/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes('error: lessonsError'));
  assert.ok(page.includes('const lessonsAvailable = !lessonsError'));
  assert.ok(page.includes('const progressAvailable = !progressResult.error && lessonsAvailable'));
  assert.ok(page.includes("lessonsAvailable ? lessons?.length ?? 0 : '—'"));
  assert.ok(page.includes('Published lessons could not be loaded'));
  assert.ok(page.includes('lessonsAvailable && (!search || resourcesAvailable) && !filteredLessons.length'));
  assert.ok(page.includes('error: resourcesError'));
  assert.ok(page.includes('const resourcesAvailable = !resourcesError && lessonsAvailable'));
  assert.ok(page.includes('Class files could not be loaded'));
  assert.ok(page.includes('error: discussionsError'));
  assert.ok(page.includes('const discussionsAvailable = !discussionsError && lessonsAvailable'));
  assert.ok(page.includes('Lesson questions could not be loaded'));
  assert.ok(page.includes('!discussionsAvailable'));
  assert.ok(page.includes('No comments yet'));
});


test('learning page does not convert failed account, course or enrollment reads into false access decisions', async () => {
  const page = await readFile(new URL('../app/learn/[courseId]/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes('error: profileError'));
  assert.ok(page.includes('error: courseError'));
  assert.ok(page.includes('error: enrollmentError'));
  assert.ok(page.includes('Your account role could not be verified'));
  assert.ok(page.includes('Course information could not be loaded'));
  assert.ok(page.includes('Course access could not be verified'));
  assert.ok(page.indexOf('if (courseError)') < page.indexOf('if (!course) notFound()'));
  assert.ok(page.indexOf('if (enrollmentError && !isStaff)') < page.indexOf("if (!isStaff && enrollment?.status !== 'active')"));
  assert.ok(page.includes('(!search || resourcesAvailable)'));
});


test('Student Today does not infer empty courses or zero active enrolments from failed source reads', async () => {
  const page = await readFile(new URL('../app/student/page.tsx', import.meta.url), 'utf8');
  const dashboard = await readFile(new URL('../components/learning-os-dashboard.tsx', import.meta.url), 'utf8');
  const availability = await readFile(new URL('../lib/learning-dashboard-availability.mjs', import.meta.url), 'utf8');
  assert.ok(page.includes('const { data: courses, error: coursesError } = courseResult'));
  assert.ok(page.includes('enrollmentDataError = fallback.error'));
  assert.ok(page.includes("if (enrollmentDataUnavailable) learningDataIssues.add('enrollments')"));
  assert.ok(page.includes("if (coursesDataUnavailable) learningDataIssues.add('courses')"));
  assert.ok(page.includes("activeCount === null ? '—' : activeCount"));
  assert.ok(page.includes('(enrollmentDataUnavailable ? 1 : 0)'));
  assert.ok(page.includes('Enrollment information could not be loaded'));
  assert.ok(page.includes('Course information could not be loaded'));
  assert.ok(dashboard.includes("availability.hasIssue('enrollments')"));
  assert.ok(availability.includes("'enrollments'"));
});

test('course page preserves chapter, bookmark, author-role and reaction read failures', async () => {
  const page = await readFile(new URL('../app/learn/[courseId]/page.tsx', import.meta.url), 'utf8');
  assert.ok(page.includes('error: chaptersError'));
  assert.ok(page.includes('error: bookmarksError'));
  assert.ok(page.includes('error: authorProfilesError'));
  assert.ok(page.includes('error: reactionsError'));
  assert.ok(page.includes('const bookmarksAvailable = !bookmarksError && lessonsAvailable'));
  assert.ok(page.includes('Chapter labels could not be loaded'));
  assert.ok(page.includes('Saved lesson status could not be loaded'));
  assert.ok(page.includes('Author roles could not be verified'));
  assert.ok(page.includes('Reactions could not be loaded'));
  assert.ok(page.includes('{bookmarksAvailable && <form action={toggleLessonBookmark}>'));
  assert.ok(page.includes('{reactionsAvailable && <div className="reaction-row">'));
});

test('bookmark and reaction mutations fail closed when existing state cannot be read', async () => {
  const actions = await readFile(new URL('../app/actions/learning.ts', import.meta.url), 'utf8');
  assert.equal((actions.match(/if \(existingError\) redirect/g) ?? []).length, 2);
  assert.ok(actions.includes("?reaction_error=1#discussion-"));
  assert.ok(actions.includes("?bookmark_error=1#lesson-"));
});
