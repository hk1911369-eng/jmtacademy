# JMT Academy — Recovered Feature Inventory & Product Route Matrix v0.1

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Baseline:** main at f92f28d0; product charter recovered from North Star PR #64, Learning OS roadmap/atomic backlog PR #42 branch, screen catalogue and role-specific specs PR #64, owner handoff and shared project conversations.  
**Important:** This is a source-linked recovery baseline, not a claim that every historical conversation and every one of the 424 files in PR #42 has been atomically reviewed. Continue deduplication and append discoveries rather than silently dropping them.

## 1. Status vocabulary and interpretation

- **Existing and verified:** runtime/browser workflow has been directly exercised at the stated scope.
- **Existing but incomplete:** source/routes/components exist, but material journey, state, responsive, language, security or runtime acceptance is missing.
- **New frontend required:** no complete corresponding screen/workflow was found; build it as a demonstrable prototype.
- **Prototype ready, backend pending:** use only after a real frontend prototype has been implemented and labelled.
- **Integration pending:** interface/flow is required but provider/service setup is not connected or verified.
- **Requires product clarification:** a policy, jurisdiction, provider or owner decision must be resolved before presenting it as a live capability.

Source-code presence or a source-regex test is not runtime verification. Never mark a feature complete merely because a card or route exists.

## 2. Strategic product pillars

| Priority | Product system | Required outcome | Current baseline |
|---|---|---|---|
| P1 | JMT Learning Experience OS | Student-first, connected learning journey, next best action, planner, focus, mastery feedback, mobile/low-bandwidth continuity | Existing but incomplete |
| P2 | JMT Intelligence Engine | Predictor, AI Teacher, personalised learning, adaptive revision, evidence and explainable insights | Foundations partial; complete learner-facing AI not evidenced |
| P3 | Complete Learning Ecosystem | Academic delivery, labs, assessments, community, roles, finance, guardians, offline and operations | Many partial modules; broad missing journeys |

## 3. Public institution and admissions

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| PUB-01 | Premium institutional homepage and identity | / | Existing but incomplete | Full product story, visual identity and real content |
| PUB-02 | About, mission, learning approach, facilities, policies | /about, new institutional sections | Existing but incomplete | Verified institutional facts/assets |
| PUB-03 | Multi-subject catalogue and discovery | /courses | Existing but incomplete | Subject/programme catalogue; search/filter/sort states |
| PUB-04 | Course detail, outcomes, syllabus, teacher, format, fees, schedule | /courses/[slug] | Existing but incomplete | Published/closed/unavailable states; no invented facts |
| PUB-05 | Admission/application journey and status tracking | /apply, admissions status | Existing but incomplete | Current application and enrolment contracts |
| PUB-06 | Faculty/teacher profiles and verified expertise | public faculty directory/detail | New frontend required | Verified biographies and permissioned assets |
| PUB-07 | News, events, announcements and academic calendar | public news/events | New frontend required | Published content source and archive |
| PUB-08 | Contact, help, support and legal information | /contact, /help, /privacy, /terms | Existing but incomplete | Bilingual content, support states |
| PUB-09 | English/Bangla locale and context-preserving switch | global shell | Existing but incomplete | All route copy, dates, BDT, Bangla typography |

Target programme/subject catalogue recovered from PRODUCT_SCOPE: HSC 2027, HSC 2028, Admission Batch; Physics, Chemistry, Biology, Mathematics, Higher Mathematics, English, Bangla and ICT. Subject/programme names are catalogue data, not hard-coded enums; support future commerce/humanities and new subjects through admin workflows where approved.

## 4. Identity and account lifecycle

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| AUTH-01 | Email/password login | /login | Existing but incomplete | Redesign entire experience |
| AUTH-02 | Google sign-in | /login/provider | Integration pending | Supabase OAuth/provider configuration |
| AUTH-03 | Facebook sign-in | /login/provider | Integration pending | Supabase OAuth/provider configuration |
| AUTH-04 | Phone-number login | /login/phone | Integration pending | Country-aware phone validation and provider |
| AUTH-05 | OTP request, resend, expiry, verify and recovery states | /login/otp | Integration pending | Rate limits, abuse controls, delivery provider |
| AUTH-06 | Registration and student onboarding | /register, onboarding | Existing but incomplete | Role-safe public signup; student-only by default |
| AUTH-07 | Password reset/recovery and account lifecycle | /forgot-password, /reset-password, status pages | Existing but incomplete | Email/OTP verification, expired/invalid states |
| AUTH-08 | Persistent session / automatic return / secure logout | global identity shell | Existing but incomplete | Session refresh and stale-session handling |
| AUTH-09 | Profile completion and account preferences | profile/settings | Existing but incomplete | Verified identity fields, privacy |
| AUTH-10 | Role-aware routing and account status | student/teacher/staff/admin/guardian | Existing but incomplete | Server authorization remains security boundary |

Phone on registration is only a contact field, not phone login. Do not conflate them.

## 5. Student Learning Experience OS

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| STU-01 | Student Today / personal academic command centre | /student | Existing but incomplete | Recompose around one explainable next action |
| STU-02 | Student identity/profile and enrolment | /student/profile | Existing but incomplete | Protected profile and course records |
| STU-03 | Course library, enrolled/saved/discoverable states | /student/courses | Existing but incomplete | Active entitlement and discovery separation |
| STU-04 | Course home, chapter/lesson outline | /learn/[courseId] or dedicated course home | Existing but incomplete | Current course route combines several contexts |
| STU-05 | Lesson player, playback, notes/resources/discussion | lesson workspace | Existing but incomplete | Checkpoint integrity, accessible controls |
| STU-06 | Live class schedule, join, reconnect, after-class | classes/live class | Existing but incomplete | Trusted class state and provider link |
| STU-07 | Video/recording archive, transcripts, bookmarks, continue watching | learning archive | New frontend required | Media rights, entitlements, real transcript metadata |
| STU-08 | Attendance history: present/absent/late/excused | attendance/report | Existing but incomplete | Current student view bounded to latest 100 rows |
| STU-09 | Absence explanation/correction request and status | attendance detail | New frontend required | Approved correction policy and audit |
| STU-10 | Attendance rate with eligible-session denominator | attendance report | New frontend required | Session model/denominator currently absent |
| STU-11 | Academic calendar: class, quiz, exam, assignment, notices | planner/calendar | Existing but incomplete | PR #68 design branch; read-only limits documented |
| STU-12 | Annual/term/weekly/daily planner | planner | New frontend required | Availability, syllabus, exams, tasks |
| STU-13 | Student availability, sleep/wake, study windows, breaks/rest days | planner settings | New frontend required | User-controlled inputs; avoid over-planning |
| STU-14 | Adaptive replanning and missed-class catch-up | planner recovery | New frontend required | Preserve fixed events and completed work |
| STU-15 | Goals, check-ins, weekly review and plan history | planner/goals | Existing but incomplete | Current goal UI only exposes limited lesson completion |
| STU-16 | Spaced revision, due tasks and retest loop | revision workspace | Existing but incomplete | Current fixed 1/3/7/14/30-day scheduler is baseline, not personalised model |
| STU-17 | Concept mastery, evidence, confidence and recency | learning insights | Existing but incomplete | Sparse evidence must not become false certainty |
| STU-18 | Mistake memory and misconception resolution | learning insights | Existing but incomplete | Correction evidence and resolved/unresolved states |
| STU-19 | Progress reports, report cards, results and published marks | progress/results | Existing but incomplete | Recorded/provisional/published/corrected/unavailable distinctions |
| STU-20 | Fees, payment history, due dates and official receipts | /student/fees, /student/receipt/[id] | Existing but incomplete | Current manual claim history/receipt only |
| STU-21 | Notifications, reminders and preferences | inbox/settings | Existing but incomplete | Current in-app list has limited categories; no verified push/SMS/email scheduler |
| STU-22 | Language, accessibility, privacy, session and account settings | profile/settings | Existing but incomplete | Bangla and accessible states |

## 6. Intelligence Engine and AI

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| AI-01 | JMT AI Teacher: grounded multi-subject tutor | /student/ai-teacher | New frontend required | Approved corpus, retrieval, AI gateway and evaluation |
| AI-02 | Hints-first/Socratic, worked examples, difficulty controls | AI Teacher session | New frontend required | Pedagogy and teacher-reviewed acceptance set |
| AI-03 | Bangla/English subject terminology and notation | AI Teacher session | New frontend required | Bilingual subject benchmark |
| AI-04 | Source/lesson citations and uncertainty display | AI Teacher session | New frontend required | Provenance and retrieval |
| AI-05 | AI doubt solver, text-first question intake | /student/doubts/solve | New frontend required | Context classification, teacher escalation |
| AI-06 | Image/OCR and voice doubt input | doubt solver | Requires product clarification | Privacy, consent, quality and temporary-file retention |
| AI-07 | Exam Question Predictor | /student/question-predictor | New frontend required | Lawful historical question corpus and temporal validation |
| AI-08 | Exam readiness, likely topic/format and uncertainty | Predictor/Exam War Room | New frontend required | Back-testing, calibration, no exact-question promise |
| AI-09 | Personalised learning recommendations and next-best action | Student Today | Existing but incomplete | Explainable evidence and learner control |
| AI-10 | Weak-topic/prerequisite/knowledge-gap analysis | learning insights | Existing but incomplete | Valid concept graph and evidence thresholds |
| AI-11 | Adaptive study/revision plans | planner/AI insights | New frontend required | Availability and trustworthy learning events |
| AI-12 | Practice-question/explanation generation | practice studio | Integration pending | Model, source rights, quality review |
| AI-13 | Teacher AI authoring with approve/publish workflow | teacher content studio | New frontend required | Generated content remains draft |
| AI-14 | AI evaluation, safety, cost, quotas and retention | AI operations | New frontend required | Server-side gateway, test sets and policy |

## 7. Academic, practice and assessment

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| ASM-01 | Assignments: instructions, deadline, submission, feedback | assessment centre | Existing but incomplete | Draft/version/late policy gaps documented |
| ASM-02 | MCQ quizzes and model tests | assessment centre | Existing but incomplete | Current attempt UI lacks visible timer/navigator/autosave |
| ASM-03 | Written exams and answer submission | exam workspace | Existing but incomplete | Autosave/recovery and finality must be clear |
| ASM-04 | Question bank with syllabus/concept tags | teacher/admin question bank | Existing but incomplete | Content governance and source provenance |
| ASM-05 | Practice Studio and adaptive practice | /practice | Existing on unmerged PR #42 only | Reconcile code/tests; not on current main |
| ASM-06 | Practice ranking by learning need and attempt history | practice workspace | Existing on unmerged PR #42 only | Fairness and historical scoring integrity |
| ASM-07 | Question archive/version history | authoring/review | Existing on unmerged PR #42 only | Deletion must not rewrite past attempts |
| ASM-08 | Teacher marking queue, rubric, feedback and review history | teacher review | Existing but incomplete | Current route lacks full queue/rubric/moderation |
| ASM-09 | Result release, provisional/published/corrected/appeal states | results | New frontend required | Academic policy and audit |
| ASM-10 | Student attempt navigator, saved status, resume and pre-submit review | exam/quiz attempt | New frontend required | Backend autosave and timing contract |
| ASM-11 | Teacher analytics and privacy-thresholded cohort insights | /teacher/learning | Existing but incomplete | Assignment scope and minimum cohort size |
| ASM-12 | Curriculum, syllabus, chapter, concept and book/edition mapping | curriculum atlas | Existing on unmerged PR #96/#42 work | NCTB source provenance and edition rights |

## 8. Virtual labs and academic productivity toolkit

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| LAB-01 | Physics simulations: projectile, pendulum, optics, waves, circuits, motion | /labs/physics | Existing but incomplete; extensive models on PR #42 | Scientific validation and mobile QA |
| LAB-02 | Chemistry: gas laws, kinetics, equilibrium, electrochemistry, titration | /labs/chemistry | Existing but incomplete; PR #42 | Model assumptions and safety notes |
| LAB-03 | Biology: photosynthesis, genetics, microscope, cell division, physiology/ecology | /labs/biology | Existing but incomplete; PR #42 | Curriculum mapping and expert review |
| LAB-04 | Higher mathematics: matrices, vectors, transformations, functions, calculus, statistics | /labs/mathematics | Existing but incomplete; PR #42 | Validated math models |
| LAB-05 | ICT labs: HTML/CSS/JS editor with live preview | /labs/ict/web | New frontend required | Sandboxed execution; no app-server eval |
| LAB-06 | SQL practice with constrained database and output | /labs/ict/sql | New frontend required | Isolated ephemeral sandbox, no production data |
| LAB-07 | C programming exercise/compile/run output | /labs/ict/c | New frontend required | Isolated sandbox and resource limits |
| LAB-08 | Lab notebook, saved experiment, measurements and evidence | lab notebook | Existing on PR #42 only | Private storage, ownership and signed downloads |
| LAB-09 | Practical assignments, rubrics, teacher review history | lab/teacher review | Existing on PR #42 only | Evidence, attribution and assessment policy |
| LAB-10 | Model register, expected-value tests and expert approval | lab admin | Existing documentation/partial tests | Expert review required before publication |
| TOOL-01 | Advanced scientific calculator | /student/toolkit/calculator | New frontend required | Original UI; no Casio branding/assets |
| TOOL-02 | Matrix/vector calculator and visualisation | /student/toolkit/math | New frontend required | Reuse validated numerical libraries if suitable |
| TOOL-03 | Graph plotter and unit conversions | /student/toolkit/graphs | New frontend required | Accessibility and correct units |
| TOOL-04 | Formula library and searchable reference | /student/toolkit/formulas | New frontend required | Rights/provenance for source material |

## 9. Community, notes and social learning

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| COM-01 | Subject/chapter/concept-linked doubts and peer answers | community | Existing but incomplete | Current course discussions are limited |
| COM-02 | Accepted/teacher-verified answer and escalation | community doubt detail | New frontend required | Verified role and teacher assignment |
| COM-03 | Private student notes workspace | /student/notes | New frontend required | Owner-only by default |
| COM-04 | Notes library: publish, save, preview, download, attribute | /community/notes | New frontend required | Copyright and provenance controls |
| COM-05 | Side-by-side note compare, annotate and version | note comparison | New frontend required | Version history and author attribution |
| COM-06 | Note quality rubric and ranked collections | notes discovery | New frontend required | Accuracy, alignment, clarity, originality; not popularity-only |
| COM-07 | Study groups, topic rooms and peer challenges | community/groups | New frontend required | Moderation and minor-safe privacy |
| COM-08 | Opt-in cohort/course leaderboards and badges | community/achievements | New frontend required | Anti-cheat, fair scoring, opt-out; no global minor exposure by default |
| COM-09 | Report/block/mute/moderation and plagiarism/copyright reporting | community safety | New frontend required | Restricted moderation roles and audit |

## 10. Teacher and staff workspace

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| TEA-01 | Teacher Today: next class, urgent queue, unresolved doubts | /teacher | Existing but incomplete | Current landing page is primarily course editor |
| TEA-02 | Assigned courses, cohorts, batches and permissions | teacher workspace | Existing but incomplete | Course assignment and separate physical-batch assignment |
| TEA-03 | Class studio: create/edit/publish lesson and schedule | class studio | Existing but incomplete | Publication safeguards |
| TEA-04 | Live-class controls, join status, attendance and recording | live class studio | Existing but incomplete | Provider capability and trusted state |
| TEA-05 | Attendance roster, bulk marking, absent/late/excused | attendance | Existing but incomplete | Current one-student form; no session ID/denominator |
| TEA-06 | Attendance corrections with reason and audit history | attendance corrections | New frontend required | Correction model/policy |
| TEA-07 | Resource library: upload, preview, version, publish | teacher resources | Existing but incomplete | Private storage, progress and stale-link cleanup |
| TEA-08 | Assignment review queue, rubric, feedback, revision request | teacher review | Existing but incomplete | Current UI lacks full queue/version history |
| TEA-09 | Quiz/written exam/question authoring and scheduling | assessment builder | Existing but incomplete | Draft/publish workflow and secure answer keys |
| TEA-10 | Doubt/discussion inbox and moderation | teacher inbox | New frontend required | Course-scoped access |
| TEA-11 | Evidence-backed learner progress and intervention | /teacher/learning | Existing but incomplete | Privacy thresholds and explanation |
| TEA-12 | Teacher AI content authoring and approval | teacher AI studio | New frontend required | AI gateway, review and audit |
| TEA-13 | Teacher profile, timetable, availability and notifications | teacher profile | New frontend required | Verified assignment and schedule sources |

## 11. Parent / guardian workspace

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| PAR-01 | Separate guardian identity/account | /parent/login, /parent | New frontend required | No guardian role/workspace on main |
| PAR-02 | Invite/link learner and verify channel/relationship | guardian linking | New frontend required | High-assurance relationship policy |
| PAR-03 | Student assent/consent, academy review and dispute | guardian relationship | Requires product clarification | Age, capacity, custody and safeguarding policy |
| PAR-04 | Linked learner selector and visible access scope | guardian home | New frontend required | Relationship state machine |
| PAR-05 | Read-only learner summary and verified progress | guardian home | New frontend required | No private notes, peer data or internal staff records |
| PAR-06 | Attendance/absence and approved correction context | guardian attendance | New frontend required | Data minimisation |
| PAR-07 | Fees, paid/pending/overdue and receipts | guardian finance | New frontend required | Scoped financial visibility |
| PAR-08 | Calendar, upcoming work, notices and teacher updates | guardian updates | New frontend required | Scoped notifications |
| PAR-09 | Revoke, expire, dispute and audit relationship | guardian settings/admin | New frontend required | Server-enforced access and audit |

## 12. Administration and academy operations

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| ADM-01 | Operations overview and exception-first queues | /admin | Existing but incomplete | Current long dashboard lacks full triage |
| ADM-02 | Admissions queue, decision, missing documents and audit | /admin/applications | Existing but incomplete | Current list capped; no full pagination |
| ADM-03 | Course/subject/programme/batch studio and publishing | /admin/courses | Existing but incomplete | Preserve catalogue data model |
| ADM-04 | Student registry, profile, cohort and records | /students/manage | Existing but incomplete | Scoped access and sensitive-field minimisation |
| ADM-05 | Teacher/staff management, permissions and assignments | staff management | Existing but incomplete | Capability-scoped roles and audit |
| ADM-06 | Physical offline batch registry, roll approval and entitlements | offline academy registry | Existing on unmerged PR #42/#73 only | Authorised roster is source of truth |
| ADM-07 | Attendance/exam/class operations and incident queues | /admin/learning | Existing but incomplete | Source-specific workflow states |
| ADM-08 | Finance ledger, fee schedules, discounts/scholarships | /admin/finance | Existing but incomplete | Immutable snapshots and append-only corrections |
| ADM-09 | Payment review, reconciliation, refund and dispute | finance operations | Existing but incomplete | Maker-checker, audit, idempotency |
| ADM-10 | Analytics, CSV/export, data freshness and privacy | reports | Existing but incomplete | Export authorization and audit |
| ADM-11 | Announcements, audience targeting and delivery status | admin communications | Existing but incomplete | Scheduling and delivery service pending |
| ADM-12 | Roles, audit, settings, security and retention | /admin/settings | Existing but incomplete | Admin-only, no destructive silent actions |
| ADM-13 | Community moderation and content governance | admin moderation | New frontend required | Report queues and restricted review |

## 13. Finance and payment-receiving system

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| PAY-01 | Bank transfer receiving with protected destination/instructions | student checkout/finance | Integration pending | Bank account, settlement and verification policy |
| PAY-02 | Google Pay receiving | student checkout/finance | Requires product clarification | Verify product/merchant availability in Bangladesh; do not assume Google Pay consumer wallet equals merchant acquiring |
| PAY-03 | bKash merchant receiving | student checkout/finance | Integration pending | Merchant account/API, signed callback and settlement reconciliation |
| PAY-04 | Other provider-neutral methods | student checkout/finance | New frontend required | Configurable adapters; do not hard-code methods |
| PAY-05 | Method-specific amount/fee, instructions and reference | payment flow | New frontend required | Server-calculated fee snapshot |
| PAY-06 | Manual proof upload and pending verification | payment flow | Existing but incomplete | Current manual bKash/Nagad/Rocket claim workflow |
| PAY-07 | Admin maker-checker review, rejection reason and audit | admin finance | Existing but incomplete | Existing RPC workflow; extend only with approval |
| PAY-08 | Official receipt and payment history timeline | student finance | Existing but incomplete | Current history is limited; status timeline missing |
| PAY-09 | Refund/correction/chargeback and reconciliation | admin finance | Existing but incomplete | Policy and provider events |
| PAY-10 | Signed webhooks, idempotency and settlement matching | backend integration | Integration pending | Backend/provider work not part of this frontend task |
| PAY-11 | Fees, due dates, grace periods and entitlement state | student/admin finance | Existing but incomplete | Historical fee snapshots must not be rewritten |

## 14. Offline, resilience, communication and cross-cutting UX

| ID | Feature / workflow | Primary screens | Status | Dependency / prototype note |
|---|---|---|---|---|
| OFF-01 | Installable mobile-first PWA and low-bandwidth mode | global shell | New frontend required | Service worker and offline strategy later |
| OFF-02 | Eligible content download manager and offline library | /student/offline | Existing on unmerged PR #49–59 only | Explicit entitlement and rights |
| OFF-03 | Encrypted account-scoped local content | offline library | Existing on unmerged PR #58 only | Key lifecycle and device storage |
| OFF-04 | Durable outbox and conflict-aware sync | offline status | New frontend required | Server sync protocol pending |
| OFF-05 | Safe offline draft/resume; never claim exam/payment finality offline | assignments/notes | New frontend required | Conflict policy and server confirmation |
| OFF-06 | Physical offline recording entitlement and secure player | offline archive | Existing on unmerged PR #73/#42 only | Approved roll, batch and active entitlement |
| COMMS-01 | In-app notifications, read/unread and category filters | inbox | Existing but incomplete | Existing limited categories/list |
| COMMS-02 | User category preferences, quiet hours and digests | notification settings | New frontend required | Preference and scheduler backend absent |
| COMMS-03 | Email/SMS/push/WhatsApp delivery and retry health | notification centre | Integration pending | Delivery providers, consent, receipts |
| COMMS-04 | Student/teacher/admin messaging and announcements | messaging | Existing but incomplete | Role scope, moderation and retention |
| UX-01 | Liquid Copy, Hold to Delete, Slide to Pay, Voice Note, Elastic Volume, Share Bloom, Live Search, Cart Stepper, Theme Switch | appropriate product contexts | New frontend required | Historical interaction concepts; implement only where useful, accessible and reduced-motion-safe |
| UX-02 | Light/dark, focus, font sizing, reduced motion and high contrast | preferences | Existing but incomplete | User-controlled; no coercive theme |
| UX-03 | Search across courses, lessons, syllabus, notes, questions, labs and community | global search | New frontend required | Permission-aware indexed search |
| UX-04 | Loading/empty/unavailable/partial/error/success/permission states | every route | Existing but incomplete | Never show zero when a source failed |
| UX-05 | Keyboard, screen reader, 44px touch targets, Bangla layout, 200% zoom | all surfaces | Existing but incomplete | WCAG 2.2 AA and manual device testing |
| UX-06 | Privacy, minor safety, data export and account lifecycle | settings/admin | Existing but incomplete | Policy and audited controls |

## 15. Product sitemap / proposed route map

Final names must be reconciled with the actual screen catalog before implementation. These are route families, not a claim that every URL already exists.

- **Public:** /, /about, /programmes, /courses, /courses/[slug], /faculty, /events, /news, /admissions, /apply, /contact, /help, /legal.
- **Identity:** /login, /login/google, /login/facebook, /login/phone, /verify-otp, /register, /onboarding, /forgot-password, /reset-password, /account.
- **Student:** /student, /student/profile, /student/courses, /student/planner, /student/calendar, /student/attendance, /student/results, /student/fees, /student/notifications, /student/notes, /student/offline, /student/video-library, /student/community.
- **Learning/AI:** /courses/[slug]/learn, /learn/[courseId], /student/ai-teacher, /student/question-predictor, /student/doubt-solver, /student/exam-war-room, /student/practice, /student/assessments.
- **Labs/toolkit:** /labs, /labs/[subject]/[lab], /labs/notebook, /student/toolkit, /student/toolkit/calculator, /student/toolkit/matrix-vector, /student/toolkit/code, /student/toolkit/sql.
- **Teacher:** /teacher, /teacher/today, /teacher/classes, /teacher/attendance, /teacher/resources, /teacher/assignments, /teacher/assessments, /teacher/doubts, /teacher/learning, /teacher/ai-studio.
- **Guardian:** /parent, /parent/link, /parent/learners/[id], /parent/attendance, /parent/calendar, /parent/finance, /parent/updates, /parent/settings.
- **Admin:** /admin, /admin/applications, /admin/courses, /admin/students, /admin/staff, /admin/batches, /admin/attendance, /admin/assessments, /admin/finance, /admin/finance/reconciliation, /admin/notifications, /admin/moderation, /admin/reports, /admin/roles, /admin/audit, /admin/settings.

## 16. Open-source reuse register recovered

- **BN Lab Simulations (MIT):** selectively adapt double-pendulum equations/RK4 numerical approach only; JMT keeps its own typed SI model, bounds, renderer, mobile controls and tests. Do not assume upstream validation proves JMT correctness.
- **myPhysicsLab (Apache-2.0):** reference for mechanics/optics models; do not import its full build/runtime without scoped review.
- **VChemLab (MIT):** experiment catalogue/apparatus pedagogy reference; do not import its monolithic localStorage app as JMT architecture.
- **Virtual Microscope:** interaction reference only; no root licence was found in reviewed branch, so do not copy code/specimen images/assets without rights verification.
- **Virtual lab protocol simulation (LGPL-3.0 code / CC-BY-4.0 content):** do not import until distribution and content-attribution obligations are reviewed.
- General rule: use mature open-source tools when suitable, verify licence, retain required notices in source/technical docs, and avoid reinventing solved infrastructure. Do not copy competitor branding/UI/assets.

## 17. Known blockers and policy decisions

1. Google Pay receiving in Bangladesh: confirm exact Google Pay product, merchant acquiring availability, settlement currency/account and provider API before representing a live payment path.
2. Bank transfer receiving: confirm destination account ownership, reconciliation method, payment-reference format, verification authority and refund policy.
3. bKash merchant receiving: merchant account/API/webhook access and settlement reconciliation are not present in the inspected main flow.
4. Guardian relationship: define age/assent, legal guardian evidence, custody/dispute, safeguarding and data-scope policy before backend access is granted.
5. AI: select provider/model only after cost, privacy, Bangla quality, curriculum grounding and evaluation gates; frontend can be prototyped now.
6. Offline: decide eligible content/licence, expiry, device limits, sync conflict policy and physical offline-batch entitlement rules.
7. Current main and open PR branches have diverged/stacked histories. Review exact ancestry and conflicts before reusing code.

## 18. Immediate next execution

1. Reconcile every row above with PR #42's 424-file change list, PR #64's 19 design/spec files, the remaining relevant PRs and available project conversation records.
2. Expand the matrix into atomic acceptance criteria with source links, screens, user roles, status, backend dependency and prototype acceptance.
3. Finalize sitemap and navigation by role.
4. Build the three visual directions on the six required common screens; choose one.
5. Start full frontend implementation only after the inventory and route architecture are coherent. Preserve all existing branches; do not merge/deploy without fresh explicit authorization.


## 19. Student Today v1 — strict scope and data-integrity contract

The detailed source is `docs/JMT_STUDENT_TODAY_PRODUCT_SPEC_V1.md` and its gap audit on open Student Today PR #102 / branch `docs/student-today-product-spec-v1`. Treat this as a focused Student Today contract, not the entire Student OS.

- V1 owns one explainable next learning action, unified structured academic agenda, safe catch-up that never changes teacher deadlines, reliable lesson continuation, and mobile/bilingual/accessibility/resilience quality.
- Student Today does not own global search ranking, the AI Teacher, the Predictor, mastery/proficiency semantics or entitlement policy. It consumes their separately governed services/contracts.
- Next action must show verb/title, subject/course/batch, deadline/scheduled time with timezone, defensible duration only, human-readable reason, inspectable evidence/source and direct launch/continue.
- Calendar events must come from structured authorised records: live classes, assignments, quizzes, written exams, revision tasks and student-created study blocks. Do not parse free-text schedule fields, invent recurring physical classes, infer cancellation/completion/access from missing data or turn undated work into fake dates.
- Detect overlap from actual start/end intervals; adjacent events and same-day items are not automatically conflicts. Keep teacher deadlines immutable. Students may reschedule only their own personal study/revision blocks.
- Distinguish true empty from not configured, loading, source failure, access denied and stale cached data. Never show “no events” when the source failed.
- Restore the last acknowledged checkpoint for the correct student/lesson. Checkpoint is not completion; watch time/attendance is not mastery. Failed writes must be retryable/idempotent and preserve completion evidence.
- Server identity, RLS, enrollment, cohort, batch, roster and entitlement checks remain authoritative. Guardian/payment details must not leak onto Student Today without a justified authorised use.
- Offline cache must be labelled stale; queued writes remain pending until server confirmation. Never imply offline payment, grade, attendance or exam submission is final.
- Required verification includes first-use/returning/overdue/sparse/full accounts, overlapping/adjacent events, physical vs online cohorts, eligible/unapproved/revoked/expired recording access, empty vs failed vs denied sources, checkpoint failure/retry, Bangla/English/mixed content, Android, keyboard/screen reader, slow network and airplane mode (400 kbps, 400 ms RTT, 5% packet loss).

The PR #66–#68 and #84/#97/#99/#100 work contains partial implementation and regression tests for next action, playback, calendar, fail-closed availability, stable tie-breaking, student data availability and resource recovery. These branches are not main. Inspect ancestry and exact-head evidence before reusing them.

## 20. Additional roadmap requirements made explicit

- **Academic twin / unified learner model:** connect syllabus coverage, planner execution, attendance, lessons, practice, assessments, mistakes, labs and community contribution. Keep evidence, confidence and recency visible; distinguish missing evidence from poor performance.
- **Explainable next-best action:** may recommend a class, lesson, note, lab, doubt thread, practice set, rest or replanning action; show why and confidence, and preserve learner agency.
- **Overload detection:** identify plan drift, prerequisite gaps, misconceptions, exam risk and unrealistic workload; recommend recovery/rest instead of punitive streak pressure.
- **Teacher content studio:** create/review/publish lessons, notes, questions, labs, study-plan templates and revision packs with version history.
- **Assignment lifecycle at scale:** due dates, late policy, drafts, resubmissions, submission history, rubrics, feedback and pagination.
- **Privacy-preserving analytics:** suppress small cohorts and protect student identity; measure meaningful outcomes (syllabus completion, learning gains, resolved doubts, quality of peer help, plan adherence, lab understanding and retention), not clicks or time-on-site.
- **Human validation:** task-based usability tests with Bangladesh students, teachers and guardians before declaring major modules ready. Each module needs functional, authorization, abuse, accessibility, performance and retention tests plus empty/loading/error/offline states.

## 21. Permanent identity, cohort and entitlement facts

- JMT means Jayed, Mohammad and Talha; Mohammad is founder/creator, with equal visual dignity for Jayed and Talha in the identity symbol. JMT is multi-subject, not Chemistry-only.
- HSC 2027 = 2025–26 XI intake; HSC 2028 = 2026–27 XI intake. Keep cohort, syllabus version, academic year, batch, course family, cycle/version, duration and access validity explicit.
- “Offline academy” means physical classroom attendance. Free missed-class recordings are only for approved physical/offline students with authorised roll numbers; entitlement is server-enforced and tied to identity, cohort, batch and period.
- Live and recorded-only offerings must accurately state teacher interaction and access rights.
- Existing YouTube Live/Zoom links and unlisted YouTube recordings are the recorded low-cost baseline in founder records; do not claim a premium streaming provider is active without evidence.
- Fee examples (e.g. admission fee ৳1,500 or a course-specific monthly fee such as Madani ৳700) are examples, not universal hard-coded prices. All pricing must be course/cohort/period configuration with historical snapshots.


## 22. PR #42 — subsystem-level reuse inventory (424 changed files)

The open draft PR #42 is a large implementation/evidence branch, not merely a design proposal. Its changed-file inventory contains 424 files: 54 app files, 26 reusable components, 13 library modules, 133 Supabase migration/SQL files, 125 tests, 54 documentation files, 4 data/research files, 3 workflow files and several deployment/security documents. It is based on older main and must never be merged wholesale.

| Subsystem recovered from PR #42 | Concrete evidence in changed-file inventory | Reuse posture in this frontend task |
|---|---|---|
| Learning OS / Student Today | learning-os-dashboard, learning-os actions, student dashboard, learning-action-ranking, student goal integrity, next-action ranking, calendar/revision concepts | Inspect components and user journeys; preserve verified logic only after comparing to current main and Student Today spec |
| Student practice engine | /practice, student-practice-workspace, practice actions/authoring, adaptive ranking, concept targeting, question content governance, attempt history, practice review fallback | Major existing work on unmerged branch; audit UI/flow and tests before reuse |
| Teacher/admin practice | /teacher/practice, /teacher/practice/analytics, /admin/practice-review, privacy-scoped staff analytics | Reuse only with assigned-course scope, small-cohort suppression and real session tests |
| Written exams and assessments | written-exam-builder, written-exam-attempt, answer validation, autosave/recovery migrations, submission timing, publication locks | Preserve draft/final boundaries and historical attempts; no client-controlled grade/identity |
| Assignment lifecycle | attachment-only submissions, write guards, grade guards, feedback visibility, version history/backfill, late/deadline audit references | Reconcile with current routes and deadline policy; do not alter teacher-set deadlines in Student Today |
| Virtual lab catalogue and models | Physics/Chemistry/Biology labs, projectile, double pendulum, optics, waves, spring oscillator, gas laws, kinetics, equilibrium, electrochemistry, photosynthesis, inheritance, microscope, cell division; model register and tests | Strong candidate for selective frontend reuse after scientific, curriculum, mobile and licence review |
| Lab notebooks and practical assessment | /student/lab-notebook, /teacher/lab-notebooks, /teacher/lab-analytics, private evidence API, practical assignment/rubric/review history | Preserve privacy, storage ownership, signed download, attribution and teacher review |
| Finance and payment operations | payment-reconciliation component/lib, finance actions, payment approval/reconciliation tests, admin finance export | Existing manual workflow and reconciliation logic need current-main comparison; does not establish bKash merchant/Google Pay/bank gateway |
| Academic catalogue and curriculum | course studio, multi-subject catalogue, curriculum authoring, concept mapping, NCTB HSC 2027/2028 source registers, author/edition/book registries | Treat as source/metadata evidence; preserve many-to-many subject mapping and edition/source provenance |
| Security and record integrity | active-role guards, paid-access checks, quiz/assignment/payment guards, storage/evidence policy, rate limits, migration safety, discussion moderation | High-value but backend changes are prohibited in this task; inspect for contracts and regressions, do not cherry-pick migrations |
| Export/operations/recovery | finance/student CSV exports, database backup/restore scripts, migration reconciliation, Render/security audits | Operational evidence only; no production execution or script changes under this task |

Representative PR #42 routes absent from current main include /practice, /student/lab-notebook, /teacher/lab-notebooks, /teacher/lab-analytics, /teacher/practice, /teacher/practice/analytics, /admin/practice-review and /admin/virtual-labs. Their existence on PR #42 is not evidence they are deployed or accepted.

### Reuse review sequence

1. Compare each relevant PR #42 file against current main and any later PRs that supersede it.
2. Read the exact server action, permission/RLS contract, component, tests and relevant migration together.
3. Classify the feature as safe frontend reuse, UI redesign required, backend contract pending, superseded, conflicting or blocked.
4. Do not copy frontend that depends on unmerged backend tables/RPCs without a clearly isolated prototype adapter.
5. Do not cherry-pick any of the 133 migrations, 13 lib modules, scripts or dependency/config files in this task. Preserve them for a separately authorised backend-engineering task.
6. Retain source provenance and test evidence; static test files are not proof of runtime behavior.


## 23. Screen data, permission and recovery contract recovered from PR #64

The source is `docs/JMT_SCREEN_DATA_PERMISSION_DESIGN_MATRIX_V1.md` on the open PR #64 specification branch. It is a design-time contract, not proof that every current server action/RLS policy has been audited. Before implementation, reconcile each screen row against the real server action, schema, RLS policy and authorised role.

- **Public:** only published institutional/course facts; no private learner/staff/finance data.
- **Applicant:** own application fields and status; staff decisions remain staff-only; support draft, duplicate, pending, rejected and needs-information.
- **Identity:** avoid account enumeration; invalid/expired tokens reveal no account details; support rate-limit, resend, reset and accessible errors.
- **Portal:** resolve role from trusted server-side profile; handle missing/inactive profile, unsupported role and session expiry.
- **Student:** own enrolment, goals, schedule, checkpoint and evidence; no other learner records; each source has loading/empty/unavailable/retry/last-updated states.
- **Course/lesson/media/resources:** verify current enrolment/entitlement on every protected request; signed URLs are bearer credentials; support stream failure, reconnect, expired/revoked links, upload/download interruption and duplicate prevention.
- **Notes/doubts:** private notes remain private; peers see only intentionally shared content; teacher access is assigned-course scoped; include moderation/report/unavailable states.
- **Planner/calendar:** own or assigned schedule only; true source failure differs from empty; timezone, conflict and undated-work handling must be explicit.
- **Assignments/quizzes/exams:** own attempts/results for students; assigned cohort for teachers; protect answer keys and unreleased grades; show autosave, lost connection, duplicate-submit, late/locked, review and resubmission states.
- **Labs:** show simulation assumptions and safe limits; do not imply simulation equals physical practical competence.
- **Payments/receipts:** receipt ID alone grants no access; manual proof is not gateway confirmation; show pending/rejected/mismatch/verified only when supported by underlying authorised state.
- **Attendance:** student own record, teacher assigned roster, admin permitted cohort; unknown/not recorded is distinct from absent; correction request and audit.
- **Teacher:** verify active assignment and course/batch scope on every deep link and action; never infer permission from URL.
- **Admin:** admin UI is not a superuser bypass; every operation needs server authorization and audit.
- **Student registry/exports:** mask sensitive fields; role-specific edit/export rights; audit bulk exports.
- **Offline registry:** only approved physical offline students with authorized roll, matching batch/cohort and active entitlement period receive free missed-class recordings; online-only and simply disconnected students do not qualify.
- **Guardian:** active verified relationship and explicit scope required; no private notes, peer data, answer keys or unrestricted staff records.
- **Analytics/exports:** show definitions, date range, freshness and source coverage; restrict row-level personal data and suppress small cohorts where appropriate.

Every data-backed screen must design distinct loading, true-empty, unavailable, permission-denied, expired/revoked, partial-data, offline/slow-network, success and destructive/high-impact action states. A generic spinner/error panel is insufficient where independent sections can fail separately. High-impact actions preview scope, require explicit confirmation, collect a reason where needed and show the audit outcome.

Design QA baseline from PR #64: mobile 360×800 and 390×844; tablet 768×1024; desktop 1440×900; reflow rather than crop; 44px touch targets; keyboard focus, accessible labels, screen-reader announcements and WCAG AA contrast; Bangla text expansion, BDT formatting, cohort labels and Asia/Dhaka date/time. Sample values are design-only and must be labelled/removed before real-data screenshots.


## 24. Precise PR #42 / PR #64 changed-file evidence

The dedicated recovery register is `docs/superpowers/specs/JMT_PR42_PR64_RECOVERY_MATRIX_V1.md`. Its more precise PR #42 breakdown is: 424 total paths; 133 database/Supabase; 125 tests; 54 research/specification/docs; 35 app pages/routes; 26 UI components; 16 server actions; 13 domain libraries; 3 API routes; 3 scripts/operations; 3 CI workflows; 4 curriculum/benchmark data; 1 deployment config; 8 other. The earlier “54 app files” grouping is a top-level directory count, not 54 page routes.

PR #64 has 19 changed paths: 15 substantive design specifications individually inspected, plus the North Star, and continuity/design-system/catalogue/benchmark material. See the recovery register for the exact file-to-contract map. Changed-file evidence does not prove current branch freshness, CI, production deployment or runtime behavior.


## 25. Atomic acceptance backlog recovered from PR #42

Primary source: `docs/JMT_ATOMIC_ACCEPTANCE_BACKLOG_2026-11-11.md` on branch `audit/jmt-expanded-learning-platform-scope`. This is a work ledger, not evidence that criteria passed. Preserve the original IDs and required proofs.

**Status semantics:** Implemented—static evidence (source/test exists; runtime not proven); Partially evidenced (some implementation, material gap); Not evidenced (no working implementation located); Blocked (named environment/policy/external proof required); Passed only with reproducible current-release-candidate evidence.

| ID family | Atomic acceptance obligations to preserve |
|---|---|
| P0-01–P0-06 | Anonymous users cannot read private learner/staff/finance/assessment/evidence data; inactive accounts denied even on direct server calls; teachers restricted to assigned courses/learners; paid entitlement checked at DB/API boundary for protected learning; clients cannot forge identity/marks/correctness/payment/grading; practical evidence is owner-scoped, type-validated and served through authorized short-lived access. |
| P0-07–P0-08 | Client roles cannot TRUNCATE/create triggers on exposed/future tables; production/test migration histories reconciled without blind replay or ledger deletion. Both require actual ACL/staging evidence. |
| P0-09–P0-13 | Payment approval authorized/idempotent and cannot grant duplicate access; written exam autosave/recovery/concurrent edit/final immutability; question deletion/edit preserves prior attempt history; migrations safe on empty and representative production-shaped DB; backup restore and rollback meet declared recovery objectives. |
| P1-01–P1-06 | Discover/apply/enrol with accurate eligibility/status; multi-subject catalogue changes through admin UI without code; published lesson access and idempotent progress; server-validated quiz timing/identity/answers; written exam autosave/recovery/submit; assignment submission, evidence, policy-governed resubmission and feedback. |
| P1-07–P1-12 | Teacher draft/approval/publish; attributable grading and own-feedback privacy; accurate/auditable finance ledger and scoped exports; practice selected by learning need with history preserved; spaced review advances only on verified evidence and valid due/access state; teacher analytics scoped to assignments and suppress small cohorts. |
| LAB-01–LAB-07 | Meaningful simulations with units/graphs/reset; subject/course entitlement; teacher-assigned practical with evidence/report; rubric/review history; scientific validation by trusted academic sources; never equate simulation with physical practical competence/mastery; safe isolated code/SQL sandbox with threat model, resource limits and network isolation. |
| LI-01–LI-06 | Mastery traceable to evidence/confidence/recency; concept graph prevents cycles; mistake memory tracks misconception/correction/resolution; revision explains why due and what evidence changes mastery; exam readiness calibrated on held-out history; daily/weekly plan adapts to availability and plan drift without losing completed work. |
| AI-01–AI-07 | Tutor grounded in approved resources with citations; hints-first/Socratic pedagogy; correct Bangla/English terminology; low-confidence/out-of-syllabus/unsafe questions refused or escalated; doubt solver parses text/image, asks for missing context and links concept/practice; quotas/cost/latency/retention/secrets enforced server-side; generated questions/notes remain drafts until authorised teacher approval. |
| COM-01–COM-03 | Safe concept-linked peer/teacher doubts; notes shared/searched/compared/versioned/downloaded with attribution; leaderboards opt-in, fair, replay-resistant and safe for minors. |
| PAR-01–PAR-02 / INS-01 | Guardian linking requires explicit authorization/revocation; guardian sees only authorised progress/attendance/upcoming work, never private communications; tenant isolation covers data/storage/analytics/admin if multi-tenant release is pursued. |
| OPS-01–OPS-07 | Exact-head test/lint/typecheck/build/audit; browser critical journeys on staging fixtures; verified migration backup/preflight/apply/postflight/rollback; Bangla/English/keyboard/screen-reader/contrast/mobile; offline drafts sync without overwriting exam/grade data; monitoring/incident/cost controls; source/edition/generated/imported content rights and provenance. |

Original execution order: P0 trust/access/academic-record integrity → P0 learner-record integrity → P1 core learner/teacher/assessment journeys → P1 learning evidence → P1 planner/AI/safe code gaps → P2 parent/community/notes/leaderboard/tenant scale → release/browser/accessibility/offline/restore/monitoring/pilot.

The source backlog recorded a 36% **low-confidence provisional** whole-project estimate in its historical snapshot. Do not reuse this as a current completion score; re-score only from weighted atomic evidence on the current candidate.


## 26. North-Star product and engineering standard recovered from PR #42

Source: `docs/JMT_NORTH_STAR_PRODUCT_STANDARD.md`. These are product acceptance requirements, not claims of shipped capability.

### Academic knowledge graph
Programme → subject → syllabus/version → chapter → topic → concept → prerequisites → learning objectives → lesson/resources → practice/questions → assessment evidence → mastery → recommended next action. Subject structures must be configurable and not forced into one chapter/question template. Curriculum mappings require provenance/review status and historical syllabus versions. Bengali and English labels, explanations, terminology and search are first-class. Academic admins manage mappings/prerequisites without code changes.

### Adaptive learner model
- Mastery carries confidence and evidence count, not an opaque single score.
- Track forgetting/revision estimates, spaced retrieval, misconception/recurring-error patterns, prerequisites, pace, consistency, engagement and assessment trends.
- Recommend the next lesson, question set, revision session or teacher intervention with a human-readable reason.
- Learners can correct/dismiss recommendations. Predictions are not guarantees; readiness must be calibrated against real exam outcomes before consequential use.

### AI teaching and teacher copilot
- Bilingual subject-aware tutoring grounded in approved JMT materials with cited lesson/source references.
- Socratic hints, worked examples, step-by-step/alternative explanations and practice generation.
- Image/question input only where supported; explicitly show OCR/interpretation uncertainty.
- Safe refusal/escalation; no fabricated citations, answer keys or syllabus claims.
- Teacher copilot drafts lesson plans, question variants, rubrics, explanations and revision plans from approved material; suggests misconceptions/support needs.
- Educator approval remains in control of publishing, grading decisions and interventions; maintain generated/edited/approved/published audit history.
- Version prompts/models/retrieval/evaluation sets; measure factuality, syllabus alignment, Bangla quality, bias, safety, latency and cost; minimise student data sent to external providers.

### Assessment and exam intelligence
- Configurable question bank with subject-specific types, marks, difficulty, tags, concept mapping, syllabus version, provenance and review.
- Server-authoritative exam timing, attempt state, autosave, reconnect recovery and auditable submission.
- Randomisation/paper assembly with blueprint constraints and duplicate detection.
- Practice, chapter tests, full mock exams, timed admission drills and teacher-assigned assessments.
- Feedback includes solution steps, misconception, concept gap and follow-up.
- Item analysis may include difficulty, discrimination, distractor performance and reliability only where sample size justifies it.

### Teacher and guardian operating systems
- Teacher calendar/preparation, online/offline attendance, assignment/marking/rubric/feedback/resubmission, cohort/individual progress, intervention queues, content review/version/publishing and privacy-safe student/guardian communication.
- Guardian view requires verified relationship and consent; may expose only approved attendance, progress, upcoming work, fee status and teacher-approved reports. Alerts are actionable/configurable; wellbeing and escalation safeguards are required. Separate academic indicators from sensitive personal data.

### Virtual lab and social safety
- Every lab has learning objectives, instructions, safe interaction constraints, checkpoints and completion evidence. Show units, assumptions, uncertainty and model limitations where relevant; provide low-bandwidth/accessibility alternatives.
- Hazard-modelled labs use reviewed age-appropriate safety challenges: bounded non-graphic simulated mistakes, causal explanation and safer principle; never provide instructions for creating real dangerous conditions. Subject educator and safety reviewer approval before publication.
- Community includes course discussions, study groups, peer explanation, moderated Q&A and teacher-led sessions. Reputation rewards helpful learning, not spam/popularity; include report/block/rate limits and minor-safe defaults.

### Delivery models and academy operations
- Support three explicit course models: live + recorded; recorded-only; offline classroom with authorised recorded make-up access.
- Resumable playback, adaptive media where available, downloads only for authorised materials with expiry/revocation, low-bandwidth/compressed/deferred loading and reconnect resilience.
- Attendance/progress reconcile safely across online/offline sessions; offline sync conflicts are explicit and never silently overwrite exam/payment records.
- Dynamic subjects, programmes, batches, courses, schedules, teachers, pricing, discounts, enrolments and capacity; multiple teachers per course with explicit permissions.
- Student lifecycle: enquiry → application → admission → enrolment → learning → completion/alumni.
- Finance, notifications, announcements, support cases and operational reporting must be auditable.
- Multi-academy SaaS is future architecture only; do not expose tenant switching or sell multi-tenancy until tenant isolation is implemented and independently tested across APIs, storage, search, analytics, exports and jobs.

### Security and quality gates
- Least privilege, deny-by-default authorization, server validation and RLS; MFA for privileged roles where supported; secure recovery/session management; rate limits, abuse controls, secrets hygiene, dependency scanning and safe file handling.
- Audit role changes, payment decisions, exam events, publication and sensitive exports; tested backups/restore; monitoring for errors, latency, queues, suspicious access and payment/exam anomalies; student-data retention/export/correction/deletion policies.
- A module is done only after end-to-end journeys, allowed/denied permission tests, mobile/desktop/keyboard/accessibility/low-bandwidth checks, loading/empty/error/retry/recovery states, unit/integration/E2E tests, correct privacy-aware analytics/audit, measured performance budgets, updated docs/operations notes and no unresolved critical/high security/data-integrity issue.
- Product scorecard measures activation, mastery gain/retention, assessment improvement with sample size, teacher intervention latency, playback/exam recovery/payment reconciliation reliability, task completion/accessibility/mobile performance/support burden, trust/security/restore outcomes and AI groundedness/Bangla quality/latency/cost. Never optimize vanity metrics at the expense of learning, safety or trust.


## 27. Practice Studio pedagogy and content-publication gates

Source: `docs/JMT_PRACTICE_STUDIO_EVIDENCE_BASED_DESIGN_2026-11-14.md` on PR #42.

- Teach before testing: retrieval prompts follow a lesson, textbook section or teacher-approved explanation. A not-yet-taught concept may be used diagnostically only when explicitly labelled.
- Practice is low stakes, with feedback and a clear explanation after submission; practice attempts are not formal exam grades.
- Match question format to syllabus outcomes: MCQ, short answer, worked numerical, diagram, code-writing and creative/written responses where required.
- Schedule spaced retrieval from recent evidence/mastery; one correct answer is not durable mastery.
- Interleave related concepts only after foundations; do not randomize unrelated topics merely to appear adaptive.
- Concept-map recall is an optional scaffold, not mandatory for every topic.
- Measure delayed learning/return-session retention, not only immediate session accuracy.
- Keep full syllabus coverage visible; prioritisation is a practice suggestion, never an exam-question guarantee.
- Every question stores origin type, exact source reference/year where available, rights status, syllabus mapping, answer/explanation, reviewer and review note. New submissions are unpublished; an independent authorised reviewer checks accuracy, explanation, curriculum fit and rights. Editing an approved question returns it to review. A public URL does not prove reproduction permission.
- If no approved questions exist, the Practice Studio must show an honest empty state and teacher/content-authoring next step; never create fake question sets to fill the UI.
- HSC 2028 ICT anchor file in PR #42 contains six chapter headings extracted from the official NCTB 2026–27 syllabus PDF only. No subtopics, learning outcomes or marks distribution may be invented from those headings; detailed concepts remain teacher-review candidates.
- Research evidence (retrieval practice, spacing, interleaving, concept mapping) includes non-Bangladesh populations. Treat it as design support, not proof of identical local effects; validate with Bangladesh learners and subject teachers.


## 28. Critical E2E acceptance plan and synthetic fixtures

Source: `docs/JMT_CRITICAL_JOURNEY_E2E_TEST_PLAN.md` on PR #42. **Status: specification only, not executed.**

- Use a disposable non-production Supabase project and synthetic-only fixtures. Never use real learner records or wallet transactions; stub/sandbox external payments, email and SMS; keep service-role credentials server-only.
- Fixture matrix: student_paid (active/enrolled/current paid-through), student_unpaid, student_expired, student_inactive, teacher_assigned, teacher_unassigned, admin_active, admin_inactive, Course A (published lessons/quiz/written exam/subject/labs), Course B (separate teacher scope), assessment (open/future/closed schedule and known answer key), lab notebook (draft/returned/submitted).
- Every run uses unique IDs and cleans up only records it created. Assert browser-visible outcomes and persisted state; a toast alone is insufficient. Directly invoke protected actions/endpoints to test authorization. Capture Playwright trace on first retry and redact cookies/tokens/student/payment details.

Critical E2E IDs:
- JMT-E2E-001 Authentication and role boundaries: anonymous/inactive/stale-session denial; direct admin action by student; unassigned teacher cross-course denial; logout invalidates session; denied calls create no writes.
- JMT-E2E-002 Paid-course entitlement and expiry: paid student opens lesson/quiz; unpaid/expired/forged identity or entitlement gets no lesson body/answer key/progress; repeated completion is idempotent.
- JMT-E2E-003 Payment submission/reconciliation/approval: synthetic manual proof; CSV exact-match/mismatch/duplicate review; only active admin approves; fee/student/course metadata cannot be client-altered; replay cannot double-grant access.
- JMT-E2E-004 Assessment integrity/written-exam recovery: schedule gates, acknowledged autosave, refresh/reconnect recovery, stale-version conflict, final submission immutability and answer-key protection.
- JMT-E2E-005 Practical assignment/evidence ownership: MIME/size/count limits, server-generated private storage paths, signed short-lived URLs, owner/assigned-teacher checks, rubric/review attribution and locked-state protection.
- JMT-E2E-006 Teacher authoring/review scope: assigned course only, draft/publish workflow, published-content locks, grading-state authorization and cross-course isolation.
- JMT-E2E-007 Practice/revision/learning analytics: attempt ownership, server scoring, idempotent submission, paid entitlement, evidence-backed revision and assignment/privacy-scoped analytics.

P2 checks: keyboard-only sign-in/navigation/exams/uploads/review; visible focus, accessible names/errors/live announcements; 320px, common Android, tablet and desktop; Bangla/English wrapping and Unicode input; zoom/reflow/contrast/reduced motion/touch targets; no horizontal overflow in exams/tables/labs/payment reconciliation; lab controls usable without mouse and graph values available as text.

Automation order: disposable staging + deterministic seed/cleanup → pinned Playwright/CI integration → E2E-001/002 → E2E-003/004 → private-storage/teacher evidence → P0 release gate. Record commit SHA, workflow URL, browser/device/viewport, staging ID, fixture manifest, test ID/outcome, trace/screenshot, redaction, persisted-state reference and defect/retest.

Release gate in source plan is **NOT EXECUTED**. Do not mark any journey Passed until current-candidate browser and persisted-state evidence exists. P0 journeys, RLS/RPC/storage staging tests, migration reconciliation, backup restore/rollback, accessibility, privacy and monitoring must pass before production release review.


## 29. Production synthetic/test-fixture isolation — P0 content integrity

Fresh read-only production fetch on 20 Dec 2026 confirmed JMT QA Synthetic Cohort is visible on both homepage and /courses. It is labelled “[SYNTHETIC QA] Offline Recording Entitlement”, “Synthetic-only QA course. Not a real student offering”, priced at ৳0 with “Not a real schedule”; both public pages are indexable (“index, follow”). This is a real visitor/search exposure, not just a local test fixture.

Acceptance:
- Synthetic/demo/QA records never appear in public homepage, course discovery, public search, structured data, SEO sitemap/metadata, admissions or enrolment paths.
- Use an explicit trusted publication/fixture flag or server-side allowlist; do not rely on a client-side hide or fragile title substring.
- Preserve the production record; do not delete or mutate it without authorization. Keep fixtures in isolated QA/test data.
- Test anonymous and authenticated public routes, search/crawlers and direct detail URLs. Confirm no test price, synthetic schedule, QA labels or fixture data leaks.
- Visual screenshot inspection of homepage/catalogue/login remains outstanding; text extraction does not prove visual quality.


### Synthetic course root cause (read-only main source audit)

Main public homepage/catalogue queries select published courses and exclude archived rows, but do not exclude synthetic/demo/test fixtures. Inspected course-studio, public-access and archive migrations did not expose an existing synthetic flag. Therefore the QA cohort appears as a normal published offering. No filter or data change has been made. Before safe containment, verify the exact production row/metadata through an authorized read-only path and define a trusted publication/fixture flag; an exact verified-slug server-side denylist may be temporary only, not the durable content model.


## 30. Current-main server-action authorization reconnaissance (20 Dec 2026)

**Source baseline:** canonical main commit f92f28d0d80226690896a5b85710728564971865. This is a first-pass source inspection of the listed action modules, not a complete authorization audit, runtime test or RLS verification.

| Action module | Direct source-level pattern observed | Product/UX implication | Remaining proof |
|---|---|---|---|
| app/actions/auth.ts | Email/password sign-in, sign-up, sign-out and password recovery actions; no inspected Google/Facebook/phone-OTP flow | Keep those provider paths visibly integration-pending until configured and exercised | Inspect full callback/session lifecycle and provider settings in an authorised environment |
| app/actions/academic.ts | Shared actor helper authenticates user and loads profile role; action-level role/ownership checks require function-by-function review | Do not infer teacher/student/admin capability from a visible route | Map every exported action to role, assigned-course/cohort scope, RPC and RLS contract |
| app/actions/course-application.ts | Authenticated application submission; application review checks admin role | Applicant and reviewer need distinct states and permissions | Verify ownership, status transitions, duplicate handling and database policies |
| app/actions/course-studio.ts | Course save/archive actions check admin role; teacher assignments use an RPC | Course publishing UI is an admin workflow; assignment is a separate privileged operation | Verify RPC authorization, teacher assignment semantics and publication locks |
| app/actions/exam-war-room.ts | Authenticated actions delegate target create/cancel to RPCs | Target-planning UI can be prototyped, but persistence/authorization must not be implied beyond verified RPC behavior | Inspect RPC definitions and role/ownership enforcement |
| app/actions/finance.ts | Finance-entry action checks admin role | Finance operations require role-specific views and explicit audit states | Verify row-level scope, correction/refund workflow and audit records |
| app/actions/learning-os.ts | Shared admin context restricts curriculum/learning-graph authoring to admin | Separate learner-facing progress from admin curriculum authoring | Verify every mutation, graph constraints and source/reviewer provenance |
| app/actions/learning.ts | Mixed student, admin, teacher/staff and authenticated actions; some teacher/staff operations check course assignment; discussion actions include rate limiting | Navigation must be action-scoped; a broad role shell must not imply every action is available | Build an export-by-export matrix, inspect ownership checks and underlying RLS/RPC |
| app/actions/payments.ts | Student manual-payment submission; admin-only review/settings; rate-limit and RPC-backed approval/rejection paths | Student submission, pending review and confirmed payment are distinct; never show client-side confirmation as paid | Verify signed provider callbacks (if any), idempotency, reconciliation, proof access and authoritative ledger |
| app/actions/student-management.ts | Actor helper permits admin/teacher/staff; account-role and active-state changes are admin-only | Teacher/staff roster views must be scoped; role/account controls must remain admin-only | Verify assigned cohort checks on each operation and audit trail |
| app/actions/virtual-labs.ts | Authenticated simulation-completion action delegates persistence to RPC | Simulation interaction is not proof of physical practical competence or mastery | Verify course entitlement, RPC authorization and evidence semantics |

**Important interpretation:** direct role checks are only one layer. Some actions delegate to RPCs or rely on Supabase row-level policies; this source read does not establish those controls. No vulnerability finding or security-pass claim is made. The task capsule prohibits changes to lib/** and supabase/**, so this reconnaissance is a design contract only.

**Next audit step:** inspect each exported function in academic.ts and learning.ts, then trace its exact RPC/table/storage policy and relevant PR #42 regression test. Classify every action as self-owned, assigned-course/cohort, admin-only, public or pending/blocked. Never infer permissions from navigation visibility.


## 31. Export-level review — academic.ts and learning.ts (source-only)

The following is a direct source read of the 20 Dec 2026 canonical-main snapshot. It records explicit checks visible in the action code. Where the action does not perform an explicit role/ownership check, that is marked **RLS / database policy proof required**, not automatically a vulnerability.

### app/actions/academic.ts

| Export | Explicit application-layer boundary observed | Required frontend treatment / unresolved proof |
|---|---|---|
| createLiveClass | Admin, or teacher/staff assigned to the course via course_assignments | Show only assigned courses; verify DB write policy and schedule validation |
| createAssignment | Admin, or assigned teacher/staff | Separate draft/published and due-date states; verify policy and immutable teacher deadline behavior |
| submitAssignment | Student role; submission selected by assignment + current user | Own-submission workflow only; verify active enrolment, duplicate/version history and attachment storage policy |
| gradeAssignment | Admin/teacher/staff plus assigned-course check; score bounded by assignment max marks | Assigned-cohort marking only; verify grade-release/privacy and audit semantics |
| createQuiz | Admin or assigned teacher/staff; validates question payload and creates answer keys | Teacher authoring/review/publish lifecycle; verify atomicity, publication locks and key privacy |
| startQuiz | Student role; published and schedule window checked; creates own attempt | Distinguish not-open/open/closed/already-started; verify course entitlement and server-authoritative attempt uniqueness |
| submitQuiz | Student role; bounded answer payload delegated to submit_quiz_attempt RPC | Never show final result until RPC confirms; inspect RPC identity, timing, answer-key isolation and idempotency |
| createBankQuestion | Admin or assigned teacher/staff; validates fields | Treat as unpublished/reviewable content unless publication policy says otherwise; verify provenance/rights/reviewer controls |
| createQuizFromBank | Admin or assigned teacher/staff; bank questions restricted to same course in source query | Verify copied question snapshot, answer-key privacy and publish/review state |
| createWrittenExam | Admin or assigned teacher/staff; validates question structure | Distinguish draft/published and MCQ/subjective marking; verify answer-key and publication protections |
| submitWrittenExam | Student role; published schedule checked; answers inserted under current user | Immutable server-confirmed submission; verify entitlement, time authority, autosave/reconnect and duplicate protection |
| gradeWrittenExam | Admin/teacher/staff plus assigned-course check; score bounded by total marks | Teacher-only assigned scope and explicit grade release; verify audit/version history and private feedback |

### app/actions/learning.ts

| Export | Explicit application-layer boundary observed | Required frontend treatment / unresolved proof |
|---|---|---|
| createStudyGoal | Student role; optional course requires active enrolment | Student-owned plan; show current period and real enrolment state |
| completeRevisionTask | Student role; completion delegated to RPC | Show pending/confirmed/error distinctly; verify task ownership, due gating and idempotency in RPC |
| saveLesson | Admin/teacher/staff; non-admin must be assigned to course | Teacher studio scoped to assigned course; verify update ownership and published-content lock |
| markLessonComplete | Authenticated user; published lesson checked; progress row uses current user ID | Do not equate click with mastery; verify student role, paid entitlement and lesson/course ownership in RLS |
| assignTeacher | Admin role; validates course and teacher/staff profile | Admin-only assignment workflow; verify audit and assignment uniqueness |
| publishAnnouncement | Admin role | Draft/publish states; verify audience, schedule and audit policy |
| setCoursePublication | Admin role; verifies course exists | Admin-only publication; verify readiness/approval and synthetic-fixture exclusion |
| saveChapter | Admin/teacher/staff; non-admin must be assigned to course | Assigned-course curriculum authoring; verify update/publish lifecycle and course ownership |
| getLessonResourceUrl | Authenticated user; checks resource existence and download flag, then issues short-lived signed URL | UI must handle unavailable/expired; verify RLS enforces entitlement, course access, private storage and ownership before signed URL issuance |
| postLessonDiscussion | Authenticated user; validates lesson/course pair and rate limit | Discussion requires safe community states; verify course entitlement, moderation and parent-thread ownership |
| pinLessonDiscussion | Admin or assigned teacher/staff | Teacher moderation scoped to assigned course; verify audit and moderation policy |
| toggleLessonReaction | Authenticated user; checks discussion exists; current user owns reaction row | Own-reaction interaction; verify visibility, rate limits and moderation constraints |
| toggleLessonBookmark | Authenticated user; bookmark uses current user ID | Private bookmark interaction; verify published/entitled lesson access and row ownership |

**Boundary:** these tables are not a substitute for RLS/RPC review. The task's prohibited paths prevent backend modifications, not read-only inspection, but no claim is made here that database policies have been fully traced or exercised. The UI must preserve server-authoritative outcomes and must not convert redirects, optimistic local state or button presence into proof of a successful academic record.


## 32. Focused database RPC and regression-test trace — 20 December 2026

**Scope and evidence boundary:** read-only source inspection. Canonical `main` was rechecked at `f92f28d0d80226690896a5b85710728564971865`. The PR #42 test branch was inspected separately at `5574013d5ee2e6f02a7a487ca30ecd4e7ca3927a`; its test files are evidence about that branch's proposed regression coverage, not proof that those tests ran or that the same files are in canonical main.

### Canonical-main migration source inspected

- `20261108213452_learning_os_secure_revision_task_completion.sql`: the replacement `complete_revision_task(uuid)` is `SECURITY DEFINER`, fixes `search_path`, rejects null identity/non-student role, selects only a pending task owned by `auth.uid()` under row lock, requires active enrolment, updates only the owned pending task, and writes the revision-completed learning event in the same database operation. Execute is revoked from `PUBLIC` and `anon`, then granted to `authenticated`. The accompanying learning-event insert policy restricts the student to self, a student role, an allowlist of event types, active enrolment, and course-consistent lesson/concept references.
- `20261108215856_learning_os_enforce_quiz_schedule_and_answer_integrity.sql`: `submit_quiz_attempt(uuid,jsonb)` validates authenticated student role, JSON object shape, numeric option indexes, question membership and option bounds; locks the caller's unsubmitted attempt; requires a published quiz and active paid enrolment; enforces quiz start/end and attempt duration; calculates score against server-side answer keys; and stores the submitted attempt. Execute is revoked from `PUBLIC` and `anon`, then granted to `authenticated`.
- `20261108221907_audit_and_scope_teacher_revision_assignments.sql`: `assign_teacher_revision_task(...)` checks a signed-in admin/teacher/staff role; non-admins must be assigned to the course; course must be published and unarchived; student must be active and have current paid enrolment; concept must be published and belong to the course; schedule and priority are bounded; duplicate pending tasks are rejected; and a teacher-revision audit event is written. Execute is revoked from `PUBLIC` and `anon`, then granted to `authenticated`.

### PR #42 regression-test source inspected (not executed)

- `tests/atomic-lesson-completion.test.mjs` asserts the atomic lesson-completion RPC contract, fixed search path, authenticated identity/role and paid-enrolment checks, conflict-safe progress writes, execute grants, and that the application action calls the RPC rather than directly inserting/updating progress/event tables.
- `tests/revision-task-due-gating.test.mjs` asserts due-time gating, published/unarchived course and active paid-enrolment requirements, and published-concept/title constraints in the later revision-task migration.

### What this establishes—and what it does not

This is source-contract evidence for selected database operations and matching regression-test assertions. It is not execution evidence, a complete RLS/policy review, a proof of every table's grants, or a test-environment authorization result. In particular, the due-gating test references a later migration (`20261111150000_enforce_revision_task_due_and_course_access.sql`) that was not included in the three canonical-main migration excerpts above; do not attribute its assertions to the earlier completion migration. Keep UI states server-authoritative and distinguish source-inspected from test-environment-verified.


## 33. PR #64 specification-to-current-main route reconciliation — 20 December 2026

**Evidence boundary:** PR #64 is still an open draft against `main`, head `00bdb3476f057806e3a1ca3ec23c0751c7c25904`. Its 19 changed files were retrieved from GitHub. The route baseline below is the recursive Git tree for canonical `main` at `f92f28d0d80226690896a5b85710728564971865` (31 `page.tsx` route files). A route match means only that a page entry exists; it does not establish the full screen contract, authorization, responsive quality, bilingual coverage, interaction completion or test status.

| PR #64 specification / artifact | Current-main route evidence | Reconciliation status | Required follow-through |
|---|---|---|---|
| Project North Star | Public, student, teacher, admin and lab route families exist; no dedicated Predictor/AI Teacher/guardian/planner/community/offline route families in the 31-page tree | Partial coverage; major scope absent as dedicated journeys | Preserve full Top 10 and all additional platform requirements in atomic feature-to-screen matrix |
| Admin & Academy Operations | `/admin`, `/admin/applications`, `/admin/courses`, `/admin/finance`, `/admin/learning`, `/admin/settings`, `/students/manage` | Existing but incomplete route family | Map granular permissions and complete admissions, roster, staff, finance verification, audit and exception workflows |
| Application Design System | `app/globals.css` and shared components exist | Existing foundations; not evidence of approved redesign system | Compare three coded directions, then specify tokens, Bangla type, component/state/accessibility rules |
| Application Screen Catalogue | 31 current-main page routes | Inventory baseline exists; many catalogue journeys lack dedicated route evidence | Route-by-route screen and journey coverage, including orphan/deep-link/back navigation |
| Best-in-Class Benchmark Standard | Benchmark specification exists on PR #64; separate current branch benchmark register exists | Research baseline, not proof of implementation or exhaustive current benchmarking | Revalidate dynamic product/API/licence claims and map each feature family to a measured reference and reuse decision |
| Cross-Role Visual System Audit | Public, student, teacher and admin page entries exist | Audit artifact only; no coded A/B/C comparison in current-main route tree | Reinspect live current-main components and build identical six-screen coded comparisons |
| Parent/Guardian Workspace | No `/guardian` route or relationship route in the 31-page tree | Missing dedicated route family | Design invitation, verification, consent/assent, academy approval, scoped overview, expiry and revocation |
| Screen Data & Permission Matrix | Routes include role areas; no guardian route | Design contract only; current route presence does not prove data-policy enforcement | Attach each screen to data source, actor, permission, denied/empty/error/recovery states and server proof |
| Student Assignments & Assessments | Student dashboard, course learning, Exam War Room; teacher learning and admin learning routes | Partial entry points; no dedicated student assignments/exams/results route family in page tree | Map assessment lifecycle, objective vs subjective marking, feedback, grade release, history and privacy |
| Attendance, Progress, Results & Report Card | Student dashboard and teacher learning routes | Partial entry points; no dedicated attendance/results/report-card route family | Separate attendance evidence, absence explanation, progress semantics, teacher marking and report publication |
| Course Home & Lesson Player | `/courses`, `/courses/[slug]`, `/learn/[courseId]` | Existing route family; completeness unverified | Reconcile public detail, authenticated course home, player, notes, transcript, questions, resources and continuity |
| Live Class & Recording | Student/course learning and teacher learning routes; no dedicated live-class/recording route | Partial/implicit entry points only | Define preflight, join/reconnect, attendance vs participation, recording entitlement, archive and catch-up |
| Planner, Calendar & Notifications | No dedicated planner/calendar/notification route in the 31-page tree | Missing dedicated route family | Define calendar source contracts, immutable deadlines, reminder preferences, quiet hours and deep links |
| Profile, Enrolment, Payment & Billing | Student dashboard, application, receipt `/student/receipt/[id]`, admin finance | Partial route family | Reconcile profile, enrolment lifecycle, method instructions, proof review, receipt, refund/correction and server-authoritative status |
| Resources, Notes & Doubts | Course learning route and labs; no dedicated notes/doubts/community route family | Partial entry points; private notes and doubts lack dedicated route evidence | Define private notes vs public discussion, resource rights, attribution, doubt escalation and moderation |
| Student Today & Course Library | `/student`, `/courses` | Existing entry routes; contract implementation not established by tree | Test one explainable next action, authorised agenda, true overlap, stale/offline states and library search/filter recovery |
| Teacher Workspace | `/teacher`, `/teacher/learning` | Existing but incomplete route family | Complete workload, roster, attendance, publishing, live classes, assessment/marking, intervention and communication workflows |
| PR #64 continuity checkpoint | Repository handoff and current-work-state documents exist | Historical continuity artifact, not current operational truth | Use live refs and this handoff; do not carry forward old branch/production/test claims |

### Explicit route gaps in canonical main tree

No dedicated page route was found for guardian relationship/overview, AI Teacher, standalone Predictor workflow, student planner/calendar, notification centre, community, private notes workspace, offline library/entitlement, student assessment centre/results/report card, live-class/recording centre, teacher marking centre or granular admin audit/role operations. Some functionality may be embedded in existing pages or components; the route-tree check alone cannot prove absence of all code. Treat these as route/workflow gaps to inspect, not as proof that no underlying implementation exists.

### Decision

PR #64 is a rich design/specification source, not a merge-ready implementation baseline. Its docs were written against earlier main commit `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`; all code assertions must be reconciled against current canonical main before reuse. No PR #64 code was merged, no branches were modified, and no route was added in this pass.


## 34. Current-main component and workflow spot audit — 20 December 2026

**Scope:** representative source inspection on canonical `main` at `f92f28d0d80226690896a5b85710728564971865`. This is a spot audit, not an exhaustive component or runtime audit.

| Component | Observed implementation | Product implication / gap |
|---|---|---|
| `components/course-catalogue.tsx` | Client-side course filtering/search and programme/delivery/price-oriented copy; course model includes live, recorded and offline prices and enrolment flag | Useful reusable catalogue foundation. Still needs the new institutional discovery journey, robust empty/filter reset states, programme/subject hierarchy and equivalent six-direction design coverage. |
| `components/learning-os-dashboard.tsx` | Server-rendered data-backed Learning OS surface; imports `createStudyGoal` and `completeRevisionTask`; bilingual copy; describes subject-independent goals, revision and topic mastery; next-step fallback when no evidence-backed action exists | Preserve its explainable/evidence-aware foundations. It is not yet proof of full Student Today: unified timetable, deadlines, live class continuity, planner repair, offline states, notifications and full mastery semantics still require route/workflow review. |
| `components/portal-layout.tsx` | Role navigation is explicitly typed for student, teacher, staff and admin; student links include Learning OS, labs and Exam War Room | Guardian is not represented as a first-class portal role here. Role-specific navigation and permissions need a broader model; presence of a link does not prove the target journey works. |
| `components/public-navigation.tsx` | Public nav links courses, approach/about, contact, login; locale switcher included; mobile menu uses native `details/summary` | Functional starting point, but public IA does not expose admissions, faculty, events/news, facilities or support as distinct journeys in this navigation component. Verify mobile keyboard/screen-reader behaviour in browser tests. |
| `components/virtual-lab-studio.tsx` | Five basic interactive lab examples across Physics, Chemistry, Biology, Mathematics and ICT; invokes a server action to record simulation completion | A cross-subject lab foundation exists, but it is far short of the requested curriculum-mapped network, experiment notebook, variables/controls, evidence/report, saved runs and teacher feedback. Do not label the five examples as a complete lab network. |
| `components/payment-review-form.tsx` | Admin review form submits to `reviewManualPayment`; approve/reject actions and confirmation prompt | Existing manual-payment review workflow. Does not establish provider integration, signed callbacks, idempotency, reconciliation, refund/correction, role separation across all finance actions or Google Pay/bKash merchant readiness. |
| `components/locale-switcher.tsx` | Server component reads locale cookie and submits `setLanguage` with `return_to` | Route-preserving language mechanism exists at component level. It does not prove complete bilingual content or translated dynamic data on every route. |
| `components/written-exam-builder.tsx` | Client form constructs MCQ/short/long questions and submits to `createWrittenExam` | Useful authoring primitive. Full question bank, moderation/review, rubric marking, feedback lifecycle, scheduled delivery, grade release and audit still need verification. |

### Production-visible synthetic/test-data status

No authenticated production session, live database inspection or production data export was performed in this pass. The public route tree and component source cannot establish whether synthetic/test records are visible in production. Record this item as **unknown / not inspected**, not as clean or contaminated. A safe next check requires read-only public-page inspection and, for authenticated surfaces, an explicitly authorised test account or an existing redacted production-observation artifact.

### Verification runner status

The active branch head was rechecked as `351a541728a3315429a58742276a5888443b2acb`. GitHub Actions workflow-run lookup for that exact push head returned no runs; combined commit status returned no statuses. This means there is no fresh CI evidence attached to this exact head through those endpoints. The three workflow definitions present on main are `.github/workflows/ci.yml`, `lms-quality-checks.yml` and `quality-checks.yml`; they are outside the task capsule's allowed write paths. No workflow was dispatched and no test command was executed.


## 35. Coded design-direction review workspace — 21 December 2026

**Route:** `/design-lab` (noindex/nofollow; owner review only).  
**Truth status:** Frontend prototype.  
**Evidence:** `components/design-direction-lab.tsx`, `app/design-lab/page.tsx`, `app/design-lab/design-lab.css`, `docs/JMT_DESIGN_DIRECTION_EXPLORATION_V1.md`.

- A — Editorial Academic, B — Contemporary Scientific and C — Modern Global Institution are coded as distinct variants.
- Each direction contains the same six experiences: homepage, course discovery, course detail, student dashboard, lesson/classroom and responsive mobile homepage.
- Local interactions include direction/screen switching, English/Bangla preview, subject search/filter, course shortlisting, lesson tabs and demonstration checkpoint/feedback.
- All records and state are disclosed as demonstration fixtures. The route is excluded from public indexing and is not part of the production navigation.
- C is a provisional design recommendation only; the owner has not approved it and no comparative usability study has been run.
- CI and source-contract coverage do not substitute for browser screenshots, Android device inspection, keyboard/screen-reader review or WCAG 2.2 AA verification. Those remain outstanding.

## 36. Exam Question Predictor — first authenticated frontend workflow

| ID | Feature / workflow | Route / screen | Truth status | Dependency / acceptance boundary |
|---|---|---|---|---|
| AI-PRED-01 | Student exam-context configuration | `/intelligence/predictor` | Frontend prototype | Student role required; exam, board, year, subject, paper, chapter, topic, question type and marks are configurable locally. No data is sent or persisted. |
| AI-PRED-02 | Evidence-readiness disclosure | Same route | Frontend prototype | Corpus coverage, provenance, syllabus version, chronological sample size and back-test calibration are explicitly unavailable. No fabricated confidence or topic ranks. |
| AI-PRED-03 | Prediction output and limitations | Same route | Backend engineering pending / integration pending | The UI intentionally does not generate predictions. A lawful rights-reviewed corpus, versioned syllabus map, source provenance, model service and chronological holdout/calibration evaluation are prerequisites. |

Implementation evidence:
- `app/intelligence/predictor/page.tsx` enforces authenticated student role using the existing Supabase server client; non-students are redirected to the role portal and anonymous users to login.
- `components/predictor-workflow.tsx` provides the bilingual (English/Bangla) form and local readiness review. It does not call a model, query a question bank, create academic records or claim that a prediction ran.
- `components/portal-layout.tsx` adds a student-only navigation entry and bilingual label.
- `app/intelligence/predictor/predictor.css` provides responsive layout, focus treatment and reduced-motion fallback.
- `tests/predictor-navigation.test.mjs` covers route authorization/noindex, bilingual navigation, named exam fields and the no-fabricated-prediction boundary.
- Exact-head test suite: 263 passed, 0 failed. See CI run 50825661017. LMS quality run 50825660880 passed EIRS preflight, evidence validation, live GitHub evidence verification, lint, guardrails, TypeScript, production build and dependency audit. Quality run 50825661006 passed guardrails, lint, TypeScript, build and dependency audit.
- Browser visual inspection, real-device QA and authenticated runtime testing remain NOT RUN. Automated source-contract and build success are not a claim of user-tested behavior.


## 37. JMT AI Teacher — distinct curriculum-aware tutoring request workflow

| ID | Feature / workflow | Route / screen | Truth status | Dependency / acceptance boundary |
|---|---|---|---|---|
| AI-TUTOR-01 | Subject/course/lesson/topic context | `/intelligence/teacher` | Frontend prototype | Student role required; context is local only and is not linked to an authoritative course record. |
| AI-TUTOR-02 | Language, learning mode and level selection | Same route | Frontend prototype | Bengali/English, hints-first, step-by-step, worked example, understanding check and foundation/standard/advanced selectors. |
| AI-TUTOR-03 | Text-first doubt/request composition | Same route | Frontend prototype | Local validation and request summary only; no upload/OCR/voice and no external model call. |
| AI-TUTOR-04 | Source-grounding and answer-integrity disclosure | Same route | Frontend prototype | Approved source library, citations, answer keys and confidence are explicitly unavailable. No generated answer or invented citation. |
| AI-TUTOR-05 | Teacher escalation draft | Same route | Frontend prototype | Draft preview only; no teacher queue, notification, ticket or message is sent. |
| AI-TUTOR-06 | Grounded tutoring answer, deterministic checks and continuity | Same route (future service) | Backend engineering pending / integration pending | Requires approved syllabus/textbook resources, source IDs, retrieval filters, answer-key separation, calculation validation, Bengali/English evaluation, privacy/rate limits and teacher escalation service. |

Source reconciliation:
- PR #63 (`Define AI exam predictor and AI teacher data blueprint`) is closed and explicitly marked superseded. Its one-file blueprint is retained as supplementary design research, not an active implementation baseline.
- PR #42's recovered North Star, Learning OS roadmap and temporal Predictor validation protocol provide the broader product and safety standard.
- The AI Teacher requirements retained here are approved-resource retrieval, subject/topic filters, lesson/source citations, separate verified answer keys, stepwise explanations, deterministic calculation checks, bilingual evaluation, uncertainty and teacher escalation. AI-generated academic content remains a draft until educator approval.
- No AI model, approved JMT retrieval corpus, verified answer library or teacher escalation queue is connected.

Implementation evidence:
- `app/intelligence/teacher/page.tsx` enforces authenticated student role with the existing Supabase server client and is noindex/nofollow.
- `components/ai-teacher-workflow.tsx` provides the separate structured tutor request; it is not a generic chat and does not generate answers.
- `components/portal-layout.tsx` adds the bilingual student navigation item.
- `tests/ai-teacher-navigation.test.mjs` covers role/noindex, context fields, source-grounding boundary and unsent teacher escalation.
- Exact code-head suite: 266 passed, 0 failed. CI `50826893729`; Quality `50826893700`; LMS quality `50826894042`. EIRS preflight, evidence-ledger validation, live GitHub evidence verification, guardrails, lint, TypeScript, production build and dependency audit passed.
- Browser visual inspection, authenticated runtime test, real Android device test and WCAG 2.2 AA review remain NOT RUN.
