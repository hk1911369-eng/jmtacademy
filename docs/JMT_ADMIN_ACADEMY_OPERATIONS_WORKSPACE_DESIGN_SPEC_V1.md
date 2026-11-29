# JMT Academy — Admin & Academy Operations Workspace Design Specification V1

**Status:** Source-grounded design proposal; not approved for implementation  
**Prepared:** 29 November 2026  
**Repository baseline audited:** `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`  
**Test backend inspected:** JMT Test Supabase project `cullxqklmbdiosibgois` only  
**Audience:** Academy owner, authorised administrators, operations, finance reviewers, academic coordinators and engineering  
**Scope:** Admin & Academy Operations workspace only. This is not a permission grant, a payment integration specification, or production-change approval.

---

## 1. Purpose and governing principles

JMT administration should be the control plane that keeps the academy reliable without turning the administrator into a human database operator. It must make the next operational decision obvious, preserve a trustworthy record of consequential actions, and prevent a convenient screen from granting authority that the database does not permit.

This workspace is subordinate to the JMT priorities:

1. **Learning Experience OS:** keep teaching and student learning continuous; operations should remove friction rather than create it.
2. **Intelligence Engine:** make evidence and exceptions understandable, but never let an AI recommendation approve fees, alter enrolments, promote staff, release results or authorise a physical-batch entitlement.
3. **Complete Learning Ecosystem:** coordinate courses, admissions, finance, online/offline delivery, people, notices, reporting and support in one coherent operational model.

### Non-negotiable rules

- A submitted application is not an enrolment. An accepted application is not a paid enrolment. A payment claim is not proof of received funds.
- Manual bKash, Nagad and Rocket verification remains manual until JMT has an authorised provider integration and independently verified production prerequisites. A transaction ID or screenshot alone never proves receipt.
- Only a physically enrolled and explicitly approved offline student, on an authorised roster for the correct course, cohort, batch and active entitlement period, receives the missed-class recording entitlement. Weak connectivity does not make an online learner an offline student.
- Student, guardian, health-adjacent and payment data are minimised by task and role. A person having access to the admin portal does not mean every field should be visible on every screen.
- Financial, role, enrolment, roster, publication, and access decisions are attributable, reviewable and reversible only through explicit audited correction paths.
- No silent destructive action. Archive is not delete; revoke is not erase; corrections preserve the previous state and reason.
- The database is the security boundary. UI visibility is never the only protection.
- Use Bangladesh-local dates and BDT consistently. Store timestamps as UTC instants; render operational dates in Asia/Dhaka.
- The HSC intake mapping remains HSC 2027 = 2025–26 XI intake and HSC 2028 = 2026–27 XI intake.
- The admin workspace must remain usable on a phone; desktop may provide denser data tables, not extra authority.

## 2. Existing source baseline and route inventory

The following source files were inspected on canonical `main` at `e6c7fb6...`:

| Area | Current implementation |
|---|---|
| Admin home | `app/admin/page.tsx` |
| Applications | `app/admin/applications/page.tsx` |
| Course Studio | `app/admin/courses/page.tsx` |
| Finance Centre | `app/admin/finance/page.tsx` |
| Academic knowledge graph | `app/admin/learning/page.tsx` |
| Academy public profile/settings | `app/admin/settings/page.tsx` |
| Manual payments | `app/actions/payments.ts` |
| Application review | `app/actions/course-application.ts` |
| Course create/edit/archive | `app/actions/course-studio.ts` |
| Course assignment, announcement, publication | `app/actions/learning.ts` |
| Student record, attendance, follow-up, role and active-state operations | `app/actions/student-management.ts` |
| Finance ledger entry | `app/actions/finance.ts` |
| Student register export | `app/api/admin/student-export/route.ts` |
| Finance export | `app/api/admin/finance-export/route.ts` |
| Payment proof UI | `components/payment-review-form.tsx` |
| Trusted role provisioning guidance | `ADMIN_PROVISIONING.md` |
| Manual MFS verification contract | `MANUAL_PAYMENT_VERIFICATION.md` |
| Relevant policy history | `supabase/migrations/20261108123210_fail_closed_admin_rpc_role_guards.sql`, `20261108134719_allow_admin_attendance_corrections.sql`, `20261108184201_prevent_student_application_admin_note_spoofing.sql` |

The route tree contains no dedicated `app/admin/offline-batches`, `app/admin/people`, `app/admin/notices`, or `app/admin/audit` workspace. Offline batch and roster database structures exist, but a dedicated admin operations screen was not found in the audited tree. The admin dashboard currently links to student management and Course Studio rather than presenting a unified operations queue.

## 3. Current-state audit: what exists and what it actually does

### 3.1 Admin home

- Authenticates the current user and checks `profiles.role === 'admin'` before rendering.
- Displays student-account, pending manual-payment, active-enrolment and configured-course counts.
- Loads all unarchived courses, the pending manual-payment queue (maximum 100), private payment receiving settings, teacher/staff accounts, course assignments, the latest 20 notices and latest 30 audit rows.
- Creates 10-minute signed URLs for private payment-proof objects.
- Displays recent audit rows with actor, action, target and a small subset of metadata.
- Includes payment receiving-number controls, single-assignment teacher controls, announcement creation and a separate course-publication control.

**Limitations:** these are several unrelated operational tools stacked on one page. The queue limits are fixed, without visible pagination or a reliable “older items remain” indication. Audit history is capped at 30 on this screen. The payment-review list is capped at 100. Course and assignment data are loaded together even when the operator only needs one task. The dashboard does not clearly distinguish operational urgency, stale work, blocked work, and informational metrics. There is no first-class support/escalation inbox.

### 3.2 Admissions and application decisions

- `/admin/applications` selects up to 150 newest applications, joins student and course labels, and exposes application identity/contact details, selected delivery mode, student note, status and admin note.
- Review action accepts `submitted`, `reviewing`, `accepted` or `rejected`, records reviewer and timestamp, and revalidates the student/admin pages.
- Application screen explicitly explains that acceptance still requires payment and enrolment activation.
- Database policy restricts student submission to their own account and forces initial status `submitted`, null reviewer fields and null admin note. Admins have management access.
- A database notification trigger responds to application status updates.

**Limitations:** fixed 150-row cap and no pagination/search/filter in the audited page; no dedicated SLA/age queue or structured rejection reason taxonomy; no clear distinction between an application review and a later enrolment/payment task. Status can be edited back to earlier values in the form, so transition history and allowed transitions need a clearer state machine. No evidence was found that the page records a reason for changing a previously accepted/rejected decision beyond the free-text admin note.

### 3.3 Course catalogue and teacher assignment

- Course Studio creates/edits courses, subject lists, programme group, delivery modes, prices, capacity, schedule, teaching method, cover image, enrolment-open state and teacher/staff assignments.
- Course cover upload validates JPEG/PNG/WebP and a 5 MB limit.
- Teacher/staff candidates are read from profiles; assignment replacement uses `replace_course_assignments`.
- Course archive uses `set_course_archived` and states that existing enrolments, payments and learning history are preserved.
- A separate dashboard action adds one teacher/staff assignment with an upsert.
- A separate dashboard action toggles course publication directly.

**Limitations:** course assignment has two admin entry points with different interaction models (single assignment from dashboard vs replacement in Course Studio). Course publication is detached from a release-readiness checklist. There is no explicit preview/impact summary showing active learners, upcoming live sessions, outstanding submissions, financial obligations or offline-batch dependencies before archive/unpublish. No bulk import/preview workflow was found.

### 3.4 Manual payment and finance operations

- Student payment submissions accept bKash, Nagad or Rocket, transaction ID, sender phone, amount and optional image proof. Server logic obtains fee values and payment instructions from the database, rate-limits submissions, validates image type/signature/size, and stores proof privately.
- Payment review action is admin-only and calls `approve_manual_payment_submission` or `reject_manual_payment_submission` RPC. Rejection requires a note. The database transaction is responsible for recording reviewer/audit information and activating or extending the enrolment atomically.
- Payment settings are private and admin-only; students receive enabled instructions through a guarded RPC.
- The dashboard explicitly tells administrators to verify recipient, amount, sender and transaction in the merchant wallet before approval.
- Finance Centre loads approved manual-payment records, active enrolments, course prices, finance entries and student labels for a selected month. Several in-page reads have hard limits (up to 10,000 payment/ledger/enrolment rows, 1,000 courses/students).
- Finance entry action validates type, category, description, positive integer BDT amount, date and method. Cash-income entries cannot be entered using bKash/Nagad/Rocket because verified wallet receipts are represented by the manual-payment submission records.
- Finance CSV uses `fetchAllPages` for approved payments and ledger entries and returns private/no-store CSV.
- Student register export uses `get_student_register_export` and `fetchAllPages`; it includes student and guardian contact details, programme/course, enrolment, admission-fee and recent approved-payment data.
- `/api/payments/create` is not an active checkout path (HTTP 410 in the prior verified source audit). The database has `payment_orders` and `payment_events` scaffolding, but their presence does not establish an active gateway.

**Limitations:** manual MFS claims are not provider-confirmed transactions. The admin UI can show proof and transaction references, but no provider API/merchant-ledger connector is integrated. The finance screen's fixed high row caps can silently omit older data if a dataset grows beyond the cap; the CSV path is more complete than the screen. Financial reports must distinguish verified wallet receipts, manual cash/bank entries, expenses and refunds, and avoid counting one receipt twice. A screenshot is supporting context, not conclusive evidence. A receipt generated by JMT is not a bank/MFS statement.

### 3.5 Student and staff administration

- `/students/manage` supports admin, teacher and staff; admin can search students by student code, name, student phone or guardian phone. Non-admin access is constrained by RLS to assigned-student records.
- Admin can view payment calendars, enrolments and payment history for selected students.
- `updateAccountRole` permits an admin to change a profile to student, teacher or staff from the student-management area. Public signup remains student-only.
- `ADMIN_PROVISIONING.md` says teacher and first-admin roles should be provisioned through the trusted Supabase owner workflow after account registration and email confirmation, not through a public role selector or user metadata.
- `setStudentAccountActive` uses an admin-guarded RPC and the UI reports that the change is recorded in the audit log.
- Profile data includes phone, guardian name/phone, college, location, date of birth, gender, blood group, emergency contact, admission date and avatar.

**Important discrepancy:** the repository's trusted-provisioning document describes SQL-based teacher provisioning, while the application exposes an admin UI action that changes a user's role directly. The database has a trigger preventing self-role changes, but the inspected trigger inventory did not show a profile-role-change audit trigger. This needs a single approved role lifecycle and explicit audit event; do not assume every role update is already audited. Role changes must never be a casual inline dropdown or an unreasoned one-click promotion.

### 3.6 Physical academy operations and missed-class recordings

The Test schema contains:

- `offline_batches`: course, batch name, cohort label, active state, creator and timestamp.
- `offline_batch_staff`: explicit staff-to-batch assignment and assigning actor.
- `offline_batch_roster`: batch/course/student, physical roll number, approved/revoked status, start/end entitlement timestamps, approving/revoking actors and timestamps.
- `offline_class_recordings`: source live class, batch/course, title snapshot, class timestamp, private storage path, file metadata, publication and expiry timestamps, creator.

RLS and guards are materially important:

- Admin can create/read/update batches and manage batch staff.
- Assigned staff can read batches and, through `private.can_manage_offline_batch`, manage only explicitly assigned batches with the required course assignment.
- Admin and authorised assigned staff can approve/revoke roster entries; roster triggers write audit events and enforce consistency.
- Admin and authorised batch staff can publish/manage recordings; recording triggers write audit events.
- Students can read a recording only while published, unexpired (if expiry exists) and `private.has_active_offline_recording_entitlement(course_id,batch_id)` succeeds.

**Limitations:** no dedicated admin route for batch creation, batch staffing, roll-number approval/revocation or recording lifecycle was found in the application route tree. These are database capabilities, not a completed operations workflow. The missing UI must not be “solved” by broadening policies or by giving all course teachers access to every physical batch. An approved roll number is a physical attendance identity, not an internet-access flag.

### 3.7 Notices, settings and audit

- Academy public profile/settings are managed in `/admin/settings`.
- Admin can create a notice as draft or publish immediately from the admin dashboard.
- Notice RLS allows admin management, anonymous reading of published notices, and authenticated staff access to notices (including drafts under the current policy).
- The audited application exposes notice creation and a 20-item recent-notice list; no edit, schedule, expiry, archive or audience-targeting interface was found.
- Audit logs are readable by admins only. The dashboard shows the latest 30 records; the finance-entry trigger and payment/offline roster/recording flows have audit-related triggers.
- No general-purpose audit search/export screen was found.

**Limitations:** an immutable audit event is not the same as a complete audit product. Operators need filters, date range, actor, event type, target, before/after diff where safe, export and retention policy. Audit metadata must not become a dumping ground for phone numbers, payment proof contents, secrets or unnecessary student data. Notice audience/scheduling semantics need to be explicit before adding new capabilities.

## 4. Test backend and security boundary observations

Read-only inspection was performed against JMT Test project `cullxqklmbdiosibgois`; the legacy project `jpoxrxjixkcgjqvyyznw` was not queried. No row-level student/contact/payment-proof data was read. No database writes or migrations were executed.

Observed Test RLS policy patterns:

- `courses`, `course_assignments`, `course_applications`, `enrollments`, `finance_entries`, `private_payment_settings`, `notices` and `offline_batches` have admin-scoped management policies.
- Payment submissions are readable by the submitting student and admin; student inserts must be own-account pending claims; teacher/staff do not receive payment-queue access.
- Student applications are own-account readable/insertable with DB-enforced initial-state constraints; admin manages reviews.
- Audit logs are admin-readable.
- Offline batch and roster policies distinguish admin from assigned batch staff and entitled students.
- Profile row visibility includes own profile, admin, or assigned-staff access through `can_staff_access_student`. Row-level policies do not automatically provide column-level privacy.
- Security-definer functions are present for sensitive operations. Their existence is not proof of a vulnerability; each function must be checked for active-user, role, ownership, search-path and argument validation.

Observed profile-related triggers included student-code assignment, self-role-change prevention and identity-field protection. The inspected trigger list did not show a general profile role-change audit trigger. Offline roster and recording audit triggers were present.

**Interpretation:** current DB controls provide useful foundations, but the admin workspace must not infer that an operation is safe merely because a screen renders. Every proposed operation needs an explicit actor, scope, server-side guard, audit event, expected transition and recovery path. Test DB observations are not proof of production parity.

## 5. Design outcome: Admin Operations Home

The home screen should answer five questions in under one scan:

1. What needs action now?
2. What is blocked and why?
3. What changed since I last checked?
4. Which academy programme/batch is at risk?
5. What can I safely do with my current authority?

### 5.1 Primary layout

**Top bar**
- JMT Academy identity and current operational date/time in Asia/Dhaka.
- Global search across student ID/name, application ID, course, batch, payment reference and audit event, with result type and permission-aware filtering.
- Current operator identity, role, session/security state and sign-out.
- No student personal details in global-search suggestions beyond the minimum needed to disambiguate.

**Priority queue**
- Payment claims awaiting independent verification.
- Applications awaiting decision.
- Accepted applicants not yet enrolled/activated.
- Physical roll approvals expiring or awaiting review.
- Upcoming offline recording tasks that are not yet published.
- Failed/blocked exports, data-quality exceptions and support cases.
- Each queue shows count, oldest age, due/overdue state, owner and direct next action. Queue counts must be based on complete, server-paginated queries or explicitly labelled estimates.

**Operational pulse**
- Active learners by delivery mode and programme.
- Courses with enrolment open/closed and publication state.
- Live/offline class schedule exceptions.
- Finance summary with verified receipts separated from manually recorded income/expense/refund.
- Attendance/progress indicators only if source coverage and date range are stated; do not imply incomplete samples are complete academy-wide metrics.

**Recent changes**
- Audited actions and meaningful system events, filterable by actor and object.
- Show what changed and why, not raw database JSON.

### 5.2 Progressive disclosure

The home page is an action router, not a wall of every record. Each work area has its own focused list, detail and action history. High-risk actions require an explicit review step with impact summary. Routine low-risk operations remain quick, keyboard-accessible and mobile-safe.

### 5.3 Data freshness

Every metric and queue includes:
- Last successfully refreshed time.
- Scope and date range.
- Completeness state: complete, partial, stale, unavailable.
- Retry path for temporary errors.

If a query fails, the UI must not replace unknown counts with zero. Display “Unable to verify” and preserve unrelated working areas. Never use a failed query to imply there are no pending payments or applications.

## 6. Admissions and enrolment operations

### 6.1 Unified admissions pipeline

Use a clearly separated state model:

`submitted → reviewing → accepted | rejected`

Then, after acceptance:

`accepted → payment pending → payment claim pending review → verified → enrolment active`

The application decision and financial/enrolment activation are separate events. Do not add an “enrolled” application status as a shortcut that bypasses payment and the enrolment transaction.

### 6.2 Application queue

Required filters:
- Status, course, programme/cohort, delivery mode, submitted date, age/SLA, assigned reviewer.
- Search by application reference, student ID, student name and phone with permission-aware display.
- Saved views for new, aging, accepted awaiting payment, rejected/disputed and recently updated.

Application card/list should show:
- Application ID and submitted time.
- Student identity summary; guardian details only when required for admission contact.
- Course, programme, intake and requested delivery mode.
- Student note and any required supporting evidence.
- Current state, reviewer, last action, reason/note and next step.

### 6.3 Review interaction

- Detail page shows an immutable timeline of submission and every review transition.
- Review action must state the target status and require a reason for rejection, reopening or reversal.
- Before accepting, show course, programme/intake, delivery mode, capacity state, fee snapshot and prerequisites. The authoritative fee is read from the server, not trusted from form data.
- Acceptance creates no paid entitlement and no automatic course access.
- Prevent stale-tab overwrites with optimistic concurrency/version checking.
- Repeated clicks must be idempotent or return a clear “already updated” response.
- Notifications are sent only after the transaction commits; retries must not duplicate notifications.
- Do not show an accepted applicant as active until a separate enrolment record is active.

### 6.4 Enrolment activation and reconciliation

A dedicated enrolment detail view should connect:
- accepted application;
- fee/mode snapshot;
- verified initial payment;
- enrolment status and start date;
- paid-through date;
- later monthly claims and approvals;
- any manual correction/refund/dispute.

Any exceptional admin enrolment activation requires a reason, actor, timestamp, explicit approval scope and audit record. The exact exception policy is an owner decision; do not silently implement manual activation.

## 7. Finance and manual payment operations

### 7.1 Separate financial record classes

Display distinct categories:
1. **Verified MFS receipts:** approved after independent merchant-side verification.
2. **Manual cash/bank receipts:** entered as finance ledger records with a documented reference.
3. **Expenses.**
4. **Refunds.**
5. **Pending claims:** liabilities/work queue, not received income.
6. **Rejected/duplicate/disputed claims:** excluded from receipts and visible in a separate resolution view.

Never add pending claims to received revenue. Never count one approved MFS receipt again as a manual cash income entry. Preserve original fee snapshots for claims and approvals; current course catalogue pricing must not retroactively rewrite an already submitted claim.

### 7.2 Payment review case

For each claim, show:
- claim ID, student/account ID, course/programme and delivery mode;
- payment kind (admission + first month or monthly tuition);
- claim amount, stored fee snapshot and billing period;
- provider, transaction ID, sender number (masked by default), submitted timestamp;
- private proof preview through short-lived signed URL, if available;
- duplicate/reference warning and previous related claims;
- current state, review SLA, reviewer and notes.

**Verification checklist**
- Sign into the official merchant account independently.
- Verify the receiving merchant/account, transaction reference, received amount and currency, sender where provider data supports it, successful/settled status and transaction timestamp.
- Compare the transaction with the student's claim and exact fee snapshot.
- If any field cannot be verified, do not approve. Escalate or reject with a clear reason.
- The system must not claim automated verification or show a green “verified” state based only on transaction ID format, a screenshot, or a matching amount.

### 7.3 Decision safety

- Approve/reject is a high-impact action; require a final confirmation summary.
- Approval must remain atomic with enrolment activation/paid-through update and audit event.
- Rejection requires a student-understandable reason and an appeal/resubmission path; do not expose internal fraud signals.
- Duplicate transaction references are blocked by DB uniqueness. The UI should explain a conflict without exposing another student's identity.
- If the proof URL expires or fails, the review stays pending; reviewer can safely request a new signed preview.
- A failed database/RPC response must not be shown as a completed approval.
- If two reviewers open the same claim, only one final transition wins; the other receives a conflict state and refreshed case.
- Maintain reviewer identity and timestamp; never let staff/teacher review payment claims.

### 7.4 Payment settings

- Receiving numbers remain private and visible only to authorised finance administrators.
- Mask the full receiving number in list views; reveal only after an explicit secure action.
- Changes require re-authentication/MFA where supported, reason, confirmation and audit event.
- Show provider, enabled state, last updated by/time and whether the instruction is manual.
- No public page, analytics event, client bundle, log or support message may contain merchant secrets or unnecessary full wallet numbers.
- Do not enable automatic checkout, webhook or live payment collection without provider contract, merchant API credentials, callback signature verification, idempotency, reconciliation, refunds, incident handling, test merchant validation and explicit owner approval.

### 7.5 Finance reports

- Month and date-range filters use Asia/Dhaka boundaries, with exact start/end displayed.
- Report verified MFS receipts separately from cash/bank, expenses and refunds.
- Show gross receipts, refunds, net receipts and pending claim count as distinct metrics.
- Every figure links to the source records and includes row count, freshness and completeness.
- CSV export is private/no-store, permission checked on the server, paginated to completion, formula-injection safe and records an export audit event without logging the entire file contents.
- Large exports should be generated as background jobs with expiry and download audit rather than holding a long HTTP request open.
- Student register exports include guardian phone and other sensitive columns only when the specific task and role require them. Provide purpose-specific export profiles and column previews.

## 8. Course, programme and teaching governance

### 8.1 Course lifecycle

A course detail should present:
- programme/intake, subject list, delivery modes, fee schedule and capacity;
- publication and enrolment-open state;
- teacher/staff team and assignment history;
- live/recorded/offline schedule;
- active and pending enrolments;
- associated physical batches and recording entitlements;
- learning content readiness, assessment state and unresolved operational exceptions.

### 8.2 Publication and archive safety

Before publishing, show a preview of the student-facing course page, exact delivery modes and fees, programme label, schedule, teacher attribution and enrolment state. The UI must distinguish “published” from “enrolment open”.

Before archive/unpublish, show:
- active enrolments and paid-through dates;
- pending payment claims;
- upcoming live classes and assignments;
- active offline batches, approved roster entries and recording entitlements;
- student learning history and assessment submissions that remain accessible.

Archive must preserve historical records and not silently revoke paid access. Unpublishing must not be treated as cancelling existing enrolments. Require a reason and record an audit event.

### 8.3 Teacher assignment

- One authoritative assignment workflow, not two competing forms.
- Support add, remove and replace with a preview of the before/after teaching team.
- Validate target account active status and role server-side.
- Show effective scope: course content, learner records, physical batch (only if separately assigned), grading and attendance.
- Removing a course assignment must not silently delete historical work or batch-staff assignments; present impact and a safe reassignment path.
- Any batch access remains a separate explicit grant.

## 9. Physical academy and offline recording operations

### 9.1 Batch register

Create a dedicated **Physical Batches** workspace with:
- course and programme/cohort;
- batch name and active state;
- meeting schedule/location only where confirmed by the academy;
- assigned teachers/staff and effective dates;
- approved roster count, pending approvals, revoked entries and expiry warnings;
- linked live-class records and missed-class recordings.

Do not invent physical location, class times, capacity or teacher assignment to fill empty fields.

### 9.2 Roll-number approval

- Student must already have a verified account and eligible course context.
- Staff records the actual physical roll number, course, batch, cohort, start and end of entitlement.
- Approval must be performed by an admin or explicitly authorised batch staff under existing policy.
- Detect duplicate active roll numbers within the same batch and overlapping active entitlement for the same student/course where business rules disallow it.
- Show evidence/verification method and who approved. Do not treat a student-submitted roll number as approved.
- Revocation requires reason and immediate server-side entitlement invalidation. Preserve the old roster event.
- Batch transfer is a controlled end-old/add-new process with an audit trail, not an in-place change that erases history.
- The student sees their approved batch and roll status, not internal staff notes.

### 9.3 Batch staff grants

- Course assignment and offline-batch staff assignment are separate permissions.
- Grant only to active teacher/staff accounts; display exact batch scope and reason.
- Removing staff access must not alter student roster history or recording records.
- Show access expiry/review date and a periodic access recertification queue.
- Do not add a broad “all offline batches” role in V1.

### 9.4 Missed-class recordings

- Recording belongs to one physical batch and its course and originating live-class session.
- Validate the live-class/batch/course relationship before publication.
- Upload to private storage; validate MIME/signature, size and storage path ownership. Never use a public bucket or permanent public URL for entitlement-controlled media.
- Store title snapshot, class start, file metadata, creator, published time and optional expiry.
- Admin/batch staff can preview metadata and entitlement scope before publishing.
- Students receive access only through the server-side entitlement function, tied to identity, batch, course and active roster period.
- Show expiry and entitlement status in admin and student views; revocation must take effect on the next server authorisation check.
- Deleting a recording is a destructive action; prefer unpublish/expire with reason and retain audit evidence. Physical students must not be charged again for the recording entitlement that their authorised offline enrolment includes.

## 10. People, roles and access governance

### 10.1 Role lifecycle

The current app has four profile roles: student, teacher, staff and admin. V1 must not invent an unreviewed role hierarchy or permission matrix.

Proposed controlled lifecycle:
1. Account registers through the student-only public path.
2. Identity/account is verified by the academy through its approved process.
3. Admin opens a staff-access request with role, job purpose, course/batch scope, start date and reviewer.
4. Second-person approval is required for admin-level access and sensitive finance/identity capabilities. The owner must decide whether any other promotions require dual approval.
5. Role and scope are granted through a server-guarded operation with audit event.
6. Access is reviewed periodically and when a staff member leaves or changes duties.
7. Revocation disables future access immediately without erasing historical attribution.

### 10.2 Minimum-necessary permissions

Keep the current admin-only management boundary until a separately approved capability matrix exists. Do not create “finance staff”, “admissions staff”, or “super admin” roles as a UI-only convention.

Future capability design should separate at least:
- view operational metrics;
- review applications;
- manage course catalogue;
- assign teaching staff;
- verify manual payments;
- manage finance ledger;
- export student register;
- approve physical rosters;
- manage batch staff;
- publish/delete offline recordings;
- publish notices;
- view audit history;
- change roles and deactivate accounts.

Each capability needs a scope (whole academy, course, batch, or own assigned students), read/write distinction, field-level data boundary, and audited grant/revoke path. Sensitive exports and payment decisions should remain narrower than routine academic operations.

### 10.3 Student data protection

Default admin list projection should use student ID, name, active status, course/programme and minimal contact cue. Reveal guardian phone, emergency contact, DOB, gender, blood group and location only for a documented purpose and authorised operation.

- Avoid `select('*')` for operational views.
- Use explicit field allowlists per task.
- Mask phone numbers in list/search results.
- Keep sensitive fields out of notification bodies, audit metadata, URLs and analytics.
- Log access to bulk exports and sensitive profile views.
- Provide a purpose label and warning before high-risk export.
- Data retention, correction and deletion rules require a documented academy policy and owner approval.

## 11. Notices and academy communications

Notice lifecycle proposal:
`draft → scheduled → published → expired | archived`

Required:
- title, body, author, created/updated time;
- audience scope (public, all signed-in learners, selected programme/course/batch, staff, guardians only if later approved);
- publish and expiry timestamps;
- optional priority and pinned status;
- preview in student-facing mobile layout;
- edit history and audit events;
- notification delivery state and retry status if notifications are sent.

Do not silently edit a published notice. Show a before/after preview and preserve version history. Do not create targeted guardian notifications until the parent/guardian identity and consent model is designed. Current schema and UI do not prove support for audience targeting or scheduled publication; these are proposed capabilities requiring schema/security design and owner approval.

## 12. Audit, security and support operations

### 12.1 Audit event model

Every high-impact event should record:
- actor ID and effective role/capability;
- action and target type/ID;
- timestamp in UTC;
- reason/justification where required;
- safe before/after summary or version reference;
- request/correlation ID;
- outcome (success, denied, conflict, failed);
- source channel (admin UI, approved API, background job).

Events must be append-only for ordinary operators. Corrections are new events, never mutation of the original history. Do not store raw proof images, full phone numbers, secrets, authentication tokens or unnecessary student notes in metadata.

### 12.2 Required audited actions

At minimum:
- role grant/change/revocation and account activation/deactivation;
- course create/edit/publish/unpublish/archive;
- teacher assignment changes;
- application status transitions and overrides;
- payment settings changes and manual payment approve/reject/reversal;
- finance ledger insert/correction/export;
- enrolment activation/suspension/extension/exception;
- physical batch and batch-staff create/change/grant/revoke;
- roster approve/revoke/transfer/correction;
- recording upload/publish/unpublish/delete/expiry;
- notice create/edit/schedule/publish/archive;
- student sensitive-field reveal and bulk export;
- support case assignment/escalation/closure.

### 12.3 Audit explorer

Filters: date range, actor, role, action, target type/ID, result, source and course/batch where applicable. Include pagination, exact total where practical, downloadable filtered export and detail drawer. Search should be permission aware and avoid returning hidden PII.

### 12.4 Support and incident queue

A support case should include:
- reference ID, reporter identity and role;
- issue category and severity;
- affected course/batch/payment/application/recording;
- description and safe attachments;
- owner, status, timestamps and next update due;
- internal note vs student-visible response distinction;
- escalation reason and linked audit events.

Do not use student-followup records as a generic IT ticket system. Academic follow-up, payment dispute and technical incident are distinct case types with different visibility and retention.

## 13. Reporting, exports and operational reconciliation

### 13.1 Reports

V1 report catalogue:
- admissions funnel and aging;
- enrolment by course, programme/intake and delivery mode;
- fee due/paid-through and payment-claim reconciliation;
- verified receipts, manual ledger income, expenses, refunds and net cash movement;
- attendance completeness by course/session/batch;
- offline roster validity and recording-entitlement coverage;
- teacher/course assignment coverage;
- content readiness and operational exceptions;
- support volume and resolution age.

A report must state its denominator, date window, excluded records, freshness, data source and known gaps. Do not present raw activity as learning outcomes or infer academic success from login counts.

### 13.2 Export safeguards

- Role/capability check on the server for every export request.
- User chooses a purpose-specific export, date/scope and columns; default to the minimum.
- Preview row count and sensitive columns before generation.
- Use stable cursor/keyset or complete page iteration; never silently truncate at 1,000/10,000.
- CSV formula-injection protection for cells beginning with formula/control characters.
- Private/no-store response or short-lived private download object.
- Audit actor, scope, purpose, row count, columns, generated time and download event.
- Expire temporary files and provide a clear failure/retry state.
- Do not email CSV attachments containing student/guardian/payment data without an explicitly approved secure channel.

### 13.3 Reconciliation exceptions

Create exception queues for:
- approved payment without matching active enrolment;
- active enrolment without expected verified admission payment;
- duplicate/manual ledger overlap;
- paid-through date inconsistent with approved monthly claims;
- accepted application aging without next-step action;
- roster active beyond batch/course validity;
- recording with invalid batch/course/live-class relationship;
- teacher assigned to course but missing required batch assignment;
- inactive account still assigned to a live course/batch.

Exceptions are review prompts, not automatic corrections. Every repair must be confirmed and audited.

## 14. Navigation and page map

Recommended information architecture:

- **Operations Home** — priorities, pulse, recent changes.
- **Admissions** — applications, decisions, accepted-awaiting-payment.
- **Learners** — directory, enrolments, profile access and student support.
- **Courses & Teaching** — course catalogue, programme setup, teacher assignments, readiness.
- **Physical Academy** — batches, staff grants, roll approvals, recording lifecycle.
- **Finance** — manual payment review, reconciliation, ledger, payment settings, reports.
- **Communications** — notices, audience, schedule and delivery status.
- **Reports & Exports** — scoped operational reports and export jobs.
- **Audit & Security** — access reviews, audit explorer, security exceptions.
- **Support** — payment disputes, account issues, technical incidents and escalations.
- **Academy Settings** — public profile, operational defaults and approved configuration.

Use one shared shell and one global search. Keep role-specific navigation and data boundaries; do not create a single mega-page with every table.

## 15. Proposed service and data contracts

These are design contracts, not existing endpoints. Names are illustrative and must be reconciled with the actual schema before implementation.

| Operation | Contract | Guard and audit requirement |
|---|---|---|
| Application decision | `reviewApplication(applicationId, expectedVersion, decision, reason)` | Admin only; valid transition; reason for rejection/reversal; audit and notification after commit |
| Enrolment reconciliation | `getAdmissionCase(applicationId)` | Admin only; joins accepted application, fee snapshot, claims and enrolment; no implicit activation |
| Payment review | Existing guarded RPCs retained; wrapper returns authoritative state | Admin only; merchant verification is human-attested; atomic enrolment + audit |
| Finance ledger correction | New correction record linked to original, not silent overwrite | Narrow finance authority after approval; reason and audit |
| Course archive preview | `getCourseArchiveImpact(courseId)` | Admin only; counts active enrolments, pending claims, batches, upcoming classes and submissions |
| Course team replacement | Existing `replace_course_assignments` retained behind one UI workflow | Admin only; validate active roles; audit before/after team |
| Batch creation | `createOfflineBatch(courseId, cohort, name)` | Admin only; validate course/programme and active state; audit |
| Batch staff grant | `grantOfflineBatchStaff(batchId, staffId, reason, expiresAt)` | Admin only; active teacher/staff and course assignment; audit |
| Roster approval | Existing policy-compatible insert contract with student, roll, dates | Admin or explicitly assigned batch staff; physical proof/verification method; audit |
| Roster revocation | Explicit revoke with reason | Admin or assigned batch staff; immediate entitlement effect; audit |
| Recording publication | Existing guarded storage + row path | Admin or assigned batch staff; batch/course/live-class integrity; audit |
| Notice lifecycle | Draft/schedule/publish/version/archive operations | Admin only until audience capability is approved; audit |
| Export job | Scoped request → preview → generate → expire | Server-side permission, row/column limits, formula-safe CSV and export audit |
| Audit explorer | Paginated filtered query | Admin only; read-only append-only event source |
| Support case | Case create/assign/respond/escalate/close | Role-specific visibility; internal vs external notes; audit |

No new service-role client or client-side privileged key should be introduced. Any new RPC must validate `auth.uid()`, active profile, role/capability, target ownership/scope, state transition and search path. Avoid broad SECURITY DEFINER exposure; prefer invoker functions where possible.

## 16. Failure, privacy and mobile states

Every operational surface must specify and test:

- **Loading:** skeletons preserve page structure; show the scope/date being loaded.
- **Empty:** explicit “no pending items” only after a successful complete query.
- **Error:** show “could not verify” rather than zero; provide retry and preserve unrelated work.
- **Partial data:** label missing joins, truncated data and stale caches.
- **Conflict:** stale record/version, duplicate action, concurrent reviewer and changed permissions.
- **Offline/poor network:** read-only cached context only where safe; no optimistic success for payment, role, enrolment, roster or publication decisions.
- **Expired session:** save no sensitive form values to local storage; reauthenticate before final high-risk action.
- **Mobile:** no horizontal-scroll dependency for essential actions; tables become labelled cards; touch targets meet WCAG 2.2; sticky action bar must not cover content.
- **Accessibility:** keyboard-only operation, visible focus, semantic headings, labels, status announcements, contrast, screen-reader summaries and reduced-motion support.
- **Bilingual:** Bengali/English labels and numbers; preserve search across Bangla and Latin digits where relevant; do not localise IDs or transaction references.
- **Security:** role change, export, payment review, private proof, guardian contact, roster and recording access are tested with unauthorised users, not just hidden in the UI.

## 17. Measurable acceptance criteria

These are proposed release gates. They are not claims about current performance.

### Task efficiency
1. A trained admin can identify the oldest pending application, inspect its case and save a valid decision in **≤ 60 seconds median** on a representative 4G phone, excluding external identity verification.
2. A trained payment reviewer can open a claim, view all required evidence, record a decision and see the committed result in **≤ 90 seconds median**, excluding time spent in the external merchant dashboard.
3. A batch operator can locate a physical batch, verify an existing student, approve a roll with effective dates and confirm the entitlement state in **≤ 90 seconds median**.
4. Common tasks require no more than **3 navigation transitions** from Operations Home.

### Data correctness and completeness
5. All queue pages support stable pagination and expose exact totals or an explicit estimate; no silent hard-limit truncation.
6. Every displayed metric includes scope, time window and freshness.
7. A failed source query never renders as a verified zero count.
8. Finance reports reconcile exactly to source record IDs; pending claims are excluded from verified receipts; approved MFS receipts are not double-counted as manual income.
9. Export row count equals the previewed eligible row count, or the job explicitly reports partial/failure; no silent truncation.
10. CSV output is tested against spreadsheet formula injection.

### Security and audit
11. 100% of high-impact actions listed in Section 12.2 emit an immutable audit event with actor, target, timestamp, reason where required and outcome.
12. 100% of admin mutations are rejected server-side for student, teacher and staff actors unless a future explicit capability policy grants a narrow action.
13. Payment proof URLs expire within the configured short lifetime; unauthorised users cannot read proof objects.
14. Offline recording access is denied for wrong student, wrong course, wrong batch, revoked roster, not-yet-started entitlement, expired entitlement, unpublished recording and expired recording.
15. Role grant/revoke and export actions are audited and cannot be performed through public signup, user metadata or client-only checks.
16. Sensitive contact columns are absent from routine lists and present only in specifically authorised projections/exports.

### Usability, accessibility and resilience
17. Essential admin flows pass keyboard-only and screen-reader smoke tests.
18. WCAG 2.2 AA is the target for contrast, focus, labels, error identification and target size; critical failures block release.
19. At 360 px width, no essential action is hidden or requires a desktop-only table.
20. Under throttled 400 kbps / 500 ms latency, the operations home shows useful shell and scoped loading states; a failed request does not freeze unrelated modules.
21. On network loss during a high-risk submission, the interface shows unknown/failed status and supports safe status refresh; it never assumes success.
22. Bengali and English content fit without clipping at supported text scaling.

### Operational quality
23. Payment decision, application transition, role change, roster approval/revocation, recording publication and notice publication have tested conflict/idempotency behavior.
24. Access review identifies stale staff grants and inactive accounts with current batch/course scope.
25. Each report and export is reproducible from source filters and has a documented owner.

## 18. Verification and test plan before implementation release

### Unit and contract tests
- Application state transition matrix, duplicate/stale update, rejection reason, accepted-not-enrolled separation.
- Payment approval/rejection atomicity, duplicate transaction, fee snapshot integrity, external verification attestation, failed RPC and concurrent review.
- Finance classification and no double count across approved payment and manual ledger.
- Course archive impact and paid-access preservation.
- Role grant/revoke guard and audit event.
- Offline roster duplicate roll, date boundary, transfer, revoke and batch scope.
- Recording path ownership, MIME/signature, batch/course/live-class relation, publication and expiry.
- Notice lifecycle and audience boundaries.
- Export pagination, row count, PII columns, CSV injection and private caching.
- Audit event append-only behavior and metadata minimisation.

### RLS/security tests
Run against JMT Test using separate student, teacher, staff and admin sessions:
- Attempt each route and server action as each role.
- Query private payment settings and payment proofs directly.
- Attempt to review/approve payment as teacher/staff/student.
- Attempt to grant admin role, alter another user's profile or self-promote.
- Attempt batch/roster/recording access across unrelated batches.
- Attempt expired/revoked offline recording entitlement.
- Attempt to read another student's guardian contact and payment history.
- Attempt export with no session, student session, teacher session and staff session.
- Verify server-side denial even when a client manually submits a forged form/request.

### Human/UI verification
- Desktop 1280 px, tablet 768 px, Android 360–430 px.
- Keyboard-only and screen reader smoke test.
- Bangla and English text; enlarged text; high contrast; reduced motion.
- Slow 3G/4G, offline, stale session, expired signed proof URL and failed server action.
- Long lists beyond 100, 150, 1,000 and 10,000 rows.
- Simultaneous reviewers and stale tabs.
- Verify actual browser-visible behavior; build success alone is not UI acceptance.

### Release evidence
Each release candidate must attach exact commit SHA, migration set, RLS diff, automated workflow results, browser/mobile evidence, security test matrix, rollback plan and explicit approval. A successful docs commit or build is not a production release.

## 19. Benchmark research and trade-offs

### Canvas LMS / Instructure
Official Canvas documentation describes account-level and course-level roles/permissions, differentiated account administration, SIS import/manage/read permissions, and separate sub-account constraints. This supports capability-level access rather than a single undifferentiated administrator. Canvas documentation also notes that some permission changes may take time to propagate, a reminder that JMT must display effective access and avoid promising immediate access unless the server confirms it.

Useful patterns:
- distinct account/course scopes;
- explicit permission catalogue;
- controlled SIS imports with role constraints;
- account-level administration separated from course roles.

Trade-offs:
- permission matrices can become complex and difficult to understand;
- some admin functions have separate mobile limitations;
- sub-account scope can create confusing “why can/can't I see this?” support cases.

JMT adaptation: keep the current simple admin-only authority until real delegated roles are justified; introduce task-specific capabilities only with scope preview, effective-access explanation and automated policy tests.

Sources:
- https://developerdocs.instructure.com/services/canvas/permissions/file.permissions
- https://community.instructure.com/en/instructure/kb/articles/662773-what-are-sis-imports
- https://community.instructure.com/en/instructure/kb/articles/662729-what-is-the-admin-role
- https://community.instructure.com/en/instructure/kb/articles/387078-canvas-account-role-permissions

### PowerSchool SIS
Official PowerSchool guidance describes custom user access roles, security groups, field-level security and export/edit controls. Field-level security distinguishes full access, view-only and no access for sensitive fields. This is relevant to JMT's current risk of showing excessive profile data to staff and to the difference between a route-level permission and a field-level permission.

Useful patterns:
- role plus scoped security group;
- explicit field-level data protection;
- separate export/edit permissions;
- access review and role lifecycle.

Trade-offs:
- a powerful matrix can be hard to administer and additive role grants can create unexpected effective permissions;
- more configuration increases setup and training burden.

JMT adaptation: define a small, auditable capability set; display effective scope; use server-side field projections and explicit export permissions. Do not expose a complex matrix before the academy's actual job roles are agreed.

Sources:
- https://ps.powerschool-docs.com/pssis-admin/latest/user-access-roles
- https://ps.powerschool-docs.com/pssis-admin/latest/field-level-security
- https://ps.powerschool-docs.com/pssis-admin/latest/admin-access-and-roles

### Moodle
Official Moodle documentation describes course/site-level logs, filters by group, learner, date, activity, action and level, and downloadable log formats. It also provides activity reports and complete reports for course participation. This is a strong reference for audit explorer filters and explainable activity context.

Useful patterns:
- site-level and course-level event views;
- filterable activity logs;
- teaching vs participation event levels;
- report download.

Trade-offs:
- broad configuration and nested navigation can make common tasks harder to discover;
- activity logs are not equivalent to a complete financial or access-control audit trail.

JMT adaptation: put common operational queues first, keep advanced audit filters in a dedicated workspace, and separate academic activity events from high-impact admin/security events.

Sources:
- https://docs.moodle.org/501/en/Logs
- https://docs.moodle.org/405/en/course/report/log/index
- https://docs.moodle.org/405/en/course/report/outline/index

### Community feedback: directional, not representative

Anecdotal public discussions mention cumbersome navigation, excessive clicks, crowded tables, confusing permissions, difficult data cleanup, slow mobile behavior and admin configuration complexity in established LMS/SIS products. These posts are self-selected and cannot establish prevalence or comparative product quality. They are useful as usability hypotheses to test, not as evidence that every customer has these problems.

Examples:
- Moodle users describe extra navigation steps, dense grade views and unintuitive settings: https://www.reddit.com/r/moodle/comments/1chzp40/ and https://www.reddit.com/r/moodle/comments/1l220cg/
- A PowerSchool administrator discussion describes inconsistent role/access practices and difficulty identifying who should have access: https://www.reddit.com/r/k12sysadmin/comments/1itikdo
- Canvas admin users discuss tension between necessary restrictions and the need for qualified staff to complete assigned work: https://www.reddit.com/r/instructionaldesign/comments/tnsxjr

### Bangladesh MFS
The official bKash merchant page describes merchant account services including transaction history. JMT's existing manual workflow must still be treated as human verification until a contracted API and trusted server-side integration are actually present. Do not infer merchant API access from a public merchant page.

Source: https://www.bkash.com/en/business/merchant

## 20. Owner decisions required before implementation

The design can proceed without blocking on these decisions, but implementation must not invent answers:

1. Which staff roles (if any) may receive narrowly scoped admissions, finance, communications or physical-batch capabilities?
2. Should any role promotion require a second approver? Admin promotion must remain owner-controlled.
3. Who is authorised to verify bKash/Nagad/Rocket merchant transactions, and what is the documented substitute when the merchant portal is unavailable?
4. What is the official process/evidence for validating a physical roll number and student-to-batch membership?
5. What are the physical batch naming, cohort, timetable, location and capacity conventions?
6. What is the retention period for student, guardian, payment, proof-image, audit and support records?
7. Who may export student register and guardian contact information, for what purposes and with what approval?
8. What are the official application decision SLA, payment review SLA and dispute escalation owner?
9. Should notices support public, all-student, programme, course, batch, staff and guardian audiences? Guardian audience is blocked until parent identity/consent is designed.
10. Which reports are required for academy operations and which financial figures are considered authoritative?
11. Is a separate finance approver/checker required for refunds, manual ledger corrections and payment reversals?
12. Which MFA/re-authentication controls are available in the current auth setup and required for sensitive actions?

## 21. Known risks and implementation dependencies

- **High — role lifecycle ambiguity:** trusted provisioning guidance and in-app role update are inconsistent. Resolve with one approved lifecycle and audited path.
- **High — PII exposure:** assigned staff can access selected student profiles and the current student-management page requests guardian and sensitive profile fields. Introduce task-specific projections and verify RLS/column boundaries.
- **High — finance completeness:** dashboard/finance page fixed caps can hide older items; exports and on-screen reports have different completeness behavior.
- **High — payment verification:** manual merchant verification is human-dependent; no automatic MFS gateway exists.
- **High — physical batch UX absent:** DB schema/policies exist, but no dedicated admin operations interface was found.
- **High — audit completeness:** some critical paths have audit triggers, but the inspected profile trigger set did not show role-change audit. Audit coverage needs an explicit event matrix and tests.
- **Medium — duplicated course assignment UX:** dashboard add-only assignment and Course Studio replacement workflow need consolidation.
- **Medium — notice lifecycle incomplete:** draft/publish creation exists, but edit/schedule/expiry/audience lifecycle is not present in the audited UI.
- **Medium — report limits:** hard-coded query caps can undercount or omit records.
- **Medium — production parity:** all RLS/function observations in this spec are from JMT Test; production state must be separately inspected and approved before any production work.
- **Medium — stale feature PR base:** the documentation PR and older feature PRs have separate bases and do not prove current main contains their changes.

## 22. Implementation sequence proposal (after owner approval)

1. Resolve role lifecycle, PII projection and audit event requirements before adding admin capabilities.
2. Replace the dashboard stack with Operations Home and complete pagination/error/freshness semantics for existing queues.
3. Consolidate admissions pipeline and accepted-awaiting-payment reconciliation.
4. Harden finance review UI around existing guarded RPCs; do not introduce gateway automation.
5. Add Physical Batches workspace on top of existing DB contracts without broadening access.
6. Add audit explorer and export purpose/column controls.
7. Complete notice lifecycle and support escalation after audience/retention decisions.
8. Add report catalogue and reconciliation exceptions.
9. Run full role/RLS, finance integrity, offline entitlement, privacy, accessibility and mobile QA.
10. Release only through an approved PR, exact-head CI, QA deployment, human UI verification and owner release gate.

## 23. Scope exclusions and release gate

This specification does **not**:
- change application code, schema, RLS, RPCs, roles, data, storage or payment configuration;
- activate bKash, Nagad or Rocket API/gateway processing;
- create, approve or revoke any physical batch, roll number or recording entitlement;
- define a final delegated admin role matrix;
- authorise student/guardian data exports in production;
- merge PRs, deploy or release;
- claim that the proposed acceptance metrics have been achieved.

**Implementation remains blocked until the owner accepts the role lifecycle, data-access boundaries, finance controls and physical roll-verification process.** A design review can refine the visual and workflow proposal without granting any of those permissions.
