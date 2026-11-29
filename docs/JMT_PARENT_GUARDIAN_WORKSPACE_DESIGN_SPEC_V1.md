# JMT Academy — Parent/Guardian Workspace Design Specification V1

**Status:** source-grounded design proposal; not approved for implementation  
**Date:** 29 November 2026 (Asia/Dhaka)  
**Repository baseline:** canonical `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`  
**Scope:** parent/guardian identity, student relationship, consent, read-only academic visibility, communications, privacy and revocation  
**Design sequence:** follows the Student, Teacher and Admin/Operations workspace specifications; precedes cross-role visual-system review.  
**Non-goals:** no guardian account creation, identity linking, notification delivery, student-data exposure, schema/RLS change, migration, application implementation or production operation in this specification.

---

## 1. Executive decision

JMT does not currently have a verified guardian-account or student-to-guardian relationship model in the inspected source/schema. A guardian name and phone number are profile attributes supplied in the student's profile; they are not proof that the person controls that phone, is the student's guardian, has authority to view records, or has consented to receive information.

Therefore:

1. **Do not turn `profiles.guardian_name` or `profiles.guardian_phone` into an automatic account link.**
2. Create a distinct guardian identity using the guardian's own authentication account and verified contact channel.
3. Require an explicit, auditable relationship-verification and consent process before any student data is exposed.
4. Make the default guardian experience read-only, narrowly scoped and purpose-limited.
5. Treat student agency, age, capacity, safeguarding and legal authority as separate considerations. A parent/guardian claim does not automatically override a student's privacy or every applicable legal restriction.
6. Revoke access immediately at the authorization layer when a relationship expires, is disputed, is revoked or loses its legal/operational basis. Do not rely on hiding UI links.
7. Keep staff-to-guardian communication and guardian-to-student data access as separate permissions.

**Recommended product posture:** JMT Guardian is a family-facing *student progress companion*, not a second student account, a staff account, or an unrestricted parent surveillance dashboard.

## 2. Evidence boundary and current JMT baseline

### 2.1 Repository and source inspected

The source audit used canonical `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`. Files inspected include:

- `app/students/manage/page.tsx`
- `app/actions/student-management.ts`
- `app/actions/notifications.ts`
- `app/actions/learning.ts`
- `app/student/page.tsx`
- `app/layout.tsx`
- `ADMIN_PROVISIONING.md`
- Recursive public schema/table metadata and relevant RLS policies/functions in JMT Test.

### 2.2 What exists today

- `profiles` includes `guardian_name` and `guardian_phone`, alongside student identity, contact, college/location and sensitive profile attributes. These are profile fields, not a separate guardian entity.
- Student profile editing allows the signed-in student to submit guardian name/phone as ordinary profile data. The update is not a guardian verification workflow.
- Student Management searches student profiles by student code, name, student phone and guardian phone. Its current selected projection includes guardian contact and other sensitive fields for staff-facing operations.
- `student_followups` stores `guardian_contacted`, `guardian_call_outcome` and staff-authored follow-up details. This is an internal record that a staff member reports a contact attempt; it does not prove the recipient's identity or permission.
- `notifications` is recipient-user scoped: it has `recipient_id`, title/body/category/href/read state. Existing RLS allows a user to read and mark their own notifications. No guardian-recipient relationship or delivery preference model was found in the inspected schema.
- Current RLS policies inspected for `profiles`, `notifications`, `student_followups`, `enrollments`, `student_attendance`, `quiz_attempts`, `written_exam_submissions`, `course_applications` and `offline_batch_roster` contain no guardian/parent-specific relationship policy.
- Relevant database functions include `can_staff_access_student`, `protect_student_identity_fields` and `guard_notification_read_state`; no guardian/parent-specific function was found in the name search.
- Existing student academic evidence is spread across attendance, enrolments, quiz attempts, written-exam submissions, learning events, revision tasks, mastery evidence, assignments and follow-ups. A guardian view cannot safely query all these tables directly.
- No guardian/parent route or guardian account workspace was identified in the inspected application source search. This is a source-search finding, not a claim that no uninspected external process exists.

### 2.3 Critical distinction

| Existing value/event | What it proves | What it does not prove |
|---|---|---|
| Guardian name typed in student profile | A name was supplied | Identity, relationship, authority or consent |
| Guardian phone typed in profile | A phone number was supplied | Control of number, current ownership or permission |
| Staff marks `guardian_contacted=true` | Staff recorded a contact attempt | Successful delivery, recipient identity or consent |
| Guardian account signs in | Control of an account credential | Relationship to a particular student |
| Guardian accepts a relationship invitation | Acceptance of an invitation | Independent proof of legal authority where required |
| Admin approves a relationship | JMT approved a workflow | That the approval remains valid forever |

The design must represent these states separately and never collapse them into a single “guardian verified” boolean.

## 3. Benchmark research and design implications

Research is based on official vendor documentation. Product capabilities are evidence of documented behavior, not proof of superior learning outcomes. Community/user complaints were not treated as representative evidence in this pass.

### 3.1 Google Classroom guardian summaries

Official documentation says guardians receive summaries of missing work, upcoming work and recent class activity. Standard guardian access does not provide direct access to Stream, Classwork, People or Grades; the documented preview capability is read-only and limited to assigned classwork for eligible editions. Invitations require acceptance; guardians can reject an invitation by selecting “I'm Not The Guardian”; the invitation/relationship can be removed. Sources:

- Guardian summaries: https://support.google.com/edu/classroom/answer/6388136
- Guardian summary FAQ and limitations: https://support.google.com/edu/classroom/answer/7126518
- Admin control of guardian features and invitation permissions: https://support.google.com/edu/classroom/answer/7017326
- Guardian preview launch notes: https://workspaceupdates.googleblog.com/2024/07/enable-guardians-to-preview-assigned-classwork-google-calendar.html

**JMT implication:** a summary-first model can be useful, but grades and detailed records should not be exposed by default. Invitation acceptance, rejection, unsubscribe and admin control must be explicit. JMT should not copy Google's product or licensing limitations.

### 3.2 Canvas Observer

Canvas documents an Observer role for parents/mentors/guests, with limited visibility. Student-generated pairing codes are case-sensitive, expire after seven days or first use, and observers can remove observed students. Depending on institution permissions, admins/instructors may generate codes. Sources:

- Observer role: https://community.instructure.com/en/instructure/kb/articles/662734-what-is-the-observer-role
- Student pairing code: https://community.instructure.com/en/instructure/kb/articles/661195-unknown
- Guardian/observer pairing and removal: https://community.instructure.com/en/instructure/kb/articles/661368-how-do-i-link-a-student-to-my-user-account-as-an-observer

**JMT implication:** one-time, short-lived pairing is safer than matching a phone number. However, possession of a code is still a bearer capability: JMT must explain who generated it, which relationship it creates, what data becomes visible, its expiry, and how to revoke it. Do not use a permanent student ID, roll number or date of birth as a secret.

### 3.3 ClassDojo family communication

ClassDojo documents optional parent-to-parent communication, privacy settings that can restrict who may message a family, blocking/reporting controls, and privacy boundaries around contact information. Its messaging documentation also explains that school administrators may retain or access some communications under elevated permissions and applicable school policy. Sources:

- Family chat privacy choices: https://help.classdojo.com/hc/en-us/articles/26568670938765-Parent-Chat-FAQ-for-Families
- Message access/record keeping: https://help.classdojo.com/hc/en-us/articles/203730309-What-are-ClassDojo-Chats
- Data deletion and retention: https://help.classdojo.com/hc/en-us/articles/203730319-Data-Deletion-and-Retention

**JMT implication:** communication must be opt-in, purpose-specific and transparent about who can access records. JMT should not create a social network or parent-to-parent chat in the first release. Teacher/academy communication should be an auditable, controlled channel, not personal phone-number exposure.

### 3.4 Benchmark synthesis

| Pattern | Strength | Trade-off / risk | JMT direction |
|---|---|---|---|
| Summary-first access | Low cognitive load; avoids full LMS duplication | Summaries can omit context and may expose sensitive events if poorly filtered | Guardian Today with concise, explainable academic signals |
| Read-only observer | Clear separation from student actions | Can still reveal more than necessary | Explicit per-category permissions; no student impersonation |
| One-time pairing | Avoids phone-number-only matching | Code sharing/interception and coercion risks | Short-lived, single-use, purpose-labelled pairing plus independent verification |
| Optional messaging | Gives family control | Records may be visible to elevated school roles | JMT communication policy and visibility notice before sending |
| Relationship removal | Supports self-service exit | Previously sent emails/exports cannot be recalled | Immediate access revocation, audit, clear retention notice |

## 4. Product principles

1. **Student-first:** the guardian workspace supports learning continuity and constructive help, not surveillance or coercion.
2. **Least privilege:** expose only the minimum information required for an approved purpose.
3. **Verified relationship:** identity, relationship, authority, student assent/consent and data scope are separate checks.
4. **Read-only by default:** guardians cannot submit work, complete lessons, take quizzes, change student profile details, mark attendance or alter billing records as the student.
5. **No inference:** do not infer guardian authority from surname, phone, address, emergency contact or payment.
6. **Transparent access:** student and guardian can see which adult is linked, what is shared and when access changes, subject to safeguarding exceptions.
7. **Revocable:** all relationship and category grants have status, effective period, reason and actor.
8. **No dark patterns:** no forced consent, misleading “required” prompts or bundled permissions.
9. **Low-bandwidth:** useful core summary loads as text; charts and attachments are progressive enhancements.
10. **Bengali-first capable:** Bangla and English labels, clear Bangladesh-local dates and time, and accessible language.

## 5. Roles and authority model

Do not create one broad “parent” role with academy-wide access.

### 5.1 Proposed actors

- **Guardian account:** a separately authenticated adult account with no default student privileges.
- **Student:** the account whose academic information may be shared. Student assent/consent requirements depend on age, capacity and applicable law/policy.
- **Academy administrator:** approves, disputes, suspends or revokes relationships under a documented policy; cannot casually browse unrelated private content.
- **Authorised staff:** may initiate an invitation or verify a document only when granted a defined operational capability; no default access to guardian account credentials.
- **Safeguarding/owner authority:** handles disputes, coercion, court/guardianship documentation, safety exceptions and appeals under a restricted workflow.
- **Teacher:** may see only that a guardian relationship exists when needed for a defined teaching/communication task; should not see identity documents or full guardian contact data by default.

### 5.2 Relationship is not role inheritance

A guardian link must not:
- grant the guardian `student`, `teacher`, `staff` or `admin` role;
- allow the guardian to impersonate the student;
- make the guardian a member of every course or batch;
- grant access to other students, group chat, class rosters, private discussions or answer keys;
- permit guardian access to staff notes, safeguarding records or internal payment proofs.

## 6. Relationship lifecycle and verification

### 6.1 Proposed state machine

`draft → invitation_pending → guardian_accepted → verification_pending → active`

Alternative/terminal states:
- `declined`
- `expired`
- `rejected`
- `suspended`
- `revoked`
- `disputed`
- `ended`

Only `active` relationships may authorize a read. State transitions must be server-side, audited and idempotent. A rejected/declined invitation cannot silently be reactivated; a fresh invitation is required.

### 6.2 Safe invitation flow

1. Student or authorised academy staff starts an invitation for a specific student and a known contact channel.
2. UI explains the requested relationship and exact proposed data categories before sending.
3. System sends a high-entropy, single-use, short-lived invitation to the independently verified destination. Never display a complete token after creation.
4. Guardian creates/signs into their own account, verifies the channel, reviews student identity using a non-public confirmation method and accepts or rejects.
5. Student receives a notice of the requested link and can approve/raise a concern where policy and safeguarding rules allow.
6. Academy performs additional verification for disputed, high-risk, underage, custody or legal-authority cases. Do not require identity documents for every ordinary relationship by default.
7. Only after all required checks pass does the relationship become active and category-specific access grants take effect.
8. Both parties receive a confirmation and can inspect the active relationship and shared-data scope.

### 6.3 Verification levels

- **Level 0 — unverified claim:** profile name/phone only; no guardian workspace access.
- **Level 1 — channel verified:** adult controls email/phone; still no student relationship access.
- **Level 2 — relationship accepted:** guardian and student/authorised party accepted the specific relationship; access remains pending any required academy verification.
- **Level 3 — academy verified:** authorised reviewer records the evidence type, decision, expiry/review date and rationale. Do not store unnecessary document images or full ID numbers.
- **Level 4 — restricted/legal review:** exceptional authority or dispute resolved by designated owner/safeguarding reviewer; grant only the approved scope and duration.

Do not label Level 1 as “verified guardian”. Display the precise status: “Phone verified; student link not approved”, etc.

### 6.4 Pairing code safeguards

If a student-driven pairing code is selected:
- minimum 128 bits of cryptographic entropy; encoded in a human-friendly form or QR;
- single-use, maximum 24-hour lifetime by default (shorter than Canvas's seven-day pattern because JMT is designing a higher-risk identity/data link);
- bound to one student, one relationship purpose and one intended channel where feasible;
- store only a cryptographic hash of the token;
- rate-limit attempts and invalidate on successful use, expiry, account change or student revocation;
- never derive from student code, phone, date of birth or roll;
- show a preview of what the guardian can see before the student confirms;
- log issuance, failed attempts, acceptance and revocation without logging the raw token.

A pairing code alone is not sufficient proof of legal authority. For a young student or disputed relationship, require the academy verification path.

## 7. Student assent, age and safeguarding

This specification does not make a legal determination about the age at which a student can independently consent. JMT must obtain qualified Bangladesh legal/privacy review before choosing age thresholds or handling custody disputes.

Proposed policy dimensions:
- student's age band and capacity assessment where required;
- guardian relationship type (parent, legal guardian, other authorised caregiver);
- student assent/objection;
- whether a court order, custody restriction or safeguarding concern exists;
- which categories may be shared and for how long;
- whether one or multiple guardians may be linked;
- who may override a student's objection, under what documented authority and with what review.

Safe default:
- no guardian access without an active relationship and explicit data scope;
- do not notify an alleged guardian about sensitive student disclosures if doing so could create a safety risk;
- do not expose counselling, illness, discipline, safeguarding, emergency or private teacher notes in the ordinary guardian portal;
- a disputed relationship goes to a restricted review queue and grants no new access while pending;
- urgent safeguarding communication follows a separately approved human procedure, not an automated notification rule.

The system must support multiple legitimate guardians and changing family situations without assuming a single nuclear-family structure.

## 8. Data access model

### 8.1 Recommended initial guardian data scope

| Category | Default | Conditions |
|---|---|---|
| Student name, academy ID, active programme | Allow after relationship activation | Only linked student |
| Course timetable and next class | Allow | Active enrolment; no private class links unless separately authorised |
| Attendance summary | Allow | Category grant; no sensitive staff notes |
| Upcoming assignments and missing-work count | Allow | Published/visible student work only |
| Published quiz/written exam results | Off by default; owner decision | Student-visible released result only |
| Lesson completion/progress summary | Allow, evidence-qualified | Show time window and incomplete-data warning |
| Revision tasks / study goals | Off by default; student-controlled | Student can opt in to share |
| Payment due/paid-through summary | Off by default; separate financial grant | No payment proof, transaction IDs or merchant reconciliation notes |
| Teacher messages to guardian | Allow after explicit communication consent | Approved channel, auditable |
| Student private notes/doubts/discussions | Deny | Never expose by default |
| AI Teacher conversations | Deny | No transcript sharing; student can choose to share a specific item later |
| Exam predictor recommendations | Deny by default | Only an explicit student-approved summary, never raw profile inference |
| Health, blood group, emergency contact, illness/welfare notes | Deny | Separate lawful operational process only |
| Disciplinary/safeguarding records | Deny | Restricted human process only |
| Other students, class roster, teacher private notes, answer keys | Deny | No guardian access |

### 8.2 Progress must be interpretable

Never present an isolated percentage as the student's ability or future exam result. Every progress view should show:
- evidence source (lesson completion, submitted work, released assessment);
- observation period;
- denominator and missing-data coverage;
- date last updated;
- whether the value is measured, estimated or unavailable;
- a short explanation of what the guardian can do constructively.

“Not enough recent evidence” must not be rendered as 0%. No public ranking, sibling comparison, class rank or predicted grade in the guardian dashboard.

### 8.3 Payments

Guardian financial visibility is a separate capability. If enabled:
- show only the student's own invoice/fee period, amount due and confirmed paid-through state;
- distinguish “claim submitted”, “under review”, “confirmed paid” and “rejected”;
- never call a submitted bKash/Nagad/Rocket claim a successful payment;
- do not expose private proof image, full transaction ID, merchant ledger, reviewer notes or another student's finance record;
- payment does not prove guardianship and a payer is not automatically a guardian.

Manual MFS review remains manual; no gateway integration is implied.

## 9. Guardian workspace information architecture

### 9.1 Guardian Today

A calm, summary-first home:
- linked student selector only when more than one approved relationship exists;
- current programme and next class;
- upcoming and missing student-visible work;
- attendance summary with clear period;
- recently released results, if explicitly enabled;
- one actionable suggestion phrased as support, not blame;
- last updated timestamp and partial-data status;
- direct path to contact the academy.

No dashboard should display an alarming red score or “bad student” label.

### 9.2 Student overview

- student identity and active relationship state;
- shared categories and expiry/review date;
- learning snapshot with evidence coverage;
- course and schedule cards;
- recent teacher-published feedback only;
- a “What is shared?” control that explains each data category.

### 9.3 Attendance

- date range and present/late/absent/excused counts;
- no note or sensitive reason unless separately approved;
- pending correction/dispute state shown without rewriting the source record;
- attendance is not an automatic discipline score.

### 9.4 Learning and work

- upcoming, submitted, returned and missing work, with published student-facing state;
- completion timeline and revision schedule only if the student opted in;
- assessment results only after official student release;
- no answer keys, draft grades, internal marking notes or AI chat history.

### 9.5 Messages and academy notices

- academy notices relevant to linked student/course;
- guardian-teacher communication only through approved channels;
- no personal teacher phone exposure;
- message audience, retention and administrator access explained before first message;
- report/block/escalate path for inappropriate communication;
- no parent-to-parent chat in the initial release.

### 9.6 Account and relationships

- guardian identity and verified contact channels;
- list of linked students and relationship types;
- each relationship's status, approved categories, start/end/review date;
- request a change or revocation;
- download a relationship/access history where appropriate;
- sign out and secure account recovery.

## 10. Notifications and communication policy

Notifications are separate from access permission. A person may have read access without agreeing to every notification channel.

- In-app notifications are default after activation; SMS/email/WhatsApp are separate opt-ins and may incur costs or require provider approval.
- No paid messaging provider or paid SMS activation without owner approval.
- Notification preferences are per guardian, per linked student and per category.
- Quiet hours use Asia/Dhaka; urgent human-reviewed safeguarding exceptions must not be automated from ordinary academic signals.
- Never include sensitive grades, health, discipline or payment details in lock-screen previews or SMS text by default.
- Each message has a reason, source event, intended recipient, delivery state and audit record.
- Failed delivery must not revoke data access or falsely show “sent”.
- Unsubscribe from a notification category must not silently unlink the relationship.
- Relationship revocation stops future notifications immediately; queued jobs must re-check authorization at send time.

## 11. Communication boundaries and safeguarding

- Guardians cannot message other students or guardians.
- Teachers do not get a guardian's private email/phone merely because a relationship exists; communication uses an academy relay where available.
- Staff see only the minimum contact endpoint required for an approved task.
- Sensitive follow-up notes are not copied into guardian-visible messages.
- Messages are attributable and retained according to a documented retention schedule; do not promise deletion if legal/operational retention applies.
- Provide report/escalation, block, abuse and wrong-recipient workflows.
- Do not allow a guardian to suppress a student's access to support or contact channels.
- Do not use automated AI to decide guardianship, detect family disputes or send sensitive messages without human review.

## 12. Privacy, security and authorization architecture

### 12.1 Proposed relational model (design only)

Potential entities:
- `guardian_profiles`: account/user ID, display name, verified channel references, status and created/updated timestamps. Avoid duplicating identity documents.
- `student_guardian_relationships`: student ID, guardian user ID, relationship type, lifecycle status, requested/approved/revoked actors and timestamps, verification level, review/expiry date, dispute state and minimal evidence reference.
- `guardian_relationship_invitations`: token hash, destination reference, student ID, intended guardian/account if known, purpose, expiry, single-use state, created actor and consumed timestamp.
- `guardian_access_grants`: relationship ID, category, scope, granted by, grant basis, effective start/end, consent version and revocation state.
- `guardian_consent_events`: immutable event ID, relationship ID, actor, consent action, policy version, exact category set, timestamp, channel and provenance.
- `guardian_notification_preferences`: guardian ID, relationship ID, category, channel, quiet hours and opt-in timestamps.
- `guardian_message_threads` / `guardian_messages`: only if owner approves the communication product; purpose, participants, visibility, moderation/escalation and retention metadata.
- `guardian_access_audit`: append-only events for reads/exports/access changes, with actor, relationship, student, category, purpose, time and request correlation ID.

Do not build all entities at once. First approve the policy and threat model; then design the minimum normalized schema and migrations.

### 12.2 Server authorization contract

Every guardian read must independently enforce:
1. authenticated, active guardian account;
2. relationship belongs to `auth.uid()`;
3. relationship status is `active`;
4. current time is inside relationship and grant validity windows;
5. requested student is the exact linked student;
6. requested category is explicitly granted and not revoked;
7. data is student-visible/released and within the grant's scope;
8. student/course enrolment or other relevant entitlement is still valid;
9. any applicable student assent/authority/verification conditions remain satisfied.

RLS or security-definer RPC must implement the relationship and category checks. Do not trust client route guards, hidden buttons, user-supplied student IDs or a cached guardian/student mapping. Security-definer functions require a fixed safe search_path, narrow grants and review of owner/bypass behavior.

### 12.3 No broad client joins

Do not expose a generic `profiles` join to guardian clients. Prefer narrowly shaped server functions/views returning only approved fields. No raw profile table access for guardians. Do not expose `guardian_phone`, emergency contact, DOB, blood group, internal follow-up notes, answer data, private notes, payment proofs or auth metadata.

### 12.4 Revocation and caching

- Authorization is checked on every server request and at each export/download operation.
- Revocation invalidates relationship/grant state immediately and blocks new data reads.
- Use private/no-store caching for guardian data; no shared CDN caching.
- Do not persist student data in local storage or service-worker caches for guardian accounts.
- Already delivered emails, screenshots and downloaded exports cannot be recalled; explain this clearly.
- Signed URLs are bearer capabilities; avoid them for sensitive guardian data unless short-lived and reauthorized before issuance.

### 12.5 Audit

Record:
- invitation creation, delivery, acceptance, rejection and expiry;
- channel verification and relationship review;
- student assent/objection and changes to consent;
- every category grant, edit, expiry and revocation;
- guardian access to sensitive category pages and exports;
- disputed access, admin override, support escalation and account disable;
- notification dispatch and delivery failure.

Never store raw pairing tokens, OTPs, passwords or unnecessary identity-document contents in audit logs.

## 13. Bangladesh deployment and legal review gate

JMT operates in Bangladesh and serves HSC/admission students, including minors. This design does not claim to interpret current Bangladesh law or determine a guardian's legal authority.

Before implementation, obtain qualified local review covering:
- applicable child/student privacy and personal-data obligations;
- age/capacity and guardian consent requirements;
- legal guardian/custody evidence and disputed-family situations;
- education-record access and disclosure;
- cross-border hosting/processing and third-party messaging;
- retention, access/correction requests and breach response;
- accessibility and non-discrimination.

Record the legal reviewer, source/version, decision date and resulting policy version. Do not silently import US FERPA/COPPA assumptions from competitor products.

## 14. Mobile, accessibility and low-bandwidth requirements

- Primary target Android phone widths 320–430 px; tablet and desktop remain supported.
- Guardian Today loads a text summary before charts/avatars/attachments.
- No horizontal page overflow at 320 px; reflow at 200% zoom.
- Bengali and English labels, readable date/time and currency formatting.
- WCAG 2.2 AA target: semantic headings, keyboard access, visible focus, labelled controls, screen-reader announcements, contrast and touch targets.
- Status must not rely on colour alone.
- Offline state shows last-known timestamp and warns that access/relationship may have changed; sensitive cached records are not available offline.
- Slow network: skeleton only for a short bounded period, then meaningful text fallback; retry individual sections without blanking the whole page.
- Error state distinguishes no data, no permission, expired relationship, unavailable source and network failure without leaking internal details.
- Use explicit confirmation for unlink/revoke; provide accessible recovery from accidental navigation.

## 15. Proposed API/service contracts (not implementation)

Candidate contracts:
- `POST /api/guardian/invitations`: create invitation after actor/role/scope validation.
- `POST /api/guardian/invitations/accept`: consume single-use invitation and verify guardian channel.
- `POST /api/guardian/relationships/{id}/assent`: record student assent/objection where applicable.
- `POST /api/admin/guardian-relationships/{id}/review`: approve/reject/suspend with reviewer reason and evidence reference.
- `GET /api/guardian/students`: list only active relationships for current guardian.
- `GET /api/guardian/students/{studentId}/summary`: summary shaped by active category grants.
- `GET /api/guardian/students/{studentId}/attendance`: released attendance summary.
- `GET /api/guardian/students/{studentId}/work`: published assignments/upcoming/missing state.
- `GET /api/guardian/students/{studentId}/results`: released results only.
- `GET /api/guardian/students/{studentId}/finance`: separate optional finance scope.
- `PATCH /api/guardian/relationships/{id}/preferences`: notification preferences only.
- `POST /api/guardian/relationships/{id}/revoke`: self-service unlink/revoke request, immediate access disable where actor is authorised.
- `POST /api/guardian/access-requests`: dispute, correction or access-review request.

All routes derive actor from session, validate relationship and category server-side, apply rate limits and write audit events. Do not accept a guardian user ID or actor ID from the request body.

## 16. Measurable acceptance criteria

### Identity and relationship
1. 100% of guardian reads require an authenticated active account and an active relationship to the exact student.
2. 100% of invitations are single-use, high-entropy, purpose-bound and expire within the approved lifetime; raw tokens are never persisted or logged.
3. A guardian phone/name field alone grants zero access.
4. A verified phone/email alone grants zero student access.
5. A guardian cannot link a student using public student code, DOB, phone number or roll alone.
6. Every relationship transition and category grant/revocation has actor, timestamp, reason and policy version.
7. A disputed/expired/revoked relationship returns no student data on the next server request.

### Least privilege and privacy
8. 100% of guardian responses contain only fields approved for the active category grants.
9. Zero guardian access to private notes, AI chat transcripts, staff notes, safeguarding/health records, other students, answer keys, payment proof images or internal MFS review notes.
10. Guardian cannot impersonate a student or submit student work/attendance/assessment.
11. Payment visibility is independently permissioned and never equates a claim with confirmed payment.
12. Access/export audit is attributable and does not store raw secrets.

### Correctness and reliability
13. Summary counts reconcile to the same released source records and observation window.
14. Missing/failed source data is “unavailable”, never false zero or 0% mastery.
15. Every result is hidden until the student-visible release state is true.
16. Notification dispatch re-checks relationship and grant state at send time.
17. Revocation blocks fresh API reads and exports immediately; cache tests prove no shared-cache leakage.

### Usability and accessibility
18. Guardian can understand relationship status, shared categories and revocation route within 15 seconds in moderated usability testing.
19. Guardian Today's core summary loads as text before nonessential imagery on a constrained mobile connection.
20. 320, 360, 390, 430 px, tablet and desktop have no horizontal overflow.
21. Primary flows meet WCAG 2.2 AA with no critical/serious accessibility blockers.
22. Bangla and English content fits without truncation or meaning loss.

## 17. Threat model and abuse cases

Test at minimum:
- student enters another adult's number as guardian;
- attacker controls recycled SIM or email;
- guardian invitation forwarded to unintended person;
- adult coerces student to generate a pairing code;
- guardian claims multiple unrelated students;
- separated parents/custody dispute;
- guardian account compromised;
- staff member links wrong student;
- staff attempts to browse guardian contact or identity documents;
- guardian guesses student IDs and API paths;
- relationship revoked while page/export is open;
- queued notification sends after revocation;
- old browser cache or signed URL survives access change;
- guardian changes their phone/email and recovery is abused;
- two guardians have different category permissions;
- student turns 18 or legal/authority status changes;
- AI or analytics accidentally ingest guardian/student private data.

Expected behavior is fail-closed, least-privilege and audited. A dispute must not be resolved by allowing both claimants full access while staff investigate.

## 18. Test plan before implementation acceptance

### Unit/domain tests
- relationship lifecycle state machine and idempotent transitions;
- invitation entropy/hash/expiry/single-use/attempt rate limits;
- channel verification separate from relationship approval;
- category grant resolution and consent version changes;
- student assent/objection policy boundaries;
- age-band and legal-review configuration without hard-coded unreviewed assumptions;
- notification preference and quiet-hour scheduling;
- result release and attendance summary shaping;
- partial data/coverage calculation and no-zero fallback;
- revocation and stale-cache denial.

### Database/RLS tests
- anonymous user denied all guardian data;
- student cannot create an active guardian relationship directly;
- guardian A cannot read student B without an active relationship;
- guardian cannot read another guardian's relationships/invitations;
- guardian cannot update student profile, grades, attendance, enrolments or payments;
- verified channel without active relationship denied;
- expired, revoked, suspended and disputed relationship denied;
- category grant removed while relationship remains active denies that category;
- staff/teacher cannot read guardian identity proof or unrestricted contact fields;
- admin review is scoped, attributed and audited;
- forged actor/student/guardian IDs denied;
- relationship revocation blocks all API and export paths;
- notification job rechecks relationship at dispatch time.

### UI/device/accessibility tests
- no linked students; invitation pending; declined; expired; disputed; suspended; revoked;
- two or more linked students with different category scopes;
- no attendance, no released results, no upcoming work;
- source timeout, partial source failure, offline and stale last-updated state;
- Bangla/English, large font, keyboard-only, screen reader, 200% zoom and 320 px;
- weak 2G, interrupted request and duplicate tap;
- relationship unlink confirmation and immediate route/data denial;
- notification unsubscribe without relationship unlink;
- compromised/changed contact channel recovery.

### Human verification
- moderated usability with students and guardians across different family structures;
- local safeguarding/privacy review;
- review by academy operations, teachers and student representatives;
- Android browser and low-cost device QA;
- no live minor/student records in test fixtures; synthetic identities only.

## 19. Owner decisions required before implementation

1. What is JMT's minimum age/capacity and student-assent policy for guardian access? Obtain local legal review; do not guess.
2. Who may initiate invitations: student, admin, teacher or a limited combination?
3. What relationship evidence is required for ordinary parent links versus legal guardians/custody disputes?
4. Does JMT require student assent for all adult students and age-specific consent for minors?
5. Which guardian categories should be enabled in V1: timetable, attendance, work, released results, progress, fees, notices?
6. Should finance visibility be disabled entirely in V1 or enabled as a separate opt-in?
7. Can multiple guardians be linked to one student, and can they have different scopes?
8. Which role handles disputed relationships and appeals? Who is the safeguarding authority?
9. Which communication channels are permitted and funded? No paid SMS/WhatsApp/email provider without approval.
10. What retention period applies to invitations, consent, access audit and communication records?
11. What is the policy when a student reaches 18, leaves JMT, changes custody/guardian or revokes consent?
12. Should guardians receive a weekly digest, only in-app notices, or both? All channels must be opt-in separately.

Safe design defaults can be prototyped after legal/policy review; these decisions block real account linking and student-data access.

## 20. Implementation sequence after approval

1. Approve safeguarding, age/consent, relationship verification and data-category policy.
2. Threat-model and review the minimal relationship schema with RLS/security-definer functions.
3. Implement invitation lifecycle and guardian authentication in Test only.
4. Implement category grants and read-only summary APIs with synthetic data.
5. Add audit, notification re-check and revocation behavior.
6. Add the minimal Guardian Today UI and empty/error/slow/offline states.
7. Add attendance/work summaries only after source release semantics are confirmed.
8. Add results and finance only after separate owner decisions.
9. Run unit, RLS, integration, mobile, accessibility and abuse-case tests.
10. Conduct local privacy/safeguarding review and moderated student/guardian usability testing.
11. Obtain explicit approval before Production schema changes, guardian invitations, messaging or release.

## 21. Source register

### JMT source and Test schema
- `app/students/manage/page.tsx`
- `app/actions/student-management.ts`
- `app/actions/notifications.ts`
- `app/actions/learning.ts`
- `app/student/page.tsx`
- `app/layout.tsx`
- `ADMIN_PROVISIONING.md`
- Test project: `cullxqklmbdiosibgois` (read-only inspection only)
- Relevant Test tables/policies: `profiles`, `notifications`, `student_followups`, `enrollments`, `student_attendance`, `course_applications`, `quiz_attempts`, `written_exam_submissions`, `offline_batch_roster`
- Relevant functions: `can_staff_access_student`, `protect_student_identity_fields`, `guard_notification_read_state`

### External benchmark sources
- Google Classroom guardian summaries: https://support.google.com/edu/classroom/answer/6388136
- Google Classroom guardian FAQ: https://support.google.com/edu/classroom/answer/7126518
- Google Workspace admin guardian controls: https://support.google.com/edu/classroom/answer/7017326
- Google guardian preview release: https://workspaceupdates.googleblog.com/2024/07/enable-guardians-to-preview-assigned-classwork-google-calendar.html
- Canvas Observer role: https://community.instructure.com/en/instructure/kb/articles/662734-what-is-the-observer-role
- Canvas pairing code: https://community.instructure.com/en/instructure/kb/articles/661195-unknown
- Canvas observer linking/removal: https://community.instructure.com/en/instructure/kb/articles/661368-how-do-i-link-a-student-to-my-user-account-as-an-observer
- ClassDojo family chat privacy: https://help.classdojo.com/hc/en-us/articles/26568670938765-Parent-Chat-FAQ-for-Families
- ClassDojo communication access/retention: https://help.classdojo.com/hc/en-us/articles/203730309-What-are-ClassDojo-Chats
- ClassDojo data retention: https://help.classdojo.com/hc/en-us/articles/203730319-Data-Deletion-and-Retention

---

## Completion boundary

This document completes the **Parent/Guardian Workspace design contract** only. It does not create guardian accounts, link identities, record consent, expose student data, send messages, change schema/RLS, or implement an application route. The current visual system remains provisional and unaccepted.

**Next design task:** conduct the critical cross-role visual-system review/redesign across Student, Teacher, Admin/Operations and Parent/Guardian experiences. Audit the actual current UI and the completed design contracts, identify inconsistencies and accessibility/mobile issues, benchmark visual patterns, then propose one coherent JMT visual system and interactive prototype direction for owner review. Do not resume application programming until the design direction is explicitly accepted.
