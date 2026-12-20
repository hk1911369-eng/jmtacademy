# JMT Academy — Product Sitemap, Role Navigation & Journey Architecture v1

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Sources:** Complete product design prompt; screen catalogue/design system PR #64; Student Today spec PR #102; North Star/roadmap/atomic backlog; recovered feature inventory v0.1.  
**Status:** Proposed architecture for validation. Route names are proposals, not claims that routes already exist.

## 1. Navigation principles

- One coherent JMT design language, but navigation is role- and task-specific.
- Every feature has an entry point, user journey, completion state, deep link and return path to its context.
- Student Today prioritises one explainable next action; Teacher Today is class/day and review-queue first; Admin is exception/approval first; Guardian is a scoped read-only learner summary.
- Use responsive navigation by available space: desktop side navigation/rail; mobile bottom navigation for a small number of primary destinations plus a structured “More”/drawer for secondary areas. Do not simply shrink the desktop sidebar.
- Preserve current course, lesson, learner and language context across navigation. Use breadcrumbs/deep links for nested work.
- Mobile Student baseline from the design system: Today, Courses, Planner, Profile. Reassess after task-based testing; do not permanently place Fees ahead of Planner merely because the old shell did so.
- Global search is permission-aware and a separately specified feature; Student Today links to search but does not own its ranking model.
- Notifications and help are global utilities, not duplicate primary nav items in every section.
- No role is inferred from a client-controlled selector. The server-authorised role determines access and available navigation.

## 2. Public information architecture

| Group | Proposed destinations | Primary job |
|---|---|---|
| Home | / | Explain JMT identity, learning philosophy, product, credibility and next action |
| Study programmes | /programmes, /courses, /courses/[slug] | Compare HSC 2027/2028, Admission and subject-specific offerings |
| Admissions | /admissions, /apply, /application/[id] | Understand eligibility, apply, upload documents, track decision |
| Institution | /about, /faculty, /facilities, /events, /news | Trust, people, campus/online delivery, academic updates |
| Support/legal | /contact, /help, /privacy, /terms | Get help and understand policies |
| Identity | /login, /register, /verify-otp, /forgot-password, /reset-password | Sign in, register and recover account |

Public conversion journey: visitor → programme/course discovery → course detail (outcomes, syllabus, delivery mode, verified faculty, schedule, fee, duration, access rights) → application/registration → account verification → onboarding → pending/approved decision → student workspace. A course page must distinguish live teacher interaction from recorded-only access and must not invent facts.

## 3. Student navigation model

**Primary desktop/mobile destinations**
1. Today
2. My Courses
3. Planner
4. Profile

**Secondary navigation**
- Learn: course home, lessons, live classes, recordings, resource library, continue watching.
- Practice & exams: assignments, quizzes, written exams, question bank access, results, Exam War Room.
- Intelligence: AI Teacher, Exam Question Predictor, Doubt Solver, personalised plan, weak topics, revision and mistake memory.
- Labs & tools: Virtual Labs, lab notebooks, calculator, matrix/vector, graphing, formula library, ICT code/SQL practice.
- Community: doubts, discussions, notes library, study groups, achievements/opt-in leaderboard.
- Finance: fees, due dates, payment methods, claims, status, history and receipts.
- Inbox: notifications, announcements and relevant messages.
- Account: profile, language, accessibility, privacy, session/device management, help.

**Student Today contract**
- Show one explainable next learning action with reason/evidence, direct launch and a safe alternative.
- Agenda combines structured authorised classes, exams, assignments, revision and student-created study blocks.
- Distinguish empty, unconfigured, failed, denied and stale/offline sources.
- Never move teacher deadlines, fabricate timetable events, infer attendance, equate watch time with mastery or treat a checkpoint as completion.
- AI Tutor, Predictor, global search, mastery semantics and entitlement policy are separate services/specs; Student Today consumes their authorised outputs.

## 4. Teacher and staff navigation model

**Primary destinations**
1. Teacher Today
2. My Classes
3. Review Queue
4. Learners
5. Profile/Schedule

**Secondary navigation**
- Classes & Batches: assigned course/cohort, roster, schedule, class studio, live-class controls and recordings.
- Attendance: session roster, present/absent/late/excused, bulk marking, correction request/review, audit.
- Content Studio: course/module/lesson, resource library, version history, publish/unpublish.
- Assignments: create, due dates, submission queue, late policy, rubric, feedback and resubmission.
- Assessments: question bank, quiz/written exam builder, scheduling, marking, grade release and regrade.
- Doubts & Community: course-scoped questions, teacher-verified answers, moderation and escalation.
- AI Studio: draft questions/explanations/notes/plans/labs, review/edit/approve/publish.
- Insights: evidence-backed mastery, misconception clusters, workload, interventions and privacy-thresholded cohort reports.
- Communication: class notices, announcements and guardian contact where explicitly authorised.
- Settings: verified profile, teaching assignments, availability, notification preferences.

Teacher Today is class/day-first, preparation/review-queue oriented and scoped to assigned courses/batches. Teacher and staff are not assumed to have identical permissions.

## 5. Parent / guardian navigation model

**Primary destinations**
1. Overview
2. Learners
3. Updates
4. Profile & Access

**Secondary navigation**
- Learner overview: linked learner selector and visible relationship scope.
- Attendance: present/absent/late history and authorised correction context.
- Academic progress: published results, syllabus progress and teacher feedback only where shared.
- Calendar: upcoming classes, deadlines and examinations.
- Finance: admission/monthly fees, paid/pending/overdue and receipts.
- Updates: notices and authorised teacher/academy communication.
- Privacy & access: relationship state, consent, expiry, dispute, revocation and audit.

Guardian is a separate adult account, not a student role. No impersonation, automatic role inheritance, private notes, peer data, answer keys, safeguarding notes or unrestricted staff records. Relationship must be verified and explicitly scoped before any learner data appears.

## 6. Admin and academy operations navigation model

**Primary destinations**
1. Operations Today
2. Admissions
3. Academic Catalogue
4. People & Rosters
5. Finance

**Secondary navigation**
- Admissions: application queue, applicant details, missing documents, decision and audit.
- Academic catalogue: programmes, subjects, courses, cycles, syllabus versions, cohorts, batches and publishing.
- Students: registry, enrolment, identity, attendance and protected profile fields.
- Staff: teacher/staff accounts, assigned courses, capabilities and effective dates.
- Offline Academy: physical batch registry, authorised roll numbers, duplicate checks, recording entitlements, transfer and revocation.
- Classes & learning: timetable, live/recorded delivery, resources, assignments, assessments and incidents.
- Finance: fee schedules, scholarships/discounts, manual claims, provider configuration, maker-checker verification, reconciliation, receipts, refunds/corrections.
- Communication: announcements, audience, schedule, delivery status and preferences.
- Community moderation: report queue, abuse/copyright, restricted review and appeals.
- Reports: cohort/time filters, definitions, freshness, privacy thresholds and export audit.
- Roles & security: permission matrix, audit, retention and access review.
- Settings: institution, languages, terms, integrations and feature flags.

Admin is exception-first, queue-driven and audit-oriented. Different administrator roles see only the capabilities explicitly granted.

## 7. Shared product services

- Permission-aware global search: courses, subjects, chapters, lessons, notes, questions, labs and community.
- Notifications: categories, read/unread, quiet hours, deep links, delivery state and preferences.
- Help/support: contextual help, support requests, recovery guidance and service status.
- Localization: English/Bangla, route/context preservation, Bangladesh date/time and BDT formatting.
- Prototype truth: persistent “Prototype / demonstration” marker for fixtures or simulated state; live integrations only after real service verification.
- Accessibility: semantic headings/landmarks, keyboard focus, screen reader announcements, 44px touch targets, reduced motion and WCAG 2.2 AA contrast.
- Data health: show stale, unavailable, denied and empty distinctly; partial source failure must not hide healthy modules.

## 8. Critical end-to-end journeys

| Journey | Start → completion | Required safeguards / evidence |
|---|---|---|
| J1 Admissions | Public programme → course detail → application → identity verification → review → approved/pending/rejected → student home | No fabricated teacher/course/fee facts; clear status and audit |
| J2 Student learning loop | Student Today → next action → lesson → checkpoint → practice → mistake memory → revision → evidence-backed progress → next action | Checkpoint ≠ completion; watch time ≠ mastery; server entitlement |
| J3 Absence workflow | Class session → attendance marked absent → student explanation/correction request → teacher/admin review → decision/audit → authorised student/guardian view | Session denominator, reason, role scope and correction history |
| J4 AI Teacher | Lesson/question context → tutor request → grounded explanation/hints → learner follow-up → practice → teacher escalation if uncertain | Source grounding, confidence, privacy, quota and teacher escalation |
| J5 Predictor | Exam/board/year/subject/paper/topic selection → corpus coverage → priority forecast → uncertainty/evidence → practice/revision → feedback/back-test | Rights-cleared corpus, syllabus version, temporal holdout, no guarantee |
| J6 Assessment | Assignment/exam → instructions → draft/autosave → attempt → review/submit → teacher marking/rubric → result release → regrade/correction if allowed | Server timing, immutable final submission, feedback privacy, audit |
| J7 Teacher class operations | Teacher Today → assigned class → roster → attendance → resources/assignment → review queue → feedback → learner insight | Assigned-batch scope, bulk action audit, privacy thresholds |
| J8 Guardian linking | Invite → channel verification → relationship evidence → student assent/consent → academy review → scoped access → dashboard → revoke/expire/dispute | No access before active relationship; no impersonation; full audit |
| J9 Payment receiving | Fee summary → choose bank/GPay/bKash/other → method instructions → reference/proof → pending → authorised review/provider verification → receipt/reconciliation | Client cannot mark paid; maker-checker, signed callback, idempotency; live provider integration pending |
| J10 Offline recording entitlement | Physical batch registration → roll approval → class missed → eligibility check → recording access/download → expiry/revoke | Server-side identity/cohort/batch/period; online students cannot self-grant |
| J11 Teacher content publishing | Draft lesson/question/note/lab → edit/version → review → approve → publish → learner access → correction/version history | Generated content remains draft until authorised approval |
| J12 Community note workflow | Create note → rights/provenance check → moderation → publish → search/compare/annotate → download/attribute → report/version | Minor-safe privacy, copyright and moderation audit |
| J13 Offline continuity | Eligible content download → offline read → draft/outbox → reconnect → sync/conflict state → server acknowledgement | Encrypted storage, checksum, idempotency; never claim offline payment/grade/exam final |
| J14 Admin exception handling | Operations queue → open source record → authorised decision → notify affected user → audit/export | Least privilege, reason codes, immutable history |

## 9. Implementation and verification order

1. Validate this sitemap against the complete feature inventory and role-specific screen specifications.
2. Create screen-level state maps (default, loading, empty, partial failure, error, permission denied, offline/stale, success, pending, review, conflict).
3. Prototype the 14 journeys with clearly labelled fixtures where backend is absent.
4. Build three coded visual directions on the same six required screens before selecting the system.
5. Verify every journey at mobile/tablet/desktop and English/Bangla, with authorised sessions for live paths and fixtures for prototype paths.
6. Do not create orphan routes or empty feature cards. Every navigation destination must open a meaningful workflow.


## 10. Canonical route-name reconciliation

The concise target route table in `docs/JMT_ACADEMY_PRODUCT_ARCHITECTURE_AND_BENCHMARK_V1.md` is the canonical naming baseline. This document's earlier examples such as /parent and /student/toolkit were conceptual labels; before implementation normalize them to:
- Guardian workspace: /guardian and /guardian/relationships, /guardian/learners/[id], /guardian/attendance, /guardian/progress, /guardian/fees, /guardian/notifications.
- Intelligence: /intelligence/teacher, /intelligence/predictor, /intelligence/doubt-solver, /intelligence/plan, /intelligence/weak-topics, /intelligence/revision, /intelligence/mistakes.
- Productivity: /tools/calculator, /tools/formula-library, /tools/graph, /tools/matrix, /tools/unit-converter, /tools/code-lab.
- Learning continuity: /classroom/[sessionId], /library/videos, /library/resources, /offline, /offline/library, /offline/operations.
- Community: /community, /community/subjects/[subject], /community/posts/[id], /notes, /study-groups.
- Shared: /search, /notifications, /support, /support/requests/[id], /status.

Existing routes such as /admin/applications, /admin/courses, /admin/finance and /admin/settings remain compatibility entry points until any replacement/redirect is implemented and tested. Proposed routes are not existing functionality. Keep route naming, authorization and navigation consistent across the inventory, architecture and implementation.
