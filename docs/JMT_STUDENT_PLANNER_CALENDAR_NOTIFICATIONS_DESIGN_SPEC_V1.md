# JMT Student Planner, Calendar & Notifications — Design Specification V1

**Date:** 29 November 2026 (Asia/Dhaka)  
**Scope:** Student-side Learning Experience OS. This is a source-grounded product/design contract, not an implementation or a claim that reminders, push delivery or planner automation already exist.  
**Repository baseline inspected:** `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`; calendar feature inspected separately at PR #68 head `0547adbe718271d0f0b15349d6617662e0e49413`.  
**Dependencies:** student dashboard work in PRs #66–#68; PR #73 offline recording branch and PR #78 resume reliability follow-up remain separate, open and unmerged. This spec does not change their code or dependency graph.

## 1. Executive decision

JMT should not become another generic to-do list with an academic skin. The product should operate as a **learning planning system**: it reconciles teacher-set commitments, exam dates, class schedules, evidence-driven revision and student-owned study blocks into one realistic plan, then helps the learner recover when life disrupts that plan.

The experience has four distinct layers:

1. **Academic commitments** — teacher/academy-authored classes, assignment deadlines, quizzes and written exams. These are read-only to students and remain authoritative in their existing academic workflows.
2. **Learning work** — revision tasks, practice, lesson continuation and teacher-assigned work. Completion must be verified by the relevant learning or academic operation; a calendar tap must not fabricate progress.
3. **Personal plan** — student-owned study blocks, available-time windows, priorities and personal milestones. Students can move or reschedule these without mutating academy deadlines.
4. **Communication** — in-app inbox plus optional, consented reminder channels. A notification is a delivery attempt, not proof that a student saw or completed the work.

The differentiator is not the number of calendar views. It is **a truthful, low-friction plan that adapts to real learning evidence and preserves student agency**. It should explain why a task is prioritised, show what is fixed versus movable, protect sleep/rest and avoid guilt-driven streak mechanics.

No implementation should begin until the student journey design is reviewed, the visual direction is critically reworked and the owner explicitly approves programming.

## 2. Current implementation audit — verified source facts

### 2.1 Student dashboard and current Learning OS

Inspected:
- `app/student/page.tsx` on `main` and the calendar feature branch.
- `components/learning-os-dashboard.tsx`.
- `components/learning-os-calendar.tsx` and `lib/learning-calendar.mjs` on PR #68's branch.
- `lib/learning-next-action.mjs`, `app/actions/learning.ts`.
- `supabase/migrations/0011_academic_operations.sql`, `0012_in_app_notifications.sql`, and the Learning OS goal, revision and Exam War Room migrations dated 8 November 2026.
- `app/academic/page.tsx` and `app/actions/notifications.ts`.
- Calendar and Learning OS regression tests in PR #68's branch.

Current behavior:
- Student Today is a server-rendered dashboard with a next action, optional continue-lesson card, study-goal progress, revision queue, topic mastery, mistake memory, recommendations and (on PR #68's branch) a unified academic calendar.
- Goal creation currently exposes only a seven-day lesson-completion target. The server action accepts only `lesson_completions`; goal progress is updated by trusted learning-event triggers, not by a student-editable progress counter. Database logic also contains progress paths for study sessions, study minutes and revision completion, but those are not all exposed as goal-creation choices in the current UI.
- Revision tasks are created from lesson/concept evidence and an Exam War Room plan. The spaced-review scheduler currently uses fixed 1, 3, 7, 14 and then 30-day intervals; this is a deterministic baseline, not a demonstrated personalised forgetting model.
- Revision completion goes through the ownership-checked `complete_revision_task` database RPC. It locks and verifies the student's pending task and active course enrolment before recording completion and a learning event.
- The next-action selector ranks a bounded set of revision tasks, upcoming exams, assignments, recommendations and continue-learning work. The dashboard already distinguishes unavailable data from a genuinely empty result and suppresses prioritisation when critical sources fail.

### 2.2 Current academic calendar — PR #68, not merged

PR #68 adds a read-only projection over live classes, assignments, quizzes, written exams and revision tasks. The client supports Agenda, Week and Month views, course/type filters, undated work, date navigation and visible overlaps. It formats dates/times in `Asia/Dhaka`.

Important limitations observed in the current implementation:
- The calendar branch queries only `eligibleCourseIds` derived from active enrolments with admission payment and a current paid-through date. This can make academic schedule visibility disappear when a payment entitlement expires. Product policy must distinguish seeing an existing commitment from being authorised to open paid learning content.
- The server query window is 30 days in the past and 365 days in the future, with a 200-row cap per source and no visible pagination or truncation disclosure. Dense cohorts could silently exceed the cap.
- Overlap detection is limited to timed classes, quizzes and written exams with usable end times. It does not model assignment workload, revision workload, personal study blocks or travel/buffer time.
- The 14-day Agenda navigation advances by seven days, intentionally overlapping windows but without a visible explanation. Month and Week use a Sunday-first grid.
- Undated work is displayed in its own section; this is useful, but should not be confused with a dated commitment.
- The calendar is read-only. It does not yet provide personal study blocks, recurring timetable management, task rescheduling, drag/drop, calendar export/sync or an offline edit queue.
- The initial date is server supplied. A long-open page does not visibly refresh its “today” anchor at local midnight.
- The calendar source warning can indicate incomplete data, but source-specific freshness, per-source retry and truncation information are not shown.

These are source observations, not authenticated browser findings. PR #68 remains draft and unmerged.

### 2.3 Current notification system

Inspected `supabase/migrations/0012_in_app_notifications.sql`, `app/actions/notifications.ts` and the Academic Centre query/rendering:
- `public.notifications` stores recipient, category, title, body, href, created timestamp and read timestamp.
- RLS restricts reads and read-state updates to the recipient. Authenticated users cannot insert or delete notification rows directly; inserts are generated by database triggers/functions.
- Existing triggers notify course audiences when a live class is created, an assignment is published, a quiz is published and an assignment is graded. Other migrations add application-related notification behavior.
- The Academic Centre fetches the newest 30 rows for the signed-in user, displays unread count and provides a per-item “Mark as read” action. There is no visible pagination or mark-all-read control in the inspected route.
- The category constraint in the original migration includes class, assignment, quiz, grade, notice and system.
- No student notification-preference table, per-category channel/frequency setting, quiet-hours policy, delivery queue, retry/dead-letter record, delivery receipt, digest scheduler, web-push subscription or SMS/email dispatch implementation was found in the inspected main tree.
- No reminder scheduler or `pg_cron`-backed notification job was found in the inspected source tree. Do not infer scheduled reminders from the presence of in-app event triggers.
- `markNotificationRead` updates only the current user's row and redirects. It does not provide bulk actions or a client-side live inbox.
- No evidence was found that browser push, Android push, email, SMS or WhatsApp reminders are currently delivered. Manual bKash/Nagad/Rocket payment messages remain separate from notification delivery.

### 2.4 Important source-level design risks

1. **Goal capability mismatch:** the UI offers one goal type although trusted event accounting supports additional measures. Either expose only the reliable type with clear copy or complete and test the remaining goal paths before exposing them.
2. **Calendar visibility vs paid access:** payment expiry must not silently erase an upcoming exam/deadline or a previously published class from the student's planning view. Content access and schedule visibility require separate rules.
3. **Incomplete data vs empty calendar:** a failed query, truncated query or offline cache must never be rendered as “No events.”
4. **False completion:** personal task check-off must not increment mastery, course progress or trusted revision goals. Only verified academic/learning events may do so.
5. **Reminder promise:** never show “reminder set” unless the reminder is durably saved and its delivery channel is actually configured. Never claim a push notification was sent merely because an in-app row exists.
6. **Notification privacy:** titles, bodies, lock-screen previews and links can reveal course, grade or personal study details on shared family devices. Default previews should be discreet and preferences explicit.
7. **Fixed review intervals:** the current scheduler is a rule-based baseline. Do not label it AI-personalised or scientifically optimal without evidence and evaluation.

## 3. Benchmark review and product lessons

Benchmark claims below are classified as product documentation or anecdotal user reports; neither is treated as controlled evidence of improved grades.

### MyStudyLife — student-native organisation
First-party product material describes one calendar for classes, homework, exams and activities; timetable import/mirroring; task types and subtasks; partial progress; reminders; exam countdown and revision planning. This is a useful student mental model. JMT should go further by deriving academic commitments directly from its own authoritative course records, rather than requiring students to re-enter them.  
Sources: https://mystudylife.com/tour/ and https://mystudylife.com/

### Todoist — task capture and reminder control
Todoist documents automatic, custom, recurring and location-based reminders. The useful pattern is that a task can carry a reminder rule and that recurring occurrences need explicit reminder semantics. JMT should use the simpler date/time and “before due” patterns; location-based reminders are not justified for the first release and add privacy/battery complexity.  
Source: https://www.todoist.com/help/todoist/features/introduction-to-reminders-9PezfU

### Canvas — per-channel and per-course notification choice
Canvas documents immediate, daily, weekly and off preferences, with separate email and push settings and optional course-level overrides. This gives learners control and helps prevent one course from overwhelming every channel. JMT should begin with a compact global preference set and course mute/override, not reproduce a large matrix of confusing toggles.  
Sources: https://community.instructure.com/en/en/kb/articles/661697-how-do-i-set-notification-preferences-in-the-canvas-app-on-my-android-device and https://help.canvas.yale.edu/a/2139085-managing-your-canvas-notification-settings

### Moodle — notification channels and administrator controls
Moodle documents web, email, mobile and (in specific versions/configurations) SMS notification plugins, with user preferences and administrator-controlled channel availability. The lesson for JMT is to distinguish a product-level channel being supported from a channel being configured and operational. Do not expose an unconfigured channel as selectable.  
Source: https://docs.moodle.org/500/en/Notifications

### Google Calendar — event notification settings
Google Calendar supports per-calendar notification settings and provides troubleshooting guidance when browser notifications do not appear. JMT should expose event-specific reminders for relevant academic commitments, but must also show permission/channel health and an in-app fallback rather than assume browser delivery.  
Source: https://support.google.com/calendar/answer/37242

### Independent user feedback — recurring failure patterns
Public Reddit discussions include reports of planners becoming too complex to maintain, excessive setup, broken or one-way calendar sync, schedule changes being difficult to reschedule, and reminders failing despite being enabled. These are anecdotal and not prevalence estimates. They identify useful design failure modes: too much setup, poor rescheduling, silent sync failures and notification overload.  
Examples: https://www.reddit.com/r/college/comments/ptnndx and https://www.reddit.com/r/productivity/comments/1m74mmm/what_schedule_app_do_you_currently_use/

### JMT design conclusion
- Start with a useful default plan, not a blank calendar and a 20-field setup form.
- Keep academic records authoritative and distinguish them visually from student-created work.
- Let students reschedule flexible study work without moving fixed exams or teacher-set deadlines.
- Give a one-tap recovery path after a missed session; never punish a learner with broken streaks or shame language.
- Offer a small number of meaningful notification choices and show delivery health.
- Use explainable learning evidence to prioritise revision, while keeping the learner in control of the final plan.

## 4. Proposed student information architecture

Student navigation should expose three primary destinations, not duplicate every feature in multiple places:

1. **Today** — “What matters next?” A compact, time-aware agenda with one recommended next action, today's classes, due work, planned study blocks and a clear recovery action.
2. **Planner** — calendar plus task/work queue. Views: Today, Week, Month and Agenda. Week is the default planning view on larger screens; Today/Agenda is the default on mobile.
3. **Notifications** — inbox, unread state and notification settings. The notification icon shows an unread count but does not hijack the primary study flow.

Within Planner:
- **Calendar:** immutable academy commitments plus movable personal study blocks.
- **My work:** pending assignments, revision tasks, practice, personal tasks and exam preparation.
- **Goals:** weekly learning goals and exam targets, with progress sourced from verified events.
- **Plan settings:** available study windows, preferred session length, breaks and rest days.

The Academic Centre remains the source of truth for class links, assignment instructions, exam attempts and results. Planner cards deep-link to the exact record. Avoid duplicating full assessment forms inside the calendar.

## 5. Planning model and core workflows

### 5.1 Event and task classes

Every planner item must carry a clear type and ownership:
- **Fixed academic event:** class, quiz, written exam, academy-set deadline. Student can view and set reminders but cannot change the source record.
- **Flexible learning task:** revision task, practice recommendation, lesson continuation or teacher-assigned study task. Completion semantics depend on the underlying record.
- **Personal study block:** student-owned time block with subject/course, intended activity, estimated duration and optional linked task. Reschedulable and cancellable by its owner.
- **Personal milestone:** student-owned goal or exam target. It does not become a verified academic achievement merely by being checked off.
- **System reminder:** generated from a durable event/task and a saved reminder rule; it is not a separate academic assignment.

Each item needs a stable ID, source type/source ID, owner, course/cohort scope where relevant, title, start/due time, estimated duration, status, priority, time-zone context, origin and last-updated version. A derived calendar card must link to its source and must not create a competing copy of the deadline.

### 5.2 Daily plan

The Today view should answer, in order:
1. Is anything starting soon or due today?
2. What is the single best next action, and why?
3. What study time did the student choose or make available?
4. What can realistically fit before the next fixed commitment?
5. What is overdue, blocked or unavailable, and what is the recovery action?

Display a concise timeline with buffers and breaks. Separate “fixed” from “moveable.” A student can mark a personal block complete, skip it, shorten it or reschedule it. Verified revision/lesson work must open its real workflow to complete. Do not infer a student's free time from an empty calendar.

### 5.3 Weekly planning

- Sunday-first week by default for Bangladesh, with the ability to change first day later if needed.
- Show fixed classes/exams/deadlines before proposing study blocks.
- Offer a weekly review: upcoming exams, assignment workload, overdue work, evidence-based revision and the student's stated available minutes.
- Support quick “move to another day” and “split into shorter sessions” actions.
- Preserve original due dates. A rescheduled personal plan block must not change the assignment deadline.
- A recurring timetable is a student preference/template only unless it is an academy-authored class schedule.
- Detect overlap between fixed events, and separately flag over-allocation where study estimates exceed available time. Explain each conflict; do not silently auto-move events.

### 5.4 Goals and planning inputs

Initial supported goal types should be limited to those whose progress can be measured reliably:
- lesson completions;
- study sessions/minutes, only after the session-recording path is verified end to end;
- revision tasks, only when completion comes through the guarded revision RPC.

Students choose a period, target, optional course/subject and preferred study windows. Show a plain-language progress definition, e.g. “A lesson counts when JMT records its verified completion event.” Do not offer “study hours” if the platform cannot reliably measure actual study time. Avoid treating a timer left running in the background as proof of learning.

Exam War Room targets may create a suggested revision plan, but students must preview workload and accept it before the plan is committed. The target score is an aspiration, not a predicted result. A plan should disclose which topics were prioritised and the quality/amount of evidence.

### 5.5 Revision prioritisation

The priority engine should combine, where valid:
- explicit exam date and remaining time;
- task due date and fixed academic commitments;
- teacher-assigned priority;
- verified mastery evidence and confidence;
- overdue age and estimated task duration;
- prerequisite dependencies;
- student-selected availability and workload.

Show a short reason, such as “Due tomorrow,” “Review is scheduled today,” or “Three verified attempts show this topic needs another pass.” If evidence is weak, label the item “not enough evidence” rather than inventing a mastery score. A priority score must never imply certainty or replace teacher judgement.

The current fixed spaced-review intervals remain a baseline until a proper evaluation compares alternatives on chronological held-out learner evidence. No claim of optimal spacing is permitted.

### 5.6 Missed-work recovery

When a student misses a personal study block:
- Offer “Reschedule,” “Split,” “Skip” and “Keep for later” as appropriate.
- Keep the original academic deadline visible.
- Recalculate the plan using remaining time and workload.
- Avoid stacking every missed task onto the next day.
- Explain trade-offs and ask before dropping or deprioritising important work.
- Do not reduce mastery, grades or streak scores because a personal block was missed.
- For a teacher-set deadline already passed, show “overdue” and link to the teacher's late-work policy; do not imply that rescheduling changes the official deadline.

### 5.7 Student edits and conflict resolution

Students may edit only student-owned blocks, personal tasks and permitted preferences. Academy-authored events are read-only. If the source event changes after the planner was opened, refresh the event and show what changed. If an offline edit conflicts with a newer server version, preserve the student's draft and ask which version to keep; never silently overwrite a teacher-set date.

## 6. Calendar behavior and interaction design

- **Agenda:** mobile-first chronological list with Today/Next 7 days and a clear “show earlier/later” control.
- **Week:** time-grid or compact day columns; show class/exam duration, not just start time. On narrow screens, use a single-day strip rather than a compressed seven-column desktop grid.
- **Month:** density overview with accessible event counts; selecting a day opens that day's agenda. Do not rely on colour alone to identify event type.
- **Filters:** event type, course and “fixed / my plan.” Preserve filter state during navigation; provide a visible reset.
- **Event detail:** source, course, local time, duration, location/link if authorised, deadline semantics, status, reminder rule and action. A deadline is not a time block.
- **Conflict detail:** name the overlapping fixed events and their exact overlap interval. Also show workload warnings separately from true time collisions.
- **Time zones:** store instants in UTC; render in the student's selected time zone, defaulting to Asia/Dhaka. State “Bangladesh time” where appropriate. Date-only deadlines must remain date-only and must not shift to the previous day because of UTC conversion.
- **Bangladesh locale:** Sunday-first week by default; support Bangla and English labels and Bangla/English numerals as a later accessibility/localisation option. Keep the time-zone label visible in event detail.
- **Long-running page:** refresh the day anchor at local midnight or on focus/re-entry. Provide manual refresh.
- **Large datasets:** paginate or fetch by visible range with a documented cap; show “more events” or truncation rather than silently omit records.
- **Export/sync:** do not promise Google/Apple calendar sync in V1. A read-only iCalendar export can be evaluated later with privacy-safe, revocable tokens; two-way sync is explicitly out of scope until source-of-truth and conflict semantics are proven.

## 7. Notification product and delivery contract

### 7.1 Notification categories

Initial categories:
- Class: scheduled, changed, cancelled, joining information changed.
- Assessment: assignment published/changed, deadline approaching, quiz/written exam opening or closing.
- Learning: planned study block, revision due, missed-block recovery suggestion.
- Feedback: marks/feedback released, teacher response.
- Academy: important notice, application/payment status, operational announcement.
- Account/security: security and account-access events with a separate essential-delivery policy.

Do not send a reminder for every minor content edit. A meaningful change should update or replace a prior notification where possible, not create a duplicate flood.

### 7.2 Preference model

Proposed preference dimensions:
- channel: in-app (always available), email (only if configured), browser push (only after permission and a working push service), SMS/WhatsApp (not in initial scope);
- category: class, assessment, learning, feedback, academy and account/security;
- frequency: immediate, daily digest, weekly digest or off where policy permits;
- course override: inherit global setting, mute non-essential updates or use a course-specific preference;
- reminder lead time: at event time, 15 minutes, 1 hour, 1 day or custom supported lead time;
- quiet hours: user-defined start/end, time zone and selected days;
- lock-screen privacy: discreet title/body preview by default, with an explicit opt-in to show detail.

Keep the initial UI small: a few recommended presets (“Important only,” “Balanced,” “All updates”) with an advanced settings view. Show exactly which categories/channels each preset controls. Do not silently turn on a paid or third-party channel.

### 7.3 Quiet hours and urgent exceptions

Quiet hours apply to non-essential reminders and digests. A reminder suppressed during quiet hours should be deferred to the next permitted time if it remains useful; expired reminders should be dropped with an audit reason rather than delivered late without context. Only narrowly defined account/security or imminent class-cancellation events may bypass quiet hours, and the owner must approve the policy. No academic reminder should be marked “urgent” merely to bypass user choice.

### 7.4 Reliability and delivery states

Use a durable outbox/queue rather than sending external messages inside an academic write transaction. Proposed lifecycle:
- event created;
- recipient resolved and preference evaluated;
- delivery scheduled;
- queued;
- attempting;
- delivered/accepted by provider;
- retry scheduled;
- permanently failed;
- suppressed by preference/quiet hours;
- expired/cancelled because source event changed.

Each attempt needs a unique idempotency key, channel, provider reference where available, attempt count, next retry time, last error class and timestamps. Retry transient errors with bounded exponential backoff and jitter; do not retry permanent invalid-address/permission errors indefinitely. Dead-letter repeated failures and expose operational monitoring. A provider “accepted” response is not proof that a human read the message.

If push permission is denied or revoked, keep in-app inbox functionality and explain that browser/device notifications are unavailable. If email is unconfigured, hide or disable email settings. Never fall back to SMS/WhatsApp or incur cost without explicit opt-in and approved provider/cost.

### 7.5 Inbox

- Unread count, filters, pagination and mark-all-read.
- Notification cards show event time, category, source link and whether the item is a reminder or an update.
- Read/unread state is recipient-owned and RLS-protected.
- Duplicate reminders collapse into one thread or are suppressed by idempotency key.
- A changed/cancelled class should update the original event context and issue a clear correction, not leave a stale join instruction.
- Empty inbox, loading, source error and offline states must be distinct.
- Include a “Why am I receiving this?” explanation and a direct settings link.
- Do not expose grade values, payment proof, private notes, or sensitive student information in notification previews.

## 8. Low-bandwidth, offline and accessibility requirements

### Low bandwidth / offline
- Render the next 7 days and the student's saved plan without requiring a large calendar payload.
- Cache only the minimum permitted event metadata; never cache private assessment answer keys, payment proofs or signed media URLs as planner data.
- Show the last successful sync time and an explicit offline indicator.
- Permit local drafting/rescheduling of personal blocks only if the offline mutation queue is implemented with idempotency, version checks and conflict resolution. Until then, disable mutation while offline and preserve form input.
- In-app notification rows may be read from a cache, but mark-as-read changes must queue safely or remain pending with an honest status. Do not claim that a server-side notification was read while offline.
- Retry on reconnect with bounded backoff; prevent duplicate tasks and notifications after retries.
- Keep initial bundle size, query counts and calendar response size measured on a low-end Android device and a throttled connection.

### Accessibility and responsive
- All views usable at 320 CSS px width without horizontal page overflow.
- Keyboard access to date navigation, filters, event details and all actions; visible focus indicator.
- Screen-reader names include event type, title, date/time, course and state. Do not use colour alone for type, priority or conflict.
- Announce view/date changes and sync status politely; avoid announcing every event in a large list.
- Respect reduced motion, text zoom and contrast.
- Touch targets meet WCAG 2.2 AA target-size guidance where applicable; forms have explicit labels and errors.
- Provide a semantic agenda/list alternative to the visual time grid.
- Bangla text, mixed Bangla/English course names and numerals must not clip or reorder incorrectly.

## 9. Proposed data contracts — design only, no migration approved

The existing `notifications`, `learner_study_goals`, `revision_tasks`, `learner_exam_targets` and academic event tables remain the sources of truth where applicable. Proposed additive entities may include:

1. `student_planner_preferences`: student_id, timezone, week_start, locale, daily_available_windows, default_session_minutes, break_preferences, rest_days, quiet_hours, created_at, updated_at.
2. `student_plan_blocks`: id, student_id, optional course_id, optional source_task_type/source_task_id, title, activity_type, starts_at, ends_at, estimated_minutes, status, priority, version, created_at, updated_at. Enforce owner scope and prevent student edits to academy source records.
3. `student_notification_preferences`: student_id, category, channel, frequency, course_id nullable for global default, reminder_lead_minutes, enabled, updated_at. Define unique keys and safe defaults.
4. `notification_outbox`: id, event_key unique, recipient_id, category, source_type/source_id, scheduled_at, status, idempotency_key, payload reference, attempts, last_error_code, next_attempt_at, expires_at, created_at, updated_at.
5. `notification_delivery_attempts`: outbox_id, channel, provider, provider_message_id, status, attempted_at, completed_at, safe_error_code. Do not store secrets or unnecessary provider payloads.
6. Optional `student_task_state` only if existing revision/assignment state cannot represent student dismissal, snooze or personal completion without corrupting source semantics.

Security rules:
- RLS on every student-owned table; student reads/writes only their own preferences and personal plan blocks.
- Course-linked data must verify active enrolment or the approved schedule-visibility rule; staff access is limited to assigned course/batch and minimum necessary data.
- Students cannot create notifications/outbox rows or change their own delivery status.
- Only trusted server/database functions create notification events and advance delivery states.
- Avoid SECURITY DEFINER unless strictly necessary; pin search_path, revoke broad execute grants and test role boundaries.
- Use foreign keys and indexes for recipient/time, due-time, status/next-attempt and source identity; add uniqueness to prevent duplicate pending reminders.
- Data retention and deletion behavior must be defined for notification bodies, delivery attempts and personal plans.
- Never include phone, guardian phone, payment transaction ID, grade or sensitive profile data in an untrusted notification URL or public cache.

These are proposed contracts, not current schema facts. Do not create migrations until the owner approves the design and the implementation plan has been reviewed.

## 10. Measurable acceptance criteria

### Planning usefulness
- A first-time student can understand today's fixed commitments and next action within 10 seconds in a moderated usability test.
- A student can add a personal study block in no more than 3 primary inputs after defaults are established.
- Moving a personal block never changes the source assignment deadline, class time or exam window.
- A student can recover a missed block in two actions or fewer without losing the original record.
- Every recommended next action shows a human-readable reason and the evidence source.
- No recommendation is generated from a failed/unknown source as if it were empty or zero.

### Calendar correctness
- 100% of displayed fixed events link to the authoritative source record.
- Time/date test matrix covers UTC boundaries, Asia/Dhaka midnight, date-only deadlines, leap days, month/year changes and malformed timestamps.
- Conflict detection has zero false “time collision” flags in the deterministic test fixture; workload overload is labelled separately.
- Query truncation, stale cache and partial-source failures are visible and never represented as an empty calendar.
- Payment expiry does not hide an academic commitment unless an explicit, approved policy requires it; content access remains separately enforced.

### Notification reliability and control
- Every supported event is idempotent: repeated trigger/retry creates at most one active reminder per source/recipient/channel/lead-time.
- 100% of preference and quiet-hour test cases produce the expected scheduled/suppressed result.
- Transient delivery failures retry within policy; permanent failures stop; every terminal state is inspectable.
- In-app inbox remains usable when external channels are unavailable.
- No email/push/SMS/WhatsApp channel is selectable until configured and tested end to end.
- No duplicate reminder storm after reconnect, schedule change or worker restart.
- Delivery metrics distinguish queued, provider-accepted, failed and opened/read; never conflate them.

### Security, privacy and accessibility
- Automated RLS tests prove cross-student read/write denial for preferences and plan blocks.
- Students cannot forge teacher-set academic events, notification recipients, delivery status or trusted learning progress.
- Quiet hours, privacy previews and course-level preferences are enforced server-side, not only hidden in UI.
- WCAG 2.2 AA review for keyboard, focus, contrast, labels, status announcements and responsive reflow.
- Human QA on Android Chrome at 320, 360, 390 and 430 px widths, desktop 1440 px, throttled network, offline/reconnect and screen reader.

### Performance and adoption
- Student Planner first useful content target: p75 under 2.5 seconds on the agreed low-end Android/throttled-network test profile; measure before claiming.
- Calendar queries are bounded and paginated; no unbounded all-term scans.
- Track opt-in, reminder delivery success, snooze/reschedule, task completion and notification disable rates with privacy-minimised analytics.
- Run a small student pilot and compare missed-deadline rate, planning time and weekly return rate against a baseline before claiming learning or productivity gains. Do not use notification opens as a proxy for learning.

## 11. Verification plan before release

1. Unit tests for date keys, Sunday-first week, date-only deadlines, DST-safe zone conversion, event sorting, overlap intervals, workload capacity, reschedule and idempotency keys.
2. Server/action tests for ownership, course scope, paid-content separation, immutable academy events and safe offline conflict handling.
3. Database tests for RLS, unique outbox events, retry locking, lease expiry, backoff and dead-letter transitions.
4. Notification contract tests for category × channel × frequency × quiet-hours × course override.
5. Integration tests with a fake provider first; no real messages or money. Verify provider acceptance, transient/permanent failure, duplicate delivery prevention, revocation and expired reminders.
6. Browser tests for loading, empty, partial failure, retry, long title, no end time, undated deadline, event cancellation, course mute, no push permission, offline mode and reconnect.
7. Android device QA with slow network and battery/background restrictions; screen-reader and keyboard review.
8. Student usability test: novice student, student with multiple courses and a student with a missed/overloaded week. Measure time to understand next action, time to reschedule and perceived notification burden.
9. Security review of all new RLS policies, SECURITY DEFINER functions, outbox worker privileges, URL construction, lock-screen content and retention.

No such tests were run for this documentation task.

## 12. Owner decisions and unresolved policy

These questions require explicit product approval before implementation:
- Should a student continue to see class/exam/deadline metadata for an active enrolment when payment is overdue, even if paid lesson content is locked? Recommendation: yes, preserve academic schedule visibility; enforce payment only at protected content/action boundaries.
- Which notification channels can be used in V1? Recommendation: in-app only until email/push configuration and delivery are verified; no SMS/WhatsApp or paid provider without cost/consent approval.
- What are the default quiet hours and reminder lead times? Recommendation: quiet hours enabled by default for non-essential reminders, with a modest default evening window and user-editable settings; owner must set the exact default.
- Can a student dismiss or snooze a teacher-assigned revision task? Recommendation: allow snooze with reason, but do not erase it or change trusted completion state.
- Are personal plan blocks available to students with expired payment? Recommendation: yes; personal planning should not be paywalled.
- Is calendar export required? Recommendation: not in V1; evaluate read-only iCalendar after access-token and revocation review.
- What retention period applies to notification rows and delivery logs? Requires privacy and operational policy review.
- Which events may bypass quiet hours? Restrict to account/security and critical class cancellation only, subject to owner approval.

## 13. Explicit non-goals and release gates

- No automatic AI timetable generation without a student preview/accept step and evidence explanation.
- No claims that reminders guarantee attendance, completion or better grades.
- No location tracking or location-triggered reminders in V1.
- No invasive proctoring, behavioural surveillance or guardian access to private student planning.
- No automatic WhatsApp/SMS, paid email provider, paid push vendor, or paid third-party calendar service without explicit approval.
- No two-way Google/Apple calendar sync in V1.
- No schema migration, application code, Supabase change, Render setting, deployment, merge or Production change was made as part of this specification.
- Design acceptance and explicit owner approval are prerequisites to programming. Existing PR #66–#68, #73 and #78 remain unmerged; their own test/release gates continue to apply.

## References

- MyStudyLife feature tour: https://mystudylife.com/tour/
- MyStudyLife product overview/free plan: https://mystudylife.com/
- Todoist reminders: https://www.todoist.com/help/todoist/features/introduction-to-reminders-9PezfU
- Canvas Android notification preferences: https://community.instructure.com/en/en/kb/articles/661697-how-do-i-set-notification-preferences-in-the-canvas-app-on-my-android-device
- Canvas course/account notification settings: https://help.canvas.yale.edu/a/2139085-managing-your-canvas-notification-settings
- Moodle notifications: https://docs.moodle.org/500/en/Notifications
- Google Calendar notifications: https://support.google.com/calendar/answer/37242
- Reddit student planner setup/maintenance discussion (anecdotal): https://www.reddit.com/r/college/comments/ptnndx
- Reddit calendar/task rescheduling and sync discussion (anecdotal): https://www.reddit.com/r/productivity/comments/1m74mmm/what_schedule_app_do_you_currently_use/
