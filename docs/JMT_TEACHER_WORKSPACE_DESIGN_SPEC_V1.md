# JMT Academy — Teacher Workspace Design Specification V1

**Status:** source-grounded design specification; not implemented or owner-approved  
**Date:** 29 November 2026 (Asia/Dhaka)  
**Source baseline:** `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`  
**Documentation branch:** `docs/jmt-academy-project-north-star`  
**Scope:** teacher and teaching-staff home, assigned course/batch context, lesson preparation, live-class operations, attendance, assessment creation and marking, student learning insight, follow-up and communication.

> This document separates observed current behavior from proposed experience and contracts. It does not change grading policy, attendance rules, teacher authority, physical batch approval, guardian communication rules or production permissions.

---

## 1. Product objective and operating principles

The Teacher Workspace should help an educator prepare a class, teach it, understand learner progress and act on the next useful intervention without hunting through unrelated admin or student-management pages.

The teacher's primary loop is:

1. **Prepare:** know which class is next; prepare lessons, resources, assignments and assessments.
2. **Teach:** open the correct course, batch and live-class context; handle attendance and class delivery.
3. **Review:** see work waiting for marking, submissions and verified student questions.
4. **Understand:** inspect trustworthy learning evidence and identify who needs a teaching response.
5. **Act:** give feedback, assign targeted revision or create an authorised follow-up.
6. **Close the loop:** know what was saved, published, returned, corrected or still pending.

The workspace is not an admin console. Course creation, teacher assignment, student account roles, payment approval, fee settings and academy-wide policy remain admin-owned. A teacher may prepare and teach within assigned scope; an explicit permission boundary must make that scope visible.

### 1.1 Strategic priorities

- **Priority 1 — Learning Experience OS:** reduce teacher operational friction while protecting the student learning experience, mobile usability and low-bandwidth continuity.
- **Priority 2 — Intelligence Engine:** surface explainable evidence and teaching opportunities, not opaque student scores or unsupported exam predictions.
- **Priority 3 — Complete ecosystem:** support online, recorded-only and physical classroom delivery without confusing the distinct entitlement and authority rules.

### 1.2 Role distinctions

- **Teacher:** teaches assigned courses. Physical-batch access is not automatically granted by course assignment; it additionally requires an authorised batch assignment under the current offline-batch policy.
- **Teaching staff / staff:** current application often groups this role with teachers, but operational access should be capability-scoped. A staff member may be assigned to a course and separately assigned to an offline batch.
- **Admin:** may inspect academy-wide teaching operations and retains authority for course catalogue, course assignments, publication, student account administration and other admin-only actions.
- **Student:** sees only their own published learning and results; teacher-only answer keys, marking guides and internal follow-ups remain private.

The design must not assume that every person with role `staff` has the same authority. Capabilities should be derived from explicit role plus assigned course/batch scope.

## 2. Current source audit — verified against canonical main

### 2.1 Existing teacher routes

The repository has two teacher-specific pages:

- `app/teacher/page.tsx`: “Teacher workspace”, but primarily a course/lesson/chapter editor.
- `app/teacher/learning/page.tsx`: separate “Student learning insights” and revision intervention page.

Other teaching tasks live elsewhere:

- `app/academic/page.tsx`: live classes, assignments, quizzes, question bank, written exams, submissions and grading.
- `app/students/manage/page.tsx`: student search, attendance marking, follow-ups and selected learning insight.
- `app/admin/courses/page.tsx`: course catalogue and teacher assignment, admin-owned.

The current navigation does not present a single coherent teaching day. Teachers must mentally join these destinations and remember where each action lives.

### 2.2 Teacher home and course loading

`app/teacher/page.tsx`:
- Authenticates the user and permits teacher, staff or admin roles.
- Admin sees all non-archived courses; teacher/staff sees courses in `course_assignments`.
- Loads lessons and chapters for those courses.
- Loads completed `lesson_progress` rows without a course filter or pagination, then counts matches in memory.
- Shows assigned course cards and inline chapter/lesson forms.
- Does not show a daily timetable, upcoming live class, attendance tasks, unmarked submissions, assessment deadlines, class roster or an actionable teaching queue.
- Uses a basic form-and-card layout; there is no teacher Today overview.

The progress query is both unbounded in intent and capped by the Supabase REST row limit. Completion counts can therefore be incomplete for larger courses. They must not be treated as authoritative totals.

### 2.3 Lesson and chapter authoring permissions

`app/actions/learning.ts::saveLesson` and `saveChapter`:
- Allow admin, teacher and staff application roles.
- Require non-admin actors to have a matching `course_assignments` row.
- Accept a `published` checkbox and allow teachers to attempt immediate publication.

However, the inspected Test database RLS policies for `lessons` and `chapters` allow assigned teacher/staff insert and update only while `is_published/published = false`. The admin policies own unrestricted management. A teacher submitting the visible “Publish” checkbox can therefore pass application validation and still be rejected by database policy. The UI currently offers an action the teacher policy does not allow.

This is a source-backed permission/UI mismatch, not a reason to weaken RLS. The proposed experience should make “Save draft” the teacher action and show “Request publication” or “Awaiting admin publication” until an owner-approved publication workflow exists.

### 2.4 Lesson resources

`components/lesson-resource-upload.tsx` and `app/actions/learning.ts` provide a lesson resource upload flow. Test RLS allows assigned teachers/staff to insert resources for a lesson in their assigned course; the inspected policy gives resource update/delete to admins. Teacher upload therefore exists, but resource correction, replacement and removal are not a complete teacher-controlled lifecycle.

The workspace should show upload progress, validation, visibility/entitlement context and a safe correction request when the teacher cannot replace or remove a published resource. Never expose private storage paths or bypass signed resource access.

### 2.5 Live class scheduling

`app/academic/page.tsx` provides a basic live-class creation form and displays class links/recordings. `app/actions/academic.ts::createLiveClass` checks course assignment and accepts HTTPS meeting URLs. Test RLS permits assigned staff to insert live classes, but the inspected policy set makes update/delete admin-only.

The current datetime-local form passes values through `new Date(value).toISOString()` in the server action. The same pattern appears in assignment due dates and written-exam dates. A datetime-local value has no timezone offset; interpreting it in a server runtime timezone rather than explicitly in Asia/Dhaka can shift the intended class time. Quiz creation uses a separate Asia/Dhaka parser, so date handling is inconsistent across assessment types.

The proposed experience must display the timezone, preview the saved local time and use one validated Asia/Dhaka parsing contract. Editing/cancelling a scheduled class remains admin-only unless an approved teacher change-request workflow is introduced.

### 2.6 Assignment creation and grading

`app/actions/academic.ts` provides `createAssignment`, `submitAssignment` and `gradeAssignment`.

Observed:
- Assigned teachers/staff can create an assignment; the RLS insert policy requires the initial assignment to be unpublished.
- The action accepts a `published` checkbox. If a teacher checks it, the database policy rejects the insert. Admin has separate update permission; teachers do not have an inspected assignment update/delete policy.
- Teacher grading checks the assignment's course assignment and maximum marks, then writes marks, feedback, grader and timestamp.
- The student can replace an ungraded submission using an upsert; after a mark exists, the action blocks student resubmission.
- `assignment_submission_versions` exists in the Test schema and has a policy for owner/admin/assigned staff reads, but the inspected student/teacher grading UI does not expose a complete version history.
- Grading writes directly to the current submission row. The inspected action does not offer a separate draft/return/publish state or an explicit teacher-facing grading history.

`app/academic/page.tsx` displays up to 100 assignment submissions and provides one inline grade form per row. It has no queue filters, pagination, bulk workflow, keyboard-first grading mode, rubric UI or clear “awaiting review / graded but not returned” distinction.

### 2.7 Quizzes and question bank

Observed from `app/actions/academic.ts`, `app/academic/page.tsx` and Test RLS:
- Assigned teachers/staff can create draft quizzes and questions.
- The action's publish checkbox attempts to insert a published quiz, but the teacher insert policy requires `published = false`; direct teacher publication is rejected.
- Teacher-created quiz questions and answer keys are stored separately. The answer-key table is not exposed to students through the inspected student question projection; teaching staff can inspect correct answers and explanations.
- Quiz attempts are automatically scored through `submit_quiz_attempt`; the current Academic Centre staff query for `quiz_attempts` is filtered by `student_id = current user`, so it does not load students' attempts for teacher review.
- No teacher-facing quiz attempt grading queue or manual grading workflow was found in the inspected page.
- Question bank loads at most 200 rows; quiz/question/assessment lists use fixed limits.

The teacher workspace should not imply that MCQ quiz attempts require manual marking where the database already auto-scores them. It should instead show objective-result processing, exceptions and concept evidence. If subjective quiz types are added later, they need a distinct grading state and contract.

### 2.8 Written exams

`components/written-exam-builder.tsx` and `app/actions/academic.ts::createWrittenExam` allow staff to create MCQ, short-answer and long/creative questions with a private model answer/marking guide. Test RLS permits teacher/staff creation only when the exam is initially unpublished; the UI's “Publish exam immediately” checkbox conflicts with this policy just like assignments and quizzes.

Teacher marking uses `gradeWrittenExam`, which checks assigned course, score bounds and feedback length, then writes score, grader and timestamp. The database trigger protects submission identity/answers and constrains score to exam maximum. The inspected student-facing flow treats a non-null score as visible; no separate release state is present.

`app/academic/page.tsx` loads up to 100 written submissions and renders answers in an inline list. It does not show a structured marking rubric, per-question score allocation, side-by-side model answer or explicit result release queue. The builder stores model answers in `written_exam_answer_keys`; those must remain staff-only.

### 2.9 Attendance and student follow-up

`app/students/manage/page.tsx` is the current attendance interface:
- Teacher/staff searches by student ID, student phone, guardian phone or name.
- Search results are bounded to 50 profiles.
- Attendance rows are fetched with a 100-row limit across the result set.
- Up to 10 recent attendance rows are displayed for a selected student.
- A teacher marks one student at a time, selecting date, Present/Absent/Late/Excused and optional note.
- `markStudentAttendance` upserts by student/course/date and overwrites the previous status/note; the current table has no immutable correction history or session ID.
- No class roster, batch roll sheet, bulk marking, “not marked” state, session denominator or correction reason exists in the current attendance model.

Student follow-ups:
- Staff can create a category/severity/detail record and update the status of follow-ups they created.
- Only admins can mark a follow-up visible to the student.
- Categories include illness/health, attendance, homework, academic, discipline, guardian call and other.
- Guardian-call outcome and health-related details are stored in the same follow-up record model.
- The staff UI can see these records within assigned course scope. Such information must be treated as confidential, minimised and separated from ordinary teaching analytics.

### 2.10 Student privacy and data minimisation issue

The inspected `app/students/manage/page.tsx` selects and renders a broad profile projection for teachers/staff, including student phone, guardian name/phone, date of birth, gender, blood group and emergency contact, alongside academic details. The prior profile/billing audit also found that teacher/staff profile access was broader than a minimum teaching view.

This is a serious design and data-minimisation concern. Course assignment should not automatically reveal every profile field. The teacher workspace should default to student display name, academy ID, enrolled course/batch and learning/assessment records required for teaching. Contact information should be a separate, purpose-limited capability with an explicit reason and audit event; health-sensitive fields should not be displayed in routine teacher views. A database projection/RLS/column-grant design must enforce this, not just hide fields in React.

### 2.11 Learning insights and targeted revision

`app/teacher/learning/page.tsx`:
- Role-gates admin/teacher/staff.
- Uses `fetchAllPages` for assigned courses, active enrolments, profiles, study goals, mastery, revision tasks, mistakes and course-subject mappings.
- For teachers/staff, obtains enrolled learners through `get_assigned_student_enrollments`; filters to active enrolments and assigned course IDs.
- Displays course count, active learners, due revision tasks, low-mastery signals and a topic heatmap.
- Uses at least two evidence items before including a low-mastery signal; groups concept averages and displays the number of learners and support count.
- Allows a teacher to assign a targeted revision task to an active, paid learner when the concept is published and mapped to the assigned course. The server action calls a security-definer RPC; the inspected migration verifies role, active course, active paid enrolment, student active state, course assignment, published concept, schedule and priority, then writes an audit log.
- Includes explicit empty and partial-data-error states.

This is a stronger current pattern than the older teacher home: pagination, scope-aware data retrieval and fail-visible analytics. Preserve it. Do not collapse mastery, mistake patterns, revision tasks and course completion into a single student score. Evidence thresholds are heuristic; do not call them a diagnosis or validated prediction.

### 2.12 Offline physical batch and missed-class operations

Test schema contains:
- `offline_batches` (course, batch name, cohort label, active state).
- `offline_batch_staff` (staff assigned to a physical batch).
- `offline_batch_roster` (student identity, roll number, approved/revoked state, approval actor/time and entitlement interval).
- `offline_class_recordings` linked to a live class, course and batch, with private storage path and publication/expiry times.

The inspected `private.can_manage_offline_batch` function requires an active authenticated admin, or a teacher/staff member who has both:
1. a course assignment for the batch's course; and
2. an explicit row in `offline_batch_staff` for that batch;
and the batch/course must be active/published and not archived.

Test RLS permits assigned batch staff to read/manage the roster and recording records under this scope; admin has academy-wide authority. The current tree contains no dedicated teacher-facing offline batch management page or route. This means the data and security foundation exists, but the teacher-facing operational workflow is not yet discoverable in the workspace.

Preserve the core business rule: offline students are physical classroom students, not users with weak internet. Free missed-class recording access is only for approved offline roll numbers, tied to student identity, batch/course and entitlement period. Course assignment alone does not approve a student or grant batch access. Do not let a teacher silently grant a recording entitlement unless the owner-approved role policy explicitly permits that capability.

## 3. Benchmark research and evidence quality

### 3.1 Google Classroom teacher grading

Official Google Classroom guidance documents:
- Assignment work-status queues such as To review, Assigned, Graded and Returned.
- Filtering and sorting student work by status.
- Individual private comments and reusable comment banks.
- Submission history and grade history for supported work.
- Teacher review on Android as well as desktop.

Sources:
- [Grade, assess and provide feedback](https://support.google.com/edu/classroom/answer/16643267)
- [Give feedback on assignments](https://support.google.com/edu/classroom/answer/9093530)
- [Grade and return an assignment — Android](https://support.google.com/edu/classroom/answer/6020294?co=GENIE.Platform%3DAndroid)

**JMT adaptation:** create one review queue with clear submission states, previous versions, keyboard/mobile student navigation, reusable feedback snippets and private teacher comments. Keep return/publication state explicit.

**Trade-offs:** Google Classroom's grading features depend on supported file types and Workspace configuration; originality reports and some AI assistance are edition/format/language limited. JMT should not imply equivalent plagiarism detection or AI capabilities without building and validating them.

### 3.2 Canvas Gradebook and SpeedGrader

Canvas documentation describes gradebook filtering, sorting, grading-period views, submission notifications, grade history, CSV import/export, hidden grades and messaging by submission/score state. SpeedGrader supports individual and group submissions; its 2026 guide describes preloading assignment/student data and grade/comment context to improve review speed.

Sources:
- [Canvas Gradebook overview](https://community.instructure.com/en/instructure/kb/articles/662755-unknown)
- [Canvas SpeedGrader guide](https://community.instructure.com/zh/instructure/kb/articles/661158-how-do-i-use-speedgrader-with-the-new-performance-and-usability-upgrades)
- [Canvas instructor getting-started guide](https://community.instructure.com/en/en/kb/canvas-lms-instructor-guide)

**JMT adaptation:** build a focused marking workspace with student-to-student navigation, saved filters, score bounds visible beside the input, draft feedback, clear save/return state and a persistent queue position. Preload only the selected assessment and a bounded set of relevant submissions; do not preload the entire academy gradebook on a low-end Android device.

**Trade-offs:** gradebook configuration and hidden/in-progress totals can confuse instructors and students. JMT should show policy and release state rather than assume every saved mark is visible.

### 3.3 Moodle teacher progress and Gradebook

Moodle documents course-level Gradebook aggregation, activity grades, competencies and completion conditions. These are separate mechanisms rather than one generic progress value.

Source: [Moodle Tracking Progress](https://docs.moodle.org/503/en/Tracking_progress).

**JMT adaptation:** show lesson completion, assessment outcomes, attendance and concept evidence as separate dimensions. Course completion criteria and official grade aggregation must be configured and explained rather than inferred.

### 3.4 Evidence limits

The benchmark sources are official vendor documentation and describe supported capabilities. They are not independent evidence of improved teaching outcomes, nor proof of comparative product superiority. No “100x” or causal learning claim is made.

## 4. Proposed teacher information architecture

Create a unified **Teacher Home / Teaching Today** entry with the following primary destinations:

1. **Today:** next classes, class preparation, due work and urgent review queue.
2. **My courses:** assigned courses and the cohorts/batches explicitly available to the actor.
3. **Content studio:** chapters, lessons, resource uploads, draft/publish requests.
4. **Classes & attendance:** upcoming live/physical sessions, class roster, session attendance and corrections.
5. **Assessment studio:** assignments, quizzes, written exams, question bank and marking queues.
6. **Learner insights:** evidence-backed class and individual intervention.
7. **Follow-ups & communication:** private student follow-up, student-visible feedback and authorised contact actions.

Admin-only functions should remain in Admin Workspace. Staff with a limited role should see only capabilities granted to them, not every teacher tool.

### 4.1 Teaching Today page hierarchy

Above the fold:
- Greeting and current date in Asia/Dhaka.
- Active course/batch context selector only if the actor has multiple contexts.
- Next scheduled class with start time, course, batch, delivery mode, room/meeting link and preparation checklist.
- “Needs your attention” counts: submissions awaiting marking, classes missing attendance, draft content awaiting publication, and follow-ups due.
- One prominent next action; do not create a wall of competing metric cards.

Below:
- Today's timetable and upcoming 7-day schedule.
- Assessment review queue.
- Recent student questions/teacher-visible discussion activity, only if the teacher is authorised for that course.
- Course-specific quick links.

Do not use a generic total of “students”, “performance” or “engagement” without scope, period and provenance. Each count must link to the filtered records that produced it.

### 4.2 Course and batch context

A course may have online, recorded-only and offline delivery modes. A teacher must see which delivery modes are enabled, but this does not confer financial or entitlement authority.

For physical batches:
- Show a batch only if the actor has both the relevant course assignment and explicit `offline_batch_staff` assignment, or is an admin.
- Show cohort label, batch name, schedule/location only if the source stores them, roster size and next session.
- Keep roll number separate from student account ID.
- Show roster state: pending approval (if such a future state is approved), approved, revoked, entitlement ended.
- Do not let a course teacher infer that every enrolled student belongs to the physical classroom.
- No batch access should be inferred from weak connectivity or a student's lack of online activity.

## 5. Lesson and resource preparation

### 5.1 Lesson studio workflow

1. Select an assigned course.
2. Select an existing chapter or create a draft chapter.
3. Draft lesson title, learning objective, description, content and media reference.
4. Preview as a student, including mobile layout and delivery-mode visibility.
5. Save draft.
6. Submit publication request or await admin publication according to the approved authority model.
7. See publication result, reviewer feedback and version history.

A teacher should be able to duplicate a lesson structure inside the same course only if JMT approves a safe copy action; copying across courses must not silently leak course-restricted resources.

### 5.2 Resource lifecycle

- Upload progress and clear file-size/type validation.
- Show resource title, MIME type, size, uploader and publication state.
- Preserve original file while replacement is reviewed; never break a published lesson by overwriting its storage object.
- Teacher can request resource correction/removal where current policy is admin-only.
- Student preview must use the same entitlement checks as the actual student route.
- Provide a plain-text/low-bandwidth fallback for essential lesson content where possible.
- No DRM claim: current video links are not DRM protected.

### 5.3 Content quality checklist

Before requesting publication:
- Learning objective is explicit.
- Content is mapped to the correct course/chapter/subject.
- Resource ownership and usage rights are confirmed.
- Links are HTTPS and verified.
- Answer keys/model answers are separated from student-visible content.
- Bengali/English typography and math notation render correctly.
- Mobile and low-bandwidth preview passes.
- Any lab safety warnings and equipment requirements are visible before student access.

## 6. Class operations and attendance

### 6.1 Session workflow

- Today view shows each actual live/physical session with course, batch, local start/end and status.
- Teacher opens a session and sees the roster appropriate to that session, not every course enrollee.
- Marking states: Present, Late, Absent, Excused, Not marked, Cancelled.
- Bulk marking is a draft operation with an explicit count and preview before saving.
- Exceptions (late arrival, corrected roll, roster mismatch) are handled individually.
- Save result confirms how many rows were created/updated and how many failed; partial failure must not be reported as total success.
- Session closure shows unmarked students and an explicit confirm step; never silently convert unmarked to absent.

The existing date/course attendance table does not identify a session. A future session-based model is required before a defensible class roster register or session denominator can be implemented. Do not invent sessions from historic dates.

### 6.2 Correction workflow

- Teacher can request a correction with reason; whether the teacher can directly correct their own prior entry requires explicit owner approval.
- Student/admin correction requests must be visible in a queue.
- Preserve original status, corrected status, actor, timestamp and reason.
- Notify the affected student when a correction is published.
- A correction should not silently overwrite the only source row.
- Admin escalation remains available.

### 6.3 Offline physical batch and roll approval

- Course assignment and physical-batch assignment are separate gates.
- Batch roster management must preserve the authorised roll-number approval process and audit actor/time.
- Teacher/staff may view/manage only the batch for which they have both required assignments under current policy.
- Recording entitlement is separate from attendance marking and cannot be granted by marking a student present.
- Expired/revoked roster entries must not retain recording access.
- If a physical session recording is uploaded, its class, batch, course, title snapshot, publication time and expiry must match the source class.

## 7. Assessment studio and grading queue

### 7.1 Unified review queue

Group work by assessment, with filters:
- Course / batch.
- Assessment type.
- Awaiting marking / draft saved / returned or released / corrected / overdue.
- Submission date and due date.
- Student name or academy ID.

Show queue counts with exact source scope and pagination. Each item displays assessment title, student, submitted time, version/attempt, maximum marks, status and next action.

### 7.2 Assignment grading

- Review student response and safe attachment preview.
- Show submission timestamp and prior versions when available.
- Show maximum marks beside score input and enforce bounds server-side.
- Save feedback as a draft if a future draft state is approved.
- Use a comment bank only as a teacher-authored reusable aid; never auto-send unreviewed generated feedback.
- Keep teacher-only notes separate from student-visible feedback.
- Distinguish “Saved” from “Returned / published to student”.
- Preserve all grade changes, grader, timestamp and reason.
- Prevent duplicate submission/marking from stale tabs with optimistic concurrency/version checks.

Current assignment version rows exist, but teacher UI does not surface a complete history. A later implementation must reconcile version rows with current submission data and verify how version history is populated before relying on it.

### 7.3 Quiz review

- Objective quiz attempts are auto-scored by the existing database RPC.
- Teacher sees attempt status, score, submission time and concept evidence only for assigned course learners.
- Show failed/expired/duplicate attempt exceptions separately.
- Never reveal correct answers to students before the approved release policy.
- A future subjective-question quiz requires a separate question-level marking contract.
- Question bank answer key and explanation remain staff-only.
- Teacher can draft a quiz, but current database policy does not allow teacher publication; UI must not show an enabled “publish immediately” action until an approved publication flow exists.

### 7.4 Written exam marking

- Queue submitted scripts by course and exam.
- Open one script at a time with question-by-question answer, marks available, marking guide/model answer and feedback.
- Keep model answers and marking notes staff-only.
- Show maximum score and question marks; support half-mark increments only where approved.
- Save grading with grader identity and timestamp.
- Require a second confirmation for overwriting an existing score; show previous value and reason.
- Student result release is a distinct future workflow. Do not assume that non-null score should be published in the redesigned contract until release semantics are approved.
- The existing submission answers are immutable after submission; teacher may grade but cannot rewrite the student's answer.

### 7.5 Assessment authoring and publication

Teacher authoring should default to Draft. The current database RLS requires teacher-created assignments, quizzes and written exams to be unpublished at insert time; admins own update/publication. The UI's current publish checkboxes conflict with that rule.

Proposed safe behavior:
- Save draft.
- Preview student view.
- Request publication.
- Admin review/publish, or a future explicitly authorised teacher publish capability.
- Show reviewer feedback and the final published state.

Do not weaken database policies to make the current checkbox appear to work.

## 8. Learner insight and teaching intervention

### 8.1 Evidence dimensions

Keep distinct:
- Attendance records.
- Lesson/resource completion.
- Assessment submission and published scores.
- Concept mastery evidence.
- Repeated mistake patterns.
- Study goals and revision tasks.
- Teacher follow-up records.

Every signal shows evidence count, time window, source and whether data is incomplete. A missing source is not zero.

### 8.2 Class-level insight

- Topic heatmap only when enough evidence exists.
- Display average, learner count and support count together.
- Filter by assigned course and subject.
- Provide a table alternative and a textual summary.
- Do not show student rank or class comparison by default.
- Do not use mastery as a proxy for exam probability.

### 8.3 Individual learner panel

- Minimal student identity: name, academy ID, relevant course and batch.
- Relevant course progress and assessment state.
- Evidence-backed concepts needing teaching review.
- Repeated mistake patterns with count and last observed date.
- Pending/due revision tasks.
- Recent student-visible feedback and authorised teacher follow-ups.
- A clear “Assign revision” action only when course, student enrolment, paid entitlement and published concept checks pass.

Do not show phone, guardian phone, date of birth, gender, blood group, emergency contact or illness history in a routine learning-insight panel.

### 8.4 AI boundaries

- AI may summarise authorised evidence and suggest lesson/practice options only with source citations and teacher review.
- AI must not invent marks, infer health/discipline traits, make admissions decisions, contact guardians automatically or label a learner as lazy/weak.
- Exam Question Predictor remains a separate system from AI Teacher.
- Predictions must not be shown as guaranteed questions or student grades.
- Teacher remains accountable for published marks and feedback.

## 9. Follow-ups and communication

- Separate academic coaching notes from sensitive welfare/health records.
- Define visibility: private teacher note, assigned staff note, admin-only, student-visible feedback, guardian communication record.
- A teacher cannot mark a private note student-visible unless the approved policy permits it.
- Guardian contact is a sensitive action; require purpose, authorised role, contact outcome and audit event. Do not expose guardian phone by default.
- Do not create an authenticated guardian view from the existing profile guardian fields.
- Student-visible communication should be respectful, actionable and course-scoped.
- Discussion moderation/pinning remains subject to existing lesson discussion permissions; no broad direct-message capability is implied by this spec.
- Notifications should be generated from confirmed events, not merely from opening a form or saving an uncommitted draft.

## 10. Mobile, Bengali and low-bandwidth experience

- Primary target: Android phones 320–430 px; also tablet and desktop.
- Today page must expose next class and urgent review without horizontal scrolling.
- Roster supports a compact vertical list with persistent status control; bulk action requires visible selection count and undo/confirmation strategy.
- Grading must support one submission at a time on phone, with previous/next navigation and a clear saved state.
- Avoid loading all student work, attachments or question bank items at once.
- Use paginated queues and server-side filters.
- Keep essential text and roster state usable on a weak connection; preserve unsaved drafts locally only if a secure, conflict-safe persistence design is approved.
- On interruption, show which rows were saved, which were not and a safe retry path; never blindly replay an entire bulk write.
- Use Bengali and English consistently; all schedule times explicitly identify Bangladesh time.
- Status uses text and icons, never colour alone.
- Meet WCAG 2.2 AA: semantic headings, keyboard navigation, visible focus, labelled controls, screen-reader status announcements, reflow and adequate touch targets.
- Teacher data and student attachments are private; use appropriate no-store/private cache semantics.

## 11. Proposed data and service contracts — not implementation

Potential future contracts:
- `teaching_sessions`: course, optional physical batch, delivery mode, local schedule, timezone, actual start/end, status, creator and change audit.
- `session_rosters`: session, student, enrolment/batch source, roll snapshot and eligibility.
- `session_attendance`: session/student/status/actor/time.
- `attendance_change_events`: immutable prior/new state, reason, actor/time.
- `assessment_publication_requests`: assessment, requester, review status, reviewer and published timestamp.
- `assessment_grade_events`: submission, prior/new mark, feedback version, grader, timestamp, reason and release state.
- `teacher_followup_access_events`: sensitive record, purpose, actor, action and timestamp.
- `teacher_capability_grants`: if needed, explicit capability scopes separate from coarse role strings.
- `course_resource_versions`: immutable resource version, storage reference, uploader, approval and visibility.

Contract requirements:
- Derive actor identity from auth session; never trust client-supplied `created_by`, `marked_by`, `graded_by`, reviewer or approver IDs.
- Enforce course and batch scope in RLS/server-side RPC, not only page filters.
- Course assignment is not physical-batch assignment; physical-batch access needs the explicit second grant.
- A teacher must not read another teacher's assigned-course learner data.
- Student profiles must use minimum role-specific projections and/or column-level grants; RLS row policies alone do not protect sensitive columns.
- Keep payment details and manual MFS proof unavailable to teachers.
- Use idempotency/version checks for bulk attendance and grading.
- Keep audit events append-only and actor-attributed.
- Use UTC storage and Asia/Dhaka rendering; parse datetime-local input explicitly as Asia/Dhaka.
- Paginate all large lists with stable ordering; show exact result count or “more available”.
- Do not silently truncate to 40/60/100/200 rows.
- Avoid exposing answer keys, model answers, staff notes or guardian contact details in student responses.

## 12. Measurable acceptance criteria

### Teacher task efficiency
1. Teacher can identify next class, course/batch and preparation status within 10 seconds on a representative mobile screen.
2. Common actions (open lesson, mark attendance, review one submission) are reachable in at most two navigation transitions from Teaching Today.
3. Review queue counts match the complete filtered server-side dataset, not a truncated first page.
4. Teacher can switch between submissions without losing unsaved feedback or silently overwriting another grade.

### Permission and privacy
5. 100% of teacher-visible course data is scoped to an assigned course.
6. 100% of physical-batch roster/recording operations require both course assignment and explicit batch assignment, unless actor is admin.
7. Zero payment fields, payment proofs, emergency contacts, blood group, date of birth or guardian phone appear in routine teacher workspace.
8. Zero student-visible answer keys, marking guides, staff-only notes or other students' submissions.
9. Every grade, attendance correction, publication and sensitive guardian-contact action has an attributable audit event.

### Correctness and reliability
10. No teacher-facing publish control offers an action rejected by the current database policy.
11. All class/assessment dates round-trip to the same Asia/Dhaka local date and time.
12. Bulk attendance reports exact saved/failed row counts; retry does not duplicate or silently overwrite.
13. Assignment history and written exam grade changes remain inspectable.
14. No unmarked student is silently recorded absent; no missing data is shown as zero.
15. A source failure does not make the teacher dashboard display false zero counts.

### Mobile and accessibility
16. 320, 360, 390, 430 px, tablet and desktop layouts have no horizontal page overflow.
17. Attendance and grading flows are keyboard and screen-reader operable.
18. All status meaning is available without colour.
19. Slow-network/interrupted-request tests preserve saved state and identify unsaved work.
20. WCAG 2.2 AA audit finds no critical/serious blocker in the teacher's primary workflows.

## 13. Test plan before implementation acceptance

### Domain and unit tests
- Course assignment vs batch assignment capability matrix.
- Asia/Dhaka datetime-local parsing across UTC/server timezone, midnight, DST assumptions and invalid calendar values.
- Attendance session status and partial bulk-save outcomes.
- Draft/publish request state transitions and role matrix.
- Grade bounds, existing-grade overwrite confirmation and immutable audit events.
- Assignment version ordering and current-version resolution.
- Objective quiz auto-score vs written exam manual-mark workflow.
- Evidence thresholds, insufficient data and stale/failed source display.

### Database/RLS tests
- Teacher A cannot access Teacher B's courses, students, attendance, submissions or private notes.
- Assigned teacher can read only assigned course learners; unassigned teacher denied.
- Course-assigned teacher without `offline_batch_staff` cannot read or manage physical batch roster/recordings.
- Batch-assigned staff without the course assignment cannot read/manage the batch.
- Admin can access authorised academy-wide scope.
- Teacher cannot publish draft lesson/chapter/assignment/quiz/written exam under the current policy.
- Student cannot read answer keys, model answers, staff notes or another student's submission.
- Teacher cannot read payment records/proofs or sensitive profile columns without an explicit approved capability.
- Client cannot spoof grader/marker/creator identity or write audit actor fields.
- Bulk writes enforce per-row course/student/session scope.

### UI/device tests
- No courses assigned; no batch assignment; no sessions today; no submissions to mark.
- More than 100 submissions, 200 question-bank items and 1000 lesson progress rows.
- Partial API failure, empty list, permission denied, stale data and retry.
- Assignment/quiz/written exam draft, publication requested, published and archived states.
- Grading on Android, keyboard-only navigation and screen reader.
- Slow 2G network, interrupted upload, upload validation failure and stale signed URL.
- Bengali text, large font, high zoom, reduced motion and 320 px reflow.

## 14. Unresolved owner decisions

1. Which teacher capabilities are allowed to publish lessons, assignments, quizzes and written exams without admin review?
2. Can a teacher directly correct their own attendance record, or only submit a correction request?
3. Which teacher/staff roles can approve/revoke physical offline roll numbers? Current Test RLS permits admin and specifically assigned batch staff under the batch-management function.
4. Should teacher follow-ups be split into academic coaching, safeguarding/welfare and guardian-contact records with different visibility and retention?
5. What student/guardian contact information, if any, should a teacher be able to access, for what purpose and with what audit trail?
6. Which role owns editing/cancelling live classes after creation?
7. What is the official assignment late/resubmission and grade-return policy?
8. Should teachers be able to grade quizzes with subjective questions in a future version?
9. What is the publication/release model for written exam scores and corrections?
10. What are the physical batch timetable/location and attendance session rules?
11. Which staff members can see cross-course learning insights or only course-specific evidence?

These decisions block the implementation of publication, correction, guardian-contact and physical roster workflows. The design can proceed with safe defaults and explicit “request approval” states.

## 15. Source register

### JMT source and tests
- `app/teacher/page.tsx`
- `app/teacher/learning/page.tsx`
- `app/academic/page.tsx`
- `app/students/manage/page.tsx`
- `app/actions/learning.ts`
- `app/actions/academic.ts`
- `app/actions/student-management.ts`
- `app/actions/teacher-learning.ts`
- `app/actions/course-studio.ts`
- `components/lesson-resource-upload.tsx`
- `components/written-exam-builder.tsx`
- `components/portal-layout.tsx`
- `tests/learning-os-teacher-insights.test.mjs`
- `tests/attendance-csv.test.mjs`
- `supabase/migrations/0007_learning_content_and_teacher_scope.sql`
- `supabase/migrations/0011_academic_operations.sql`
- `supabase/migrations/0014_written_exams.sql`
- `supabase/migrations/0015_jmt_academy_course_studio.sql`
- `supabase/migrations/0034_teacher_safe_enrollment_overview.sql`
- `supabase/migrations/0038_atomic_course_assignments_and_password_reset_limit.sql`
- `supabase/migrations/20261108134500_enforce_attendance_course_enrollment_scope.sql`
- `supabase/migrations/20261108134719_allow_admin_attendance_corrections.sql`
- `supabase/migrations/20261108183448_scope_student_followup_updates.sql`
- `supabase/migrations/20261108183651_restrict_followup_student_visibility_on_insert.sql`
- `supabase/migrations/20261108201953_bound_written_exam_scores_and_fail_closed_grader_role.sql`
- `supabase/migrations/20261108205520_fail_closed_course_assignment_admin_guard.sql`
- `supabase/migrations/20261108221622_add_secure_teacher_revision_assignment.sql`
- `supabase/migrations/20261108221747_fail_closed_teacher_revision_assignment_role_guard.sql`
- `supabase/migrations/20261108221907_audit_and_scope_teacher_revision_assignments.sql`

### External benchmark references
- Google Classroom teacher grading: https://support.google.com/edu/classroom/answer/16643267
- Google Classroom feedback and submission history: https://support.google.com/edu/classroom/answer/9093530
- Google Classroom Android grading: https://support.google.com/edu/classroom/answer/6020294?co=GENIE.Platform%3DAndroid
- Canvas Gradebook: https://community.instructure.com/en/instructure/kb/articles/662755-unknown
- Canvas SpeedGrader: https://community.instructure.com/zh/instructure/kb/articles/661158-how-do-i-use-speedgrader-with-the-new-performance-and-usability-upgrades
- Canvas instructor guide: https://community.instructure.com/en/en/kb/canvas-lms-instructor-guide
- Moodle Tracking Progress: https://docs.moodle.org/503/en/Tracking_progress

---

## Completion boundary

This specification completes the **teacher workspace design contract** only. No application code, RLS policy, grading behavior, attendance record, batch roster, course assignment, publication authority or student data was changed. The current visual system remains provisional and has not been accepted by the owner. Teacher, admin/operations and parent/guardian design plus a critical cross-role visual review remain before implementation.

**Next design task:** create the source-grounded **Admin & Academy Operations Workspace Design Specification**, covering academy-wide overview, course catalogue and teacher assignment, student onboarding/application decisions, enrolment and fee operations, manual MFS verification, physical batch/roll approvals and missed-class recording operations, notices, staff permissions, audit/security operations, exports and support escalation. Continue design-first; do not implement application changes or production operations before owner approval.
