# JMT Academy — Product Architecture & Benchmark Register v1

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Branch:** `redesign/jmt-complete-product-experience-001`  
**Baseline:** `f92f28d0d80226690896a5b85710728564971865`  
**Status:** Recovery in progress; not an implementation acceptance record.

## 1. Architecture principles

- One institution, distinct public/student/teacher/guardian/admin workspaces; shared design language, identity, search, notifications and locale conventions.
- Student Today is the learner's operational home: priority, reason, next action, evidence of progress and recovery.
- Predictor (historical evidence/calibration), AI Teacher (curriculum-grounded instruction) and adaptive learning (learner-state sequencing) are distinct products.
- One learning object model across programme, course, module, lesson, classroom, assignment, assessment, result, resource and archive.
- Identity, roles, enrolment, payment, attendance, grades and offline entitlements remain server-authoritative.
- Every feature has entry, workflow, completion, recovery/back navigation, role scope, truth status and dependencies.
- Bangla/English are first-class locales; locale switching preserves pathname, query and learning context.
- Prototype fixtures are isolated, visibly labelled and cannot create production records.

## 2. Target sitemap (proposed, not existing route claims)

| Area | Proposed routes | Role |
|---|---|---|
| Institution | `/`, `/about`, `/academic`, `/faculty`, `/events`, `/news`, `/contact`, `/help` | Public |
| Admissions | `/programmes`, `/courses`, `/courses/[slug]`, `/apply`, `/applications/[id]` | Applicant/staff |
| Identity | `/login`, `/register`, `/auth/otp`, `/auth/callback/[provider]`, `/forgot-password`, `/reset-password`, `/onboarding`, `/account`, `/account/sessions` | All |
| Student OS | `/student`, `/student/profile`, `/student/planner`, `/student/calendar`, `/student/attendance`, `/student/courses`, `/student/assignments`, `/student/exams`, `/student/results`, `/student/fees`, `/student/notifications`, `/student/settings` | Student |
| Learning | `/learn/[courseId]`, `/classroom/[sessionId]`, `/library/videos`, `/library/resources` | Student/teacher |
| Intelligence | `/intelligence/teacher`, `/intelligence/predictor`, `/intelligence/doubt-solver`, `/intelligence/plan`, `/intelligence/weak-topics`, `/intelligence/revision`, `/intelligence/mistakes`, `/student/exam-war-room` | Student |
| Labs | `/labs`, `/labs/[subject]/[experiment]`, `/labs/notebooks/[id]` | Student/teacher |
| Productivity | `/tools/calculator`, `/tools/formula-library`, `/tools/graph`, `/tools/matrix`, `/tools/unit-converter`, `/tools/code-lab` | Student |
| Community | `/community`, `/community/subjects/[subject]`, `/community/posts/[id]`, `/notes`, `/study-groups` | Student/teacher |
| Teacher | `/teacher`, `/teacher/classes`, `/teacher/roster`, `/teacher/attendance`, `/teacher/studio`, `/teacher/assignments`, `/teacher/assessments`, `/teacher/marking`, `/teacher/insights`, `/teacher/communication` | Teacher |
| Guardian | `/guardian`, `/guardian/relationships`, `/guardian/learners/[id]`, `/guardian/attendance`, `/guardian/progress`, `/guardian/fees`, `/guardian/notifications` | Guardian |
| Admin | `/admin`, `/admin/admissions`, `/admin/students`, `/admin/staff`, `/admin/courses`, `/admin/cohorts`, `/admin/attendance`, `/admin/exams`, `/admin/finance`, `/admin/providers`, `/admin/reconciliation`, `/admin/roles`, `/admin/audit`, `/admin/settings` | Permission-scoped staff |
| Offline/shared | `/offline`, `/offline/library`, `/offline/operations`, `/search`, `/notifications`, `/support`, `/support/requests/[id]`, `/status` | All / authorised staff |

Role navigation: Public—Institution, Programmes, Admissions, Learning Model, Faculty, News/Events, Help. Student—Today, My Learning, Planner, Assessments, Intelligence, Labs & Tools, Community, Fees, Notifications, Profile. Teacher—Today, Classes, Roster, Attendance, Lesson Studio, Assignments, Assessments, Marking, Insights, Communication. Guardian—Overview, Learners, Attendance, Progress, Calendar, Fees, Notices, Relationship & Privacy. Admin—Today, Admissions, People, Academic Operations, Assessment, Finance, Communication, Support, Access & Audit, Configuration. Finance access is separately permission-scoped.

Navigation contract: server-side permission checks on every deep link; breadcrumbs institution → workspace → object; allowlisted return paths; locale switch preserves pathname/query; expired sessions return only after successful authentication.

## 3. End-to-end journey contracts

| Journey | Steps | Completion evidence | Recovery |
|---|---|---|---|
| Applicant → student | Eligibility → application → review → decision → activation | Server-reviewed application state | Save draft, status page, support |
| Student daily loop | Today priority/reason → lesson/practice → evidence → plan repair | Verified progress/assessment event | Resume checkpoint, catch-up |
| Lesson continuity | Resume → content/player → notes/transcript/questions → checkpoint → next item | Server-accepted progress checkpoint | Retry, cached state, course return |
| Predictor | Exam context → corpus coverage → ranked topics → evidence/uncertainty → practice | Saved learner revision choice, never an exam guarantee | Edit context, inspect provenance |
| AI Teacher | Language/topic → hint/explanation → learner attempt → feedback → source/escalation | Learner response/practice event; generated content advisory | Correct context, teacher escalation |
| Assessment | Author → publish → attempt → objective mark/teacher review → release | Authorised released result | Save draft, receipt, correction path |
| Lab | Objective → controls → experiment → observation → notebook/report | Saved notebook/report | Reset simulation, restore draft |
| Guardian link | Verify identity/channel → student assent/consent → academy approval → scoped view | Active relationship record | Expiry, dispute, revoke, audit |
| Payment | Method availability → fee snapshot → instruction/reference/proof → verification | Server-confirmed transaction and receipt | Pending/rejected/failed/refund flow |
| Offline | Check entitlement → encrypted download → checksum/version → learn → sync | Server-confirmed sync; no offline financial/grade success | Conflict/expired/revoked/error |

## 4. Current-main route and capability audit

Local route-file inventory at `b5595fa8146869325a7494cdb5977d0aed41fe5d`: 31 page files. This is not a browser visual audit.

| Existing routes | Observed scope | Initial status |
|---|---|---|
| `/`, `/about`, `/academic`, `/contact`, `/help`, `/privacy`, `/terms` | Public/institutional information | Existing; design/content audit pending |
| `/courses`, `/courses/[slug]`, `/apply` | Catalogue, course detail, application entry | Existing; full admissions journey pending |
| `/login`, `/register`, `/forgot-password`, `/reset-password` | Email/password account lifecycle | Existing but incomplete |
| `/account-disabled`, `/account-pending`, `/portal` | Account and role entry states | Existing; permissions audit pending |
| `/student`, `/student/exam-war-room`, `/student/receipt/[id]` | Student dashboard, exam prep, receipt | Existing but incomplete vs Student OS |
| `/learn/[courseId]`, `/labs` | Learning route and lab entry | Existing; workflow depth audit pending |
| `/teacher`, `/teacher/learning` | Teacher entry/learning | Existing but incomplete |
| `/admin`, `/admin/applications`, `/admin/courses`, `/admin/finance`, `/admin/learning`, `/admin/settings`, `/students/manage` | Admin and student operations | Existing; granular permission audit pending |

Observed auth distinction: login page exposes email/password. Registration phone is a contact field, not OTP authentication. No OAuth/OTP integration is evidenced by those inspected screens. Existing inspected payment flow uses manual claims/review; bank, Google Pay and bKash merchant APIs must not be labelled live without provider/webhook evidence. Guardian, community, planner, complete AI Teacher, predictor evidence workflow, doubt solver, video archive, offline library and full productivity toolkit lack dedicated complete route families in the current route set.

## 5. Open PR preservation map

GitHub changed-file inventories were retrieved. A file in a PR is not proof it is safe, current or production-ready.

| PR | Recovered scope | Decision |
|---|---|---|
| #42 (424 files) | Broad LMS, actions, labs, finance, academic systems, tests, security/docs | Inspect by subsystem; never merge wholesale |
| #44 | Expanded platform scope | Requirements source |
| #45 | PWA shell/offline architecture | Inspect worker/security |
| #64 (19 docs) | North Star, design system, screen catalogue, role specs, permission matrix, benchmark standard | Canonical spec source; reconcile old base |
| #65–68 | Public identity, Student Today next action, secure lesson resume, academic calendar | Selective reuse after code/test review |
| #73 | Offline recording entitlement enforcement; includes migrations | Preserve separately; no migration in this task |
| #81/#83/#96/#102 | Market intelligence, governance, curriculum atlas, Student Today product spec | Research/requirements sources |
| #114/#115 | EIRS continuity, ExpoKit mobile evaluation | Preserve; no evidence-ledger edits |
| #117 | Recovery charter and feature inventory v0.1 | Documentation-only PR, not product implementation |

## 6. Feature-by-feature benchmark matrix

Evaluation candidates, not integration endorsements. Verify exact version, maintenance, accessibility, security, licence and transitive notices before adoption.

| Family/reference | What to study | Fit and limitation |
|---|---|---|
| [Moodle](https://github.com/moodle/moodle), GPL-3.0 | Roles, activities, gradebook, localisation, extensibility | Mature LMS reference; PHP platform is not a drop-in Next.js component |
| [Open edX](https://github.com/openedx/openedx-platform), AGPLv3 core plus Apache components | Studio/LMS separation, modular courses, assessment, analytics, APIs | Strong architecture reference; substantial operations and licence review |
| [H5P licensing](https://h5p.org/licensing), generally MIT code with component caveats | Interactive video, quizzes, presentations, responsive content | Check each library's licence and host integration |
| [JupyterLite](https://github.com/jupyterlite/jupyterlite), BSD-3-Clause | Browser-contained notebook execution via WebAssembly | Candidate for browser notebooks; not a server-side C/SQL sandbox |
| [PhET licensing](https://phet.colorado.edu/en/licensing/), CC BY-NC 4.0 for regular HTML sims | Inquiry-based interactive science simulations | Not approved for paid/commercial embedding without commercial licence |
| Predictor/revision research | Provenance, chronological holdout, leakage controls, calibration, uncertainty | Requires JMT's own lawful corpus and validation; no generic chatbot substitute |
| AI tutor research | Grounding, hints-first, citations, misconception correction, escalation | Bangla and syllabus quality need evaluation; no AI-final grades |
| Community/guardian | Moodle forums; PR #64 guardian spec | Add safeguarding, reporting, block/mute, consent and scoped access |
| Offline | PR #45, #49/#51/#52/#58/#59, #73 | Reconcile entitlement, encrypted cache, integrity, sync, expiry and revocation |
| Finance | Official provider documentation and provider-neutral orchestration | Idempotency, signed callbacks, maker-checker, reconciliation; no assumed Bangladesh Google Pay receiving |

Reuse policy: prefer composable primitives over importing a whole LMS; review exact version and transitive licences; PhET CC BY-NC is not approved for paid use; H5P has per-library caveats; JupyterLite is browser execution only. Record attribution in source/technical notices, not gratuitous public marketing credits.

## 7. Truth model

- **Live and verified:** real service and workflow tested in the authorised environment.
- **Existing but incomplete:** real behaviour exists; gaps and failure modes documented.
- **Frontend prototype:** local state or isolated demonstration fixture only.
- **Integration pending:** provider/service not connected.
- **Backend engineering pending:** UI visible; server/data contract absent.
- **Requires product decision:** blocked on policy, ownership, provider or legal choice.

Prototype screens need persistent demonstration labels and no production writes. Live status must cite test evidence, not code presence.

## 8. Remaining discovery gates

1. Read all 19 PR #64 specifications and map the 424 PR #42 changed files by subsystem.
2. Recover detailed requirements from #44/#45/#49–#73/#81/#83/#96/#102/#114–#115, including source paths and acceptance tests.
3. Inspect current-main public/student/teacher/admin/course/lesson screens visually and inspect server actions/permission checks.
4. Investigate production visibility of the synthetic QA cohort without changing/deleting data.
5. Verify official provider/country support and payment onboarding.
6. Resolve guardian safeguarding, offline licensing and AI privacy/data policy.
7. Only then build the three coded directions on identical six-screen content and interactions.

## 9. Conclusion

Product scope exceeds the 31 existing page routes. The recovered inventory v0.1 is not yet a complete atomic acceptance inventory. This sitemap is target architecture; the benchmark is an initial sourced register, not exhaustive evaluation. No UI direction is selected and no product UI implementation is claimed.


## 9. Recovery records and current status

- Canonical execution prompt: `docs/JMT_ACADEMY_COMPLETE_PRODUCT_DESIGN_PROMPT.md`.
- Owner/production handoff: `docs/JMT_ACADEMY_COMPLETE_PRODUCT_REDESIGN_HANDOFF.md`.
- Atomic feature inventory: `docs/superpowers/specs/JMT_COMPLETE_PRODUCT_FEATURE_INVENTORY_V1.md`.
- Feature benchmark/licence matrix: `docs/superpowers/specs/JMT_FEATURE_BENCHMARK_MATRIX_V1.md`.
- Detailed role navigation and journeys: `docs/superpowers/specs/JMT_PRODUCT_SITEMAP_AND_ROLE_NAVIGATION_V1.md`.
- PR #42/#64 file recovery map: `docs/superpowers/specs/JMT_PR42_PR64_RECOVERY_MATRIX_V1.md`.
- Founder governance/FL-015 is appended to the archive on PR #83.

This is still a documentation/recovery checkpoint. The full 54-document PR #42 research review, current-main server-action/RLS audit, production synthetic-cohort investigation and hands-on benchmark tasks remain open. No visual direction is selected and no product UI implementation is claimed. PR #117 is a draft documentation/research PR only; it has not merged or deployed.


## 10. Implementation status update — 21 December 2026

| Route | Role | Workflow | Truth status | Permission / service boundary |
|---|---|---|---|---|
| `/design-lab` | Owner review | Compare A/B/C on six matched experiences | Frontend prototype | noindex/nofollow; demonstration fixtures only; not linked from production navigation |
| `/intelligence/predictor` | Student | Configure exam context and inspect evidence readiness | Frontend prototype | authenticated student role enforced server-side; no corpus/model call; no prediction or persisted academic record |

The Predictor route is intentionally fail-closed with respect to evidence: corpus coverage, provenance, syllabus version, chronological sample size and calibration are unavailable until independently verified services exist. Its local form is not an AI result. The required production dependencies are a rights-reviewed historical corpus, syllabus-version mapping, provenance register, model service, chronological holdout/back-test and calibration report.

Automated exact-head checks passed at code head `c6c541b9de07e723fbfbefead26a4178136e179b` (CI 263/263; Quality; LMS quality/EIRS). Browser, authenticated runtime, Android and WCAG 2.2 AA verification remain outstanding.


## 11. AI Teacher route and source contract — 21 December 2026

| Route | Role | Workflow | Truth status | Permission / service boundary |
|---|---|---|---|---|
| `/intelligence/teacher` | Student | Structured subject/lesson-aware tutoring request, learning mode, local review and teacher-escalation draft | Frontend prototype | authenticated student role enforced server-side; no model call, no resource retrieval, no answer generation, no message/ticket sent |

The route is distinct from Predictor: Predictor configures an exam-pattern evidence request; AI Teacher configures a learner's concept/question and preferred teaching approach. The two must not be collapsed into a generic chat interface.

Grounded answer dependencies remain unimplemented: approved JMT syllabus/textbook resource index, source-level citations, verified answer keys, deterministic calculation checks, bilingual pedagogy evaluation, uncertainty/refusal policy, rate limits/privacy controls and a real teacher escalation queue. Generated teaching content must remain draft-only until educator approval.
