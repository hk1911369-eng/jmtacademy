# JMT ACADEMY — COMPLETE PRODUCT DESIGN & EXPERIENCE EXECUTION PROMPT

**Project:** JMT Academy  
**Repository:** https://github.com/hk1911369-eng/jmtacademy  
**Canonical base:** `main` at recovery commit `f92f28d0d80226690896a5b85710728564971865`  
**Execution branch:** `redesign/jmt-complete-product-experience-001`  
**Mission:** Design and implement the complete future JMT Academy product—not a cosmetic revision of the old website.

---

## 0. Non-negotiable design mandate

You are designing a complete education technology product and institutional experience. You are NOT refreshing the old website with new colors, typography, cards, filters, shadows or a prettier homepage.

The current merged redesign PR #116 is an incomplete first pass. The owner explicitly rejected it as the finished redesign. Treat it as code to audit and selectively reuse, not as the design blueprint or acceptance baseline.

The target is a coherent, premium, internationally credible **Learning Experience OS** that makes every intended product capability visible, navigable and demonstrable across public website, authentication, student, AI, academic, teacher, guardian, administration, finance and community experiences.

Backend engineering is incomplete in places. That does not justify omitting a product capability from the frontend. Design the complete intended workflow and use honest, labelled prototype states where real services do not yet exist. Never represent a prototype as a live integration, successful authentication, real AI result, real payment, real attendance or actual academic record.

Do not start by editing CSS. Recover the complete scope, map the journeys, benchmark credible products and open-source implementations, explore three distinct design directions, then build the selected system.

## 1. Product strategy

Build around three strategic priorities:

1. **JMT Learning Experience OS** — the operating environment for learning: personalised academic home, next-best action, planner, class continuity, focus, mastery feedback, catch-up, accessible mobile workflows, low-bandwidth resilience and coherent navigation.
2. **JMT Intelligence Engine** — a distinct suite of explainable academic AI capabilities: Exam Question Predictor, JMT AI Teacher, personalised learning, adaptive revision, mastery/mistake memory, recommendations, doubt solving and academic insights.
3. **Complete Learning Ecosystem** — courses, lessons, live and recorded classes, assessments, labs, productivity tools, community, teacher/guardian/admin workspaces, offline entitlements, finance, support, reporting and integrations.

The experience must feel like one connected institution and product, not a set of unrelated dashboard templates.

## 2. Complete scope to design

Recover additional requirements from project history and source specifications. This prompt is a minimum baseline, not permission to omit unlisted features.

### 2.1 Public institutional experience
- Original premium homepage with institutional story, educational philosophy, credibility, outcomes only where verified, learning model and technology.
- Admissions, applications, eligibility, programme discovery, course detail, curriculum, faculty/teacher profiles, institutional history, facilities, events, announcements, news, academic information, contact and support.
- Distinct public navigation and clear conversion journeys.
- English and Bangla content and route-preserving language switch.
- Mobile navigation and accessible page structures.

### 2.2 Identity and authentication
Design the complete journeys and states for:
- Google sign-in.
- Facebook sign-in.
- Phone-number login and OTP verification.
- Email/password login.
- Registration and account recovery.
- Session persistence and automatic return where supported.
- Account onboarding, profile completion and identity settings.
- Session/device management and secure logout.
- Role-aware landing, navigation and permission-denied states.

A contact-phone field is not phone authentication. An OAuth button is not an OAuth integration. Until provider setup and callback flows are implemented and verified, mark the relevant actions as prototype/integration pending. Do not fake a successful identity verification.

### 2.3 Student Learning OS
Design a real student operating environment:
- Student Today dashboard and personal profile/academic identity.
- Enrolment, programme, cohort, batch and timetable.
- Attendance, absences, attendance history, explanations and submission workflows.
- Academic calendar, schedule, reminders and deadlines.
- Courses, modules, lessons, live classes, recordings and resume learning.
- Learning progress, syllabus coverage, concept mastery and knowledge gaps.
- Assignments, practice, examinations, results, grades and feedback.
- Performance analytics, achievements and certificates.
- Fees, payment status, financial records, transaction history and receipts.
- Notifications, messages, community, preferences and settings.
- Academic planner, annual/daily plan, focus routines, study hours, exam countdowns, missed-class catch-up and plan repair.

Student Today must answer: what matters now, why it matters, what the learner should do next, and how progress is measured. Avoid a generic collection of KPI cards.

### 2.4 JMT Intelligence Engine
Every major AI capability needs a meaningful, distinct workflow, not a decorative card or a single generic chat screen.

**Exam Question Predictor AI**
- Select exam, board, year, subject, paper, chapter, topic, question type and marks.
- Display corpus coverage, source provenance, syllabus version, historical sample size and confidence/uncertainty.
- Show predicted topic priorities, evidence, practice sets and revision actions.
- Back-test against chronological holdout sets and expose calibration/limitations.
- Never promise exact questions or guaranteed exam outcomes.

**JMT AI Teacher**
- Bangla/English syllabus- and textbook-grounded tutor.
- Stepwise explanations, derivations, formulas, examples, hints-first/Socratic support, quizzes and misconception correction.
- Source references, confidence/uncertainty, context continuity and teacher escalation.
- Separate teacher-approved knowledge from generated drafts.

**Additional AI workflows**
- Personalised learning recommendations.
- Adaptive learning paths and study plans.
- Weak-topic and knowledge-gap detection.
- Intelligent revision/spaced repetition.
- Mistake memory and retesting.
- Exam preparation assistant and generated practice questions.
- AI doubt solver, with text-first input; image/OCR/voice only when privacy and quality are addressed.
- Performance analysis, readiness indicators and academic insights.
- Teacher AI authoring for draft questions, explanations, notes and lesson plans, with review/approve/publish states.

AI-generated high-stakes academic judgements must not silently become final grades or institutional records. Explain why recommendations are made and provide ways to correct learner context.

### 2.5 Academic platform
- Course/programme management, modules, lessons and learning resources.
- Video playback, bookmarks, notes, resume position, captions/transcripts when available.
- Digital classroom and live/recorded class continuity.
- Assignments, submissions, question banks, tests and examination workflows.
- Objective auto-marking and teacher marking for subjective answers.
- Rubrics, feedback, results, grade history and academic reporting.
- Syllabus mapping and curriculum progress.
- Teacher-approved certificates and achievements.

Give the lesson/classroom interface the same design depth as the homepage. Design the actual learning task, player, notes, transcript, questions, resources, progress and navigation—not only a player shell.

### 2.6 Virtual Lab Network
- Curriculum-mapped Physics, Chemistry, Biology, Higher Mathematics and ICT experiences.
- Physics: projectile motion, graphs, double pendulum, optics, waves, gas laws and other recovered modules.
- Chemistry: electrochemistry, kinetics, equilibrium and other recovered modules.
- Biology: photosynthesis, inheritance, microscopy, cell division and other recovered modules.
- Mathematics: matrix/vector experiments, graphing and interactive problem solving.
- Lab notebooks, hypotheses, controls, observations, evidence, saved experiments, reports and teacher feedback.
- Clear simulation assumptions and learning objectives.
- Code/SQL execution must be isolated and resource-limited; never expose production data or arbitrary server/network execution.

### 2.7 Learning community and academic productivity
- Subject/chapter discussions, doubt posts, peer help and teacher participation.
- Notes library with preview, attribution, comparison, annotation, bookmarks, download and quality signals.
- Study groups, moderation, reporting, blocking/muting and minor-safe privacy.
- Advanced scientific calculator with equations/history.
- Formula library, graph plotter, matrix/vector tools and unit conversion.
- HTML/CSS/JavaScript live preview, SQL sandbox and C programming output, with safe isolated execution.
- Focus/Pomodoro/deep-work modes, optional routines, distraction-light mode, user-controlled theme/font/reduced-motion preferences and quiet hours.
- Video library, playlists, continue-watching and learning-resource collections.

### 2.8 Teacher workspace
- Teacher Today, profile and workload.
- Classes, cohorts, students and verified roster.
- Attendance marking and absence follow-up.
- Lesson planning, course/module/lesson publishing and resource management.
- Live class scheduling and recordings.
- Assignment creation, submissions, review and feedback.
- Question bank, assessment authoring, marking, rubrics and grade release.
- Student progress, weak-topic and intervention insights.
- AI-assisted draft authoring with teacher review.
- Communication, announcements, reports, permissions and settings.

### 2.9 Guardian/parent workspace
- Secure relationship invitation, identity/channel verification, student consent/assent as required, academy approval and revocation.
- Scoped learner overview: attendance, progress, calendar, notices, fees and relevant communication.
- Clear boundaries on what guardians can see or do.
- No student impersonation, automatic role inheritance or unrestricted access to private student notes/messages.
- Relationship history and auditable access.

### 2.10 Administration and institutional operations
- Admin Today and operational overview.
- Admissions and application review.
- Student, teacher and staff management.
- Courses, programmes, cohorts, batches and roster operations.
- Attendance and academic operations.
- Assessment/examination administration and results publishing.
- Finance, receiving methods, payment verification, reconciliation and reporting.
- Notifications, announcements, support and issue resolution.
- Role/permission management, audit history and institutional configuration.
- Distinct role-specific interfaces; never assume every admin has every permission.

### 2.11 Finance and receiving
The intended product must not inherit the old payment interface's limitations. Design for:
1. Bank payment receiving.
2. Google Pay receiving, subject to country, product and merchant availability.
3. bKash merchant receiving.
4. Other supported receiving methods through a provider-neutral architecture.

Include method selection, instructions, amount/fee breakdown, reference and proof submission where applicable, pending/reviewed/confirmed/rejected/failed states, history, receipts, verification, reconciliation, refund/correction workflows where supported, role separation and audit history.

Do not claim Google Pay supports every merchant flow or direct receiving in Bangladesh without checking official country/product documentation. Do not treat a personal transfer as a merchant integration. Real collection needs merchant/bank onboarding, credentials, supported APIs, signed callbacks/webhooks, idempotency, reconciliation and explicit authorisation. Never let frontend state mark a payment as paid.

### 2.12 Offline and continuity
- Offline-first PWA/library for eligible lessons and resources.
- Encryption and account-scoped local storage, integrity/checksum verification, versions, expiry/revocation, durable outbox, idempotent sync and conflict resolution.
- Clear downloaded/queued/syncing/synced/conflict/expired/revoked/error states.
- Do not claim payment, grades, attendance or exam submission succeeded offline before server confirmation.
- Offline-batch recorded-class entitlement based on an authorised roll-number registry, duplicate checks, cohort binding, transfer/revocation and audit trail. Online students cannot self-grant offline benefits.

### 2.13 Notifications, search and support
- Student/teacher/guardian/admin notification centres.
- Attendance, absence, payment, class, assignment, exam and course alerts.
- Preferences, categories, read/unread, quiet hours and meaningful deep links.
- Permission-aware search across courses, lessons, syllabus, notes, questions, labs and community.
- Help centre, support requests, status/error recovery and operational guidance.

## 3. Required design discovery and benchmarking

Before locking the visual direction:
1. Read the complete North Star, Top 10, roadmap, atomic backlog, detailed screen catalogue and relevant open PR specifications.
2. Recover every feature and interaction from prior project records and repository history. Build a deduplicated feature inventory with source links, target user, value, screens, workflow, status, backend/integration dependency, prototype possibility and acceptance criteria.
3. Inspect current main and production; compare PR #116 with the actual target scope. Identify old layouts and patterns that should be replaced.
4. Benchmark credible global education products and best-in-class specialist tools for each feature family: learning OS, AI tutor, predictor/revision, course/classroom, labs, assessment, community, offline, guardian, teacher/admin and finance. Include relevant open-source implementations.
5. For each reference, record what it does well, its interaction model, evidence/source, licence/technical suitability where relevant, limitations, and what JMT can do better. Do not blindly clone a competitor or present unsupported market claims.
6. Prefer mature, free/open-source libraries or projects where they genuinely solve a problem. Verify maintenance, licence, security, accessibility, mobile support and integration fit. Credit them in source/technical docs, not with unnecessary public-facing credits. Avoid reinventing proven primitives.

Deliver the benchmark as a feature-by-feature reference matrix, not a moodboard alone.

## 4. Three genuinely distinct design directions

Create three distinct, inspectable coded directions. Do not blend them.

- **A — Editorial Academic:** typographic, literary, scholarly, editorial, human and institutionally authoritative.
- **B — Contemporary Scientific:** experimental, precise, data-rich, technology-forward, interactive and scientifically expressive.
- **C — Modern Global Institution:** refined, calm, confident, international, systematic and premium.

Compare all three on exactly the same six experiences:
1. Homepage.
2. Course discovery.
3. Course detail.
4. Student dashboard.
5. Lesson/classroom interface.
6. Mobile homepage.

For each direction, use the same content, same product scope, same data density and comparable interaction depth. The mobile homepage must be a real responsive implementation, not a cropped desktop artboard. Compare readability, hierarchy, trust, navigation, learning focus, information density, Bangla typography, accessibility, mobile usability, distinctiveness and extensibility across all portals.

Recommend one direction with explicit trade-offs. The owner must be able to inspect working coded screens and interactions, not just descriptions. The previous navy/ivory/jade/copper Direction C palette is a reference only; reassess it rather than inheriting old layouts.

## 5. Visual and interaction principles

- Premium does not mean ornamental. Use restraint, purposeful contrast, strong type, considered spacing and precise information hierarchy.
- The product should look and behave like a global institution and a serious learning system, not a local coaching-centre template.
- Distinct public and role-specific portal navigation, but one coherent design language.
- Strong Bengali typography and real bilingual content—not machine-translated placeholder fragments.
- Data visualisation must answer a question and explain units/time ranges; no decorative charts or fake numbers.
- Every interactive element has a meaningful outcome, feedback and recovery path.
- Design loading, empty, error, offline, permission-denied, disabled, success, pending, review and conflict states.
- Responsive Android-first touch targets and readable density; keyboard focus, screen-reader semantics, WCAG 2.2 AA contrast, reduced motion and zoom.
- Support slow networks and interrupted sessions gracefully.
- Avoid generic card grids, excessive gradients, glassmorphism, shadows, animation, clutter, tiny typography and arbitrary dashboard KPIs.
- Do not use fake institutional statistics, fake testimonials, fake teacher profiles or fake real-student data.
- Prototype records must be visibly tagged as demonstration data and isolated from production business data.

## 6. Information architecture and navigation

Create a sitemap and feature-to-route/workflow matrix before implementation. At minimum map these route families:
- Public/institution/admissions.
- Login/register/OTP/OAuth/recovery/onboarding/account.
- Student Today/profile/planner/calendar/attendance/courses/classroom/assignments/exams/results/fees/receipts/notifications/community/settings.
- AI Teacher/Predictor/Exam War Room/doubt solver/personalised plan/weak topics/revision/mistake memory.
- Labs/notebooks/productivity toolkit/offline library/video archive.
- Teacher Today/classes/roster/attendance/lesson studio/assignments/assessments/marking/insights/communication.
- Guardian relationship/learner overview/attendance/progress/calendar/fees/notifications.
- Admin operations/admissions/students/staff/courses/cohorts/attendance/exams/finance/providers/reconciliation/roles/audit/settings.
- Search/support/help.

Use clear role-aware navigation and preserve context when changing language or moving through a learning task. Define deep links and breadcrumbs. Do not create orphan routes. Each feature must have a defined entry point, journey, completion state and way back to the learner's context.

## 7. Implementation truth model

Every screen, action and integration must be classified in code/docs as one of:
- **Live and verified:** genuinely connected to existing service and tested.
- **Existing but incomplete:** some working behaviour; gaps stated.
- **Frontend prototype:** local interaction or labelled fixture only.
- **Integration pending:** interface designed, provider/service not connected.
- **Backend engineering pending:** workflow design visible; server/data contract not implemented.
- **Requires product decision:** blocked on a real unresolved decision.

Never imply a prototype button successfully performs a real external action. Prototype interactions should still be useful: allow navigation, validation, state transitions, example outputs and user evaluation, with a persistent “Prototype / demonstration” marker and clear explanation of what is not connected.

## 8. Technical and security constraints

- Inspect repository architecture before implementation; preserve Next.js, React, TypeScript and Supabase where suitable.
- Reuse existing services and business logic; avoid unnecessary dependencies.
- Preserve auth, role permissions, RLS assumptions, data contracts, enrolment, lesson progress, assessments, validation and privacy.
- No schema/migration/RLS, production DB/data, environment, credentials, payment-provider activation, paid-service purchase or deployment change without task-specific explicit approval.
- Do not weaken security to make a demo easier. Prototype fixtures must be isolated and never become real production records.
- Provider secrets stay server-side. Client cannot authoritatively confirm payments, grades, attendance or identity.
- Use secure isolation for code/SQL labs. Never execute arbitrary learner code in the application server with production credentials or unrestricted network access.
- Guardian data is consent- and permission-scoped.
- Offline entitlements and financial status are server-authoritative.
- Preserve open-source licences and notices in code and technical docs.
- Do not overwrite, abandon or blindly merge unrelated branches/PRs. Reconcile old-base specifications against current main.

Previously documented EIRS allowed/prohibited paths are not automatically authoritative; inspect the current task capsule and live EIRS docs before work. Run preflight before changes. Do not manually edit the evidence ledger or fabricate evidence.

## 9. Execution phases and deliverables

### Phase 1 — Product recovery
Deliver:
- Consolidated, deduplicated atomic feature inventory.
- Source/provenance register.
- Current-main route/component/permission audit.
- PR/branch reuse map.
- Production-visible synthetic/test-data investigation.

### Phase 2 — Product architecture
Deliver:
- Complete sitemap.
- Role-based navigation model.
- Feature-to-screen and workflow matrix.
- Key end-to-end user journeys.
- Real/prototype/integration/backend status map.
- Data, permission and integration dependencies.

### Phase 3 — Research and design exploration
Deliver:
- Feature-by-feature product benchmark and open-source evaluation.
- Three coded visual directions on the same six screens.
- Comparison and recommendation with trade-offs.
- Selected design system: tokens, typography, Bangla, spacing, grids, components, states, accessibility and motion rules.

### Phase 4 — Full product implementation
Implement complete journeys, not isolated screens. Build public/institutional experience, identity, Student OS, AI ecosystem, academic/classroom, labs/toolkit/community/offline, teacher, guardian, admin and finance. Ensure every inventory item has a route/screen or documented reason it is deferred.

### Phase 5 — Responsive and bilingual completion
Implement all relevant workflows in English and Bangla; preserve current route/context on language switch. Verify mobile, tablet, laptop and desktop. Include accessibility, low-bandwidth, offline and recovery states.

### Phase 6 — Verification
Route-by-route test navigation, forms, validation, state transitions, language, viewport, keyboard, focus, permissions, console errors, links, loading/error/empty states and regressions. Use authenticated sessions only where legitimately available. Use labelled fixtures for prototype journeys. Verify real provider integrations independently; do not infer from the presence of a button.

### Phase 7 — Delivery
Maintain `docs/CURRENT_WORK_STATE.md` and the complete redesign handoff with:
- Completed and incomplete features.
- Route-level implementation status.
- Real/prototype/backend/integration labels.
- Test and visual inspection evidence.
- Known defects and blockers.
- Current branch, exact commit, PR, checks and deployment status.
- Next concrete task.

## 10. Acceptance criteria

The redesign is not accepted because a homepage looks better or because a feature card exists.

Acceptance requires:
- A coherent, original, premium product identity.
- Complete documented scope and route map.
- The six comparable design explorations and reasoned selected direction.
- Public, authentication, student, AI, academic, teacher, guardian, admin, finance, communication, labs, community, toolkit and offline experiences.
- Meaningful end-to-end journeys for every feature marked implemented.
- Honest prototype labels for backend/integration gaps.
- Complete Bangla/English coverage and responsive layouts.
- Accessible states and secure permission boundaries.
- No fake real-world data, transactions or AI claims.
- Route-by-route functional and visual evidence.
- No critical regression to existing verified behaviour.
- Accurate handoff and explicit unresolved gaps.

**Final instruction:** Build the product we intended—not a polished version of the limitations we started with. Do not stop at the homepage. Do not call the work complete until the entire product scope has been mapped, implemented or explicitly accounted for, and verified.


## 11. Permanent founder governance and continuity

Before each session, read the Founder Project Constitution, North Star, Best-in-Class Benchmark Standard, Founder Lecture Archive and CURRENT_WORK_STATE. The archive is append-only; preserve original wording, rationale, operational impact and supersession history. Do not claim perfect model memory—use these committed records as the verifiable source of truth.

Permanent rules:
- Benchmark every feature against the strongest relevant products and credible open-source/research alternatives. Inspect real workflows, identify strengths/weaknesses/complaints/unknowns, define matched-task acceptance criteria, build an original JMT solution, test against the same tasks and report wins/ties/losses honestly. “100x better” is an ambition, not a measured claim without evidence.
- Strategic order: Learning Experience OS; Intelligence Engine with separate AI Teacher and Exam Question Predictor; Complete Learning Ecosystem.
- JMT means Jayed, Mohammad and Talha; preserve equal visual dignity in identity symbolism. JMT is multi-subject, not Chemistry-only.
- HSC 2027 = 2025–26 XI intake; HSC 2028 = 2026–27 XI intake. Keep cohort, syllabus version, batch, cycle, duration and entitlement validity explicit.
- “Offline academy” means physical classroom attendance. Free missed-class recordings are limited to approved physical students with authorized roll numbers and server-enforced cohort/batch/period entitlements.
- Manual bKash/Nagad/Rocket claims are not automatic gateway integration; a claim is not a verified payment. No real-money activation without explicit approval and verified prerequisites.
- Keep Production/Test projects separate. No risky migrations, production data changes, secrets changes, payment activation, merge or deployment without explicit task-specific approval.
- Report evidence as PASS, FAIL, BLOCKED, NOT RUN or NOT VERIFIED. A mergeable PR, successful build or live deployment does not prove an accepted user journey.
- Take initiative and do the work; do not make the owner repeat known requirements or perform avoidable chores. Keep CURRENT_WORK_STATE as the live checkpoint and read it back after updates.


## 12. Canonical execution records

Use these committed records as the working source of truth; do not rely on conversational memory alone:

- `docs/JMT_ACADEMY_COMPLETE_PRODUCT_REDESIGN_HANDOFF.md` — mission, owner corrections, production/current-main findings, founder governance and continuation state.
- `docs/JMT_ACADEMY_PRODUCT_ARCHITECTURE_AND_BENCHMARK_V1.md` — concise architecture and route baseline.
- `docs/superpowers/specs/JMT_COMPLETE_PRODUCT_FEATURE_INVENTORY_V1.md` — recovered feature families, atomic acceptance IDs, PR #42/#64 reuse map, Student Today boundaries, permissions, E2E gates and product standard.
- `docs/superpowers/specs/JMT_FEATURE_BENCHMARK_MATRIX_V1.md` — competitor/open-source references, licence gates, matched-task measurement and research gaps.
- `docs/superpowers/specs/JMT_PRODUCT_SITEMAP_AND_ROLE_NAVIGATION_V1.md` — role navigation and end-to-end user journeys.
- `docs/superpowers/specs/JMT_PR42_PR64_RECOVERY_MATRIX_V1.md` — precise 424-file/19-file recovery and reuse-risk map.
- `docs/CURRENT_WORK_STATE.md` and `.jmt/task-capsule.json` — live checkpoint and active scope.
- Founder Project Constitution and append-only Founder Lecture Archive on governance PR #83; FL-015 records the complete-product correction.

These documents are a recovery baseline, not a claim that all 54 PR #42 research files, all current server actions/RLS policies, production synthetic data or runtime workflows have been fully audited. Finish the named discovery gates before selecting a final design or claiming feature acceptance.


---

## Mandatory design quality governance

Before every UI/design implementation, read and follow `docs/JMT_PRODUCT_DESIGN_QUALITY_STANDARD_V1.md`. It is mandatory and supplements—not replaces—the active task capsule, live EIRS instructions, security boundaries, product inventory, sitemap and benchmark matrix.

In particular:
- Research current official guidance and relevant products before selecting patterns; document evidence, trade-offs, licence, maintenance, accessibility, mobile fit and unknowns.
- Do not confuse CSS blur with Liquid Glass. Treat Liquid Glass as a selective functional-layer reference; keep content surfaces calm and legible, use robust fallbacks, and test contrast, reduced transparency/motion and performance.
- Build a coherent JMT design system and task-centred workflows, not generic dashboard templates or fashionable decoration.
- Treat mobile Android and Bangla/English parity as first-class requirements.
- Every control must work and provide feedback/recovery. Every screen needs loading, empty, error, denied, offline/stale and relevant pending/success states.
- Visual inspection, interaction testing, keyboard/screen-reader review, responsive checks, accessibility and performance evidence are separate acceptance gates. Passing CI is not visual acceptance.
- No design direction or feature is “world-class” or accepted without evidence and the required owner decision.
