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
  assert.ok(page.includes('id="announcements"'));
  assert.ok(page.includes('id="payments"'));
  assert.ok(styles.includes('.student-dashboard-content > .student-profile-form'));
  assert.ok(styles.includes('.student-dashboard-content > .table-scroll'));
  assert.ok(styles.includes('@media (max-width: 700px)'));
});


test('academic centre presents existing class, assignment and assessment workflows in a responsive accessible hierarchy', async () => {
  const page = await read('app/academic/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('className="portal-content academic-hub"'));
  assert.ok(page.includes('action={createLiveClass}'));
  assert.ok(page.includes('action={createAssignment}'));
  assert.ok(page.includes('action={submitAssignment}'));
  assert.ok(page.includes('action={gradeAssignment}'));
  assert.ok(page.includes('action={createQuiz}'));
  assert.ok(page.includes('action={submitQuiz}'));
  assert.ok(page.includes('action={submitWrittenExam}'));
  assert.ok(page.includes('action={gradeWrittenExam}'));
  assert.ok(page.includes("if(!user) redirect('/login')"));
  assert.ok(page.includes("!['student','admin','teacher','staff'].includes(profile.role)"));
  assert.ok(page.includes('role="alert" className="form-error"'));
  assert.ok(page.includes('role="status" className="form-success"'));
  assert.ok(styles.includes('.academic-hub > #notifications'));
  assert.ok(styles.includes('.academic-hub > .auth-form.portal-card'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
});


test('teacher studio gives existing course and lesson authoring workflows a responsive hierarchy', async () => {
  const page = await read('app/teacher/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('className="portal-content teacher-studio"'));
  assert.ok(page.includes("profile?.role!=='teacher'&&profile?.role!=='staff'&&profile?.role!=='admin'"));
  assert.ok(page.includes('action={saveChapter}'));
  assert.ok(page.includes('action={saveLesson}'));
  assert.ok(page.includes('<LessonResourceUpload'));
  assert.ok(page.includes('role="status" className="form-success"'));
  assert.ok(page.includes('role="alert" className="form-error"'));
  assert.ok(styles.includes('.teacher-studio > .auth-form.portal-card'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
});


test('admin dashboard uses an operational hierarchy and retains privileged workflow actions', async () => {
  const page = await read('app/admin/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('className="portal-content admin-dashboard"'));
  assert.ok(page.includes("profile?.role !== 'admin'"));
  assert.ok(page.includes('action={updatePaymentSettings}'));
  assert.ok(page.includes('<PaymentReviewForm'));
  assert.ok(page.includes('action={assignTeacher}'));
  assert.ok(page.includes('action={publishAnnouncement}'));
  assert.ok(page.includes('action={setCoursePublication}'));
  assert.ok(page.includes('role="status" className="form-success"'));
  assert.ok(page.includes('role="alert" className="form-error"'));
  assert.ok(styles.includes('.admin-dashboard > .portal-stats'));
  assert.ok(styles.includes('.admin-dashboard .review-grid'));
  assert.ok(styles.includes('@media (max-width: 760px)'));
});


test('administrative applications and finance pages retain guarded review and ledger workflows', async () => {
  const applications = await read('app/admin/applications/page.tsx');
  const finance = await read('app/admin/finance/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(applications.includes('className="portal-content applications-review"'));
  assert.ok(applications.includes("me?.role!=='admin'"));
  assert.ok(applications.includes('action={reviewCourseApplication}'));
  assert.ok(applications.includes('role="status" className="form-success"'));
  assert.ok(finance.includes('className="portal-content finance-centre"'));
  assert.ok(finance.includes("actor?.role !== 'admin'"));
  assert.ok(finance.includes('action={saveFinanceEntry}'));
  assert.ok(finance.includes('t.verifiedWalletLedger'));
  assert.ok(styles.includes('.applications-review > .portal-grid'));
  assert.ok(styles.includes('.finance-centre > .portal-stats'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
});

test('admin dashboard and payment review use bilingual copy without changing privileged actions', async () => {
  const page = await read('app/admin/page.tsx');
  const review = await read('components/payment-review-form.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, admin } = await getPublicCopy()'));
  assert.ok(page.includes('const t = admin.dashboard'));
  for (const key of [
    'title','kicker','heading','courseStudioLink','curriculumLink','applicationsLink','studentsLink',
    'studentExportLink','welcome','paymentVerificationWarning','reviewSuccess','reviewError',
    'paymentSettingsSaved','paymentSettingsError','studentsMetric','pendingMetric','enrollmentsMetric',
    'coursesMetric','auditHeading','noAudit','time','actor','action','record','details','system',
    'courseAction','auditNote','paymentReviewHeading','noPendingPayments','admissionFirstMonth',
    'monthlyTuition','courseFallback','student','transactionId','learningFormat',
    'feeBreakdown','courseFee','admissionFee','historicFeeRecord','billingMonth','senderMobile',
    'ending','notSupplied','amount','paymentProof','viewPrivateScreenshot','notAttachedLegacy','submitted',
    'paymentSettingsHeading','paymentSettingsNote','receivingMobile','acceptManualPayments',
    'saveProviderSettings','teacherAssignmentsHeading','teacherAssignmentSaved','teacherAssignmentError',
    'programmeFormats','livePrice','recordedPrice','offlinePrice','assignedTeacherCount',
    'assignTeacherLabel','selectTeacher','assignTeacher','announcementHeading','announcementSaved',
    'announcementError','announcementTitle','announcementMessage','publishNow','saveAnnouncement',
    'published','draft','courseConfigHeading','publicationSaved','courseSettingError',
    'admissionMonthlyFee','publishCourse','savePublication','approvalAtomicNote'
  ]) {
    assert.ok(page.includes(`t.${key}`), `admin dashboard must use t.${key}`);
    assert.ok(copy.includes(`${key}:`), `admin dashboard copy must define ${key}`);
  }
  for (const key of ['adminNote','rejectionPlaceholder','approveConfirm','rejectConfirm','approveAndActivate','reject']) {
    assert.ok(review.includes(`copy.${key}`), `payment review must use copy.${key}`);
    assert.ok(copy.includes(`${key}:`), `payment review copy must define ${key}`);
  }
  assert.ok(page.includes("profile?.role !== 'admin'"));
  for (const action of ['updatePaymentSettings','assignTeacher','publishAnnouncement','setCoursePublication']) assert.ok(page.includes(action));
  for (const table of ['profiles','manual_payment_submissions','private_payment_settings','course_assignments','notices','audit_logs']) assert.ok(page.includes(`from('${table}')`));
  assert.ok(page.includes("storage.from('payment-proofs').createSignedUrls"));
  assert.ok(page.includes("eq('status', 'pending_review')"));
  assert.ok(page.includes('target="_blank" rel="noopener noreferrer"'));
  assert.ok(page.includes('copy={t.paymentReview}'));
});
test('admin finance centre uses bilingual copy without changing ledger semantics', async () => {
  const page = await read('app/admin/finance/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, admin } = await getPublicCopy()'));
  assert.ok(page.includes('const t = admin.finance'));
  for (const key of [
    'title','kicker','intro','backDashboard','saved','invalidEntry','saveError','reportMonth','viewReport',
    'reportDescription','verifiedWalletIncome','cashBankIncome','recordedExpenses','netCashflow',
    'approvedWalletPayments','recordedRefunds','paymentsAwaitingReview','studentsNotPaidThrough',
    'recordCashBankExpenseRefund','automaticWalletNote','entryType','expense','cashIncome','refund',
    'category','categoryPlaceholder','description','descriptionPlaceholder','amount','paymentMethod',
    'cash','bankTransfer','bkash','nagad','rocket','other','entryDate','reference','referencePlaceholder',
    'relatedCourse','notLinkedCourse','relatedStudent','notLinkedStudent','ledgerAppendOnly','saveEntry',
    'courseNetCollections','noCourseIncome','entries','netCollections','cashBankLedger','noLedgerEntries',
    'date','type','method','course','student','verifiedWalletLedger','noVerifiedWalletIncome',
    'verifiedDate','studentId','paymentType','learningFormat','wallet','transaction','admissionFirstMonth',
    'monthlyTuition','legacy','liveRecorded','recordedOnly','offline','netCashflowExplanation',
    'exportFinance','exportStudents','archivedUnknownCourse'
  ]) {
    assert.ok(page.includes(`t.${key}`), `finance page must use t.${key}`);
    assert.ok(copy.includes(`${key}:`), `admin finance copy must define ${key}`);
  }
  assert.ok(page.includes("actor?.role !== 'admin'"));
  assert.ok(page.includes('action={saveFinanceEntry}'));
  assert.ok(page.includes("from('manual_payment_submissions')"));
  assert.ok(page.includes("from('finance_entries')"));
  assert.ok(page.includes("eq('status', 'approved')"));
  assert.ok(page.includes('const netCashflow = totalIncome + cashIncome - refunds - expenses'));
  assert.ok(page.includes('/api/admin/finance-export?month='));
  assert.ok(page.includes('/api/admin/student-export'));
  assert.ok(page.includes('type="month"'));
});
test('admin academy settings uses bilingual copy while preserving profile validation fields', async () => {
  const page = await read('app/admin/settings/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { admin } = await getPublicCopy()'));
  assert.ok(page.includes('const t = admin.settings'));
  for (const key of [
    'title','kicker','intro','backDashboard','saved','invalidEntry','saveError','academyName','tagline',
    'officialPhone','whatsappPhone','officialEmail','facebookPage','fullAddress','mapsLink','supportHours',
    'phonePlaceholder','emailPlaceholder','facebookPlaceholder','addressPlaceholder','mapsPlaceholder',
    'hoursPlaceholder','publishingNote','saveProfile'
  ]) {
    assert.ok(page.includes(`t.${key}`), `settings page must use t.${key}`);
    assert.ok(copy.includes(`${key}:`), `academy settings copy must define ${key}`);
  }
  assert.ok(page.includes("actor?.role!=='admin'"));
  assert.ok(page.includes('action={saveAcademyProfile}'));
  for (const field of ['academy_name','tagline','contact_phone','whatsapp_phone','contact_email','facebook_url','physical_address','google_maps_url','support_hours']) {
    assert.ok(page.includes(`name="${field}"`), `settings field ${field} must remain`);
  }
});
test('academy settings and student records retain their existing guarded actions', async () => {
  const settings = await read('app/admin/settings/page.tsx');
  const students = await read('app/students/manage/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(settings.includes('className="portal-content academy-settings-page"'));
  assert.ok(settings.includes("actor?.role!=='admin'"));
  assert.ok(settings.includes('action={saveAcademyProfile}'));
  assert.ok(students.includes('className="portal-content student-records"'));
  assert.ok(students.includes('action={markStudentAttendance}'));
  assert.ok(students.includes('action={createStudentFollowup}'));
  assert.ok(students.includes('action={updateStudentFollowupStatus}'));
  assert.ok(students.includes('action={setStudentAccountActive}'));
  assert.ok(students.includes('action={updateAccountRole}'));
  assert.ok(styles.includes('.student-records .payment-instructions'));
  assert.ok(styles.includes('.academy-settings-page > .auth-form'));
});


test('teacher learning insights separate evidence signals and retain guarded revision interventions', async () => {
  const page = await read('app/teacher/learning/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('className="portal-content teacher-learning-insights"'));
  assert.ok(page.includes("if (!['admin','teacher','staff'].includes(role)) redirect('/portal')"));
  assert.ok(page.includes('assignTeacherRevisionTask'));
  assert.ok(page.includes('Number(item.evidence_count) >= 2'));
  assert.ok(page.includes('role="status" className="form-success"'));
  assert.ok(page.includes('role="alert" className="form-error"'));
  assert.ok(styles.includes('.teacher-learning-insights > .learning-graph-stats'));
  assert.ok(styles.includes('.teacher-learning-insights .teacher-revision-assignment form'));
  assert.ok(styles.includes('@media (max-width: 520px)'));
});


test('public editorial, contact, help and course detail routes use the shared institutional reading system', async () => {
  const about = await read('app/about/page.tsx');
  const contact = await read('app/contact/page.tsx');
  const help = await read('app/help/page.tsx');
  const courses = await read('app/courses/page.tsx');
  const detail = await read('app/courses/[slug]/page.tsx');
  const catalogue = await read('components/course-catalogue.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(about.includes('public-reading-page about-page'));
  assert.ok(about.includes('id="approach"'));
  assert.ok(contact.includes('public-reading-page contact-page'));
  assert.ok(contact.includes('createPublicClient'));
  assert.ok(help.includes('public-reading-page help-page'));
  assert.ok(courses.includes('public-course-catalogue'));
  assert.ok(courses.includes('createPublicClient'));
  assert.ok(detail.includes('public-course-detail'));
  assert.ok(detail.includes('get_public_course_teachers'));
  assert.ok(styles.includes('.public-reading-page > h1'));
  assert.ok(styles.includes('.contact-page > .portal-grid'));
  assert.ok(styles.includes('.public-course-detail > .portal-grid'));
});

test('application and authentication forms keep server actions and accessible feedback', async () => {
  const apply = await read('app/apply/page.tsx');
  const login = await read('app/login/page.tsx');
  const register = await read('app/register/page.tsx');
  assert.ok(apply.includes('action={submitCourseApplication}'));
  assert.ok(apply.includes('className="auth-card application-card application-page"'));
  assert.ok(apply.includes('role="alert" className="form-error"'));
  assert.ok(login.includes('action={signIn}'));
  assert.ok(login.includes('role="alert" className="form-error"'));
  assert.ok(register.includes('action={signUp}'));
  assert.ok(register.includes('role="alert" className="form-error"'));
  assert.ok(register.includes('role="status" className="form-success"'));
});


test('account recovery and status routes retain secure actions with accessible feedback', async () => {
  const forgot = await read('app/forgot-password/page.tsx');
  const reset = await read('app/reset-password/page.tsx');
  const disabled = await read('app/account-disabled/page.tsx');
  const pending = await read('app/account-pending/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(forgot.includes('action={requestPasswordReset}'));
  assert.ok(forgot.includes('role="status" className="form-success"'));
  assert.ok(forgot.includes('role="alert" className="form-error"'));
  assert.ok(reset.includes('action={updatePassword}'));
  assert.ok(reset.includes('role="alert" className="form-error"'));
  assert.ok(disabled.includes('action={signOut}'));
  assert.ok(pending.includes("if (!user) redirect('/login')"));
  assert.ok(pending.includes('action={signOut}'));
  assert.ok(styles.includes('.auth-card.auth-recovery-page'));
  assert.ok(styles.includes('.auth-card.account-status-page'));
});


test('public language switcher preserves the current public route and query context', async () => {
  const navigation = await read('components/public-navigation.tsx');
  assert.ok(navigation.includes("import { LocaleSwitcher } from '@/components/locale-switcher'"));
  assert.ok(navigation.includes('returnTo: string'));
  assert.ok(navigation.includes('<LocaleSwitcher returnTo={returnTo} />'));
  for (const [path,route] of [
    ['app/page.tsx', "'/'"],
    ['app/about/page.tsx', "'/about'"],
    ['app/contact/page.tsx', "'/contact'"],
    ['app/help/page.tsx', "'/help'"],
    ['app/privacy/page.tsx', "'/privacy'"],
    ['app/terms/page.tsx', "'/terms'"],
    ['app/courses/page.tsx', "'/courses'"],
  ]) {
    const page = await read(path);
    assert.ok(page.includes('returnTo=\"' + route.slice(1, -1) + '\"'), path);
  }
  const detail = await read('app/courses/[slug]/page.tsx');
  assert.ok(detail.includes('returnTo={"/courses/" + c.slug}'));
});


test('document language reads the locale cookie even when it is not the first cookie', async () => {
  const language = await read('components/locale-document-language.tsx');
  assert.ok(language.includes("document.cookie.match(/(?:^|;\\s*)jmt_locale=(bn|en)(?:;|$)/)"));
  assert.ok(language.includes("document.documentElement.lang = match?.[1] ?? 'bn'"));
});


test('virtual labs present enrolled-subject experiments in an accessible responsive workspace', async () => {
  const page = await read('app/labs/page.tsx');
  const studio = await read('components/virtual-lab-studio.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(page.includes('className="portal-content virtual-labs-page"'));
  assert.ok(page.includes("if (!user) redirect('/login')"));
  assert.ok(page.includes("profile?.role !== 'student'"));
  assert.ok(page.includes('if (error || !enrollments?.length) redirect'));
  assert.ok(page.includes('<VirtualLabStudio courses={courses ?? []} subjects={subjects} locale={locale} />'));
  assert.ok(page.includes('role="status" className="form-success"'));
  assert.ok(page.includes('role="alert" className="form-error"'));
  assert.ok(studio.includes("copy('Simulation catalogue'"));
  assert.ok(studio.includes('এখনো কোনো উপযুক্ত সিমুলেশন নেই'));
  assert.ok(studio.includes('শেখার মূলনীতি'));
  assert.ok(studio.includes('No matching simulation yet'));
  assert.ok(styles.includes('.virtual-labs-page'));
  assert.ok(styles.includes('.virtual-lab-catalogue'));
  assert.ok(styles.includes('.virtual-lab-workspace'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
});


test('legal information pages use the same readable public editorial layout', async () => {
  const privacy = await read('app/privacy/page.tsx');
  const terms = await read('app/terms/page.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(privacy.includes('public-reading-page legal-page'));
  assert.ok(terms.includes('public-reading-page legal-page'));
  assert.ok(privacy.includes('href="/contact"'));
  assert.ok(terms.includes('href="/courses"'));
  assert.ok(privacy.includes('getPublicCopy'));
  assert.ok(terms.includes('getPublicCopy'));
  assert.ok(privacy.includes('প্ল্যাটফর্মটি একাডেমির সেবা প্রদান'));
  assert.ok(terms.includes('শিক্ষার্থীদের অ্যাকাউন্ট তৈরি করতে হবে'));
  assert.ok(styles.includes('.legal-page > p'));
  assert.ok(styles.includes('.legal-page > h1'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
});

test('institutional interaction layer provides tactile feedback, restrained motion and reduced-motion fallbacks', async () => {
  const styles = await read('app/design-system.css');
  assert.ok(styles.includes('--motion-fast:'));
  assert.ok(styles.includes('--motion-standard:'));
  assert.ok(styles.includes('.btn:active'));
  assert.ok(styles.includes('.portal-nav-link.is-active'));
  assert.ok(styles.includes('.catalogue-card:hover'));
  assert.ok(styles.includes('.virtual-lab-choice.is-active'));
  assert.ok(styles.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(styles.includes('animation-duration: 0.01ms !important'));
  assert.ok(styles.includes('transition-duration: 0.01ms !important'));
});


test('course discovery exposes accessible labels and announces live search result changes', async () => {
  const catalogue = await read('components/course-catalogue.tsx');
  assert.ok(catalogue.includes('aria-label={copy.searchLabel}'));
  assert.ok(catalogue.includes('aria-label={copy.programmeLabel}'));
  assert.ok(catalogue.includes('aria-label={copy.formatLabel}'));
  assert.ok(catalogue.includes('aria-live="polite" aria-atomic="true"'));
});


test('course discovery keeps published courses with no programme label visible', async () => {
  const catalogue = await read('components/course-catalogue.tsx');
  assert.ok(catalogue.includes('const programmeLabel = (course: Course, otherCourses:string)'));
  assert.ok(catalogue.includes('courses.map(course=>programmeLabel(course,copy.otherCourses))'));
  assert.ok(catalogue.includes('programmeLabel(c,copy.otherCourses)===group'));
  assert.ok(catalogue.includes('programmeLabel(rows[0],copy.otherCourses)}</h2>'));
});


test('all account entry, recovery and status routes share one branded identity component', async () => {
  const component = await read('components/auth-brand-mark.tsx');
  assert.ok(component.includes('aria-label="JMT Academy"'));
  assert.ok(component.includes('aria-hidden="true"'));
  for (const path of [
    'app/login/page.tsx',
    'app/register/page.tsx',
    'app/forgot-password/page.tsx',
    'app/reset-password/page.tsx',
    'app/account-pending/page.tsx',
    'app/account-disabled/page.tsx',
  ]) {
    const page = await read(path);
    assert.ok(page.includes("import { AuthBrandMark } from '@/components/auth-brand-mark'"), path);
    assert.ok(page.includes('<AuthBrandMark />'), path);
  }
  const styles = await read('app/design-system.css');
  assert.ok(styles.includes('.auth-card .auth-brand-mark'));
  assert.ok(styles.includes('.auth-card .auth-brand-mark > span'));
  assert.ok(styles.includes('@media (max-width: 520px)'));
});


test('course application shares the institutional account identity without changing its guarded submission', async () => {
  const apply = await read('app/apply/page.tsx');
  const brand = await read('components/auth-brand-mark.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(apply.includes("import { AuthBrandMark } from '@/components/auth-brand-mark'"));
  assert.ok(apply.includes('<AuthBrandMark />'));
  assert.ok(apply.includes('action={submitCourseApplication}'));
  assert.ok(apply.includes('!course?.is_published'));
  assert.ok(apply.includes('!course.delivery_modes?.includes(p.mode)'));
  assert.ok(apply.includes("redirect('/courses')"));
  assert.ok(brand.includes('aria-label="JMT Academy"'));
  assert.ok(styles.includes('.auth-card .auth-brand-mark'));
});


test('public experience renders real Bengali copy from the selected locale, not only a Bengali document lang', async () => {
  const locale = await read('components/public-copy.ts');
  const navigation = await read('components/public-navigation.tsx');
  const home = await read('app/page.tsx');
  const about = await read('app/about/page.tsx');
  const contact = await read('app/contact/page.tsx');
  const help = await read('app/help/page.tsx');
  const courses = await read('app/courses/page.tsx');
  const detail = await read('app/courses/[slug]/page.tsx');
  const catalogue = await read('components/course-catalogue.tsx');
  const styles = await read('app/design-system.css');
  assert.ok(locale.includes("import { cookies } from 'next/headers'"));
  assert.ok(locale.includes("jar.get('jmt_locale')"));
  assert.ok(locale.includes('জেএমটি একাডেমি'));
  assert.ok(navigation.includes('getPublicCopy'));
  assert.ok(navigation.includes('copy.navCourses'));
  for (const page of [home, about, contact, help, courses, detail]) {
    assert.ok(page.includes('getPublicCopy'), 'each public route should localize its own interface copy');
  }
  assert.ok(catalogue.includes('copy.searchLabel'));
  assert.ok(catalogue.includes('copy.noMatches'));
  assert.ok(catalogue.includes('copy.monthlyLive'));
  assert.ok(styles.includes('html[lang="bn"]'));
  assert.ok(styles.includes('line-height'));
  assert.ok(home.includes('c.title'));
  assert.ok(detail.includes('c.title'));
});

test('account and application journeys render bilingual copy without changing server actions or access guards', async () => {
  const routes = [
    ['app/login/page.tsx', 'signIn'],
    ['app/register/page.tsx', 'signUp'],
    ['app/forgot-password/page.tsx', 'requestPasswordReset'],
    ['app/reset-password/page.tsx', 'updatePassword'],
    ['app/account-pending/page.tsx', 'signOut'],
    ['app/account-disabled/page.tsx', 'signOut'],
    ['app/apply/page.tsx', 'submitCourseApplication'],
  ];
  for (const [path, action] of routes) {
    const page = await read(path);
    assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"), path);
    assert.ok(page.includes('const copy = await getPublicCopy()'), path);
    assert.ok(page.includes('copy.auth'), path);
    assert.ok(page.includes(`action={${action}}`) || page.includes(`action={${action}}`), path);
  }
  const pending = await read('app/account-pending/page.tsx');
  assert.ok(pending.includes("if (!user) redirect('/login')"));
  const apply = await read('app/apply/page.tsx');
  assert.ok(apply.includes("if(!user)redirect('/login?next=/courses')"));
  assert.ok(apply.includes('!course?.is_published'));
  assert.ok(apply.includes('!course.delivery_modes?.includes(p.mode)'));
});


test('student profile and payment history use shared bilingual copy without changing student data or payment actions', async () => {
  const page = await read('app/student/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("const { locale, student } = await getPublicCopy()"));
  assert.ok(page.includes('student.profileTitle'));
  assert.ok(page.includes('student.paymentHistory'));
  assert.ok(page.includes('student.saveProfile'));
  assert.ok(page.includes('student.transactionId'));
  assert.ok(copy.includes("profileTitle: 'Student profile'"));
  assert.ok(copy.includes("profileTitle: 'শিক্ষার্থীর প্রোফাইল'"));
  assert.ok(copy.includes("paymentHistory: 'Payment history'"));
  assert.ok(copy.includes("paymentHistory: 'পেমেন্টের ইতিহাস'"));
  assert.ok(page.includes('action={updateStudentDetails}'));
  assert.ok(page.includes('action={submitManualPayment}'));
  assert.ok(page.includes("if (profile?.role !== 'student') redirect('/portal')"));
  assert.ok(page.includes("supabase.from('manual_payment_submissions')"));
  assert.ok(page.includes('name="transaction_id"'));
  assert.ok(page.includes('name="payment_proof"'));
  assert.ok(page.includes("supabase.from('student_attendance')"));
});


test('student course access and payment instructions use shared bilingual copy while preserving real enrolment and payment data', async () => {
  const page = await read('app/student/page.tsx');
  const copy = await read('components/public-copy.ts');
  for (const key of [
    'courseLabel', 'courseEnrolled', 'paymentReview', 'accepted', 'openForApplication',
    'notEnrolled', 'initialPaymentReview', 'tuitionPaidThrough', 'openLessons',
    'monthlyTuitionReview', 'payMonthlyTuition', 'monthlyTuition', 'currentBillingMonth',
    'currentlyUnavailable', 'walletSafety', 'applicationStatus', 'applicationNotSubmitted',
    'academyNote', 'completeAdmissionPayment', 'oneTimeAdmissionFee', 'lessonsActivateAfterPayment',
    'contactToConfirmFee', 'viewApplication', 'viewCourseApply', 'availableFormats',
    'contactAcademy', 'perMonth', 'liveRecorded', 'recordedOnly', 'offline', 'legacy',
    'attached', 'legacyUnavailable', 'viewReceipt', 'statusLabel', 'presentStatus',
    'absentStatus', 'lateStatus', 'excusedStatus'
  ]) {
    assert.ok(page.includes(`student.${key}`), `student page must use student.${key}`);
    assert.ok(copy.includes(`${key}:`), `shared copy must define ${key}`);
  }
  assert.ok(page.includes('latestApplicationByCourse.get(c.id)'));
  assert.ok(page.includes('enrollmentByCourse.get(c.id)'));
  assert.ok(page.includes('pending.has(`${c.id}:initial:${period}`)'));
  assert.ok(page.includes('pending.has(`${c.id}:monthly:${period}`)'));
  assert.ok(page.includes('action={submitManualPayment}'));
  assert.ok(page.includes('href={`/learn/${c.id}`}'));
  assert.ok(page.includes("href={'/courses/'+c.slug}"));
  assert.ok(page.includes("supabase.from('manual_payment_submissions')"));
});


test('academic centre uses bilingual interface copy while preserving student and staff workflows', async () => {
  const page = await read('app/academic/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, academic } = await getPublicCopy()'));
  for (const key of [
    'kicker', 'title', 'intro', 'notifications', 'liveClasses', 'assignments',
    'questionBank', 'writtenExams', 'quizzes', 'results', 'scheduleClass',
    'createAssignment', 'submitAssignment', 'gradeSubmission', 'createQuiz',
    'startQuiz', 'submitQuiz', 'saveQuestion', 'createModelTest',
    'submitWrittenExam', 'saveGradeFeedback', 'unread', 'markRead', 'noNotifications',
    'noClasses', 'noAssignments', 'noQuestions', 'noWrittenExams', 'noQuizzes',
    'due', 'noDeadline', 'yourAnswer', 'attachmentOptional', 'marks', 'feedback',
    'submit', 'published', 'draft', 'score',
    'submitted', 'awaitingMarking', 'result', 'reviewAnswers',
    'course', 'titleLabel', 'instructions', 'dueDate', 'maximumMarks',
    'meetingLink', 'startDateTime', 'endDateTime', 'openAttachment'
  ]) {
    assert.ok(page.includes(`academic.${key}`), `academic page must use academic.${key}`);
    assert.ok(copy.includes(`${key}:`), `shared copy must define ${key}`);
  }
  for (const label of ['একাডেমিক কেন্দ্র','শিক্ষার সময়সূচি, বাড়ির কাজ, অনুশীলনী পরীক্ষা ও ফলাফলের জন্য এক জায়গা।','বিজ্ঞপ্তির ইনবক্স','লাইভ ক্লাস ও সময়সূচি','অ্যাসাইনমেন্ট ও বাড়ির কাজ','লিখিত পরীক্ষা','কুইজ ও মডেল টেস্ট','ফলাফল ও প্রতিক্রিয়া']) assert.ok(copy.includes(label), label);
  for (const key of ['classStatus','classStatusLive','classStatusScheduled','classStatusCompleted','classStatusCancelled','notificationDate','questionPlaceholder','chapterExample','topicExample','submittedLabel','studentReference']) assert.ok(page.includes(`academic.${key}`) || copy.includes(`${key}:`), key);
  const builder = await read('components/written-exam-builder.tsx');
  assert.ok(page.includes('<WrittenExamBuilder courses={courses} copy={academic} locale={locale}/>'));
  assert.ok(builder.includes('createWrittenExam'));
  assert.ok(builder.includes('copy:Record<string,string>'));
  assert.ok(builder.includes("locale==='bn'?'bn-BD':'en-BD'"));
  for (const key of ['examBuilderTitle','course','examTitle','instructions','opensAt','closesAt','questionNumber','questionType','shortAnswer','longAnswer','questionText','optionLabel','correctOption','marks','modelAnswerGuide','removeQuestion','addAnotherQuestion','publishExamImmediately','saveWrittenExam']) { assert.ok(builder.includes(`copy.${key}`), key); assert.match(copy, new RegExp(`${key}:\\s*['\"]`), `shared copy must define ${key}`); }
  assert.ok(builder.includes('name="questions_json"'));
  assert.ok(builder.includes("action={createWrittenExam}") || builder.includes('action={createWrittenExam}'));
  assert.ok(page.includes("if(!profile||!['student','admin','teacher','staff'].includes(profile.role)) redirect('/portal')"));
  for (const action of ['createLiveClass','createAssignment','submitAssignment','gradeAssignment','createQuiz','startQuiz','submitQuiz','createBankQuestion','createQuizFromBank','submitWrittenExam','gradeWrittenExam','markNotificationRead']) assert.ok(page.includes(`action={${action}}`) || page.includes(action), action);
  for (const table of ['live_classes','assignments','quizzes','quiz_attempts','assignment_submissions','notifications','question_bank','written_exams','written_exam_submissions']) assert.ok(page.includes(`supabase.from('${table}')`), table);
});


test('teacher course studio uses bilingual copy while preserving assigned-course editing boundaries', async () => {
  const page = await read('app/teacher/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, teacher } = await getPublicCopy()'));
  for (const key of [
    'kicker','staffWorkspace','adminTeachingView','teacherWorkspace','title','studentManagementLink',
    'signedInAs','onlyAssignedCourses','lessonSaved','lessonSaveError','checkCourseAssignment',
    'chapterSaved','chapterSaveError','assignedCourses','noAssignedCourses','askAdmin','lessons',
    'courseChapters','chapterTitle','description','publishChapter','addChapter','chapterPublished',
    'createLesson','teacherMaterialOnly','videoNotDrm','course','chapterOptional','selectAssignedCourse',
    'noChapter','lessonTitle','shortDescription','lessonText','lessonContentPlaceholder','videoUrlOptional',
    'publishLessonImmediately','saveLesson','existingLessons','noLessons','published','draft',
    'completions','updateLesson','staffCannotChangePayments'
  ]) {
    assert.ok(page.includes(`teacher.${key}`), `teacher page must use teacher.${key}`);
    assert.match(copy, new RegExp(`${key}:\\s*['"]`), `shared copy must define ${key}`);
  }
  for (const label of ['শিক্ষক কর্মক্ষেত্র','নির্ধারিত কোর্সসমূহ','কোর্সের অধ্যায়','নতুন পাঠ তৈরি করুন','বিদ্যমান পাঠসমূহ','প্রকাশিত','খসড়া']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if(profile?.role!=='teacher'&&profile?.role!=='staff'&&profile?.role!=='admin') redirect('/portal')"));
  assert.ok(page.includes('saveChapter'));
  assert.ok(page.includes('saveLesson'));
  assert.ok(page.includes('LessonResourceUpload'));
  assert.ok(page.includes('copy={teacher} locale={locale}'));
  const uploader = await read('components/lesson-resource-upload.tsx');
  assert.ok(uploader.includes('copy: ResourceUploadCopy'));
  assert.ok(uploader.includes("locale==='bn'?'bn-BD':'en-BD'"));
  for (const key of ['uploadTitle','uploadDescription','chooseFile','captionOptional','captionPlaceholder','studentDownloadPermission','uploadButton','uploading','chooseFileFirst','unsupportedFile','maxFileSize','uploadInProgress','uploadFailedPrefix','attachFailed','fileAdded']) assert.ok(uploader.includes(`copy.${key}`), key);
  assert.ok(uploader.includes('allowed.has(file.type)'));
  assert.ok(uploader.includes('file.size > 100 * 1024 * 1024'));
  assert.ok(uploader.includes("storage.from('lesson-materials').upload"));
  assert.ok(uploader.includes("from('lesson_resources').insert"));

  assert.ok(page.includes("supabase.from('course_assignments')"));
  assert.ok(page.includes("supabase.from('lessons')"));
  assert.ok(page.includes("supabase.from('chapters')"));
  assert.ok(page.includes("supabase.from('lesson_progress')"));
  assert.ok(page.includes("teacher.staffCannotChangePayments"));
  assert.ok(copy.includes("cannot approve payments"));
  assert.ok(copy.includes("পেমেন্ট অনুমোদন"));
});



test('admin application review uses bilingual copy while preserving review permissions and data', async () => {
  const page = await read('app/admin/applications/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, admin } = await getPublicCopy()'));
  assert.ok(page.includes('const t = admin.applications'));
  for (const key of [
    'kicker','title','intro','backDashboard','saved','error','empty','status','submitted',
    'reviewing','accepted','rejected','phone','studentAccount','guardian','college','location',
    'studentNote','submittedAt','adminNote','saveReview','courseFallback','liveRecorded',
    'recordedOnly','offline','applicationStatus'
  ]) {
    assert.ok(page.includes(`t.${key}`), `admin applications page must use t.${key}`);
    assert.ok(copy.includes(`${key}:`), `shared admin copy must define ${key}`);
  }
  for (const label of ['আবেদন পর্যালোচনা','কোর্সের আবেদন','শিক্ষার্থীর অ্যাকাউন্ট','অভিভাবক','পর্যালোচনা সংরক্ষণ করুন']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if(me?.role!=='admin')redirect('/portal')"));
  assert.ok(page.includes('action={reviewCourseApplication}'));
  assert.ok(page.includes("db.from('course_applications')"));
  assert.ok(page.includes("db.from('profiles')"));
  assert.ok(page.includes("db.from('courses')"));
  assert.ok(page.includes('toLocaleString(locale'));
});

test('teacher learning insights use bilingual copy without widening assigned-student evidence access', async () => {
  const page = await read('app/teacher/learning/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, teacher } = await getPublicCopy()'));
  assert.ok(page.includes('const learning = teacher.learning'));
  for (const key of [
    'title','kicker','intro','studentRecords','revisionAssigned','revisionAssignError',
    'assignedCourses','activeLearners','revisionTasksDue','lowMasterySignals','topicHeatmap',
    'heatmapDescription','heatmapEmpty','averageMastery','learnersTracked','belowFifty',
    'dataLoadError','noActiveLearners','noActiveLearnersDescription','courseFallback',
    'studentFallback','studentCodeFallback','activeGoals','revisionDue','weakConcepts',
    'repeatedErrors','studyTargets','revisionOverdue','conceptsNeedingSupport','revisionAlreadyPending',
    'assignTargetedRevision','reviewDate','priority','urgent','high','normal','low','optional',
    'assignRevision','repeatedMistakePatterns','noInterventionSignal','privacyNote',
    'learningConceptFallback','subjectFallback','evidence','goalLessonCompletions'
  ]) {
    assert.ok(page.includes(`learning.${key}`), `teacher learning page must use learning.${key}`);
  }
  for (const label of ['শিক্ষার্থীর শেখার বিশ্লেষণ','শ্রেণির বিষয়ভিত্তিক দক্ষতার মানচিত্র','সক্রিয় শিক্ষার্থী','পুনরাবৃত্তির কাজ বাকি','সহায়তা প্রয়োজন এমন ধারণা','লক্ষ্যভিত্তিক পুনরাবৃত্তি নির্ধারণ করুন','শিক্ষার্থীর ব্যক্তিগত পছন্দ']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if (!user) redirect('/login')"));
  assert.ok(page.includes("if (!['admin','teacher','staff'].includes(role)) redirect('/portal')"));
  assert.ok(page.includes('fetchAllPages'));
  assert.ok(page.includes("rpc('get_assigned_student_enrollments'"));
  assert.ok(page.includes('assignTeacherRevisionTask'));
  for (const table of ['enrollments','profiles','learner_study_goals','learner_concept_mastery','revision_tasks','learner_mistake_memory','course_subjects']) assert.ok(page.includes(`db.from('${table}')`), table);
  assert.ok(page.includes("row.status === 'active' && courseIds.includes(row.course_id)"));
});


test('admin curriculum graph uses bilingual copy while preserving subject and concept safeguards', async () => {
  const page = await read('app/admin/learning/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, adminLearning } = await getPublicCopy()'));
  for (const key of [
    'title','kicker','intro','courseStudio','subjectError','conceptError','parentError','prerequisiteError',
    'prerequisiteSubjectError','lessonMapError','lessonSubjectError','cycleError','genericError',
    'subjectSaved','conceptSaved','prerequisiteSaved','lessonMapSaved','genericSaved',
    'subjects','concepts','prerequisiteLinks','lessonConnections','addSubject','subjectExamples',
    'subjectName','description','saveSubject','addConcept','conceptIntro','addSubjectFirst','subject',
    'conceptTitle','parentConceptOptional','topLevelConcept','curriculumLevel','primary','secondary',
    'higherSecondary','university','general','examTracks','examTracksPlaceholder','estimatedStudyTime',
    'sortOrder','publishConcept','createConcept','connectPrerequisites','prerequisiteIntro','needTwoConcepts',
    'conceptToLearn','prerequisite','addPrerequisite','mapLessonToConcept','mappingIntro','mappingPrereq',
    'lesson','concept','relevanceWeight','connectLesson','lessonsAvailable','across','activeCourses',
    'connectionsSaved','subjectCatalogue','noSubjects','createFirstSubject','conceptFallback','minutes',
    'published','draft'
  ]) {
    assert.ok(page.includes(`adminLearning.${key}`), `admin curriculum page must use adminLearning.${key}`);
    assert.match(copy, new RegExp(`${key}:\\s*['"]`), `shared copy must define ${key}`);
  }
  for (const label of ['বিষয় ও ধারণার মানচিত্র','নতুন বিষয় যোগ করুন','নতুন ধারণা যোগ করুন','পূর্বশর্তের ধারণা যুক্ত করুন','পাঠের সঙ্গে ধারণা যুক্ত করুন','বিষয় তালিকা']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if (profile?.role !== 'admin') redirect('/portal')"));
  assert.ok(page.includes('gradeBandLabel(concept.grade_band)'));
  for (const action of ['saveAcademicSubject','saveLearningConcept','saveConceptPrerequisite','mapLessonToConcept']) assert.ok(page.includes(action), action);
  for (const table of ['academic_subjects','learning_concepts','concept_prerequisites','courses','lessons','lesson_concepts']) assert.ok(page.includes(`db.from('${table}')`), table);
});



test('student records workspace uses bilingual copy while preserving role and financial boundaries', async () => {
  const page = await read('app/students/manage/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, studentManagement: t } = await getPublicCopy()'));
  for (const key of [
    'kickerAdmin','kickerStaff','title','heading','intro','followupSaved','attendanceSaved','roleSaved',
    'accountSaved','error','searchLabel','searchPlaceholder','searchButton','enterSearch','noMatches',
    'studentFallback','student','teacher','staff','active','inactive','notSupplied','courseFallback','paid','rejected',
    'recordedAsPaid','admissionPayment','monthlyPayment','enrolledCourses','learningConceptFallback','learningSignalsNote',
    'enrollmentActive','enrollmentPending','enrollmentCompleted','enrollmentCancelled','followupStatus','reason',
    'studentProfile','idPending','accountType','accountStatus','admitted','notRecorded','collegeNotAdded',
    'studentMobile','guardian','guardianMobile','location','birthGender','bloodGroup','emergencyContact',
    'accountCreated','coursesAndPaymentCalendar','noEnrollment','admissionFeePaid','notRecordedAsPaid',
    'paidThrough','noMonthlyPayment','pendingReview','due','months','month','payment','amount','submitted',
    'currentTuitionDue','contactOffice','admissionPaymentRequests','type','attendanceRecent','noAttendance',
    'date','status','note','learningIntelligence','last7Days','recordedActivities','revisionTasksDue',
    'conceptsWithEvidence','weakConcepts','noEvidence','mastery','evidenceItems','repeatedMistakes',
    'noMistakes','occurrences','course','followupHistory','noFollowups','guardianCalled',
    'yes','no','updateStatus','open','inProgress','resolved','accountAccess','activeCanSignIn',
    'inactiveBlocked','deactivate','reactivate','accountRoleManagement','role','saveRole','markAttendance',
    'attendanceDate','present','absent','late','excused','saveAttendance','optionalNote','addConcern',
    'homeworkNotCompleted','attendanceIssue','academicPerformance','illness','discipline','guardianCall',
    'other','priority','low','normal','high','urgent','details','detailsPlaceholder','guardianWasCalled',
    'callResult','callResultPlaceholder','followupDate','showNoteToStudent','saveFollowup','financialPrivacyNote'
  ]) {
    assert.ok(page.includes(`t.${key}`), `student records page must use t.${key}`);
    assert.ok(copy.includes(`${key}:`), `shared student management copy must define ${key}`);
  }
  for (const label of ['শিক্ষার্থীর তথ্য ও অনুসন্ধান','শিক্ষার্থীর প্রোফাইল','কোর্স ও মাসিক পেমেন্ট ক্যালেন্ডার','উপস্থিতি','শেখার বিশ্লেষণ','শিক্ষক ও কর্মীদের ফলো-আপের ইতিহাস','শিক্ষার্থীর ব্যক্তিগত তথ্য']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if (!['admin','teacher','staff'].includes(role)) redirect('/portal')"));
  assert.ok(page.includes("rpc('get_assigned_student_enrollments'"));
  assert.ok(page.includes("rpc('get_student_payment_calendar'"));
  assert.ok(page.includes("role === 'admin'"));
  for (const action of ['createStudentFollowup','markStudentAttendance','updateStudentFollowupStatus','updateAccountRole','setStudentAccountActive']) assert.ok(page.includes(action), action);
  for (const table of ['profiles','enrollments','student_attendance','student_followups','learning_events','learner_concept_mastery','learner_mistake_memory','revision_tasks']) assert.ok(page.includes(`from('${table}')`), table);
  assert.ok(page.includes("storage.from('student-avatars').createSignedUrl"));
  assert.ok(page.includes('t.financialPrivacyNote'));
  assert.ok(page.includes("const formatDate = (value: string | null | undefined) =>"));
  for (const field of ['student.admission_date','student.date_of_birth','a.attendance_date','enrollment.paid_through']) {
    assert.ok(page.includes(`formatDate(${field})`), `${field} must use the selected locale's date format`);
  }
  assert.ok(page.includes('student-record-search'));
  assert.ok(page.includes('aria-label={t.searchLabel}'));
  assert.ok(page.includes('genderMale') && page.includes('genderFemale') && page.includes('genderOther') && page.includes('genderPreferNotToSay'));
  const styles = await read('app/design-system.css');
  assert.ok(styles.includes('.student-records .student-record-search'));
  assert.ok(styles.includes('@media (max-width: 680px)'));
  assert.ok(styles.includes('grid-template-columns: minmax(0,1fr)'));
  assert.ok(copy.includes('Private student records are restricted by database policies'));
});

test('admin course studio uses bilingual copy while preserving course, price and teacher assignment actions', async () => {
  const page = await read('app/admin/courses/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes("import { getPublicCopy } from '@/components/public-copy'"));
  assert.ok(page.includes('const { locale, admin } = await getPublicCopy()'));
  assert.ok(page.includes('const t = admin.courses'));
  for (const key of [
    'title','kicker','intro','backDashboard','archiveSaved','created','updated','error','notFound',
    'createTitle','editTitle','courseName','programme','capacity','subjects','description','coverPhoto',
    'currentCover','viewCurrentImage','replaceCover','teachingMethod','schedule','availableFormats',
    'liveRecorded','recordedOnly','offline','liveMonthlyPrice','recordedMonthlyPrice','offlineMonthlyPrice',
    'admissionFee','publicationAndEnrolment','showPublic','acceptEnrolments','teacherTeam','chooseMultiple',
    'noTeachers','addTeacherAccounts','saveChanges','createCourse','cancelEditing','existingCourses',
    'teachers','noneAssigned','published','draft','enrolmentOpen','closed','editCourse','viewPublicPage',
    'archiveCourse','archivedCourses','archived','archivedDate','historyPreserved','restoreCourse',
    'editingPreservesUrl','priceHistoryNote'
  ]) {
    assert.ok(page.includes(`t.${key}`), `admin course studio must use t.${key}`);
    assert.ok(copy.includes(`${key}:`), `shared admin course copy must define ${key}`);
  }
  for (const label of ['কোর্স স্টুডিও','কোর্সের নাম','প্রোগ্রাম / ব্যাচ','উপলভ্য মাধ্যম','শিক্ষক দল','আর্কাইভ করা কোর্স','কোর্স পুনরুদ্ধার করুন']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if(me?.role!=='admin')redirect('/portal')"));
  assert.ok(page.includes('saveAcademyCourse'));
  assert.ok(page.includes('setCourseArchived'));
  for (const field of ['live_price_bdt','recorded_price_bdt','offline_price_bdt','admission_fee_bdt','teacher_ids','cover_image','is_published','enrollment_open']) assert.ok(page.includes(`name="${field}"`), field);
  for (const table of ['courses','profiles','course_assignments']) assert.ok(page.includes(`db.from('${table}')`), table);
  assert.ok(page.includes('archivedCourses'));
  assert.ok(page.includes("toLocaleDateString(locale"));
});


test('course learning workspace uses bilingual interface copy without changing lesson access or actions', async () => {
  const page = await read('app/learn/[courseId]/page.tsx');
  const copy = await read('components/public-copy.ts');
  assert.ok(page.includes('getPublicCopy'));
  assert.ok(page.includes('const { locale, learning } = await getPublicCopy()'));
  assert.ok(page.includes('learning.'));
  for (const label of ['YOUR PROGRESS','Learning at your pace','Course outline','Class videos, slides and files','Class discussion & questions']) assert.ok(copy.includes(label), label);
  for (const label of ['আপনার অগ্রগতি','নিজের গতিতে শিখুন','কোর্সের পাঠ্যসূচি','ক্লাসের ভিডিও, স্লাইড ও ফাইল','ক্লাস আলোচনা ও প্রশ্ন']) assert.ok(copy.includes(label), label);
  assert.ok(page.includes("if (!user) redirect('/login')"));
  assert.ok(page.includes("if (!isStaff && enrollment?.status !== 'active')"));
  assert.ok(page.includes('markLessonComplete'));
  assert.ok(page.includes('toggleLessonBookmark'));
  assert.ok(page.includes('postLessonDiscussion'));
  assert.ok(page.includes('toggleLessonReaction'));
  assert.ok(page.includes('pinLessonDiscussion'));
  assert.ok(page.includes("supabase.from('lesson_progress')"));
  assert.ok(page.includes("supabase.from('lesson_discussions')"));
  assert.ok(page.includes('LessonResourceAccess'));
});