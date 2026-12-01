# JMT Academy — Market Intelligence & Best-in-Class Benchmark Audit
## Tranche 01: Bangladesh EdTech landscape and the Learning Experience OS
**Research date:** 1 December 2026 (Asia/Dhaka)  
**Repository baseline:** `hk1911369-eng/jmtacademy`, default branch `main`, latest verified commit `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`  
**Research branch:** `research/jmt-market-intelligence-2026-12-01`  
**Status:** evidence-backed market scan and first priority benchmark; not a final product specification, not an owner-approved design, and not implementation evidence.

---

## 1. Why this audit exists

The owner has rejected the recent design directions as below the JMT standard. The immediate correction is methodological: stop producing screens from intuition and stop treating page count, polish, or self-assigned scores as evidence of quality.

JMT's permanent rule is benchmark-before-build. For every feature, identify the strongest product for that exact user job, inspect real product behavior and credible evidence, understand trade-offs and complaints, define a measurable JMT advantage, and only then design or implement.

This report starts a market-wide map across JMT's product pillars and performs a deeper first benchmark of **Priority 1: JMT Learning Experience OS**, especially the Student Today / Academic Command Centre. It deliberately does not claim to have completed every feature-level teardown. The next tranches must go deeper by feature and user task.

### Research method and evidence labels

- **First-party product evidence:** current official product pages, help documentation, technical documentation or release notes. This verifies what the vendor says the product supports; it does not independently prove learning impact or reliability.
- **Independent research:** peer-reviewed research, randomized trials, meta-analyses or independent institutional evaluation. Study populations and limitations must remain attached to any finding.
- **User-friction signal:** app-store reviews, public forum threads or user discussions. These reveal possible failure modes, not representative prevalence.
- **JMT source evidence:** actual source code, repository history, pull requests and verified test results. A draft PR is not main or production.
- **Unverified hypothesis:** a plausible opportunity requiring direct hands-on product testing or user research before it becomes a conclusion.

No competitor is declared universally “the best.” Different products lead at different jobs. A single total score would hide those differences and reward feature count over outcome quality.

---

## 2. Executive findings

1. **The local market is already more feature-rich than our earlier design assumptions allowed for.** ACS publicly advertises live/recorded classes, downloadable video, chapter-wise exams, labs, a scientific calculator, community and focus mode. 10 Minute School advertises live classes, recordings, question banks, model tests, 24/7 doubt solving, offline downloads and parent counselling. Shikho's recent app release notes describe priority subjects, course progress, a redesigned routine, Continue Watching and Focus Hub. These are first-party claims and release-note statements; each needs hands-on verification before being treated as proven product quality.

2. **The clearest JMT opportunity is not “more features.” It is coherent learning orchestration.** A student should not have to stitch together a course catalogue, live-class calendar, missed-class archive, lesson player, planner, practice, revision, teacher feedback and exam preparation manually. JMT should connect these around the student's actual cohort, syllabus version, schedule, entitlement and learning evidence.

3. **Khan Academy's 2026 Reimagined Learning Queue is a strong direct benchmark for the next-action problem.** It combines Daily, Weekly and Unit Missions, due-date ordering, path/list views, overdue work and mastery progress. JMT should learn from this but extend beyond teacher-assigned tasks into the student's complete academy life: scheduled classes, private tuition, self-study, revision, assessments, labs and missed-class recovery.

4. **MyStudyLife is a strong planner benchmark, not a learning platform replacement.** It handles rotating/block timetables, tasks, exams, reminders and cross-device sync. Its published free plan is limited to five active tasks, and its Family Connect feature is currently iOS-only. JMT can connect scheduling to actual course/lesson/practice data rather than asking students to re-enter it.

5. **Offline capability is not a checkbox.** Moodle documents useful offline access, but also describes limits: external YouTube content is not downloaded, some activities do not work offline, quizzes have configuration constraints, and synchronization behavior depends on the device/app being open. JMT must define exact offline promises, data freshness, sync conflict behavior and entitlement checks.

6. **Local app reviews expose real continuity risks.** Public reviews mention playback failures, app session loss, hard-to-find classes, unclear course access duration, network errors, missing search and unwanted sales/notification behavior. These are anecdotal and not representative, but they point directly to failure modes JMT must test.

7. **AI access is not the same as AI learning.** A 2026 two-year randomized study of Khanmigo in 18 Tennessee middle schools found modest math gains from assignment to the Khan Academy/Khanmigo condition, similar to Khan Academy practice without AI; usage was infrequent. Other 2026 randomized research finds human support can raise AI-platform engagement without necessarily improving achievement. JMT's AI Teacher must be embedded in the learning task, measure independent transfer, and include teacher escalation—not simply add a chatbot.

8. **No credible, independently validated Bangladesh HSC product was identified that can reliably predict exact future board questions.** JMT's Predictor should be benchmarked against transparent forecasting, assessment and educational-measurement methods, not against marketing claims of “common questions.” The existing leakage-safe, chronological back-testing rules remain essential.

9. **Our current main-branch Student experience still has a hierarchy problem.** The current dashboard includes useful learning data, but the student route combines academic, profile, enrolment, payment, attendance, notices and learning sections. The Learning OS component begins with summary information and lists rather than one dominant, explainable next action. The Student Today work in PRs #66–#68 is still draft/open, not main or production.

10. **No new visual design should be produced until the first benchmark tranche has been accepted as the product basis.** The immediate output is a verified benchmark record and measurable acceptance criteria, not another Canva/Figma page set.

---

## 3. Bangladesh competitive landscape

### 3.1 ACS / Apar's Classroom

**First-party product evidence observed**
- The official ACS site presents academic HSC/SSC, admission and career courses, including HSC 2027 and HSC 2028 subject-specific programmes.
- The catalogue distinguishes online and offline courses and presents chapter-wise online exams with configurable subject/chapter/question counts, repeat attempts, immediate results and progress comparison.
- The current public page advertises live classes, downloadable recorded videos, lab simulations, a scientific calculator, Class Snap, Focus Mode and community features. It also describes online/offline availability and subject coverage.
- The ACS Google Play listing states the app was updated on 18 November 2026. The public site and app listing are dynamic and must be rechecked during each feature-specific benchmark.

**Strengths to study directly**
- Cohort-aware HSC catalogues and subject-specific cycles.
- Large teacher-led academic course ecosystem.
- Live plus recorded delivery and physical/offline offerings.
- Chapter-selectable exam creation and repeat practice.
- Integration of learning utilities (labs, calculator, community, focus mode) in the product narrative.

**User-friction signals**
- A 2026 app review praises teaching/video quality but says course access requires several clicks.
- Another 2026 review asks for clearer information about when classes start and how long course access lasts.
- A further review asks for interactive note annotation.
- A November 2026 review reports network issues after an update that blocked access to courses and lecture slides.

These are individual public reviews, not representative evidence. They identify concrete tasks for hands-on testing: find a specific class, verify access expiry, annotate notes, and recover from network failure.

**JMT response**
- Do not copy ACS's UI or branding.
- Benchmark its course taxonomy, cycle structure, offline/online packaging, exam builder, lab/tool integration and community.
- JMT should make access rights and course timelines explicit before purchase, provide one-step resume/search, support personal annotation where rights permit, and make learning continuity resilient to network failure.

Sources:
- https://app.aparsclassroom.bd/
- https://play.google.com/store/apps/details?id=com.asgshop.acs

### 3.2 10 Minute School

**First-party product evidence observed**
- Current HSC 2027/2028 programme pages cover multiple subject groups and batches.
- The public site describes weekly live classes, recorded classes for missed sessions, homework, weekly tests, unlimited MCQ practice, question banks, model tests and TenTen 24-hour doubt solving.
- The site also advertises offline downloads for recorded classes and class notes.
- Offline-centre messaging includes one-to-one parent counselling about student progress, strengths and areas for improvement.
- A specific HSC course page describes live classes, recorded classes, marked lecture slides, teacher-arranged sheets, daily MCQ exams, in-class polls, a doubt section, leaderboard and Facebook community.

**Strengths to study directly**
- Structured course delivery and regular teacher-led cadence.
- A broad combination of live instruction, recordings, quizzes, tests and doubt support.
- Parent counselling as a human support channel.
- Clear packaging of course inclusions and subject bundles.

**User-friction signals**
- A June 2026 review reports recorded classes failing to start.
- A July 2026 review says screenshot restrictions on recordings make study-note capture inconvenient.
- A September 2026 review reports logout after switching apps briefly, layout/navigation movement and constrained screen rotation.
- Other reviews mention update/storage burden and earlier navigation/scroll instability.

These are public individual reports. They do not establish failure rates, but they make playback recovery, background/foreground session continuity, device rotation, storage controls and legitimate note-taking important test cases.

**JMT response**
- Protect independent self-study time; don't assume more live classes automatically mean better learning.
- Make recordings searchable, resumable, speed/quality adjustable and recoverable after app switching or network interruption.
- Provide course access dates and downloadable resource policies clearly.
- Make teacher support and doubt escalation contextual to the exact lesson/question.

Sources:
- https://10minuteschool.com/en/
- https://10minuteschool.com/en/hsc/login/
- https://10minuteschool.com/en/product/hsc-2026-online-batch-english/
- https://play.google.com/store/apps/details?id=com.a10minuteschool.tenminuteschool

### 3.3 Shikho

**First-party product evidence observed**
- The current app listing identifies Shikho as an SSC/HSC/admission learning app and links to its AI product.
- The latest indexed release notes describe Priority Subjects, course progress by chapter, a redesigned routine showing live classes/exams, an Explore tab, Continue Watching and a Focus Hub that recommends what to study next.
- HSC course pages list multiple cohort/programme offerings and a separate AI learning module.

**Strengths to study directly**
- Student home personalization by priority subject.
- Course progress represented as completed and remaining chapters.
- A routine that surfaces today's live classes and exams.
- A visible Continue Watching action.
- A Focus Hub that attempts to convert course progress into a next study action.

**User-friction signals**
- October/November 2026 reviews request a search bar to find a particular class without scrolling through dates.
- Other reviews describe repeated sales calls, unwanted messages/notifications, customer-support problems or technical glitches.
- The review sample is self-selected and should not be generalized to all users.

**JMT response**
- Search must span course, subject, chapter, lesson, teacher, resource and class date.
- Marketing/contact preferences must be explicit, revocable and separate from academic reminders.
- Focus recommendations must explain their basis and protect student autonomy.
- The student should be able to find a lesson by topic, not only by scrolling a calendar or chronological class list.

Sources:
- https://play.google.com/store/apps/details?id=tech.shikho.android
- https://shikho.com/courses/hsc

### 3.4 Local market synthesis

Local competitors already combine many of the functions JMT wants. A feature checklist alone will not differentiate JMT.

| Job | Local evidence | What JMT must improve |
|---|---|---|
| Choose a cohort/course | ACS, 10MS and Shikho publish cohort and subject catalogues | Connect cohort → syllabus version → course cycles → lessons → assessments → revision |
| Attend and catch up | Live and recorded classes are common; downloads are advertised | Searchable, resumable catch-up with explicit access/expiry and robust interruption recovery |
| Practise | MCQ banks, chapter tests, model exams and repeat attempts are advertised | Curriculum-mapped practice with explanations, mistake memory, teacher review and evidence-based mastery |
| Get help | TenTen, Shikho AI and teacher doubt sections are advertised | Contextual help tied to the exact problem/lesson, hints-first teaching and escalation |
| Plan study | Shikho routine/Focus Hub and 10MS weekly cadence exist | Integrate school/college, private tuition, JMT classes, exams, self-study capacity and recovery planning |
| Use academic tools | ACS advertises labs/calculator/community/focus mode | Verify scientific correctness, accessibility, mobile performance and links to syllabus/assessment |
| Involve guardians | 10MS advertises parent counselling | Give guardians consent-aware, factual, useful progress summaries without exposing private student work |

**Unverified hypothesis:** the local products may still feel like separate course-delivery features rather than one student-controlled, evidence-backed learning operating system. This must be tested through actual student task walkthroughs across at least two competitors before we state it as a market-wide fact.

---

## 4. International best-in-class reference map

| JMT product pillar | Strong reference(s) for the exact job | Verified strength / useful lesson | Trade-off or boundary | JMT opportunity |
|---|---|---|---|---|
| Learning Experience OS | Khan Academy Reimagined; MyStudyLife; Moodle Mobile | Daily/weekly/unit learning queue, mastery progression, timetable/task/exam planning, mobile/offline course access | Khan Academy queue is centred on teacher-assigned work; MyStudyLife is a planner rather than a course LMS; Moodle offline behavior is conditional | Unify academic plan, classes, lessons, missed work, practice, revision and real learning evidence |
| AI Teacher | Khanmigo; research-based tutoring designs | Hints-first coaching, structured student learning history, latency and independent next-item correctness as product metrics | AI usage and learning gains are not guaranteed by access; independent trials show modest/mixed results | Bilingual, syllabus-grounded tutor embedded in a lesson/practice flow, with teacher escalation and transfer tests |
| Exam Question Predictor | Official exam corpora; educational measurement and time-series validation methods | Provenance, syllabus versioning, temporal holdouts, leakage prevention, calibrated uncertainty | No validated direct competitor for exact Bangladesh board-paper prediction found | Revision-priority forecasting with back-tests and no “common question guarantee” |
| Personal Academic Planner | MyStudyLife; Khan Academy missions | Rotating timetables, tasks, exams, reminders, daily/weekly work ordering | Planner data can become manual-entry burden; free-plan limits exist | Generate plans from actual JMT/college schedules and student availability; protect self-study and rest |
| Virtual Lab Network | PhET; GeoGebra; Labster as a commercial reference | Inquiry, interactivity, multiple representations, visible mental models, immediate feedback | A simulation is not a physical lab; quality and licensing vary; commercial offerings may be paid | Bangladesh curriculum-mapped, teacher-reviewed labs with data, graphs, notes and practical assessment |
| Learning Community | Ed Discussion; Piazza; ClassDojo portfolios | Threaded Q&A, anonymous questions, LaTeX/image annotation, instructor endorsement, moderated family visibility | Moderation burden, privacy risks, popularity bias and notifications | Small, curriculum-linked doubt/notes community with teacher-approved answers and anti-abuse controls |
| Assessment | Gradescope; Canvas New Quizzes; Moodle Quiz; PrairieLearn | Rubric workflows, regrade requests, item banks, accommodations, moderation, item analysis | Some question types have accessibility gaps; plan and deployment constraints vary | Source-linked question bank, Bengali/Math/science content, written work, teacher moderation and auditable feedback |
| Academic Toolkit | GeoGebra; Desmos; Replit | Visual mathematics, interactive graphing and isolated code execution | Code sandboxes require isolation; generic tools do not know JMT syllabus context | Tools that connect to lessons and explain steps; secure execution isolated from academy data/secrets |
| Live Classes | BigBlueButton; Zoom Education | Whiteboard, polls, breakout rooms, hand-raise, shared notes, class participation signals | Video infrastructure, concurrency, recording storage and operations are expensive/complex | Start with provider-neutral links/recordings; integrate deeper only after cost, reliability and support benchmarking |
| Teacher Workspace | Google Classroom; Canvas; Gradescope | Submission status queues, comment banks, audio/video feedback, rubric marking and regrade handling | Course setup and role models differ; advanced features may require institutional plans | Batch-scoped work queues, feedback history, student intervention signals and safe authoring studios |
| Guardian Workspace | Canvas Observer; ClassDojo | Linked read-only student visibility, teacher-approved portfolio sharing, relationship-based access | Family permissions and privacy vary by institution and age | Guardian view scoped by verified relationship, consent and explicitly shared categories |
| Admin / Finance | Moodle roles; provider payment APIs; audited operations systems | Role scopes, review queues, immutable decision history, provider-side payment verification | Payment providers require real onboarding/contracts/credentials; manual claims are not gateways | Bangladesh-specific finance operations with maker-checker, reconciliation and clear manual-vs-automated status |

### Source-backed reference notes

- Khan Academy's 2026 Reimagined Learning Queue orders assigned work by due date, groups it into Daily, Weekly and Unit Missions, offers path and list views, retains overdue work and updates as progress changes. The learner can still choose work order; the queue highlights urgency rather than locking the student into a rigid path.
- MyStudyLife's November 2026 product page describes weekly/rotating/block timetables, calendar, homework tracker, exam tracking and cross-platform sync. It states the free plan permits up to five active tasks; MSL+ adds features. Family Connect is currently described as iOS-only.
- Moodle 5.1/5.2 app documentation describes offline course resources, progress, grades, learning plans, messaging and quizzes. Its offline documentation also states that external content such as YouTube is not downloaded, some embedded media depends on size/connection, certain activities/plugins do not work offline, quiz offline mode has constraints, and Android synchronization requires the app to be open.
- Google Classroom teacher documentation describes work-status grouping (To review, Assigned, Graded, Returned), comments, reusable comment banks, audio/video/screencast feedback and submission history.
- Canvas New Quizzes supports item banks, multiple question types, moderation, reports and accommodations. Its current FAQ explicitly identifies Hot Spot questions as inaccessible to keyboard-only and screen-reader users. This is a reminder that broad feature coverage does not guarantee accessibility.
- Gradescope documents rubric-based grading, uncertainty review for AI-assisted marks and student regrade requests with a review/response workflow.
- PhET describes research-based interactive simulations, student interviews/classroom observations, multiple representations, visible mental models, inquiry and immediate feedback; it states simulations are open source and can be downloaded.
- BigBlueButton documents teacher-focused classroom functions including shared whiteboard, breakout rooms, polls, chat, hand raise, shared notes and a learning analytics dashboard.
- ClassDojo documents teacher approval before student portfolio posts become visible to connected family members; this is a useful privacy pattern, not a direct JMT product template.
- Ed Discussion's Stanford Teaching Commons description lists threaded Q&A, anonymous posts, LaTeX, image annotation, instructor endorsements and notification controls.

---

## 5. Deep benchmark: Student Today / JMT Learning Experience OS

### 5.1 The actual user job

A Bangladesh HSC/admission student is balancing multiple sources of work:
- college classes and examinations;
- private tuition or coaching;
- JMT live classes and recordings;
- course lessons and resources;
- homework and written assignments;
- MCQ/chapter/model tests;
- syllabus coverage and exam deadlines;
- personal self-study, revision and rest;
- missed-class recovery.

The dashboard must reduce coordination work and help the student start the right academic action. It must not become a data dashboard that merely reports the student's workload.

### 5.2 Reference teardown

#### Khan Academy Reimagined — next action and learning queue

**Strengths**
- Daily, Weekly and Unit Missions make urgency and long-term unit goals distinct.
- The queue has both visual Path and dense List views.
- Overdue work remains visible until complete or removed by the teacher.
- The learner can open the activity directly from the queue.
- Progress updates automatically as work is completed.
- The student retains agency to work out of order.

**Limitations for JMT's use case**
- Its documented queue is primarily the teacher-assigned learning workload.
- It does not, in the cited documentation, establish a complete Bangladesh HSC annual planner that merges college timetable, private tuition, JMT live sessions, physical offline class attendance, self-study availability, fee/entitlement status and missed-class recovery.

**JMT adaptation**
- Use an explicit Now / Today / This Week / Syllabus Mission hierarchy.
- A task should appear once in the unified plan even if it contributes to multiple goals.
- Daily/weekly ordering must not duplicate the same assignment or lesson across different mission surfaces.
- Students may reschedule or dismiss recommendations within academic/teacher constraints; the system must explain the consequence.

Official references:
- https://support.khanacademy.org/hc/en-us/articles/38555649696397-How-is-a-student-s-learning-queue-organized-on-Khan-Academy-reimagined
- https://support.khanacademy.org/hc/en-us/articles/46938861004685-Where-can-I-find-my-assignments-in-Khan-Academy-Reimagined
- https://support.khanacademy.org/hc/en-us/articles/47078681852045-Where-can-I-view-my-skill-progress-in-Khan-Academy-Reimagined

#### MyStudyLife — academic schedule and planner

**Strengths**
- Supports weekly, rotating, block and custom timetable cycles.
- Brings classes, tasks, homework and exams into a calendar.
- Synchronizes across web and mobile.
- Describes an AI Scout that can build a timetable from a photo and turn exam dates into a revision plan.
- Family Connect offers a parent link on iOS.

**Trade-offs**
- The published free plan is limited to five active tasks; additional personalization is in MSL+.
- The planner is a standalone student organizer. JMT can avoid duplicate entry by deriving classes, assignments, course lessons and exam dates from academy records where authorized.
- Parent availability is platform-limited in the cited page.

**JMT adaptation**
- Support rotating timetables, Bangladesh academic weeks, Asia/Dhaka time and configurable weekly availability.
- Import only with user permission; never silently ingest a timetable image or calendar.
- Make every generated plan editable, explain conflicts and preserve unallocated self-study/rest time.
- Do not generate an impossible plan merely to fill every free hour.

Official reference:
- https://mystudylife.com/

#### Shikho — local Focus Hub and course continuity

**Strengths from current app release notes**
- Priority Subjects can reorder the home around student priorities.
- Course Progress shows completed and remaining chapters.
- Redesigned Routine puts today's live classes and exams at a glance.
- Continue Watching returns to the previous video.
- Focus Hub recommends what to study next.

**Trade-offs / friction to test**
- Recent public reviews request in-app search to find specific classes without scrolling through dates.
- Other reviews raise concerns about unwanted sales calls/notifications and technical issues.
- These are user reports, not a representative study.

**JMT adaptation**
- Combine the strongest local patterns—priority subjects, progress, routine, resume and next-action focus—but connect them to the full JMT evidence graph and course entitlement rules.
- Search must work across subjects, chapters, topics, lessons, teachers, notes and class dates.
- Marketing opt-in must be separate from academic reminder preferences.

Sources:
- https://play.google.com/store/apps/details?id=tech.shikho.android
- https://shikho.com/courses/hsc

#### Moodle Mobile — low-bandwidth and offline behavior

**Strengths**
- Course resources can be downloaded for offline use.
- Learners can view course activities, grades, learning plans and calendar events.
- The app documents offline use and synchronization rather than treating “offline” as a static badge.

**Trade-offs**
- YouTube/external content is not downloaded as ordinary course media.
- Embedded audio/video downloads depend on size and connection.
- Some activities and non-standard plugins are not available offline.
- Offline quiz attempts are restricted by quiz configuration.
- Android sync requires the app to be open; queued actions may synchronize on a later cycle.
- Actions are recorded at synchronization time in some reporting contexts, not necessarily at the original offline event time.

**JMT adaptation**
- Every offline-capable feature needs a feature-level support matrix.
- Distinguish downloaded media, cached metadata, offline reading, offline quiz attempt and queued submission.
- Show download size, storage usage, last sync, stale-data warning, sync pending and conflict states.
- Preserve the original event time and server sync time separately.
- Never bypass current entitlement checks when a protected recording is opened or a signed link is requested.

Sources:
- https://docs.moodle.org/501/en/Moodle_app_features
- https://docs.moodle.org/501/en/Moodle_app_offline_features

### 5.3 JMT current baseline — verified from current main source

The repository's current main commit is `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`. Its latest commit changes only `docs/JMT_LEARNING_JOURNEY_DESIGN_BRIEF_V1.md`; the source files below were fetched from `main`.

**Student route — `app/student/page.tsx`**
- Loads student profile, enrolments, manual payment submissions, follow-ups, applications, attendance, notes and Learning OS data.
- Loads study goals, revision tasks, topic mastery and mistake memory.
- Builds lesson recommendations from weak concepts and prerequisite evidence, then scopes them to published lessons and eligible paid courses.
- Renders the profile, course/finance/attendance/notice-related areas and `LearningOSDashboard` in one long student route.
- The inspected source does not establish a single dominant Continue/Next action at the top or a full unified calendar on the main page.

**Learning OS component — `components/learning-os-dashboard.tsx`**
- Displays goals, revision queue, mastery summary, mistakes, recommendations, upcoming exams/assignments and Exam War Room entry.
- It uses evidence thresholds before showing recommendations and has honest empty states for sparse evidence.
- It currently begins with summary/goal/revision information rather than a single prioritized next action.
- The source evidence is code inspection, not authenticated browser/device usability testing.

**Shared shell — `components/portal-layout.tsx`**
- Provides role-specific navigation groups for student, teacher, staff and admin.
- The student, teacher and admin routes use the shared shell.
- Current navigation and page composition still require direct responsive/keyboard/screen-reader verification.

**Teacher route — `app/teacher/page.tsx`**
- Combines assigned courses, chapter management, lesson creation, lesson library and resource upload in a long form-oriented workspace.
- Teacher/staff/admin visibility is role-guarded in the route.
- The inspected page is not yet the complete day-first teacher workbench described in the product charter.

**Admin route — `app/admin/page.tsx`**
- Combines overview counts, admin audit log, pending manual payment submissions, payment settings, teacher assignments, announcements and course publication/configuration.
- Payment instructions explicitly require independent wallet verification; manual claims are not a gateway.
- The route is functionally broad but needs a queue/exception-first operations model and stronger role-scoped workflows.

**Guardian**
- The current source inspection did not identify a complete guardian route/workspace. The guardian experience remains a product/design requirement, not a verified implemented experience.

### 5.4 Student Today implementation already in open PRs — do not duplicate

The Student Today stack exists as draft PR work, not merged main functionality:
- PR #66 — one explainable next action and partial-source handling. Exact head recorded in PR body: `347031b9484afe6769bfdaeb9d4d130bc25cfa29`. Exact-head GitHub CI/quality runs were reported successful in the PR body; no browser/mobile/screen-reader verification is claimed.
- PR #67 — secure lesson resume and playback checkpoints. Exact head recorded in PR body: `84a2d3a8778bd887796a19be35410654adffea70`. No exact-head PR-triggered workflow run was returned in the latest check; older workflow results are not current-head verification.
- PR #68 — unified student academic calendar. Exact head recorded in PR body: `0547adbe718271d0f0b15349d6617662e0e49413`. No exact-head PR-triggered workflow run was returned in the latest check.
- PR #78 — fail-closed behavior when resume completion evidence is unavailable. Exact head `791a8b2b8632176b6f8da24177d1220acad41455`; PR body reports exact-head CI/quality success. Browser/mobile/screen-reader QA remains outstanding.
- PR #73 — physical offline missed-class recording entitlement. Latest body describes the secure server-side roster and Test-only verification; authenticated Storage lifecycle and final migration-version reconciliation remain release gates.
- PR #65 — public identity and offline eligibility-copy corrections. Open/draft.

Do not create a competing implementation of next-action, resume, calendar or offline entitlement. The benchmark should sharpen acceptance criteria and help review this stack, not replace it.

### 5.5 JMT's intended advantage — a coherent learning orchestration system

JMT should connect these data and actions:

1. **Academic identity:** HSC cohort, subject group, syllabus version, course and batch.
2. **Real schedule:** college/academy classes, private tuition, JMT live sessions, exams, student availability, sleep/wake preferences and rest.
3. **Learning continuity:** current lesson, playback checkpoint, last activity, missed classes, downloads and catch-up status.
4. **Learning work:** assignments, quizzes, written exams, practice sets, labs, notes and teacher feedback.
5. **Learning evidence:** correct/incorrect attempts, evidence count, mastery confidence, spaced-review due dates and unresolved misconceptions.
6. **Access and entitlement:** published course, current enrolment, paid-through period, online/recorded/offline delivery mode, approved physical offline roster and authorized recording access.
7. **Support:** AI Teacher, teacher escalation, peer/teacher doubts and guardian-shared progress.

A recommendation must only use data that is current, authorized and sufficiently reliable. If a critical source fails, the system should suppress a false “best next action” and explain that the recommendation is temporarily unavailable. The PR #66/#78 work already addresses parts of this principle; retain and verify it.

### 5.6 Proposed Student Today hierarchy — product decision, not a screen design

- **Now:** one primary action with a plain-language reason; show up to two secondary actions only when genuinely useful.
- **Continue:** the last authorized lesson or learning activity, with verified checkpoint and clear resume behavior.
- **Today:** next live/physical class, assignment due, exam event and planned study block in chronological order.
- **Recover:** missed class/unfinished work with a realistic catch-up path and protected self-study capacity.
- **Revise:** only evidence-backed due practice with a reason (skill, evidence count, recency and confidence).
- **Progress:** meaningful syllabus/skill progress, with evidence coverage and uncertainty rather than unsupported percentages.
- **Help:** context-aware AI Teacher / teacher doubt route, tied to the exact current lesson or question.
- **Control:** user can edit availability, goals, reminders, focus preferences and reschedule/dismiss recommendations within course rules.

This is an information-priority contract, not a mandate to render eight equal cards. The interface should make the next useful action obvious and keep lower-priority details progressively disclosed.

---

## 6. Independent learning and AI evidence — implications for the product

### 6.1 AI tutoring evidence

- **Khan Academy's 2026 product experiments:** the vendor reports a 6.1% improvement in next-item correctness when structured student learning history was supplied to Khanmigo. It also describes measuring response latency, independent next-item correctness, cognitive engagement and guardrails such as answer-giving and math errors. This is first-party product evidence, not an independent trial.
- **NBER Working Paper 35620 (August 2026):** a two-year cluster randomized trial in 18 Tennessee middle schools found assignment to Khan Academy with Khanmigo raised math achievement by roughly 0.06–0.08 SD over a school year; the authors say gains resembled Khan Academy practice without AI. Students tried the tutor, but median use was limited and substantive dialogue was infrequent. This is a caution against equating access with impact.
- **Brown/Stanford EdWorkingPaper 26-1451 (June 2026):** two randomized trials found human engagement support increased AI literacy platform usage by 71–80%, but usage remained low and reading achievement did not improve. Human support matters, but more usage alone does not guarantee learning.
- **British Journal of Educational Technology randomized study (first published 13 November 2026):** students aged 16–18 were assigned to human tutoring, a GenAI tutor or independent search while solving challenging mathematics. The paper examines effort, perceived difficulty, stress and challenge-seeking—not only answer accuracy. It reinforces that AI tutor evaluation must include student response to difficulty, not just whether the answer is correct.

**JMT AI Teacher acceptance direction**
- Evaluate independent transfer: can the student solve the next related problem without AI help?
- Evaluate cognitive engagement: is the student reasoning, explaining and correcting, or passively copying?
- Track latency, mathematical correctness, hallucinations, answer leakage, hint usefulness, source fidelity and teacher-escalation quality.
- Compare against a non-AI practice baseline and a teacher-supported baseline.
- Report sample, subject, cohort, language and uncertainty.
- Do not optimise chat length, number of prompts or time in AI chat as success metrics.

Sources:
- https://blog.khanacademy.org/how-khan-academy-is-building-a-better-ai-tutor-our-most-recent-learnings/
- https://www.nber.org/papers/w35620
- https://scale.stanford.edu/sites/default/files/ai26-1451.pdf
- https://doi.org/10.1111/bjet.70100

### 6.2 Learning science

The North Star already records a 2026 meta-analysis of retrieval, distributed and interleaved practice in authentic school classrooms (233 effect sizes, 53 studies, 7,303 participants). The reported average effects are not a promise of JMT gains and vary by moderator. JMT should use retrieval, spacing and interleaving as evidence-informed tools, then validate locally by subject, topic, feedback and retention interval.

Reference:
- https://doi.org/10.1007/s10648-026-10225-5

### 6.3 Virtual labs

PhET's own design and research documentation supports:
- inquiry rather than passive animation;
- interactivity and immediate feedback;
- making invisible phenomena visible;
- visual mental models;
- multiple representations (motion, graphs, numbers);
- real-world connection;
- implicit guidance that supports productive exploration;
- iterative student interviews and classroom observation.

JMT labs should therefore be judged on conceptual learning and model validity, not visual spectacle. Each simulation needs expected-value tests, unit checks, boundary conditions, accessible controls, alternate representations and teacher-reviewed prompts.

Sources:
- https://phet.colorado.edu/en/about
- https://phet.colorado.edu/en/research
- https://phet.colorado.edu/en/accessibility/research

---

## 7. Cross-pillar benchmark decisions and acceptance direction

### 7.1 Exam Question Predictor AI
- Do not compare against unverified “common question” marketing.
- Benchmark data provenance, syllabus version mapping, question classification, chronological validation, leakage controls, calibration and explanatory reporting.
- Build a transparent baseline before machine learning; report per-subject/per-board performance and uncertainty.
- Release only as revision-priority support, never a claim to know the future paper.
- **Blocker:** authenticated, lawful, rights-cleared, teacher-reviewed historical corpus and unseen-year evaluation set.

### 7.2 AI Teacher
- Benchmark Khanmigo's hints-first approach and structured learning-history integration, but test independently for Bangla/English accuracy and HSC-level science/math reasoning.
- Use source-grounded explanations, stepwise math, unit checks, citations, confidence and teacher escalation.
- Measure independent next-item transfer, cognitive engagement, answer leakage, error rate, latency and student well-being.
- Keep separate from Predictor.

### 7.3 Virtual Lab Network
- Benchmark PhET and GeoGebra for conceptual model, interactivity and multiple representations; evaluate Labster only as a commercial reference, not a default dependency.
- Every lab needs a learning objective, variable model, expected values, graph/output tests, boundary conditions, accessibility, safety and teacher review.
- Use original JMT UI/assets and verify licence for any reused simulation/library.

### 7.4 Learning Community
- Benchmark Ed Discussion and Piazza for structured academic Q&A, instructor endorsement, anonymous doubt support and notification control.
- Benchmark ClassDojo portfolio approval for guardian-facing student work.
- JMT must avoid infinite scroll, public shaming, popularity-only rankings and unmoderated private messaging.
- Acceptance includes report/block/moderation, role-based visibility, attribution/rights, spam control and healthy notification preferences.

### 7.5 Assessment and written examinations
- Benchmark Gradescope rubric groups, annotated feedback and regrade requests; Canvas item banks, moderation, accommodations and reports; Moodle question bank/quiz flexibility.
- JMT must support Bengali text, equations, diagrams, handwritten image/PDF submissions, partial credit, rubrics, teacher review and auditable corrections.
- Every question needs provenance, syllabus mapping, rights status, answer verification and publication state.
- Accessibility is a release gate; do not copy inaccessible question types without equivalent accessible alternatives.

### 7.6 Academic Productivity Toolkit
- Benchmark GeoGebra/Desmos for mathematical visualization and Replit for isolated coding workflow.
- Keep code execution sandboxed with no access to production DB, secrets, internal network or user files beyond explicit upload.
- Tools should explain steps and connect to the curriculum, not merely return a numeric answer.
- Test phone performance and touch interaction as well as desktop.

### 7.7 Live classes and recordings
- Benchmark BigBlueButton's teacher-centric features and Moodle integration; compare Zoom as a commercial delivery option only after current cost/terms are checked.
- Current JMT link-based live delivery is not a native meeting system.
- Define joining reliability, audio/video fallback, moderation, participation, recording, captions, low-bandwidth mode and post-class catch-up before choosing a provider.
- Avoid self-hosting a video-conferencing stack until operational capacity and concurrency cost are known.

### 7.8 Teacher workspace
- Benchmark Google Classroom's work-status queue, comment bank and multimodal feedback; Gradescope's rubric/regrade workflow.
- Teacher's first view should be the next class and the highest-priority review/intervention task.
- Separate class preparation, content authoring, attendance, marking, student intervention and doubt moderation into focused workflows.
- Teacher scope must be visibly limited to assigned batches/courses.

### 7.9 Guardian workspace
- Benchmark Canvas Observer and ClassDojo's approved portfolio sharing.
- Guardian visibility must be tied to a verified relationship and explicit data categories.
- Show what is shared and last updated; do not expose private notes, AI chats, teacher-only notes or other students.
- Guardian access should help the student, not become surveillance.

### 7.10 Admin, finance and operations
- Benchmark queue-first case management, least-privilege role design, maker-checker and immutable audit patterns.
- Manual bKash/Nagad/Rocket claims must remain labelled manual until verified by an authorized human against merchant-side evidence.
- Real gateway activation requires real merchant onboarding, credentials, test mode, signed server-side verification, idempotency, reconciliation and approval.
- The offline physical-class recording entitlement is separate from payment verification and must remain server-enforced by identity, roll, cohort, batch and entitlement period.

---

## 8. Measurable benchmark protocol for the next Student Today tranche

Do not assign final scores from screenshots. Run matched task tests on the same device/network where feasible.

### 8.1 Competitor task script
For Khan Academy, MyStudyLife, Shikho and ACS (and 10MS where the task is relevant), test:
1. Find today's most important academic task.
2. Find the next class and determine whether it is live or recorded.
3. Resume a lesson after leaving the app/browser and returning.
4. Find a specific lesson by subject/chapter/topic.
5. Find overdue work and make a realistic catch-up plan.
6. Reschedule a task without losing it.
7. Find progress evidence and understand what it measures.
8. Use the product with weak/interrupted connectivity.
9. Find course access/expiry information.
10. Find the correct way to ask for help on a specific lesson/question.

Record screen, device, OS/browser, network, account/plan, cohort, test date, steps, task completion, elapsed time, errors, support needed and any paywall/plan boundary. Do not access or share another person's private account/data.

### 8.2 JMT matched task script
Use a synthetic JMT Test account and equivalent tasks:
- Student Today → next action → launch.
- Continue last lesson → interruption → correct resume.
- Today's timetable → identify conflict.
- Missed class → eligible recording or honest denial.
- Find lesson by subject/chapter/topic.
- Assignment/exam/revision → unified plan without duplicates.
- Correct an unavailable recommendation when evidence source fails.
- Switch Bangla/English and read long labels.
- Complete a task on 320/360/390/430 px Android viewports.
- Repeat under throttled/unstable network.

### 8.3 Metrics
Primary:
- Task success rate without facilitator help.
- Time from dashboard open to first correct learning action.
- Number of navigation steps to locate/launch an item.
- Resume success after interruption.
- Correct identification of next class/deadline.
- Correct understanding of why a recommendation was made.

Guardrails:
- Incorrect/unsupported recommendation rate.
- Missed/duplicated schedule events.
- Lost progress or duplicate submissions.
- Access-control denial/allow errors.
- Accessibility blockers.
- Unwanted notification/marketing opt-out.
- Plan overload and student-reported pressure.
- Performance and data use on constrained mobile network.

### 8.4 Proposed release thresholds (to validate with a pilot)
- At least 90% of representative test participants can identify the primary next action without facilitator help.
- Primary action starts in one obvious interaction from Student Today.
- No critical task loses progress after refresh, app switch or transient network interruption.
- No schedule event is duplicated when the same class is represented by a course schedule and persisted session.
- No critical role/entitlement boundary is enforced only in the UI.
- No horizontal page overflow at 320, 360, 390, 430, 768, 1024 and 1440 CSS px.
- WCAG 2.2 AA automated plus manual keyboard/screen-reader checks; normal text contrast ≥4.5:1 and relevant controls/graphics ≥3:1.
- Core Web Vitals targets on representative mobile conditions: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; report field/lab data and sample conditions before claiming compliance.
- Bangla and English content remains readable at 200% zoom.
- At least 90% of tested students can explain the reason for the recommended action; if not, simplify or remove opaque personalization.

These are proposed gates. They are not yet measured or achieved.

---

## 9. What this audit changes about the design process

1. **Stop screen-first design.** Every future screen must trace to a task, benchmark, measurable outcome and source-backed decision.
2. **Do not treat the current Canva or Copilot designs as approved.** They are design experiments only. The owner has rejected the current directions.
3. **Do not invent a new visual direction yet.** First complete the direct competitor task walkthrough and benchmark the Student Today workflow.
4. **Retain existing implementation where it is good.** The Learning OS already has study goals, revision, mastery, mistake memory, evidence-based recommendations and Exam War Room foundations. The new design should improve their orchestration rather than replace them.
5. **Do not duplicate open PR work.** Review #66–#68 and #78 against the benchmark; do not create another next-action/resume/calendar implementation.
6. **Keep design and implementation separate.** No application source, schema, payment, deployment or production changes are included in this research tranche.
7. **Record all claims with evidence labels.** Product marketing is not independent proof; reviews are not representative; code is not UI QA; CI is not usability validation.

---

## 10. Open questions and research gaps

- Direct hands-on walkthroughs of ACS, 10MS and Shikho logged-in experiences remain incomplete. Public marketing pages and app-store evidence are not enough to judge the whole workflow.
- No matched usability study has been run with Bangladesh HSC students.
- The actual JMT Student Today PR stack still needs browser/Android, keyboard, screen-reader, weak-network and real-user task verification.
- The JMT Guardian workspace is a design requirement; the current main source inspection did not establish a complete guardian route.
- The best provider for native live class delivery has not been selected; hosting, concurrency, recordings, privacy and operational costs require a separate benchmark.
- No direct credible competitor for exact Bangladesh board-paper prediction was identified; predictor evaluation must be grounded in official sources and chronological validation.
- Local competitor course access rules, offline downloads, note annotation, search and AI quality require account-level walkthroughs under each product's lawful terms.
- Price/plan boundaries can change; verify them immediately before making a product or integration decision.

---

## 11. Exact next research task

**Continue with Tranche 02: hands-on Student Today benchmark and JMT next-action specification.**

First action:
1. Obtain lawful test/demo access or public guided product walkthroughs for Khan Academy Reimagined, MyStudyLife, ACS, 10 Minute School and Shikho.
2. Execute the ten matched tasks in Section 8.1; capture actual navigation steps, states, plan gates, search/resume behavior and failure recovery.
3. Reconcile the observations with JMT main source and open PRs #66–#68/#78.
4. Produce a feature benchmark record with evidence-backed strengths, trade-offs, JMT decisions, atomic acceptance criteria and test protocol.
5. Only after that record is reviewed should the Student Today design be reconsidered.

Do not create another Canva/Figma design or edit application code as part of this next research tranche.

---

## 12. Sources and evidence register

### Bangladesh product sources
1. Apar's Classroom official catalogue: https://app.aparsclassroom.bd/
2. ACS Android app listing/reviews: https://play.google.com/store/apps/details?id=com.asgshop.acs
3. 10 Minute School official site: https://10minuteschool.com/en/
4. 10 Minute School HSC catalogue: https://10minuteschool.com/en/hsc/login/
5. 10 Minute School HSC 2026 course detail: https://10minuteschool.com/en/product/hsc-2026-online-batch-english/
6. 10 Minute School Android app listing/reviews: https://play.google.com/store/apps/details?id=com.a10minuteschool.tenminuteschool
7. Shikho HSC catalogue: https://shikho.com/courses/hsc
8. Shikho Android app listing/release notes/reviews: https://play.google.com/store/apps/details?id=tech.shikho.android

### Learning Experience OS and planner
9. Khan Academy Reimagined student queue: https://support.khanacademy.org/hc/en-us/articles/38555649696397-How-is-a-student-s-learning-queue-organized-on-Khan-Academy-reimagined
10. Khan Academy assignments/Missions: https://support.khanacademy.org/hc/en-us/articles/46938861004685-Where-can-I-find-my-assignments-in-Khan-Academy-Reimagined
11. Khan Academy mastery progress: https://support.khanacademy.org/hc/en-us/articles/47078681852045-Where-can-I-view-my-skill-progress-in-Khan-Academy-Reimagined
12. MyStudyLife official product and plan details: https://mystudylife.com/
13. Moodle 5.1 mobile app features: https://docs.moodle.org/501/en/Moodle_app_features
14. Moodle 5.1 offline features and constraints: https://docs.moodle.org/501/en/Moodle_app_offline_features

### Teacher, assessment, community and guardian
15. Google Classroom teacher feedback and work status: https://support.google.com/edu/classroom/answer/16643267?hl=en
16. Google Classroom grade/return workflow: https://support.google.com/edu/classroom/answer/6020294?hl=en
17. Canvas New Quizzes: https://community.instructure.com/en/kb/articles/662768-what-is-new-quizzes
18. Canvas New Quizzes FAQ/accessibility: https://community.instructure.com/en/instructure/kb/articles/664245-faq-new-quizzes
19. Gradescope help and regrade workflows: https://www.gradescope.com/help
20. Ed Discussion overview at Stanford Teaching Commons: https://teachingcommons.stanford.edu/opportunities/ed-discussion
21. ClassDojo portfolio visibility/teacher approval: https://help.classdojo.com/hc/en-us/articles/360010117191-Who-Can-See-a-Student-s-Portfolio-Posts
22. Canvas Observer role reference guide: https://community.canvaslms.com/html/assets/Canvas_Basics_Guide.pdf

### Virtual labs, live teaching and AI evidence
23. PhET about/design principles: https://phet.colorado.edu/en/about
24. PhET research and design: https://phet.colorado.edu/en/research
25. BigBlueButton teaching features: https://bigbluebutton.org/features/
26. Khan Academy AI tutor product experiments (vendor evidence): https://blog.khanacademy.org/how-khan-academy-is-building-a-better-ai-tutor-our-most-recent-learnings/
27. NBER Working Paper 35620, One Click Away: https://www.nber.org/papers/w35620
28. Brown/Stanford EdWorkingPaper 26-1451: https://scale.stanford.edu/sites/default/files/ai26-1451.pdf
29. British Journal of Educational Technology randomized experiment: https://doi.org/10.1111/bjet.70100
30. 2026 retrieval/distributed/interleaved practice meta-analysis: https://doi.org/10.1007/s10648-026-10225-5

### Standards
31. WCAG 2.2: https://www.w3.org/TR/WCAG22/
32. Web Vitals: https://web.dev/articles/vitals

### Public user-friction sources (anecdotal)
33. ACS Google Play reviews (navigation, access-duration transparency, notes, network issue): https://play.google.com/store/apps/details?id=com.asgshop.acs
34. 10 Minute School Google Play reviews (playback, app switching, storage, screenshots): https://play.google.com/store/apps/details?id=com.a10minuteschool.tenminuteschool
35. Shikho Google Play reviews (search, contact/notification concerns, technical issues): https://play.google.com/store/apps/details?id=tech.shikho.android
36. Bangladesh HSC learner discussion on course load/time pressure (anecdotal): https://www.reddit.com/r/Dhaka/comments/1td0trj/need_advice_for_hsc_online_coaching/
37. Bangladesh learner discussion comparing platform study burden (anecdotal): https://www.reddit.com/r/Dhaka/comments/1m92gis/i_just_shifted_from_10_minute_school_to_acs/

**Evidence caution:** app-store reviews and Reddit threads are discovery signals only. They are not representative samples, and no single complaint should be stated as a systemic defect without corroboration. Vendor feature pages are not independent verification of effectiveness. This report records what was found and what remains to be tested.


---

## 13. Direct public product walkthrough — 1 December 2026

### Scope and method
- Used Firecrawl's isolated live browser to inspect public pages only. No account creation, login, personal-data entry, form submission, enrollment, purchase or sales contact was attempted.
- Browser accessibility/DOM trees were inspected. The requested mobile mode was used, but the tool output did not provide a verified pixel-level 390 px screenshot for this session. Treat the results as public information-architecture and content inspection, not visual QA or full mobile usability testing.
- The 10 Minute School site returned a Cloudflare security-verification page. The challenge was not bypassed. No direct 10MS UI walkthrough is claimed.
- The Shikho public HSC page returned an empty-state message after selecting the Science group; this is a point-in-time observation of that public route, not proof that the company has no HSC courses or that its app is empty.

### 13.1 ACS / Apar's Classroom — direct observed flow

**Public navigation**
- Top navigation: Home, ASG Shop, ASG Store, Teachers, App tour, More, Settings and Log in.
- Public course-type entry points: Academic courses (SSC/HSC), Admission courses, Career courses.
- Homepage advertises Android, Mac, Windows and Linux app downloads.
- Homepage advertises live classes with chat/live quizzes/raise-hand, offline video downloads from 240p to 1080p, lab simulations, a scientific calculator, Class Snap, Focus Mode and an AI Course Picker. These remain vendor claims; this session did not independently test the app features.

**HSC 28 course discovery**
- Public route inspected: https://app.aparsclassroom.bd/courses/hsc-28
- Visible cohort/batch links include FRB 27, HSC 28, HSC 27, HSC 26, SSC 27, Japan Career, Achieve (Offline) and Others.
- Search field: “Search courses”.
- Sort control: “Recommended”.
- Filters include All options/Courses only, exam, subject, and course type (All, Combos, Cycles, Courses).
- Subject filter counts and course cards are visible before login.
- A course detail can be reached from the catalogue through the visible Course details link; the public page also exposes teacher names and cycle/combination choices.

**ACS Camp HSC 2028 Physics**
- Public course page inspected: https://app.aparsclassroom.bd/courses/family/b2m28
- The page separates Combo packages and six Single cycles. It shows cycle contents/chapters, instructors, pricing and combo savings.
- Cycle 1 is publicly listed at ৳1,000 without books and ৳1,350 with books.
- The cycle detail page identifies a 4-month duration and Lifetime access validity. This corrects an over-broad interpretation of the earlier app-review signal: one public review asks for clearer access-duration information, but the current public course detail does explicitly show lifetime access and a 4-month cycle duration. Do not claim ACS currently hides all access-duration information.
- The public detail lists Live Classes, Archive Classes, Weekly Problem Solving Class, Weekly Exam, Chapter Ending Mega Exam, Dedicated Webapp, Board CQ & MCQ Practice Sheet and Engineering Practice Sheet.
- The detail page has distinct Benefits, Teachers, Details, Combos, At a glance and FAQ sections.
- The page identifies 2,874 enrolled at the time of capture. Treat this as a live page snapshot, not an independently audited enrollment count.
- Exact recurring class days/times were not visible in the public course detail at the time of inspection. Do not infer that no schedule exists inside the authenticated app.

**Benchmark conclusion**
- ACS is a strong local course-discovery and course-packaging benchmark. Its public catalogue already offers cohort tabs, search, sorting, subject/exam/type filters, course/cycle/combination distinctions, chapter coverage, teacher information, delivery details and access validity.
- JMT must not claim that a generic course catalogue or an access-expiry label is a unique advantage. A stronger JMT opportunity is to connect each course's cohort and syllabus version to the student's actual timetable, lesson progress, assessment, revision, missed-class catch-up and authorized delivery entitlement.
- Test the full discovery journey on Android and desktop before making any claim about visual superiority or accessibility.

### 13.2 10 Minute School — access limitation

- Public browser inspection was blocked at the Cloudflare “Performing security verification” page.
- No challenge was bypassed, no private area was accessed and no UI interaction was claimed.
- First-party product documentation and app-store reviews remain usable as public evidence, but the direct navigation/search/course-detail task remains unverified.
- Next safe evidence source: official public video walkthroughs/help pages or an authorized demo account, if available.

### 13.3 Shikho — direct observed public route

- Public route inspected: https://shikho.com/courses/hsc
- Visible public controls include BN/EN language switch, login/sign-up, a class/batch selector and group filters for Science, Humanities and Business Studies.
- The route displayed the Bangla empty state “এখনও কোনো কোর্স নেই। শিগগিরই নতুন কিছু আসছে!” (“No courses yet; something new is coming soon”).
- Opening the class/batch selector exposed a group-selection step. Selecting Science did not reveal a public course listing in this session; the route continued to show the empty state.
- No public search, routine, Focus Hub or Continue Watching workflow was observable on this page.
- This does not contradict the app's release notes describing course progress, Continue Watching and Focus Hub. Those are different surfaces and may require an authenticated app session.
- Do not describe the empty public route as proof of no Shikho courses. It is an availability/observability limitation on this specific public page at this capture time.

### 13.4 Updated competitor comparison

| Product | Direct public inspection result | What can be scored now | What remains unverified |
|---|---|---|---|
| ACS | Course discovery and detail inspected; filters, cycle structure, chapters, price, duration, validity and included features visible | Public discovery information architecture and course-detail completeness | Logged-in student dashboard, actual lesson playback, offline download, lab behavior, exact schedule, mobile visual QA |
| 10 Minute School | Cloudflare security challenge blocked direct browser inspection | First-party public claims and indexed official pages only | Live navigation, search, course details, logged-in dashboard, playback, app switching and offline behavior |
| Shikho | Public HSC route and cohort/group selector inspected; route showed empty state | Public language controls, class/group selection and empty-state behavior | Actual course listing, app home, Focus Hub, Continue Watching, planner and logged-in student workflows |
| Khan Academy Reimagined | Official support documentation inspected | Documented queue structure and assignment/mastery concepts | Matched live account walkthrough, mobile interaction and actual student task timings |
| MyStudyLife | Official product/plan documentation inspected | Documented timetable/task/exam feature set and free-plan boundary | Full live planner interaction, task rescheduling and mobile/desktop parity |

No numeric winner score is assigned from these partial public walkthroughs. A fair score requires the same task script, comparable account access, device/network conditions and direct observation.

### 13.5 Revised next action
1. Inspect official public video walkthroughs/help material for 10 Minute School and Shikho; do not bypass bot protection or create accounts.
2. Run a matched public walkthrough of Khan Academy Reimagined and MyStudyLife; record exact task steps, not marketing summaries.
3. Revisit ACS with a narrower task script: search by chapter, inspect cycle schedule/validity, identify teacher support, and determine which details are visible without login.
4. Reconcile all observed task evidence with JMT main and PRs #66–#68/#78.
5. If logged-in competitor workflows remain inaccessible, mark them “not independently verified” and request an authorized demo/account only when a specific decision depends on them.
6. Do not start another visual design or app implementation until the Student Today benchmark is complete and reviewed.


### 13.6 Cross-surface consistency check — ACS course metadata

A further source comparison surfaced two details that must not be collapsed into one claim:

- The HSC 28 course catalogue card for ACS Camp HSC 2028 Physics shows 12,349 enrolled at the time indexed by the public page; the Cycle 1 detail view inspected in the live browser showed 2,874 enrolled. These may refer to the course family versus an individual cycle, but the public pages do not make that scope distinction explicit enough to compare the figures. Treat them as different-scope counters until ACS clarifies the definitions.
- The live HSC 28 Cycle 1 detail on the Apar's Classroom page showed a 4-month duration. A separate public ACS Camp page for a similarly named HSC 2028 Physics Cycle 01 lists 2.5 months. The pages are on different domains and may represent different offers/versions; the cause is unresolved. Do not declare either value wrong or merge them into one course record.

**JMT lesson:** course family, cohort, subject, cycle/version, duration, access validity, class schedule, included materials and enrollment counters need explicit scope labels and one canonical source of truth. A course detail should distinguish course duration from content access validity and from the actual live-class calendar. If related storefronts or bundles show different versions, the student should be able to identify exactly which offer they are viewing before paying.

Evidence:
- HSC 28 catalogue: https://app.aparsclassroom.bd/courses/hsc-28
- Apar's Classroom cycle detail: https://aparsclassroom.com/shop/physics/b2m28/Cycle-1/
- Separate ACS Camp cycle page: https://acscamp.com/course/hsc-28-phy-cycle-1


### 13.7 Public walkthrough-video evidence — discovery completed, playback/transcript not verified

- YouTube discovery found an official Khan Academy video, “Activation & Learner Home” (5 October 2026). Its description says it demonstrates account activation, voice choice for Khanmigo, Learner Home, Daily Missions, Unit Missions and earned Gems. The video transcript could not be retrieved because YouTube returned a bot-detection/login-required response. Use Khan Academy's current Help Center articles as the verified workflow evidence; do not claim the video itself was watched.
- YouTube discovery found an official 10 Minute School Academics video, “অনলাইন ব্যাচে কীভাবে পড়ানো হয় | 10 Minute School Course | 10 Minute School HSC” (6 January 2026). The transcript request also failed at the YouTube player bot-detection/login-required boundary. The public official HSC catalogue remains the available evidence; the video is a follow-up source if a lawful transcript or accessible public player becomes available.
- A MyStudyLife official channel video, “My Study Life - Product Demonstration” (30 November 2022), was discovered. It is too old to represent the current 2026 interface without corroboration. Current official product/plan documentation (last updated November 2026) is the primary source for present capabilities; a current live account walkthrough remains unverified.
- The YouTube search did not return a reliable current official ACS or Shikho app-tour video matching the requested workflows. Search absence is not proof that such videos do not exist.
- No bot challenge was bypassed and no external account was created. This keeps the evidence boundary clear: video metadata/description discovery is not equivalent to watching or testing the product.


---

## 14. Matched-task benchmark tranche 02 — 1 December 2026

This section supersedes the earlier Section 13.5 next-action list. The purpose was to execute the same ten student tasks across Khan Academy Reimagined, MyStudyLife, ACS, 10 Minute School and Shikho, using public pages and first-party documentation without creating accounts, bypassing access controls or entering private student data.

### 14.1 Method and evidence confidence

- **O — observed public surface:** directly inspected in an unauthenticated public browser or public course page during this session. This establishes only what was visible at that moment.
- **D — first-party documentation:** official help centre or product documentation. Strong evidence of intended product behavior, not proof of a successful live account workflow.
- **V — vendor claim:** official marketing page, app-store release note or feature tour. Treat as a product claim until independently tested.
- **U — unverified:** authenticated workflow, private dashboard, mobile behavior or failure/recovery path was not available for lawful public inspection. This is not evidence that the feature does not exist.
- **N/A:** outside the product's intended scope.

No product receives a numeric winner score. Account-level access and live mobile/network test conditions were not comparable, so a numeric score would create false precision.

### 14.2 Ten-task matched scorecard

| Student task | Khan Academy Reimagined | MyStudyLife | ACS / Apar's Classroom | 10 Minute School | Shikho |
|---|---|---|---|---|---|
| 1. Find today's most important task | **D:** Daily Mission surfaces work due today/tomorrow and overdue, sorted by due date; teacher-assigned work remains the source of truth. | **D/V:** dashboard shows next class and incomplete tasks due soon; Scout can answer what is due and plan the week. | **U:** authenticated Student Today was not publicly inspectable. | **U:** public course page only; no authenticated student home. | **V:** app release notes claim Priority Subjects and Focus Hub; logged-in home not inspected. |
| 2. Find next class and determine live vs recorded | **N/A:** not a class timetable or live-class LMS. | **D/V:** next class, room, teacher and online link; it does not itself classify a course lesson as live versus recorded. | **O/V:** public cycle detail lists Live Classes and Archive Classes, plus weekly problem-solving/doubt-clearing; exact recurring class days/times were not visible. | **O\*:** HSC 28 Physics page lists Saturday/Monday/Wednesday at 6:30 PM, live classes and recordings; public page states 16 months of live classes. | **O/V:** HSC 28 Science page lists 800+ live/recorded classes and a downloadable routine; exact class times were not visible on the inspected detail page. |
| 3. Resume a lesson after leaving | **D/U:** student history and progress surfaces are documented; exact mid-video timestamp restoration was not verified. | **N/A:** planner, not a lesson player. | **U:** authenticated playback/resume not inspected. | **U:** course page did not document a playback checkpoint; authenticated player not inspected. | **V:** Google Play release notes describe Continue Watching; no logged-in playback test. |
| 4. Find a lesson by subject/chapter/topic | **O/D:** public global search for “quadratic formula” returned course/lesson results; Browse Subjects is documented. | **N/A:** no course/lesson catalogue. | **O:** searching “ভেক্টর” from the HSC 28 route surfaced matching HSC 28 Physics and Higher Math cycles and results from other cohorts. The UI explicitly says global search pauses selected filters and searches every course. | **O\*/V:** public course page exposes syllabus and SuperPrep chapter/topic test creation; a global lesson catalogue search was not verified. | **O:** HSC 28 Science detail exposes subjects and syllabus, but no chapter/topic search field was observed. |
| 5. Find overdue work and make a catch-up plan | **D:** overdue work appears in Daily and Weekly Missions; Weekly also includes the current and following week. No generated personal catch-up schedule is documented in the inspected queue. | **D/V:** Scout can build a week/revision plan and reprioritise/reschedule slipped tasks; unlimited Scout is MSL+. | **O:** weekly problem-solving and exams are advertised; no overdue personal queue was visible. | **O\*/V:** daily/monthly exams, Q&A and AI doubt support are advertised; no overdue personal queue was visible. | **O/V:** chapter exams, report cards and Focus Hub claims; no overdue personal queue was visible. |
| 6. Reschedule without losing work | **D:** students can choose assignment order, but teacher-assigned due dates are not student-editable; teacher workflows support editing/copying assignments. | **D/V:** Scout claims to reschedule slipped tasks; repeating tasks/subtasks and unlimited Scout are MSL+ features. Live mutation behavior was not tested. | **U:** no public student task-rescheduling flow. | **U:** no public student task-rescheduling flow. | **U:** no public student task-rescheduling flow. |
| 7. Understand progress evidence | **D:** skill states are Not started, Attempted, Familiar, Proficient and Mastered. Current mastery percentage counts Proficient and Mastered equally. | **D/V:** partial task completion, exam grades, GPA/averages and subject breakdown; this is workload/result tracking, not concept mastery. | **U:** no authenticated progress dashboard inspected. | **U/V:** public course detail exposes exams and learning support, but no comparable learner-level mastery model was visible. | **O/V:** course page advertises chapter report cards; app release notes claim Course Progress. No authenticated progress calculation was tested. |
| 8. Recover on weak/interrupted connectivity | **U:** offline lesson/video behavior was not verified in this pass. | **V:** official tour claims full offline planner mode and sync when reconnected; no real offline account test. | **V:** official homepage advertises downloadable videos from 240p to 1080p; offline playback and revocation were not tested. | **U:** the inspected course page did not establish offline playback. | **U:** no offline workflow was verified on the public route or app listing used here. |
| 9. Understand course access/expiry | **N/A:** open educational library, not a paid cohort entitlement storefront. | **N/A:** planner, not a course-entitlement LMS; free plan is limited to five tasks at a time, with MSL+ removing limits. | **O:** HSC 28 Physics Cycle 1 shows a 4-month cycle duration and Lifetime content-access validity. These are separate concepts. | **O\*:** HSC 28 Physics page states 16 months of live classes and recordings until the HSC examination. | **O:** HSC 28 Science course runs until 30 November 2027, but its content-access validity field says it is not determined; this is an unresolved transparency gap. |
| 10. Ask for help on a lesson/question | **D:** Khanmigo tutoring can help with problems/topics when enabled for the account or school; availability is account-dependent. | **D/V:** Scout is a planner/study coach, not a lesson-grounded doubt solver. | **O/V:** weekly live doubt-clearing/problem-solving and teacher/community support are advertised. | **O\*/V:** TenTen AI doubt support, regular Q&A and a dedicated learner group are advertised. | **O/V:** teachers and problem-solving classes are listed; a public lesson-specific AI tutor workflow was not verified. |

* 10 Minute School's indexed first-party course page was readable through the web index, but the direct public browser route still returned a Cloudflare “Performing security verification” challenge. No challenge was bypassed. The indexed page is therefore public-page evidence, not a direct browser walkthrough.

### 14.3 Product-level findings and caveats

**Khan Academy Reimagined**
- Reimagined applies to classroom students; independent learners who are not in a class continue with the previous experience. This matters when transferring its design to JMT's enrolled cohort context.
- Each class has its own Learning Queue. Path and List views expose due date, status, content type and unit. Students may choose their working order, while the queue highlights the closest deadline.
- Daily and Weekly Missions include overdue work. Weekly also surfaces current and following-week work. This is a strong “what should I do next?” model, but it is still a queue of teacher-assigned work, not a personal calendar that can silently change official deadlines.
- The August 2026 mastery calculation counts Proficient and Mastered skills equally. Community feedback on the official help-centre thread criticises the loss of distinction; those comments are anecdotal, not representative research. JMT should not copy the metric blindly: distinguish syllabus coverage, proficiency, durable mastery and exam transfer.
- Public unauthenticated Algebra navigation and the global search for “quadratic formula” were observed. The Learning Queue itself requires a class account and was documented rather than exercised with private data.

**MyStudyLife**
- The public web app opens at an authentication/sign-up boundary; no public demo account or unauthenticated task editor was exposed. No account was created.
- The official tour documents a dashboard for next class and incomplete tasks due soon, academic term/holiday dates, class-conflict detection, rotating schedules, partial task completion, reminders, exam countdowns, grade tracking, offline planning and cloud sync.
- The current MSL+ plan page, dated 16 November 2026, says the free plan includes timetable, calendar, homework/reminders and exams, with up to five tasks at a time. Subtasks, repeating tasks, unlimited tasks and unlimited Scout are MSL+ features. The older tour still advertises repeated tasks without clearly stating the plan boundary; the newer plan page should govern current entitlement interpretation.
- Scout is a meaningful planner-context AI pattern because it sees classes, tasks and exam dates and can rebuild a week after missed work. It is not evidence of curriculum-grounded tutoring or lesson-specific answer quality.

**ACS / Apar's Classroom**
- The public HSC 28 catalogue exposes cohort/batch navigation, search, sort, exam, subject and course-type filters, and the distinction between course, cycle and combo.
- Search for “ভেক্টর” from the HSC 28 route returned results across multiple batches. The interface explicitly explains that global search pauses the selected filters. This is powerful discovery but can surprise users who assume the HSC 28 filter remains active.
- The HSC 28 Physics Cycle 1 detail separates 4-month cycle duration from Lifetime access validity and lists live/archive classes, weekly problem solving, weekly exams and chapter-ending exams. It does not expose exact recurring class days/times on the inspected public detail.
- A separate storefront for a similarly named HSC 28 Physics Cycle 01 still shows a different 2.5-month duration. The pages may represent different offers/versions; the discrepancy remains unresolved. Do not collapse their counters or durations into one canonical course record.

**10 Minute School**
- The direct public browser route still presents a Cloudflare security challenge. It was not bypassed.
- The indexed official HSC 28 Physics page advertises Saturday/Monday/Wednesday 6:30 PM classes, 16 months of live classes, recordings until the HSC examination, daily/monthly exams, regular Q&A, TenTen AI doubt support and SuperPrep chapter/topic test creation.
- SuperPrep is a topic-level assessment workflow, not proof of a global course/lesson search. The public page is useful for course schedule, delivery and access-window comparison, but private playback/resume and learner progress remain unverified.

**Shikho**
- The public HSC route was navigated through class/batch selection to HSC 2028 and Science. This route exposed six academic course programmes and two AI modules; this corrects the earlier point-in-time empty-state observation on a different public route. Do not state that Shikho has no HSC 2028 courses.
- The inspected HSC 28 Science detail advertises 800+ live/recorded classes, 1,300+ animated lessons, 13,500+ smart notes, 800+ topic MCQs, 130+ chapter exams, 130+ practice e-books and 12 subject question banks. These are vendor counts, not independently audited totals.
- The public detail identifies a class end date of 30 November 2027, but the content-access validity field is not determined. A class end date must not be treated as a recording/content expiry date.
- Google Play release notes describe Priority Subjects, Course Progress, Routine, Explore, Continue Watching and Focus Hub. Those remain app-vendor claims until an authorised logged-in session is available.

### 14.4 Reconciliation with JMT's live code and open PR stack

**Main baseline (e6c7fb6c66323f1b4493be3bf0a20134026f0f53)**
- The current main student dashboard already reads study goals, revision tasks, concept mastery, mistake memory, recommendations, upcoming exams and assignments. It presents these as separate sections and summary metrics.
- Main does not yet show a single primary Next best learning action, an integrated Student Today calendar, or a playback checkpoint.
- The current lesson page searches lesson title/description/content and attached file names/captions inside one enrolled course. It has a published-lesson list, a manual completion action, resources, bookmarks and lesson discussions. It does not provide the ACS-style global cross-cohort course/cycle catalogue search.
- Main's lesson page still collapses failed reads into empty-looking states because it does not capture all profile/course/enrollment/lesson/resource/discussion query errors. The newer draft branches add fail-closed handling.

**Student Today stack**
- PR #66 (head 347031b9484afe6769bfdaeb9d4d130bc25cfa29) adds a deterministic Next step card ahead of metrics. Its current rule order prioritises the most recently overdue revision, then the nearest assignment/exam within seven days, then evidence-backed weak-topic recommendations, with useful first-use paths. Exact-head CI/Quality/LMS Quality passed on that SHA; CI reports 159 tests.
- PR #67 (head 84a2d3a8778bd887796a19be35410654adffea70) adds account-bound playback checkpoints separate from lesson completion/mastery. It requires an active student profile, published/non-archived lesson/course and current paid entitlement; client writes are mediated through a guarded database function. Its branch body records prior Test-only SQL/RLS checks, but no separate exact-head GitHub Actions run exists for the current head.
- PR #68 (head 0547adbe718271d0f0b15349d6617662e0e49413) adds an agenda-first calendar for persisted live_classes, assignments, quizzes, written exams and revision, with Asia/Dhaka formatting and filters. It explicitly does not parse free-text schedule_text into recurring events and does not yet cover a structured physical-offline timetable. No separate exact-head workflow run exists for the current head.
- PR #78 (head 791a8b2b8632176b6f8da24177d1220acad41455) suppresses the Continue recommendation when playback or lesson-completion evidence is unavailable. Exact-head CI/Quality/LMS Quality passed on 28 November; CI reports 179 tests.
- PR #73 (head 5285c34ec4f14e2e8fbe9994367ddc3ef2c0cbb5) remains the offline missed-class recording entitlement branch, stacked on PR #68. Its current head has no exact-head workflow runs. Prior successful workflow results on earlier SHAs do not validate this current renamed-migration head. The approved Test migrations remain already applied; do not repeat them.
- PR #84 (head 9e288e10bf4cf464c9c72d43400451472f9593f5) adds further fail-closed handling for playback/completion and course-page lesson/resource/discussion reads. All three exact-head workflows currently fail at the same single regression test: the test asserts the literal source substring “lessonsAvailable && !filteredLessons.length”, while the page now contains the additional guard “lessonsAvailable && (!search || resourcesAvailable) && !filteredLessons.length”. The visible code retains the intended empty-state guard; the immediate failure is a brittle source-string assertion, not evidence by itself of a runtime defect. Fix the assertion to test behavior or the updated expression before claiming the branch passes. Do not treat older successful runs on c6dd475 as validation of 9e288e1.
- PR #87 was a temporary validation-only PR for the exact PR #84 head. It collected CI, Quality and LMS Quality results, all failing on that same test. It was closed unmerged after collecting those results, as its body required. Canonical code remains PR #84.

**Governance and branch state at this refresh**
- Repository: 84 branches; GitHub reports all 84 as unprotected.
- Open PR count at initial refresh: 26. Temporary validation PR #87 was then closed unmerged, leaving 25 open PRs.
- PR #64 is the 19-file documentation/design stack, open/draft/unmerged, not mergeable at this refresh; it has no comments.
- PR #81 is the one-file benchmark report, open/draft/unmerged and mergeable before this update; all three exact-head workflows passed on 23e78dd32c48cd44dbf47491409b6dc63b29ac15. This report update will create a new head, so its new exact-head checks must be read after the push.

### 14.5 JMT design decisions and measurable acceptance criteria

The benchmark does not justify copying any one competitor. JMT should combine the strongest patterns while correcting their limitations:

1. **One Next best learning action.** Display one primary action with a plain-language reason, course/cohort, deadline, estimated duration and evidence source. A failed priority source must suppress the recommendation rather than invent an empty/zero state. Internal usability gate: at least 9 of 10 representative students identify the action and explain why it is next within five seconds; launch in one tap from the dashboard.
2. **A real academic calendar, not a generic to-do list.** Combine structured live classes, physical offline classes, assignments, quizzes, written exams, revision and personal study blocks. Store timezone-aware start/end times and recurrence. Never parse free-text schedule_text into invented events. Conflict detection must identify actual timed overlap, not merely same-day events.
3. **Catch-up without changing teacher deadlines.** Overdue work remains visible until completed or explicitly removed by authorised staff. Students may reschedule personal study blocks and revision sessions; they may not silently rewrite teacher-set assignment/exam deadlines. Preserve the original due date, revised personal plan and audit history.
4. **Reliable lesson continuation.** Keep playback checkpoints separate from completion, mastery and learning events. Across 30 scripted pause/seek/reload/app-switch/network-interruption cases, restore the last acknowledged position within ±5 seconds in at least 29 cases, with no false completion. Show an honest unavailable state when checkpoint or completion evidence cannot be verified.
5. **Cohort-aware search.** Search by subject, chapter, topic, teacher and lesson. Every result must identify cohort, batch, course family, cycle/version, syllabus coverage, delivery type, schedule and access validity. Make the search scope explicit (current enrolled course, current cohort or all academy); do not silently pause filters. Internal benchmark: at least 95% of a curated chapter-query set returns the correct cohort/cycle within the first five results; p95 response under 1.5 seconds on stable 4G and under 3 seconds on constrained 3G.
6. **Truthful progress semantics.** Separate syllabus coverage, attempts, proficiency, durable mastery, assessment performance and confidence. Never infer mastery from video completion or attendance. Mastery must have repeated retrieval evidence across at least two distinct sessions plus a mixed-skill check. Every displayed percentage has a numerator, denominator, timestamp and source; failed sources display unavailable, never zero or NaN.
7. **Low-bandwidth and offline resilience.** Core timetable, task metadata and saved notes remain readable offline after a successful sync. Playback/downloads are explicitly entitlement-bound. In a scripted 30-second offline interruption and subsequent reconnect, no acknowledged checkpoint/task is lost or duplicated; writes are idempotent and conflicts are surfaced rather than silently overwritten. Test at 400 kbps, 400 ms RTT and 5% packet loss as well as airplane mode.
8. **Explicit access validity.** Show live-class period, recording/content validity, download expiry and entitlement type as separate fields. For physical offline students, free missed-class recording access requires approved roll number plus identity, cohort, batch and entitlement-period binding, enforced server-side on metadata, Storage object access and signed-link issuance. Test at least 30 positive/negative role cases with zero unauthorized reads. Explain that already-issued signed links may remain bearer credentials until expiry; a cache TTL is not instant revocation.
9. **Contextual help.** A question from a lesson must carry its course, cohort, chapter, lesson and relevant material context into teacher/AI help. AI help should use hints-first pedagogy, curriculum-grounded citations, uncertainty and teacher escalation; generic planner chat is not a substitute for a subject tutor.
10. **Accessibility and device coverage.** Meet WCAG 2.2 AA for core flows, keyboard and screen-reader navigation, visible focus, reduced motion and 200% zoom. Validate widths 320–1440 px with no horizontal overflow; use at least 44×44 px internal touch targets for primary controls. Run Android real-device, desktop, slow-network and interruption tests before calling the Student Today experience complete.

These are proposed release gates, not measured current JMT performance. Record the actual test protocol and observed results when implementation is ready.

### 14.6 Remaining evidence gaps and exact next step

- Khan Academy Reimagined and MyStudyLife private task workflows still need an authorised demo/account to validate actual timings, edit behavior and device/network recovery. No private account was created or accessed.
- ACS, Shikho and 10 Minute School authenticated student dashboards, actual playback checkpoints, downloads, offline behavior and role-specific help remain unverified.
- 10 Minute School's Cloudflare challenge remains untouched. Use official videos/help pages or an authorized demo if a decision depends on private behavior; do not bypass the challenge.
- No screenshot-based 390 px mobile visual audit was completed in this session. Browser DOM/accessibility inspection is not pixel-level visual QA.
- No application source, database, migration, payment, entitlement or Render configuration was changed in this tranche.

**Next task:** have the owner review the matched-task evidence and JMT acceptance criteria in Section 14. After that review, convert the approved decisions into the Student Today product/design spec, then reconcile the PR #84 test assertion and return to the existing Student Today stack. Keep all feature PRs draft/unmerged; do not merge or deploy. The offline-recording Storage E2E gate remains blocked by the absence of an authorised synthetic staff/student session and must not be claimed complete.
