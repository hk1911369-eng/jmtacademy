# JMT Student Attendance, Academic Progress, Results & Report Card Experience — Design Specification V1

**Status:** source-grounded design specification; not implemented or owner-approved  
**Date:** 29 November 2026 (Asia/Dhaka)  
**Repository baseline inspected:** `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`  
**Authoritative project handoff:** `docs/jmt-academy-project-north-star`  
**Scope:** student attendance, academic progress, graded results, feedback, term/report-card presentation and future guardian visibility.

> This document describes the observed implementation separately from proposed experience and data contracts. It does not approve grading policy, alter marks, define official academic rules, create a guardian account model, or authorise implementation.

---

## 1. Product intent and non-negotiable principles

A student should be able to answer, without interpreting ambiguous dashboards:

1. Which classes am I recorded as attending, and which records may be wrong?
2. What have I completed, what have I learned evidence for, and what is still unknown?
3. Which results are final and visible, which are still being marked, and which are deliberately withheld?
4. What did the teacher say, what should I do next, and how can I ask for a correction?
5. What does this report actually measure, for which course and period, and when was it last updated?

The product must not collapse unlike signals into a single unexplained “performance” score. Attendance, content completion, practice evidence, teacher-marked assessment and official term results are different things. They must remain visibly distinct.

### 1.1 Evidence and status vocabulary

Every displayed metric must disclose its meaning, source and time window. Use explicit states:

- **Recorded:** a source event or mark exists.
- **Awaiting marking:** submitted work has not been graded.
- **Provisional:** a mark exists but has not been released as an official result.
- **Published:** authorised staff have released the result to the student.
- **Corrected:** a published value was amended; retain the earlier value and reason in audit history.
- **Under review:** the student has requested a correction or clarification.
- **Insufficient evidence:** not enough trustworthy observations exist for a meaningful inference.
- **Unavailable:** the source failed or is not accessible; never display this as zero.
- **Not applicable / excused:** the item is intentionally excluded under an approved rule.

Do not infer a missing mark as zero, an unrecorded attendance as absent, or incomplete learning activity as failure.

### 1.2 Strategic alignment

- **Priority 1 — Learning Experience OS:** make progress legible and actionable, mobile-first, low-bandwidth and accessible.
- **Priority 2 — Intelligence Engine:** use evidence-based mastery only as a separate formative signal. Do not turn sparse evidence into a prediction or diagnosis.
- **Priority 3 — Ecosystem:** design report and guardian boundaries that can later serve teacher, operations and parent workspaces without leaking private student data.

## 2. Current source audit — verified on main

### 2.1 Attendance schema and rules

The Test database schema and source migrations show `public.student_attendance` with:

- `id`, `student_id`, `course_id`, `attendance_date`, `status`, optional `note`, `marked_by`, `created_at`.
- Status constraint: `present`, `absent`, `late`, `excused`.
- Unique key: one row per `student_id + course_id + attendance_date`.
- No class/session identifier, session start/end, attendance source, correction reason, `updated_at`, or first-class correction history in the inspected table.
- Date default uses the Asia/Dhaka calendar date.

The source action `app/actions/student-management.ts::markStudentAttendance`:
- Allows admin, teacher and staff actors.
- Validates the status, a real non-future Asia/Dhaka date and a note up to 500 characters.
- Upserts on the student/course/date key.
- Sets `marked_by` to the current actor.

The attendance policies in `20261108134500_enforce_attendance_course_enrollment_scope.sql` and `20261108134719_allow_admin_attendance_corrections.sql`:
- Students can read their own rows.
- Admin can read and correct; a separate admin delete policy exists.
- Teacher/staff read and write are scoped to an assigned course and a student enrolled in that course.
- Teacher/staff insert/update records must identify the current actor in `marked_by`.

**Important limitation:** an upsert replaces the prior status/note and the row retains only the latest `marked_by`. The inspected attendance schema has no correction event history. A correction is therefore not currently explainable to a student from this table alone.

### 2.2 Student attendance UI

`app/student/page.tsx`:
- Fetches at most the newest 100 attendance rows for the signed-in student.
- Calculates present/absent/late/excused counts from only those fetched rows.
- Displays at most the first 40 rows in a basic table.
- Has no date-range filter, course filter, calendar, total eligible-session denominator, attendance rate, correction request or pagination in the inspected UI.

Consequently, the four counts are not lifetime totals once the student has more than 100 records. They are counts of the newest fetched subset, but the current labels do not communicate that limit. The UI does not have enough session data to calculate a defensible attendance percentage.

`app/students/manage/page.tsx`:
- Fetches at most 100 attendance rows across the currently matched student set.
- Displays up to 10 recent rows per student.
- Provides an attendance-marking form for authorised admin/teacher/staff.
- The page is a student-record management view, not a student report card or a complete attendance register.

The `tests/attendance-csv.test.mjs` file tests the date validator and generic CSV escaping/line endings. It is not an attendance report/export test. No student-facing attendance export route was found in the inspected main tree.

### 2.3 Assignments and teacher-marked work

Relevant sources:
- `app/actions/academic.ts` — `submitAssignment`, `gradeAssignment`.
- `app/academic/page.tsx` — Academic Centre, submissions and grade display.
- `supabase/migrations/0011_academic_operations.sql` and subsequent submission-integrity/grade-guard migrations.

Observed model:
- One submission per assignment/student, with answer text, optional attachment URL, submitted timestamp, nullable marks, teacher feedback, grader identity and graded timestamp.
- Marks are nullable until graded.
- Student can update own ungraded submission; assigned teaching staff/admin can grade within maximum marks.
- Test RLS enforces student identity, paid active enrolment for submission, grader scope, score bounds and grader attribution.

Observed UI/action concerns:
- `submitAssignment` upserts a submission and sets `submitted_at` again. Before grading, a student can replace work; the visible UI does not clearly show version history or an explicit “resubmission replaces prior attempt” warning.
- The inspected UI displays teacher feedback/results but does not provide a dedicated release/appeal state or a complete submission timeline.
- A due date is displayed. The inspected action does not itself visibly enforce a late-submission policy; do not invent one in the report UI.
- The repository contains assignment submission version-history migrations, but the inspected student results experience does not expose that history.

### 2.4 Quizzes and objective results

Relevant sources:
- `app/actions/academic.ts` — `startQuiz`, `submitQuiz`.
- `app/academic/page.tsx`.
- `0011_academic_operations.sql`, `20261108215856_learning_os_enforce_quiz_schedule_and_answer_integrity.sql`, and later integrity migrations.

Observed model and enforcement:
- One quiz attempt per quiz/student in the inspected schema.
- Answers, score, total marks, start and submission timestamps are persisted.
- Correct answers are stored separately in `quiz_answer_keys`; student-facing question access does not include the answer key.
- Submission goes through `submit_quiz_attempt`, which checks student role, published quiz, paid active enrolment, attempt ownership, schedule and duration before calculating marks.
- Test RLS additionally restricts attempt reads to the student, admin and assigned staff.

Observed student experience:
- A submitted attempt can display its score immediately after submission.
- The result list is a basic table of test, score and submitted time.
- The inspected UI does not present a distinct teacher/admin release state for automatically scored quizzes, nor a complete result explanation/appeal flow.
- No claim is made that the existing form has robust autosave, offline recovery or timer synchronization; those were already identified as gaps in the earlier assessment design specification.

### 2.5 Written exams and manually graded results

Relevant sources:
- `app/actions/academic.ts` — `submitWrittenExam`, `gradeWrittenExam`.
- `app/academic/page.tsx`.
- `supabase/migrations/0014_written_exams.sql` and `20261108201953_bound_written_exam_scores_and_fail_closed_grader_role.sql`.

Observed model and controls:
- One written-exam submission per exam/student, containing submitted answers, submitted timestamp, nullable score, teacher feedback, grader and graded timestamp.
- The insert policy checks published exam, active paid enrolment and exam open/close window.
- The student submission is immutable after insert through the inspected client grants; teacher/admin grading is separately allowed.
- A database trigger constrains score to exam maximum and requires the authenticated grader identity and grading timestamp.
- A notification is generated when a written exam is graded/its score changes.

Observed student experience:
- Before grading, the student sees “Submitted · awaiting marking”.
- When score is non-null, the page shows the result and any teacher feedback.
- In the inspected model, a non-null score is effectively the visibility switch. There is no separate explicit `result_release_status`, release timestamp, moderation state or appeal case in this schema.
- The student cannot edit/re-submit the immutable written exam submission in the inspected flow.

### 2.6 Learning progress and mastery evidence

Relevant sources:
- `app/student/page.tsx`, `components/learning-os-dashboard.tsx`.
- `learner_concept_mastery`, `learning_events`, `lesson_progress`, `revision_tasks`, `learner_mistake_memory`.
- `20261108214832_learning_os_quiz_concept_evidence_and_mistake_memory.sql` and associated Learning OS migrations.

Observed:
- Student dashboard loads a bounded list of concept mastery rows, sorts weaker mastery first and uses evidence thresholds when generating recommendations.
- Quiz submission triggers learning evidence capture, concept-level score calculation and updates to mastery/evidence counts.
- Confidence is currently a heuristic based on evidence count (capped at 1 by count/10), not a statistically calibrated probability.
- The inspected dashboard only treats a concept as weak for recommendation after at least three evidence items; its threshold differs from the teacher management view's threshold.
- Lesson completion, study-goal progress, practice/quiz evidence and mastery are distinct sources with different trust semantics.

**Interpretation boundary:** mastery is a formative learning signal derived from available mapped evidence. It is not an official exam grade, an HSC result prediction, a validated psychometric measurement, or proof that a learner has mastered an entire subject. A concept with no evidence is “not yet measured”, not “zero mastery”.

### 2.7 Reports, exports and guardian access

- `app/api/admin/student-export/route.ts` exports a student register and enrolment/payment fields, not an academic report card.
- `app/api/admin/finance-export/route.ts` exports finance records, not academic results.
- No student report-card PDF/export route or term-result aggregation contract was found in the inspected main tree.
- Profile roles in the inspected schema are student, teacher, staff and admin. A guardian name/phone can exist on a student profile, but no authenticated guardian role, linked guardian identity, consent record or guardian-specific academic visibility contract was found.
- Parent/guardian access must therefore be treated as a future product capability, not something that can safely be switched on by displaying the existing guardian phone field.

## 3. Benchmark research and evidence quality

### 3.1 Moodle Attendance

Moodle's Attendance activity uses explicit session records and statuses such as Present, Absent, Late and Excused; teachers mark sessions, and reports can be produced for a class or an individual learner. Student visibility is configurable. Official reference: [Moodle Attendance module](https://docs.moodle.org/403/en/Attendance_module).

**Useful pattern:** attendance belongs to an actual scheduled session, not just an arbitrary date. Session-level history supports more defensible denominators and reporting.

**Trade-off:** Moodle's configurability creates administration overhead; a configurable status/points system can also obscure the meaning of a percentage unless policy is clearly disclosed. Vendor documentation describes product capability, not measured learning outcomes.

### 3.2 Open edX Progress and Grades

Open edX separates course completion from graded performance and presents course completion, grade summaries, detailed scores and certificate status. Learner results can be hidden according to assessment visibility settings. Official sources:
- [Open edX learner progress](https://docs.openedx.org/en/latest/learners/SFD_check_progress.html)
- [Open edX educator guide to learner grades](https://docs.openedx.org/en/latest/educators/how-tos/data/view_learner_grades.html)
- [Open edX progress-page reference](https://docs.openedx.org/en/latest/educators/references/data/progress_page.html)

**Useful pattern:** completion and grades are separate signals; hidden results remain hidden from the learner; grade summary and detailed assessment results are both available.

**Trade-off:** weighted grade calculations and visibility settings can make the learner-facing grade differ from the instructor's authoritative gradebook. Open edX documentation explicitly warns that visibility settings affect the learner's progress display. JMT should show the calculation basis and the visibility state instead of a deceptively precise single total.

### 3.3 Canvas Grades and Observer access

Canvas student guidance describes assignment grades, scoring details, comments and rubrics, while noting that instructors can restrict some grade details and totals. The observer/guardian guide likewise notes that some details may be restricted. Sources:
- [Canvas student: view grades](https://community.instructure.com/en/kb/articles/661305-how-do-i-view-my-grades-in-a-current-cours)
- [Canvas observer: view a student's grades](https://community.instructure.com/en/kb/articles/661394-unknown)

**Useful pattern:** assessment-level feedback and comments belong next to the relevant result; observer visibility is controlled by the institution/course, not inferred from a family relationship.

**Trade-off:** gradebook views can differ depending on hidden assignments, incomplete manual marking and grading-period configuration. JMT must make provisional/hidden/incomplete states explicit.

### 3.4 Accessibility

W3C WCAG 2.2 SC 1.4.1 requires that colour is not the only visual means of conveying information. Use a text label, icon/shape or other cue with every attendance/result status; charts need a textual equivalent and an accessible data table. Reference: [W3C Understanding Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

### 3.5 What this research does not prove

These sources are official product documentation and standards. They establish available design patterns and accessibility requirements, not independent evidence that any platform improves examination results or that JMT will outperform them. No causal or “100x” claim is made.

## 4. Proposed JMT information architecture

Create a student-facing **My Academic Record** destination with four clearly separated views:

1. **Overview:** a compact status summary and next useful action; never a blended score.
2. **Attendance:** session calendar/list, course filter, period filter, status legend, totals with denominator and correction requests.
3. **Progress:** course/subject completion, evidence-backed concept progress, practice/revision activity and clear evidence sufficiency.
4. **Results & reports:** assessment history, published marks, teacher feedback, result-release status, term report and downloadable report where authorised.

The existing Student Today dashboard should link into these destinations rather than grow into one enormous page. The Academic Centre remains a shared student/staff route today; the eventual design should provide role-specific navigation and data projections.

### 4.1 Overview hierarchy

- Page title: “My academic record”.
- Current programme/course selector, with course and date range clearly visible.
- Small, non-competing summary: attendance sessions recorded / eligible sessions; published assessment count; learning content completed; concepts with sufficient evidence.
- “Needs attention” only for verified actionable items: an attendance record under review, a published teacher comment requiring follow-up, a released assessment awaiting student review, or a genuine incomplete task.
- A “Last updated” timestamp per data section when sources refresh independently.
- A short definition link for every derived metric.

Do not show a leaderboard, class rank, predicted GPA, “AI intelligence score”, or a composite performance grade.

## 5. Attendance experience

### 5.1 Session-based model proposal

The current date-level table cannot support a true session denominator. The eventual contract should distinguish:

- A scheduled class/session (course, cohort/batch, local start/end, session kind, teacher, publication/cancellation state).
- A student's attendance record for that session (present, absent, late, excused, not yet marked).
- The actor and timestamp for initial marking.
- An append-only correction event (previous status, new status, reason, actor, timestamp, student notification).
- Optional student review request linked to the attendance record.

This is a proposed model, not an existing table or approved migration. Do not backfill a fictitious session history from date-only records.

### 5.2 Student attendance calendar and list

- Default to the current course and current academic period; allow month and date-range navigation.
- Calendar days with more than one class must show a count and expand into individual sessions.
- Every session row displays date/time in Asia/Dhaka, course/batch, status text, and a source indicator (e.g. in-person roll, teacher-marked online session) only when the source is actually recorded.
- Status set: Present, Late, Absent, Excused, Not marked, Cancelled. “Not marked” and “Cancelled” must never be counted as Absent.
- List view is the reliable alternative to the calendar and is the primary mobile/screen-reader representation.
- Filters: course, batch (only if the student belongs to multiple), period and status.
- Pagination or incremental loading must cover the full selected period. Summary counts must be computed over the same selected period, not a truncated first page.
- A correction link appears for an actual recorded session and opens a short review request; it does not directly edit attendance.

### 5.3 Attendance calculations — policy approval required

Do not calculate a percentage until JMT approves:
- What qualifies as an eligible session (scheduled, not cancelled, actually held).
- Whether Late counts as attended, and whether it has a separate weighted value.
- Whether Excused is removed from the denominator or separately displayed.
- Treatment of a session not yet marked.
- Course/batch transfer, admission date, leave and make-up session rules.

Once approved, the report must show the formula, numerator, denominator, excluded sessions and period. A recommended transparent presentation is “18 of 20 eligible sessions recorded as attended; 1 excused; 1 absent” rather than “90%” alone. Whether Late contributes fully or partially remains an owner decision.

### 5.4 Corrections and disputes

Student flow:
1. Open the recorded session.
2. Select “Request a correction”.
3. Choose a reason category and provide a concise explanation; optionally attach supporting evidence only if a safe private-upload contract exists.
4. Receive a case reference and “Under review” state.
5. See the final decision, staff explanation and correction history.

Staff/admin flow belongs in the later operations design: assigned teacher/staff may investigate only their permitted course/batch; admin can resolve escalations. The original row must not be silently overwritten without an audit event. Student requests never directly change official attendance.

## 6. Academic progress experience

### 6.1 Keep the dimensions separate

Show four distinct progress dimensions:

- **Course completion:** published lessons/resources completed using the existing verified completion rules. Denominator must be the currently published, eligible content set.
- **Assessment progress:** submitted, awaiting marking, provisional and published assessments.
- **Concept evidence:** formative mastery estimate with evidence count, confidence label and last evidence date.
- **Study/revision activity:** completed goals/revision tasks and planned work, without implying that minutes studied equal learning.

### 6.2 Evidence quality and confidence

Every concept card should state:
- Concept and subject/course.
- Current formative estimate only if a supported value exists.
- Evidence count and types (e.g. quiz attempts/practice); last evidence date.
- “Early signal” when evidence is sparse; “not enough evidence yet” below the minimum threshold.
- Next useful action with a link to a relevant lesson/practice item only when the mapping and entitlement are valid.

Do not label a concept “weak” from one incorrect answer. Do not equate an evidence-count heuristic with statistical confidence. Avoid percentages with no sample size or provenance. Teacher/admin views may expose deeper evidence, but remain role-scoped.

### 6.3 Trends

- Compare like with like: the same subject/course and same assessment type across comparable periods.
- Show raw marks and maximum marks beside percentages.
- Use a chart only when at least two comparable published observations exist; otherwise show a clear empty state.
- Provide a table alternative and a short textual summary.
- Do not compare a student's score with classmates or publish class ranks by default.
- Distinguish learning content completion from assessment performance; a completed lesson is not proof of mastery.

## 7. Results and feedback experience

### 7.1 Unified result list

Each assessment entry should show:
- Assessment title, course/subject and assessment type.
- Due/submission date, submitted state and attempt count where supported.
- Result state: Not released, Awaiting marking, Provisional, Published, Corrected, Under review.
- Score and maximum only after authorised publication.
- Feedback, rubric/criteria and teacher comment only when released.
- A clear “What should I do next?” link to practice/revision or a clarification request.

Filters: course, subject, assessment type, academic period and result state. On mobile, use compact cards with full details in an accessible disclosure; do not force a wide gradebook table.

### 7.2 Result release and integrity

Current quiz score is visible after automatic submission; current assignment/written exam results appear when marks are stored. For a robust future report, distinguish grading from publication:

- A mark can be saved as draft/provisional by authorised staff.
- A result is visible to the student only after the approved release action.
- A release event records actor and timestamp.
- Corrections after release preserve prior values, reason, actor and timestamp; student receives a correction notice.
- If a result is hidden, the student sees “Result not released yet” without score, answer key or hidden rubric details.
- Never expose teacher-only notes, answer keys, moderation comments or another student's work.

This requires a future schema/API/permission design and owner policy. Do not implement an unapproved release workflow or change existing grading semantics in this design task.

### 7.3 Review and appeal

- “Ask about this result” is distinct from a formal grade appeal.
- Clarification request: private thread to assigned teacher, scoped to that student's submission.
- Formal appeal: only after JMT defines a deadline, evidence requirements, reviewer independence, decision authority and outcome states.
- Keep original score and all revisions in an immutable audit trail.
- No automatic score adjustment based on AI or student-provided evidence.
- Do not promise a review SLA until the academy approves one.

## 8. Report card / academic statement

A report card is a period-specific, student-owned summary, not a screenshot of dashboard cards.

### 8.1 Required content

- JMT Academy identity and report title.
- Student display name and student ID; programme/cohort and reporting period.
- Course/subject rows.
- Attendance: eligible sessions, present, late, absent, excused, unmarked and the approved formula.
- Assessments: only published results; each score/max, type and release date.
- Teacher feedback: approved student-visible comments for the period.
- Learning progress: completed content and concept evidence, explicitly labelled formative.
- Strengths and next learning priorities supported by evidence.
- Report generated timestamp, source freshness and version identifier.
- A statement explaining that provisional/hidden results are excluded and that mastery indicators are formative, not official grades.

### 8.2 What must not appear by default

- Internal teacher notes or confidential staff follow-ups.
- Health/illness details, emergency contact, blood group or other sensitive profile fields.
- Private doubts, notes, discussion drafts or private communications.
- Payment proof, transaction IDs, guardian phone or finance details.
- Hidden answer keys, unreleased marks or moderation discussion.
- Unverified AI predictions, class ranking or invented letter grades/GPA.

### 8.3 Export and authenticity

- Student PDF is private, generated on demand, non-cacheable and accessible only to the authenticated student; a guardian copy requires a separate approved guardian relationship and access grant.
- Include generated-at time, reporting-period boundaries, report version and a verification reference that does not expose an enumerable student identifier.
- Do not call the document an official board transcript/certificate. Use “JMT Academy progress report” unless the academy has authority and policy to issue an official academic certificate.
- CSV export is a separate, role-authorised operational capability, not the default student report format.
- No report generation should query broad student datasets or rely on client-side filtering for privacy.

## 9. Guardian and parent visibility boundary

There is no guardian role/link/consent contract in the inspected schema. The existing guardian name and phone fields do not grant access.

Future guardian access must require:
- A verified guardian identity and an explicit, auditable student-to-guardian relationship.
- Student consent/guardian authority policy appropriate to age and applicable law.
- A revocable, purpose-limited scope per student and per data category.
- Clear indication to the student of what is shared and with whom.
- Access limited to approved published attendance summaries, schedules and released reports.
- No access to private notes, doubts, AI conversations, peer discussions, health-sensitive records, payment proof or staff-only follow-ups by default.
- A guardian can request a correction or contact the academy, but cannot alter attendance, marks or student account data.

The owner must approve the age/consent model and guardian scope before any guardian UI or backend work.

## 10. Mobile, Bengali, accessibility and low-bandwidth behavior

- Design for 320–430 px Android screens first, then tablet and desktop.
- Use Bengali and English labels consistently; dates/times and number formatting must be locale-aware, with Asia/Dhaka used for academy schedules.
- Attendance status must use text and icon/shape, never colour alone.
- Tables must have semantic headers and a mobile list/card alternative.
- Charts need a textual summary and data table; never rely on colour-coded lines/bars alone.
- Keyboard focus, visible focus, screen-reader labels, logical heading order and touch targets must be tested.
- Meet WCAG 2.2 AA for text contrast, reflow, focus visibility, labels, status announcements and non-text alternatives.
- Load the current period first; paginate older attendance/results. Avoid loading all events or every report row at once.
- Cache only non-sensitive public shell assets. Private academic data and reports must use appropriate private/no-store caching.
- On slow/interrupted connections, retain already loaded sections and clearly label stale data; retry one section without resetting the whole page.
- Empty, unavailable, stale, permission-denied and genuinely zero states must be visually and textually distinct.

## 11. Proposed data and service contracts (not implementation)

Potential future entities:
- `class_sessions`: course, batch/cohort, schedule, session kind, held/cancelled state, teacher and timezone-aware timestamps.
- `session_attendance`: session, student, status, marked actor/time, optional student-visible note; uniqueness per session/student.
- `attendance_change_events`: immutable old/new state, reason, actor, timestamp and notification state.
- `attendance_review_requests`: student, attendance row, reason, evidence reference, status, reviewer, resolution and audit timestamps.
- `assessment_result_releases`: assessment/submission, release state, released by/at, correction version and policy metadata.
- `grade_review_cases`: student, submission/result, request type, evidence, case state, reviewer and outcome.
- `academic_report_snapshots`: student, course/programme, period, generated version, source watermark and private file/object reference; regenerate only through an authorised process.

Contract requirements:
- Derive actor identity from the authenticated session, never client-supplied `student_id`, `marked_by`, `graded_by` or reviewer IDs.
- Enforce RLS and server-side role/scope on every read/write; client hiding is not security.
- Student sees only own records. Teacher/staff see assigned course/batch students only. Admin sees authorised academy scope. Guardian access is a separate explicit grant.
- Use keyset/range pagination with stable ordering and explicit totals; no silent truncation.
- Report calculations must be deterministic, versioned and reproducible from source records.
- Store timestamps in UTC; render academy dates in Asia/Dhaka. Session date and local day-boundary logic must be tested around midnight.
- Never backfill missing sessions or marks as if they were observed facts.
- Corrections are append-only events; original records remain attributable.
- Report jobs must be idempotent and private; avoid public, long-lived download links.

## 12. Measurable acceptance criteria

### Correctness and trust
1. 100% of displayed attendance totals match the full selected-period source query, including pagination.
2. No unmarked/cancelled session is counted as absent.
3. Every attendance percentage shows numerator, denominator, period and approved treatment of Late/Excused.
4. 100% of corrected attendance/results retain original value, reason, actor and timestamp.
5. 0 unreleased marks, answer keys, staff-only comments or other-student records are visible to a student/guardian.
6. 100% of result rows disclose their publication state; pending/hidden is never rendered as zero.
7. Mastery cards disclose evidence count and last evidence date; below-threshold evidence is labelled insufficient.
8. No composite grade/GPA/rank appears without an approved and documented grading policy.

### Usability and reliability
9. Student can reach attendance, progress and a published result in at most two navigation transitions from Student Today.
10. A student can identify the latest attendance correction state and result-release state without opening a wide desktop table.
11. Attendance/results pages load the first useful period without fetching the complete historical record.
12. A single failed data source does not hide healthy sections or display false zeroes.
13. All date ranges and report periods are explicit and consistent in Asia/Dhaka.

### Accessibility and responsive quality
14. All states remain understandable without colour; status text is present in every view.
15. Charts have an equivalent textual summary and data table.
16. 320, 360, 390, 430 px, tablet and desktop layouts have no horizontal page overflow.
17. Keyboard-only and screen-reader tasks cover filters, pagination, correction requests and report downloads.
18. WCAG 2.2 AA audit has no critical/serious blockers in these workflows.

## 13. Test plan before implementation acceptance

### Unit and domain tests
- Attendance eligible-session denominator with present/late/absent/excused/unmarked/cancelled.
- Asia/Dhaka month boundaries, leap day, UTC/local date conversion and future-date validation.
- Pagination totals and stable ordering for more than 100 records.
- Grade state mapping: no submission, awaiting marking, provisional, hidden, published, corrected, under review.
- Mastery evidence thresholds and insufficient-evidence handling.
- Report snapshot reproducibility and source watermark.

### Database/RLS tests
- Student A cannot read Student B attendance, submissions, marks, feedback or report snapshots.
- Assigned teacher can access only assigned course/batch students; unassigned teacher denied.
- Staff cannot release/correct official results unless an approved role policy permits it.
- Student cannot write attendance, marks, grader identity, result release or report snapshots.
- Guardian cannot read any record without verified relationship, consent and allowed category.
- Corrected attendance/result history is append-only and cannot be erased by ordinary client roles.

### UI and device tests
- No records, first record, >100 records, old period, source failure and partial source failure.
- Unmarked/cancelled class, correction requested, correction rejected/approved.
- Assessment submitted/ungraded, provisional, hidden, published, corrected and under review.
- 2G/slow network, interrupted request, retry, stale data and offline shell.
- Android 320–430 px, tablet, desktop, keyboard, screen reader, high zoom, reduced motion and Bengali text.

### Report export tests
- Student downloads own report; another student and anonymous user receive no access.
- Guardian receives only consented categories.
- Private cache headers and expiring access are verified.
- PDF includes correct reporting period, generated timestamp, version and data freshness.
- CSV formula-injection safety, locale/date correctness and pagination are tested separately.

## 14. Unresolved owner policy decisions — no assumptions permitted

1. Attendance denominator: which sessions count as eligible, and how are cancelled, rescheduled and unmarked sessions handled?
2. Late attendance: full attendance credit, partial credit or separate count only?
3. Excused absence: excluded from denominator or included as a separate non-attendance outcome?
4. Academic calendar/term boundaries and report release dates for HSC 2027, HSC 2028 and admission batches.
5. Official grading model: assessment categories, weights, pass thresholds, grade bands, rounding and retake rules.
6. Whether quizzes publish automatically on submit or require staff-controlled result release.
7. Assignment late policy, resubmission rules and whether the latest or best attempt is graded.
8. Result correction/appeal window, reviewer authority and response SLA.
9. Guardian access model, consent/age rules and revocation process.
10. Report-card PDF branding/signature policy and whether it is only an internal progress report.

These decisions do not block designing neutral states and information architecture, but they block implementing official percentages, term grades, guardian access or appeals.

## 15. Source register

### JMT source and test evidence
- `app/student/page.tsx`
- `app/students/manage/page.tsx`
- `app/actions/student-management.ts`
- `app/academic/page.tsx`
- `app/actions/academic.ts`
- `app/api/admin/student-export/route.ts`
- `app/api/admin/finance-export/route.ts`
- `supabase/migrations/0011_academic_operations.sql`
- `supabase/migrations/0014_written_exams.sql`
- `supabase/migrations/20261108134500_enforce_attendance_course_enrollment_scope.sql`
- `supabase/migrations/20261108134719_allow_admin_attendance_corrections.sql`
- `supabase/migrations/20261108201953_bound_written_exam_scores_and_fail_closed_grader_role.sql`
- `supabase/migrations/20261108214832_learning_os_quiz_concept_evidence_and_mistake_memory.sql`
- `supabase/migrations/20261108215856_learning_os_enforce_quiz_schedule_and_answer_integrity.sql`
- `tests/attendance-csv.test.mjs`
- `tests/exam-war-room.test.mjs`

### External benchmark references
- Moodle Attendance: https://docs.moodle.org/403/en/Attendance_module
- Open edX learner progress: https://docs.openedx.org/en/latest/learners/SFD_check_progress.html
- Open edX learner grades: https://docs.openedx.org/en/latest/educators/how-tos/data/view_learner_grades.html
- Open edX progress-page reference: https://docs.openedx.org/en/latest/educators/references/data/progress_page.html
- Canvas student grades: https://community.instructure.com/en/kb/articles/661305-how-do-i-view-my-grades-in-a-current-cours
- Canvas observer grades: https://community.instructure.com/en/kb/articles/661394-unknown
- W3C WCAG 2.2 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html

---

## Completion boundary

This specification completes the **student attendance, academic progress, results and report-card design contract** only. It does not create visual frames, implement UI, change grading rules, add a guardian role, create migrations, modify student records, or establish official academy reporting policy. The first-pass visual system remains provisional and requires a critical visual redesign/review across representative student, teacher and admin screens before owner sign-off.

**Next design task:** create the source-grounded teacher workspace design specification, beginning with teacher Today/class overview, assigned course and batch management, lesson/content preparation, attendance register and correction workflow, assignment/quiz/written-exam marking, student insight and safe communication. Continue the design-first rule; do not resume application programming until all workspace design and visual acceptance gates are complete.
