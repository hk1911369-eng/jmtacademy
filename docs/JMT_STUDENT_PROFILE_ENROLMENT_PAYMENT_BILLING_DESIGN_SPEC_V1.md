# JMT Student Profile, Enrolment, Payment Status & Billing — Design Specification V1

**Date:** 29 November 2026 (Asia/Dhaka)  
**Scope:** Student-facing identity/profile, course application/enrolment, fee presentation, manual payment submission, payment status/history/receipt, and the corresponding admin/operations review experience.  
**Baseline:** canonical GitHub `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`; documentation branch at `2c431739cc6c8de631dfa3c3de78353a41915dc4`; Supabase test project `cullxqklmbdiosibgois` (read-only inspection). The legacy Supabase project `jpoxrxjixkcgjqvyyznw` was not queried or changed.  
**Status:** design-only. No application code, schema, payment settings, real-money transaction, production resource or deployment changed.

## 1. Executive decision

JMT needs a **Student Account & Fees workspace**, not one giant profile form with payment widgets appended beneath the Learning OS dashboard.

The student should be able to answer five questions immediately:

1. Who am I in JMT's records, and which details can I safely change?
2. Which course and learning format did I apply for, and what is its admission status?
3. What exactly do I owe, for which billing period, and how was that amount calculated?
4. Has JMT received and reviewed my payment claim, and what happens next?
5. Where is my verified receipt and how do I resolve a disputed or delayed payment?

The operating principle is **financial clarity without pretending to have automated settlement**. The current bKash, Nagad and Rocket process is manual wallet payment plus a student-submitted reference and proof, followed by an administrator independently checking the merchant ledger. A transaction ID, screenshot, or database row does not prove that JMT received funds. The student must never be told that payment is complete or course access is active until the authoritative approval transaction has committed.

The experience should separate:
- identity and contact data;
- course application and admission decision;
- enrolment and learning-format entitlement;
- fee schedule and period-by-period balance;
- payment claim and review;
- official receipt;
- support/dispute.

The existing code has useful security foundations, but the student journey is fragmented and the profile form collects more personal data than is clearly needed. The design must reduce both friction and data exposure.

No programming should begin until the design is reviewed, the provisional visual system is critically redesigned, and the owner explicitly approves implementation.

## 2. Current source and environment audit

### 2.1 Files inspected on canonical main

- `app/student/page.tsx`
- `app/apply/page.tsx`
- `app/actions/student-management.ts`
- `app/actions/course-application.ts`
- `app/actions/payments.ts`
- `app/api/payments/create/route.ts`
- `app/student/receipt/[id]/page.tsx`
- `app/admin/applications/page.tsx`
- `app/admin/page.tsx`
- `app/students/manage/page.tsx`
- `components/payment-review-form.tsx`
- `MANUAL_PAYMENT_VERIFICATION.md`
- payment and enrolment migrations `0002`, `0004`, `0006`, `0016`, `0018`, `0019`, `0030`, `0032`, `0034`, `0036`, `0040`, `0041`, `0042`, `0044`, and profile restriction migration `20261108184125_restrict_profile_update_columns.sql`.
- tests `payment-proof.test.mjs`, `payment-proof-ownership.test.mjs`, `payment-proof-complete.test.mjs`, `payment-visibility-quiz-access.test.mjs`, and `student-payment-instructions.test.mjs`.

### 2.2 Current student experience

The student route `/student` currently combines:
- Learning OS dashboard and recommendations;
- a complete profile edit form;
- announcements and teacher feedback;
- course catalogue and application status;
- admission and monthly payment forms;
- attendance;
- payment history.

The page loads profile, courses, enrolments, the latest 30 payment submissions, payment instructions, applications, attendance and Learning OS data in parallel. The result is a long, multi-purpose page, not a focused account or fee journey.

The profile form includes full name, student phone, guardian name/phone, college, location, date of birth, gender, blood group, emergency contact and profile photo. Student code, admission date and account identity are described as permanent. The update action validates Bangladesh mobile formats and field lengths, uploads a 3 MB image to the student avatar bucket and updates only the signed-in user's profile. A database column-level grant migration restricts self-service updates to an allowlist and the student code/admission date/active flag are not part of that allowlist.

The student ID is visible near the top of the dashboard and is intended to be recoverable by the office using the student's or guardian's phone number. The profile does not have its own dedicated route or progressive completion workflow.

### 2.3 Current application and enrolment flow

- `/apply` requires authentication and a published, open course and a selected delivery mode.
- Application captures student name/mobile, guardian name/mobile, college, location and optional note. Several fields are copied from the current profile but remain separately stored on the application.
- A unique partial index prevents more than one open application for the same student/course/format.
- Application states are `submitted`, `reviewing`, `accepted`, `rejected`.
- Only admins review applications in `/admin/applications`; the current list is capped at 150 rows with no visible pagination/search/filter in the inspected page.
- Accepting an application does not activate enrolment. It tells the student to complete the admission payment.
- An accepted application is tied to one delivery mode: `live_recorded`, `recorded_only` or `offline`.
- Active enrolment records store course, status, delivery mode, admission-paid flag, start time, paid-through date, monthly fee and admission fee snapshots.
- Offline students are physical academy attendees, not simply learners with weak internet. Any free missed-class recording entitlement remains a separately authorised offline-roster rule, not a generic consequence of selecting a slow network or a payment status.

### 2.4 Current manual payment submission

The current student form:
- displays a configured bKash/Nagad/Rocket receiving number only to authenticated students through the role-checked `get_enabled_payment_instructions()` RPC;
- accepts provider, transaction ID, sender mobile and a required JPG/PNG/WebP screenshot (maximum 3 MB);
- displays the server-calculated amount from the selected course/format;
- sends the claim as `pending_review`;
- does not grant access until admin approval.

The server action re-reads the authoritative course, payment settings, application/enrolment and delivery-mode prices. It validates the submitted file's MIME and byte signature, uses a generated storage path, uploads to the private `payment-proofs` bucket, and inserts the claim. If insertion fails after upload, it attempts to remove the unreferenced object. The database also validates that the object exists, belongs to the student, has an allowed image MIME type and respects the 3 MB limit.

Payment claim fields include amount, billing period, payment kind, provider, transaction ID, sender phone, status, review note, reviewer/time, delivery mode, fee snapshots and proof path. New format-aware claims store the fee snapshots. Transaction IDs are normalized to uppercase and are unique per provider.

The current UI treats initial payment as admission fee plus the first month's tuition; later claims are monthly. The billing period is the current Bangladesh month, and the database rejects a new claim for another period. The current flow does not offer student-selected multi-month prepayment, partial payments or instalment plans.

### 2.5 Payment review, access and receipt

- Admin dashboard shows up to 100 pending submissions, with no pagination or review queue filters in the inspected page.
- Admin sees student/course, transaction ID, learning format, fee snapshot, billing month, sender number, amount and a short-lived signed proof URL (10 minutes).
- The review form requires an admin confirmation that the transaction was independently checked in the merchant account; rejection requires a reason.
- Approval/rejection occurs through role-checked database RPCs. Approval locks the claim and activates/extends the enrolment atomically, writes an audit event and records reviewer/time. Rejection records a reason and audit event.
- Teachers/staff do not receive financial payment submission access; the admin-only payment calendar RPC enforces the admin role.
- Students can read their own payment claims and their own proof objects. The private proof bucket is not public.
- The receipt route is accessible only for approved submissions by the student or admin. It labels the amount as received, includes payment method, transaction ID, student ID, course, learning format, payment type and billing period, and explicitly says it is not a bank/mobile-wallet statement.
- Student history is limited to the latest 30 submissions. It displays raw status values, date, rejection note, proof presence and approved receipt link; it does not offer pagination or a rich status timeline.
- The student UI suppresses a duplicate payment form for a pending claim for the current billing period. A rejected claim is no longer pending, so the payment form can reappear; the student needs a clearer explanation before resubmitting.
- The payment review queue is a human verification workflow, not an automated payment gateway.

### 2.6 Explicit no-gateway finding

`app/api/payments/create/route.ts` returns HTTP 410 with the message that online checkout is not enabled. It is intentionally a disabled placeholder, not a checkout integration.

The test Supabase schema contains `payment_orders` and `payment_events` tables with provider-payment IDs, transaction IDs, checkout URL, idempotency key and event metadata, but both were empty at inspection and no active checkout/webhook path was found in the inspected application. These tables are scaffolding only; they are not proof of an operational bKash/Nagad/Rocket gateway.

Never describe current JMT payments as automatic, real-time, webhook-verified or gateway-integrated.

### 2.7 Verified test Supabase inspection

Connected Supabase projects were listed. The active project named **JMT Test** (`cullxqklmbdiosibgois`, region ap-south-1) was healthy. The legacy project `jpoxrxjixkcgjqvyyznw` was not queried. Read-only inspection of JMT Test confirmed:
- profile, enrolment, application, manual-payment, private-payment-settings, payment-order, payment-event and offline-roster tables have RLS enabled;
- profiles are row-scoped to self/admin/assigned staff;
- students read their own applications, enrolments and payment claims;
- payment receiving settings are admin-managed and the student RPC exposes only enabled provider instructions;
- payment calendar access is admin-only;
- payment order reads are student-own/admin; payment event reads are admin-only;
- payment proof Storage is private and ownership-scoped by the migration chain;
- the test database migration history includes offline recording entitlements through 26 November 2026;
- `payment_orders` and `payment_events` each had zero rows at the time of schema inspection. No payment row, profile content, phone number, proof image or private wallet number was queried.

Supabase security advisor findings on the test project included generic warnings about SECURITY DEFINER RPCs executable by authenticated users (including payment RPCs), a public SECURITY DEFINER course-teacher lookup and disabled leaked-password protection. The payment RPCs inspected internally check the actor's role, but these warnings still require a dedicated security review and must not be dismissed merely because RLS exists. Performance advisor findings included unused indexes and multiple permissive RLS policies; these are broader platform observations, not proof of a payment data breach.

### 2.8 Important repository/database drift and fee-snapshot dependency

The test database migration history contains a payment approval guard migration at version `20261109150000` (`guard_payment_approval_period_and_fees`) which has no matching source file in the inspected canonical main tree. The live function definition on JMT Test checks the payment snapshot against current course catalogue pricing for an initial payment (including the current admission fee). This means a valid claim can be blocked if the academy changes the course price while the claim is pending review.

PR #61, **“Honor fee snapshots when reviewing pending payments”**, proposes an additive guard that instead validates the submitted amount against the immutable fee snapshot and, for monthly payments, the active enrolment's recorded fee. It preserves course availability, accepted application, delivery-mode and future-period checks. At the time of this audit:
- PR #61 was open, draft and unmerged;
- GitHub reported `mergeable=true` on the latest read;
- head: `3581d5268bffb31380bb048b56d05e1389b7ab4a`;
- base: `main`, with recorded base SHA `141d49343d80452c0871cec77fbc02367346e847`, older than current main `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`;
- no PR comments were returned;
- the three recorded workflows on that exact PR head (CI, LMS quality checks, Quality checks) were completed successfully.

This is a real payment correctness dependency. Do not merge or deploy PR #61 automatically. First reconcile its migration against current main, inspect whether it remains correct with current schema and test data, rebase/re-run the complete suite, and obtain the required approval. Until resolved, the student-facing fee quote and admin review process must preserve the accepted fee snapshot and make any price changes prospective, not retroactive.

### 2.9 Additional implementation risks found

1. **Admin due amount hard-coded:** `app/students/manage/page.tsx` renders due-month totals and month-row amounts using `৳700` rather than the enrolment's recorded `monthly_fee_bdt`. This is wrong for different courses and delivery modes. Replace only after the design and migration/release review; the new experience must never infer fees from a global constant.
2. **Profile privacy overexposure:** `/students/manage` queries and displays date of birth, gender, blood group and emergency contact in the same student record card for admin, teacher and staff. The profile row policy allows assigned staff to read the student's profile row, and column-level grants in the test project allow authenticated SELECT on these fields. The product should minimize the staff projection and reserve sensitive personal fields for roles with a clear need. This is a design/security finding requiring explicit policy verification before implementation.
3. **Profile over-collection:** blood group and date of birth are collected without a clear purpose or consent explanation in the current form. Keep optional emergency/safeguarding fields only where a documented operational need exists; never make blood group or gender a condition of course access.
4. **Application snapshot drift:** application form values are copied from profile fields and stored on the application. The product needs to make clear whether a later profile edit changes a submitted application (recommendation: no; application is an immutable review snapshot, with a correction request path).
5. **Fee transparency gap:** the application page displays the monthly delivery-mode price but not the admission fee; the combined admission + first-month amount appears only after acceptance. Show the complete expected initial total before the student submits an application, clearly itemised and dated, while preserving a server-calculated final quote.
6. **Rejected payment recovery:** rejection note is visible in payment history but there is no clear guided correction flow, no structured reason taxonomy, and no “contact office / request review” path. A student may submit a new claim immediately without understanding whether the wallet transaction was actually reversed or simply not matched.
7. **Payment history cap:** the latest 30 rows are shown without pagination or an export/statement option.
8. **Application and payment queues:** admin pages cap applications at 150 and pending payments at 100 without visible pagination, saved filters or queue-age/service-level cues.
9. **Proof security:** the current implementation validates MIME/signature, ownership and size and uses private storage. OWASP additionally recommends safe content processing (for images, decode/re-encode to remove metadata), malware/sandbox checks where available, generated filenames and storage outside public webroot. Do not weaken existing controls; evaluate re-encoding and metadata stripping as an additive improvement.
10. **No student-visible payment SLA:** the UI says admin verification will happen but gives no expected review window, last update or escalation route.
11. **Billing calendar semantics:** current month only, no clear overdue/arrears schedule, no adjustment/waiver ledger or dispute lifecycle. Do not invent a “late fee” or penalty without an approved policy.
12. **Manual receipt meaning:** the receipt confirms JMT admin approval of a payment reference. It is not an MFS provider-issued receipt, bank statement or proof of provider-side settlement beyond the merchant ledger check.

## 3. Benchmark research and lessons

### bKash — official merchant payment confirmation
bKash's official Personal Retail Account page documents a Merchant Payment flow and sender/receiver SMS content containing merchant, amount, reference and transaction ID. The JMT review process should use the provider's official merchant records as the source of truth, matching transaction ID, amount, recipient and time—not accept a screenshot or student-entered ID as proof. This bKash page is a provider-specific example, not a complete merchant API specification.  
Source: https://www.bkash.com/en/page/personal-retail-account

### Dutch-Bangla Bank Rocket — merchant receipt and sender confirmation
DBBL's official Rocket merchant-payment description says the merchant initiates the transaction, issues a receipt and the customer receives an SMS/IVR confirmation; the user is told to check sender number and amount. JMT should show a clear “verify recipient and amount before confirming” checklist before students leave the dashboard to pay.  
Source: https://www.dutchbanglabank.com/rocket/merchant-payment.html

### Stripe — customer profile, invoices and payment history
Stripe's customer record groups contact details, purchase history, subscriptions, payments and invoices. Its customer portal exposes invoices and payment history. JMT should adopt the coherent ledger and chronological history pattern, not Stripe's subscription/checkout assumptions or paid infrastructure. Stripe is a UX reference only; it is not the current JMT provider or a recommendation to purchase it.  
Sources: https://support.stripe.com/questions/manage-a-customer-s-information-and-payments?locale=en-GB and https://support.stripe.com/questions/billing-customer-portal?locale=en-GB

### GOV.UK Design System — file upload and errors
GOV.UK recommends asking for uploads only when critical, providing precise file type/size/empty/upload-failure messages, and allowing safe reuse where appropriate. JMT should show a preview, selected file name, upload progress, replace/remove control and field-level error; the proof should not be re-used across different transactions because it is transaction-specific.  
Source: https://design-system.service.gov.uk/components/file-upload/

### OWASP — secure upload
OWASP recommends allowlisted extensions, validating actual file type (not trusting browser MIME), generated filenames, size limits, authorization, storage outside public webroot, malware scanning where available, and image decode/re-encode to remove metadata. JMT already implements several of these foundations but not all content sanitisation steps.  
Source: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html

### W3C WCAG 2.2 — forms and financial error prevention
WCAG requires clear labels/instructions, textual error identification, actionable error suggestions where safe and error prevention for financial/legal/data submissions. JMT should show the exact course, delivery mode, period, amount and payment recipient in a final confirmation summary before the student submits a claim.  
Sources: https://www.w3.org/TR/WCAG22/ and https://www.w3.org/WAI/WCAG22/Understanding/error-identification

### Independent user complaints — manual payment ambiguity
A recent Reddit report in r/Dhaka describes a dispute where a customer believed a bKash merchant payment succeeded but the merchant and bank disagreed about whether funds were received. This is one anecdotal report, not a prevalence estimate. It illustrates why JMT must preserve the provider-side transaction reference, merchant-ledger verification result, reviewer and timestamps, and a visible dispute path; screenshots alone cannot resolve a payment dispute.  
Source: https://www.reddit.com/r/Dhaka/comments/1wwmpm2/seeking_advice_stuck_in_a_payment_loophole/

### JMT conclusion
- Keep the payment journey local, explicit and auditable; don't simulate a gateway.
- Give students a clear fee quote before they commit to applying.
- Use an immutable, dated fee snapshot for every claim and enrolment.
- Show the whole billing ledger, not only the latest 30 payment rows.
- Make “submitted,” “under review,” “approved,” “rejected” and “access active” distinct states.
- Show the human review expectation and escalation path.
- Protect student identity and financial proof more strictly than ordinary course metadata.
- Make payment status understandable in Bangla and English.

## 4. Proposed student information architecture

Split the current long `/student` route into clear destinations while preserving the existing Learning OS as the home:

1. **Today / Learning OS** — classes, lessons, study tasks and next learning action. Do not overload this surface with a complete payment ledger.
2. **My Profile** — identity, contact, guardian contact, education context, avatar, privacy controls and profile completeness.
3. **My Courses** — applications, admission decisions, enrolled courses, delivery mode, cohort/batch and learning entitlements.
4. **Fees & Payments** — fee schedule, due periods, claims, review status, payment instructions, proof upload, receipts and disputes.
5. **Support** — application correction, payment dispute, profile correction and office contact.

Use one account menu/summary for the permanent Student ID and account security. Each course has its own admission/enrolment/payment context; a student may have multiple courses and different delivery modes.

The admin workspace should separate:
- Application review queue;
- Pending manual payment verification queue;
- Student identity and enrolment record;
- Course fee configuration and immutable fee snapshots;
- Reconciliation/audit ledger;
- Student support/dispute queue.

Do not give teachers access to financial queues or private payment proofs.

## 5. Student profile design

### 5.1 Profile sections and data classification

**Core identity**
- Full legal/preferred display name (with clear distinction if the academy needs the legal name for records);
- permanent Student ID (read-only);
- account email (managed through the authenticated account-security flow, not a plain profile text field);
- primary student mobile (verified/change-request flow);
- account state and admission date (read-only to student).

**Guardian / emergency contact**
- guardian name and mobile, with relationship field proposed;
- student emergency contact only if different from guardian;
- purpose text: “Used by the academy for essential admission, safety and attendance communication.”
- separate contact consent/preference; do not silently enroll guardian in a separate portal or expose student study/grade details.

**Education context**
- current college/institution;
- HSC cohort/intake and academic year, preferably selected from academy-controlled values rather than free text;
- course/batch membership is sourced from enrolment, not typed into profile;
- location should be optional and coarse (area/district) unless a documented offline logistics need requires more.

**Optional sensitive fields**
- Date of birth, gender and blood group are not required to access learning. Collect only if a defined legal/safeguarding/operational purpose exists, explain the purpose and who can see it, and make optional fields genuinely optional.
- Blood group is not a substitute for emergency medical assessment and should not be shown to general teaching staff.
- Do not collect national ID, birth registration number, full home address or unrelated family information without a documented legal need and owner approval.

**Profile photo**
- Optional; show image preview, crop/replace/remove and clear upload status.
- Keep private or use a deliberately public-safe avatar policy. Do not place a signed private image URL into analytics, logs or a public page.
- Reuse the current private avatar bucket only after verifying its Storage policies and image sanitisation.

### 5.2 Edit and verification states

- Saved and verified;
- saved but phone not verified;
- change requested / pending staff verification;
- rejected correction with reason;
- upload in progress / failed;
- profile incomplete (only for fields genuinely required for a specific action).

Changing a phone number should require a verification flow before it becomes the primary recovery/contact number. Until that exists, treat it as a change request rather than silently overwriting the only recovery number. Student ID, admission date, role and account active state remain immutable to student self-service.

### 5.3 Privacy and staff visibility

Create role-specific projections, not one broad profile row:
- Student: own full profile and own private documents.
- Admin: full minimum-necessary record and sensitive fields only when required for administration.
- Assigned teacher: display name, Student ID, relevant course/batch, attendance and learning evidence required to teach; no guardian phone, date of birth, gender, blood group, emergency contact, financial submissions or proof images by default.
- Assigned offline staff: student name/ID, approved roll, batch and contact information only when needed for physical class operations; no unrelated sensitive fields.
- Guardian: no account access by default. If a guardian portal is later approved, require explicit student/guardian relationship verification, student consent/age policy, role-specific data scope, revocation and access audit.

Do not assume row-level RLS alone provides column privacy. The current assigned-staff profile row policy exposes the row, and the inspected student-management page selects and displays several sensitive fields. The implementation should use safe views/RPCs or carefully scoped column privileges and prove the result with role tests.

## 6. Application, enrolment and learning-format journey

### 6.1 Course application quote

Before the application form, show:
- course title, subject/programme, HSC cohort/intake where relevant;
- selected delivery mode with a plain-language description;
- monthly fee for that mode;
- one-time admission fee;
- initial amount due = admission fee + first month;
- when the first month begins/ends using Bangladesh billing rules;
- what the mode includes and excludes;
- whether the course is accepting applications;
- whether fees are refundable/transferable only if an approved policy exists.

The quote must be server-calculated from current course configuration and displayed with an “as of” timestamp. The student should explicitly acknowledge the selected format and fee summary. Do not silently switch a student's delivery mode or reprice an already accepted application.

### 6.2 Application timeline

Student sees a clear timeline:
- Draft (local, not submitted);
- Submitted;
- Under review;
- Accepted / rejected;
- Correction requested;
- Admission payment pending;
- Payment under review;
- Enrolment active;
- Course access paused/expired (reason shown);
- Withdrawn/cancelled (if an approved policy supports it).

Each transition shows date/time in Asia/Dhaka, responsible role (academy/team, not private staff details), explanation and next action. A profile edit must not rewrite the original application snapshot. If the student spots a mistake after submission, use a correction request and preserve both old/new values with an audit trail.

### 6.3 Enrolment card

For each course show:
- course and programme/cohort;
- delivery mode;
- application state;
- enrolment state;
- admission fee paid/not paid;
- monthly fee snapshot;
- paid-through date;
- next billing period and due date;
- learning access state and reason;
- physical offline batch/roll approval status if applicable.

A course can be “enrolled” but not currently entitled to paid lessons. Keep those states distinct. Schedule/deadline metadata visibility should not automatically disappear just because content entitlement expires. The access policy remains server-enforced.

### 6.4 Offline student entitlement

Offline is a physical classroom mode. The student-facing card should show:
- approved physical batch and roll number;
- approved-by staff/admin and effective period;
- offline attendance state;
- recordings entitlement only when the student is on the authorised offline roster for the correct course/batch and entitlement period.

The design must never treat “offline mode” as a browser connectivity setting. Free missed-class recordings remain restricted to approved offline students and are not a general free subscription tier.

## 7. Fees, billing and payment status

### 7.1 Billing ledger

Create a chronological ledger grouped by course:
- admission fee (one-time);
- first month (included in initial payment);
- each subsequent monthly period;
- approved payment and receipt reference;
- pending claim;
- rejected claim and correction/dispute state;
- manual adjustment/waiver/credit only if the owner approves and a separately audited ledger entry exists.

Each fee line carries:
- course and delivery-mode snapshot;
- period start/end (Asia/Dhaka);
- fee amount and currency (BDT);
- fee configuration version or snapshot ID;
- status and status timestamp;
- related payment claim/receipt;
- source and actor for any adjustment.

Do not compute historic debt from today's catalogue price. Do not hard-code ৳700 or another global fee. Use the enrolment/payment snapshot and the actual course billing policy.

### 7.2 Student-visible states

- **Not yet due:** future period, no payment action needed.
- **Due:** period requires payment; show exact amount and due date.
- **Payment submitted:** claim received by JMT; not yet verified.
- **Under review:** admin is checking merchant records.
- **Approved:** JMT verified and recorded the payment; access state updates atomically.
- **Rejected — correction needed:** claim did not match the expected payment record; show a clear reason and safe next action.
- **Disputed:** student requested re-check; no automatic access grant.
- **Overdue:** the approved due date has passed and no approved payment covers the period. Do not invent late fees or penalties.
- **Access paused:** show exactly which entitlement is paused; do not imply the account itself is disabled.
- **Waived/credited/refunded:** only if future approved ledger workflows implement those states; never fabricate them from an admin note.

A pending or rejected claim never counts as paid. A screenshot upload is not a successful payment. “Payment submitted” must not be styled or worded like “Payment received.”

### 7.3 Fee quote and price changes

- Course catalogue price changes apply prospectively.
- Once an application is accepted and an initial payment quote is shown, preserve that accepted quote for a defined validity window. The owner must set that window and expiry behavior.
- Once a payment claim is submitted, its fee snapshot is immutable.
- Admin review validates against the snapshot the student accepted/submitted, not a later catalogue price.
- Monthly fee changes require an explicit notice and effective period; the active enrolment snapshot determines the fee for already-issued periods.
- A student must see any changed future fee before that period becomes due.
- Do not silently change an existing student's delivery mode or monthly fee when an admin edits the course catalogue.

This depends on resolving PR #61 and reconciling test database migration drift before payment changes are implemented.

### 7.4 Bangladesh billing semantics

- Use `Asia/Dhaka` as the default billing time zone.
- Store instants in UTC and date-only billing periods as dates; do not let UTC conversion shift a month boundary.
- Use a single canonical billing period per payment claim and display its exact month label and date range.
- The current system accepts only current-month payment claims. Multi-month prepayment, partial payment, instalments, prorating, late fees, grace periods and refunds are out of scope until owner policy is explicit.
- Do not infer HSC cohort from current year alone. Preserve the recorded project mapping: HSC 2027 = 2025–26 XI intake; HSC 2028 = 2026–27 XI intake.

## 8. Manual payment journey

### 8.1 Before paying

The student sees a final review card:
- exact course and learning mode;
- billing period;
- admission fee and monthly fee breakdown (initial payment);
- total amount to send;
- provider and currently enabled receiving number;
- account type/merchant name if verified and configured;
- step-by-step provider-specific payment instructions from approved source material;
- warning to verify the recipient and amount before confirming in the wallet;
- “Never share PIN, OTP or wallet password” warning.

The app must not copy or publish private receiving numbers to public pages, analytics, screenshots or unauthenticated API responses. Keep the current student-role RPC boundary.

### 8.2 Submission fields

Keep only fields needed to reconcile the merchant record:
- provider;
- transaction ID;
- sender mobile (mask in student history/admin list; full value only for authorised reconciliation where necessary);
- payment date/time if provider record requires it;
- proof screenshot, optional only if the admin workflow can reliably verify without it. The current implementation requires it; any decision to make it optional needs an explicit policy and test plan.

Before submit, show the immutable amount/period snapshot and ask the student to confirm that the provider transaction succeeded and the receiving account/amount are correct. Never ask for PIN, OTP, password or full wallet credentials.

### 8.3 Upload UX

- Show allowed formats and 3 MB maximum before selecting a file.
- Show selected file name, preview, size, replace/remove and upload progress.
- Distinguish missing file, invalid type, signature mismatch, too large, empty, interrupted upload, server rejection and retryable network failure.
- Preserve the transaction ID/phone/period fields if upload fails.
- Use a generated object key; private storage; ownership verification; MIME/signature/size validation; safe image decode/re-encode and metadata stripping; malware scanning/sandbox where available.
- Proof is transaction-specific. Do not re-use the same screenshot for another claim.
- Never render a permanent public URL. Use short-lived signed URLs for authorised reviewers and an authenticated student-only preview.

### 8.4 Submission confirmation

On success show a claim reference, provider, amount, billing period, submitted timestamp, status “Under review,” expected review window and next steps. Make it explicit:
- JMT has received the claim;
- JMT has not yet verified funds;
- course access does not change yet;
- do not pay again unless the office confirms the first transaction did not arrive.

Idempotency must prevent double-clicks/network retries from creating duplicate claims. The existing unique provider/transaction ID constraint remains essential.

### 8.5 Review and correction

Admin checklist:
1. Open the official merchant ledger/dashboard independently.
2. Match exact provider, transaction ID, recipient account, amount, currency, sender, transaction timestamp and final provider status.
3. Check the transaction has not already been applied to another student/period.
4. Record verification outcome, reviewer, timestamp and a structured reason.
5. Approve or reject through a single atomic database operation.
6. If provider status is ambiguous, leave under review and request more evidence; do not guess.

Rejection reasons should be structured:
- transaction not found;
- wrong recipient;
- amount mismatch;
- duplicate/previously claimed transaction;
- pending/failed/cancelled provider transaction;
- wrong billing period/course;
- unreadable or invalid proof;
- suspected manipulation;
- other (required explanatory note).

Student recovery:
- show the exact reason and what can safely be corrected;
- provide “Request re-check” where evidence exists;
- provide “Submit a new claim” only when safe and not likely to double-pay;
- keep the rejected claim in history permanently;
- show office contact and case/reference number;
- do not imply the MFS provider refunded the money unless provider-side evidence confirms it.

### 8.6 Approval, access and receipt

Approval must:
- validate immutable fee snapshots and billing period;
- lock claim/enrolment records to prevent concurrent double approval;
- ensure the same transaction cannot fund two claims;
- update the payment status and enrolment paid-through date atomically;
- preserve the course delivery mode and enrolment fee snapshot;
- record reviewer, time, audit event and a stable receipt number;
- issue the student receipt only after commit.

The receipt should clearly state **“JMT Academy payment verification receipt”** and distinguish:
- amount verified by JMT;
- provider transaction ID;
- student/course/format;
- billing period;
- fee breakdown;
- verification timestamp and reviewer/receipt reference.

It must continue to state that it is not a bank or MFS provider-issued statement. Offer print/download only after approval.

## 9. Admin and operations experience

### 9.1 Application queue

- Filter by submitted/reviewing/accepted/rejected/correction requested, course, format, cohort, batch and age.
- Search by Student ID/name/mobile with permission-scoped search.
- Show the application snapshot and profile differences without overwriting either.
- Review checklist and reasoned decision; immutable audit trail.
- Paginate and disclose totals; do not silently cap at 150.
- Provide a student-visible next action after every decision.

### 9.2 Payment review queue

- Filter by provider, course, format, period, status, queue age and amount.
- Search by transaction ID, Student ID and masked sender number.
- Queue priority by age and risk signals, not by amount alone.
- Show immutable fee snapshot next to current catalogue price for context; approval must use the accepted snapshot.
- Proof preview with expiring URL, reviewer-only access and audit trail.
- Require a structured verification checklist before approve/reject.
- Prevent two admins from approving the same claim concurrently; use row lock/version/claim lease and show “already reviewed” if state changed.
- No bulk approve. No approval based solely on screenshot or student-entered transaction ID.
- Queue service-level target must be owner-approved; show the target and overdue review state, not a false guarantee.

### 9.3 Student record

Admin view:
- identity and verified contact;
- applications and enrolments;
- course/format and offline roster entitlements;
- fee snapshots and payment ledger;
- attendance/academic context;
- audit history and support cases.

Teacher/staff view:
- only fields needed for assigned teaching or physical attendance;
- no payment ledger, proof image, full guardian contact, DOB, gender, blood group or emergency contact by default;
- staff role and assigned-course scope enforced in database, not merely hidden in UI.

### 9.4 Finance reconciliation

A later admin-only reconciliation view may compare JMT's internal claims with exported merchant statements or an approved provider API. It must:
- treat provider ledger as external source of truth;
- support unmatched incoming transactions, duplicate claims, refunds/reversals and ambiguous status;
- record reconciliation batches and reviewer;
- never ingest merchant secrets or raw credentials into the client;
- retain a complete audit trail.

Do not implement a background wallet-SMS reader, scrape provider apps, automate USSD, store PIN/OTP or reverse-engineer private APIs.

## 10. Proposed data contracts — design only

Reuse existing entities wherever possible:
- `profiles`: core identity and minimal contact fields;
- `course_applications`: immutable application snapshot and status;
- `enrollments`: course, format, start/status, admission-paid, paid-through and immutable fee snapshot;
- `manual_payment_submissions`: claim, period, provider, transaction ID, amount, fee snapshot, proof path, review state and reviewer;
- `audit_logs`: admin decisions and changes;
- private `payment-proofs` Storage bucket.

Potential additive contracts (not approved migrations):
1. `student_profile_change_requests`: student_id, field_group, proposed_value (strictly validated), verification_state, requested_at, reviewed_by, reviewed_at, reason. Avoid copying raw sensitive fields into logs.
2. `course_application_revisions`: application_id, prior_snapshot, requested_snapshot, reason, status, actor and timestamp. Or use a controlled correction request entity if versioning whole snapshots is excessive.
3. `course_fee_versions`: course_id, delivery_mode, admission_fee_bdt, monthly_fee_bdt, effective_from, effective_until, version, published_by, published_at. Immutable once referenced by an accepted quote/enrolment/payment.
4. `student_fee_ledger_entries`: enrolment_id, billing_period, entry_type, amount_bdt, currency, fee_snapshot_id, source_payment_id, status, effective_at, created_by. Enforce append-only adjustments and no double application.
5. `payment_review_cases`: submission_id, case_reference, reason_code, student_message, review_state, assigned_admin, opened_at, resolved_at, resolution and audit reference.
6. `payment_reconciliation_batches`: provider, source statement reference, date range, import hash, created_by, reviewed_by, created_at; keep raw provider exports private and retention-limited.

Security:
- All student-owned data is scoped by `auth.uid()` and role.
- Staff role scope is course/batch-specific; no finance or proof access.
- Admin-only financial reads and writes; sensitive RPCs enforce role internally and have explicit execute grants.
- Students cannot set status, reviewed_by, reviewed_at, fee amount, paid_through, enrolment state or receipt number.
- Fee versions and submitted claim snapshots are immutable; corrections are new audited events.
- Proof bucket remains private; object ownership and metadata are verified; short-lived signed URLs only.
- Never put full phone, guardian phone, transaction ID, proof URL or personal data into analytics, public URLs or client logs.
- Define retention/deletion for rejected proofs and payment claims with legal/accounting policy before implementation.
- Do not store card data, PIN, OTP, wallet passwords or MFS credentials.

## 11. Measurable acceptance criteria

### Student understanding and task success
- At least 95% of first-time usability-test participants can correctly distinguish application accepted, payment submitted, payment approved and course access active.
- A student can identify their next required action and exact amount within 10 seconds on the Fees & Payments landing view.
- A student can complete a valid manual claim in no more than 5 primary inputs after choosing a course/period, excluding wallet app actions.
- A student can find an approved receipt in two actions or fewer.
- No payment form can be submitted without a final confirmation summary of course, mode, period, recipient and amount.

### Financial correctness
- 100% of payment claims use server-computed amounts and immutable fee snapshots.
- Catalogue price changes never alter a previously accepted quote or submitted claim.
- No pending/rejected claim grants course access.
- 100% of approval/rejection transitions record reviewer and timestamp and are atomic with enrolment state changes.
- A transaction ID cannot be approved for more than one claim across the same provider.
- Payment history supports all periods through pagination; no silent 30-row cap.
- No hard-coded course fee appears in due/arrears calculations.
- Bangladesh month-boundary tests cover midnight on first/last day, year change, leap year and current-month eligibility.

### Security and privacy
- Cross-student reads/writes denied for profiles, applications, enrolments, payment claims and proof objects.
- Assigned teachers/staff cannot read payment submissions, receiving numbers, payment proofs, guardian phone, DOB, gender, blood group or emergency contact unless a separately approved field-level exception exists.
- Student cannot modify role, Student ID, admission date, account active state, fee snapshots, payment status, reviewer, enrolment paid-through or receipt data.
- Invalid, spoofed, oversized, empty and unowned proof uploads are rejected.
- No public proof URL or private merchant receiving number appears in unauthenticated responses.
- Security review validates all SECURITY DEFINER role checks, search_path, grants, RLS, Storage policies and service-role use.

### Operational reliability
- Double click, refresh, retry and concurrent submission cannot create duplicate claims or double approvals.
- Every pending claim has visible age and an owner-approved review SLA.
- Ambiguous provider status stays under review; no guessed approval/rejection.
- Rejected claim has a reason and safe next action; student cannot accidentally pay twice to resolve an ambiguous first payment.
- Queue pagination and filters preserve totals and do not silently drop older records.
- Receipts are stable, printable, and only generated after approval commits.

### Accessibility and performance
- WCAG 2.2 AA review for labels, field errors, focus, keyboard, screen reader, contrast and touch target size.
- Student profile/payment journey works at 320, 360, 390 and 430 CSS px and desktop 1440 px without horizontal page overflow.
- Bangla and English labels and error messages are available; BDT amount and date formats are consistent.
- Upload and submission states are clear under slow network, offline, retry and server timeout.
- Profile and payment pages load the first useful content in p75 under 2.5 seconds on the agreed low-end Android/throttled-network profile; measure before claiming.

## 12. Verification plan before release

1. Unit tests for Bangladesh mobile normalization, fee quote calculation, admission+first-month sum, current billing month, due/paid-through calculation, fee versioning and receipt labels.
2. Database tests for immutable snapshots, concurrent approval, duplicate transaction IDs, payment period constraints, atomic enrolment updates and append-only audit.
3. RLS tests for student A/B, teacher assigned/unassigned, staff assigned/unassigned and admin; include column-level privacy checks for profile data.
4. Storage tests for MIME spoofing, signature mismatch, empty/oversized files, ownership mismatch, private read policies, signed URL expiry and metadata stripping.
5. Application flow tests for duplicate application, status transitions, correction request, price changes after acceptance and profile edits after application submission.
6. Payment flow tests for pending, approved, rejected, duplicate, wrong amount, wrong recipient, ambiguous provider result, resubmission and retry.
7. Browser tests on Android Chrome and desktop for loading/empty/error/slow/offline states, file picker behavior, form preservation and receipt printing.
8. Admin usability tests for review queue, verification checklist, queue age, pagination, conflict when another admin reviews first and audit visibility.
9. Security review of RPC grants, SECURITY DEFINER functions, private wallet instruction RPC, payment proof bucket, RLS, service role and logs.
10. Student pilot measuring application completion, payment claim completion, payment-status comprehension, duplicate claims, support contacts, review turnaround and fee disputes. Do not use raw conversion or “payment submitted” count as evidence of money received.

No application, database, browser, device, accessibility or usability tests were run as part of this design task.

## 13. Owner decisions required before implementation

1. **Profile data policy:** Which optional fields are genuinely required for admission/safeguarding? Recommendation: remove blood group and gender from required profile; make DOB optional; keep emergency contact only with explicit purpose and admin-only visibility.
2. **Guardian relationship:** Is guardian contact informational only, or will JMT later offer a separate guardian account? Recommendation: no guardian portal until consent, age policy, relationship verification and access audit are designed.
3. **Phone verification:** What verified channel can be used without paid service? Recommendation: until a real OTP provider is approved, mark changed phone as pending verification and preserve existing recovery number.
4. **Fee quote validity:** How long is an accepted application fee quote valid? Recommendation: define a fixed validity period; do not silently reprice.
5. **Monthly due date/grace period:** What day of the month is tuition due and is there a grace period? No late fee/penalty until owner explicitly defines it.
6. **Review service level:** What is the realistic admin payment-review window? Recommendation: set a staffed target and show it as an expectation, not a guarantee.
7. **Proof requirement:** Is screenshot mandatory for all wallet methods, or can verified merchant ledger lookup be enough? Current implementation requires it. Recommendation: keep mandatory until the official manual review procedure supports a safe alternative.
8. **Partial/multi-month payment:** Is prepayment or partial payment required? Recommendation: out of scope in V1; current backend supports current-month claims only.
9. **Refund/waiver/credit policy:** Who can authorise, what evidence and audit are required, and how is the student informed? Do not implement without policy.
10. **Offline entitlement:** Which authorised staff roles may approve/revoke roll numbers, and how are batch/period changes communicated? Preserve the existing server-enforced roster rule.
11. **Retention:** How long should payment proofs, rejected claims, receipt records and contact history be retained? Requires privacy/accounting review.
12. **Student support/dispute route:** Which official phone/email/office channel should be displayed? Do not invent contact details.
13. **Fee snapshot PR #61:** Reconcile/rebase/test the pending fee-snapshot guard against current main and JMT Test before changing payment flows. No automatic merge.

## 14. Explicit non-goals and release gates

- No automatic bKash/Nagad/Rocket gateway, webhook, direct wallet API, SMS-reader automation or USSD automation in this specification.
- No real-money test or payment activation.
- No card storage, PIN, OTP or wallet password collection.
- No student-visible fee penalty, late fee, refund, waiver, instalment or partial-payment rule without owner approval.
- No broad guardian portal or staff access to financial data.
- No profile data collection solely because a database column already exists.
- No migration, application code, Supabase change, Render setting, deployment, merge or production change was made.
- PR #61 remains open/draft/unmerged and requires reconciliation with current main; PR #66–#68, #73 and #78 remain open/draft/unmerged. No PR is approved for merge by this document.
- Visual sign-off remains blocked by provisional Figma direction and the previously recorded Figma Starter-plan MCP limit. Owner approval remains required before programming.

## References

- bKash official Personal Retail Account / Merchant Payment flow: https://www.bkash.com/en/page/personal-retail-account
- Dutch-Bangla Bank official Rocket Merchant Payment: https://www.dutchbanglabank.com/rocket/merchant-payment.html
- Stripe customer profile and payment history (UX reference only): https://support.stripe.com/questions/manage-a-customer-s-information-and-payments?locale=en-GB
- Stripe Billing customer portal (UX reference only): https://support.stripe.com/questions/billing-customer-portal?locale=en-GB
- GOV.UK Design System file upload: https://design-system.service.gov.uk/components/file-upload/
- OWASP File Upload Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- W3C error identification: https://www.w3.org/WAI/WCAG22/Understanding/error-identification
- Reddit anecdotal bKash merchant-payment dispute: https://www.reddit.com/r/Dhaka/comments/1wwmpm2/seeking_advice_stuck_in_a_payment_loophole/
