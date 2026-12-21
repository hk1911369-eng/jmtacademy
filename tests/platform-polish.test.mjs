import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('public pages have route-specific canonical URLs and caching', async () => {
  const layout = await read('app/layout.tsx');
  assert.ok(layout.includes("from 'next/font/google'"));
  assert.ok(layout.includes('DM_Sans('));
  assert.ok(layout.includes('Playfair_Display('));
  assert.ok(layout.includes('Noto_Sans_Bengali('));
  assert.ok(layout.includes("'https://jmtacademy-web.onrender.com'"));
  assert.equal(layout.includes('sanjay-kumar-chemistry-lms.onrender.com'), false);
  assert.equal(layout.includes("alternates: { canonical: '/' }"), false);
  for (const [path,canonical] of [
    ['app/page.tsx',"canonical: '/'"],
    ['app/courses/page.tsx',"canonical: '/courses'"],
    ['app/contact/page.tsx',"canonical: '/contact'"],
    ['app/about/page.tsx',"canonical: '/about'"],
    ['app/help/page.tsx',"canonical: '/help'"],
    ['app/privacy/page.tsx',"canonical: '/privacy'"],
    ['app/terms/page.tsx',"canonical: '/terms'"],
  ]) {
    const page = await read(path);
    assert.ok(page.includes(canonical), path);
  }
  for (const path of ['app/about/page.tsx','app/help/page.tsx','app/privacy/page.tsx','app/terms/page.tsx']) {
    assert.ok((await read(path)).includes('revalidate = 3600'), path);
  }
  for (const path of ['app/apply/page.tsx','app/login/page.tsx','app/register/page.tsx','app/forgot-password/page.tsx','app/reset-password/page.tsx']) {
    assert.ok((await read(path)).includes('index: false'), path);
  }
  const robots = await read('app/robots.ts');
  assert.ok(robots.includes("'/apply'"));
  assert.ok(robots.includes("'/register'"));
  const detail = await read('app/courses/[slug]/page.tsx');
  assert.ok(detail.includes('generateMetadata'));
  assert.ok(detail.includes("'@type':'Course'"));
});

test('public information and catalogue routes share the responsive institutional navigation', async () => {
  for (const path of ['app/about/page.tsx','app/contact/page.tsx','app/help/page.tsx','app/privacy/page.tsx','app/terms/page.tsx','app/courses/page.tsx','app/courses/[slug]/page.tsx']) {
    const page = await read(path);
    assert.ok(page.includes('PublicNavigation'), path);
  }
  const navigation = await read('components/public-navigation.tsx');
  assert.ok(navigation.includes('public-mobile-menu'));
  assert.ok(navigation.includes('aria-label="Main navigation"'));
  assert.equal(navigation.includes('href="/academic"'), false, 'public navigation must not link to the authenticated academic hub');
  assert.ok(navigation.includes('href="/about#approach"'));
  const about = await read('app/about/page.tsx');
  assert.ok(about.includes('id="approach"'));
});

test('portal has a consistent icon set, student bottom navigation and staff menu', async () => {
  const layout = await read('components/portal-layout.tsx');
  const icons = await read('components/portal-icon.tsx');
  const css = await read('app/responsive.css');
  assert.ok(layout.includes('student-bottom-nav'));
  assert.ok(layout.includes('portal-mobile-drawer'));
  assert.ok(layout.includes('PortalIcon'));
  assert.ok(icons.includes('viewBox="0 0 24 24"'));
  assert.ok(css.includes('env(safe-area-inset-bottom)'));
});

test('authenticated workspace navigation localizes role menus and student quick navigation', async () => {
  const layout = await read('components/portal-layout.tsx');
  assert.ok(layout.includes('getPublicCopy'));
  assert.ok(layout.includes('portalLabels'));
  assert.ok(layout.includes("bn: {"));
  assert.ok(layout.includes("labels.group[role][index]"));
  assert.ok(layout.includes("labels.nav[item.key as keyof typeof labels.nav]"));
  assert.ok(layout.includes("locale === 'bn' ? labels.role[role] : title"));
  assert.ok(layout.includes("label:labels.quick[0]"));
  assert.ok(layout.includes('labels.signOut'));
  assert.ok(layout.includes('labels.tagline'));
  for (const label of ['আমার ড্যাশবোর্ড','শিক্ষার্থী কর্মক্ষেত্র','অর্থ ও হিসাব','শিক্ষার্থী ও উপস্থিতি']) assert.ok(layout.includes(label), label);
});

test('student learning dashboard uses the selected locale without replacing learning actions', async () => {
  const dashboard = await read('components/learning-os-dashboard.tsx');
  const student = await read('app/student/page.tsx');
  assert.ok(student.includes('getPublicCopy'));
  assert.ok(student.includes('<LearningOSDashboard locale={locale}'));
  assert.ok(dashboard.includes("type Locale = 'en' | 'bn'"));
  assert.ok(dashboard.includes('const bnCopy'));
  assert.equal((dashboard.match(/'Course'\s*:/g) ?? []).length, 1, 'translation dictionary keys stay unique');
  assert.ok(dashboard.includes("locale === 'bn'"));
  for (const label of ['আজকের ড্যাশবোর্ড','পুনরাবৃত্তির তালিকা','আসন্ন পরীক্ষা','বিষয়ভিত্তিক দক্ষতার মানচিত্র']) assert.ok(dashboard.includes(label), label);
  assert.ok(dashboard.includes('action={completeRevisionTask}'));
  assert.ok(dashboard.includes('action={createStudyGoal}'));
  assert.ok(dashboard.includes('/academic#assignments'));
  assert.ok(dashboard.includes('/learn/'));
});

test('home hero artwork and reassessed global institution palette preserve accessibility', async () => {
  const home = await read('app/page.tsx');
  const art = await read('components/jmt-hero-graphic.tsx');
  const css = await read('app/globals.css');
  const design = await read('app/design-system.css');
  assert.ok(home.includes('JmtHeroGraphic'));
  assert.ok(art.includes('<svg'));
  assert.ok(art.includes('connected academic disciplines'));
  for (const subject of ['SCIENCE','LANGUAGE','MATHS','HUMANITIES']) assert.ok(art.includes(subject), subject);
  assert.ok(css.includes(':focus-visible'));
  assert.ok(css.includes('prefers-reduced-motion'));
  assert.ok(design.includes('--jade: #3f6591'));
  assert.ok(design.includes('--copper: #7a8ca5'));
  assert.ok(design.includes('font-family: var(--font-display)'));
});

test('duplicate profile action and unused payment adapter are removed', async () => {
  const learning = await read('app/actions/learning.ts');
  assert.equal(learning.includes('updateStudentProfile'), false);
  await assert.rejects(read('lib/payments.ts'));
});

test('student learning dashboard exposes an evidence-backed next action before secondary analytics', async () => {
  const dashboard = await read('components/learning-os-dashboard.tsx');
  assert.ok(dashboard.includes('Your next step'));
  assert.ok(dashboard.includes('nextAction'));
  assert.ok(dashboard.includes('revisionTasks'));
  assert.ok(dashboard.includes('upcomingExams'));
  assert.ok(dashboard.includes('upcomingAssignments'));
  assert.ok(dashboard.includes('id="revision-queue"'));
  assert.ok(dashboard.includes('aria-labelledby="learning-next-step-title"'));
});

test('student dashboard opens the selected assessment rather than only the academic index', async () => {
  const dashboard = await read('components/learning-os-dashboard.tsx');
  assert.ok(dashboard.includes("exam.kind === 'Quiz'"));
  assert.ok(dashboard.includes("`/academic?attempt=${exam.id}`"));
  assert.ok(dashboard.includes("`/academic?written=${exam.id}`"));
});

test('student course catalogue groups real course access states into a responsive learning section', async () => {
  const page = await read('app/student/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('student-course-section'));
  assert.ok(page.includes('student-course-heading'));
  assert.ok(page.includes('student-course-card'));
  assert.ok(page.includes('aria-label={student.availableCoursesAndStatus}'));
  const copy = await read('components/public-copy.ts');
  assert.ok(copy.includes("availableCoursesAndStatus: 'Available courses and enrolment status'"));
  assert.ok(copy.includes("availableCoursesAndStatus: 'উপলভ্য কোর্স ও ভর্তির অবস্থা'"));
  assert.ok(styles.includes('.student-course-section .portal-grid'));
  assert.ok(styles.includes('.student-course-card'));
});

test('course learning progress counts only this course published lessons', async () => {
  const page = await read('app/learn/[courseId]/page.tsx');
  assert.ok(page.includes('publishedLessonIds.has(p.lesson_id)'));
  assert.ok(page.includes('const courseProgress = lessons?.length'));
  assert.ok(page.includes('aria-valuenow={courseProgress}'));
  assert.ok(page.includes('course-learning-progress'));
});


test('exam preparation separates the plan builder from accessible revision history', async () => {
  const page = await read('app/student/exam-war-room/page.tsx');
  const copy = await read('components/public-copy.ts');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('aria-labelledby="exam-plan-builder-title"'));
  assert.ok(page.includes('aria-labelledby="exam-plan-history-title"'));
  assert.ok(page.includes('className="exam-plan-summary"'));
  assert.ok(page.includes('aria-label={exam.scheduledTasks}'));
  assert.ok(page.includes('data-status={task.status}'));
  assert.ok(page.includes('target.status===\'active\''));
  assert.ok(page.includes('profile?.role!==\'student\''));
  assert.ok(page.includes('exam.paidCourseRequired'));
  assert.ok(copy.includes('An active paid course is required'));
  assert.ok(styles.includes('.exam-plan-builder'));
  assert.ok(styles.includes('.exam-plan-task-list'));
  assert.ok(styles.includes('@media (max-width:560px)'));
});


test('student exam preparation localizes its interface while preserving student-only access and plan actions', async () => {
  const page = await read('app/student/exam-war-room/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes('getPublicCopy'));
  assert.ok(page.includes('const { locale, exam } = await getPublicCopy()'));
  assert.ok(page.includes('exam.'));
  assert.ok(page.includes("if(!user)redirect('/login')"));
  assert.ok(page.includes("profile?.role!=='student'"));
  assert.ok(page.includes('action={createExamWarRoomTarget}') || page.includes('action={createExamWarRoomTarget'));
  assert.ok(page.includes('action={cancelExamWarRoomTarget}') || page.includes('action={cancelExamWarRoomTarget'));
  assert.ok(copy.includes('exam:'));
  for (const label of ['পরীক্ষার প্রস্তুতি','পুনরাবৃত্তির পরিকল্পনা তৈরি করুন','কোনো সক্রিয় পেইড কোর্স নেই']) assert.ok(copy.includes(label), label);
});

test('verified payment receipt presents an accessible responsive record without changing access rules', async () => {
  const page = await read('app/student/receipt/[id]/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes("if (!user) redirect('/login')"));
  assert.ok(page.includes("payment.status !== 'approved'"));
  assert.ok(page.includes("actor?.role !== 'admin'"));
  assert.ok(page.includes('aria-labelledby="receipt-title"'));
  assert.ok(page.includes('aria-labelledby="receipt-details-title"'));
  assert.ok(page.includes('Transaction ID'));
  assert.ok(page.includes('getPublicCopy'));
  assert.ok(page.includes('পেমেন্টের বিবরণ'));
  assert.ok(page.includes('money(Number(payment.amount_bdt), locale)'));
  assert.ok(page.includes('<PrintButton locale={locale}/>'));
  assert.ok(page.includes('PrintButton'));
  assert.ok(page.includes('receipt-note'));
  assert.ok(styles.includes('.receipt-grid'));
  assert.ok(styles.includes('@media (max-width:620px)'));
  assert.ok(styles.includes('@media print'));
});
 
test('virtual labs and payment receipts provide Bengali and English interface copy', async () => {
  const labsPage = await read('app/labs/page.tsx');
  const studio = await read('components/virtual-lab-studio.tsx');
  const receipt = await read('app/student/receipt/[id]/page.tsx');
  const print = await read('components/print-button.tsx');
  assert.ok(labsPage.includes('getPublicCopy'));
  assert.ok(studio.includes('locale: Locale'));
  assert.ok(studio.includes('পদার্থবিজ্ঞান'));
  assert.ok(receipt.includes('getPublicCopy'));
  assert.ok(receipt.includes('পেমেন্টের বিবরণ'));
  assert.ok(print.includes('locale'));
});

test('lesson learning provides an accessible course outline linked to real lesson sections', async () => {
  const page = await read('app/learn/[courseId]/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('aria-labelledby="course-outline-title"'));
  assert.ok(page.includes('className="lesson-outline"'));
  assert.ok(page.includes("href={'#lesson-' + l.id}"));
  assert.ok(page.includes('done.has(l.id) ? learning.completed : learning.notCompleted'));
  assert.ok(styles.includes('.lesson-outline'));
  assert.ok(styles.includes('@media(max-width:700px)'));
});
 
test('lesson classroom gives the existing player, resources and discussion a clear responsive hierarchy', async () => {
  const page = await read('app/learn/[courseId]/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('jmt-video-player'));
  assert.ok(page.includes('className="lesson-materials"'));
  assert.ok(page.includes('className="lesson-actions"'));
  assert.ok(page.includes('className="lesson-discussion"'));
  assert.ok(page.includes('className="reaction-row"'));
  assert.ok(page.includes('className="discussion-form"'));
  assert.ok(styles.includes('.jmt-video-player'));
  assert.ok(styles.includes('.lesson-materials'));
  assert.ok(styles.includes('.lesson-discussion'));
  assert.ok(styles.includes('.reaction-row'));
  assert.ok(styles.includes('.discussion-form'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
});

test('student profile and operational sections use a responsive, scoped dashboard hierarchy', async () => {
  const page = await read('app/student/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('student-dashboard-content'));
  assert.ok(page.includes('student-profile-form'));
  assert.ok(page.includes('action={updateStudentDetails}'));
  assert.ok(page.includes('id="attendance"'));