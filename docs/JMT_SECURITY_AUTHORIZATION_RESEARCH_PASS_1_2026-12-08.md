# JMT Academy — Security & Authorization Research Pass 1

**Date:** 8 December 2026  
**Scope:** Primary-source verification + read-only inspection of approved Supabase Test project and current-main source.  
**Status:** Initial findings only; no code, SQL or configuration changes.

## 1. Primary-source claim verification

### Stanford / ACM CCS 2023 — “Do Users Write More Insecure Code with AI Assistants?”
- The paper's abstract and methods confirm a controlled user study, not a scan of production repositories.
- 54 people were recruited; after prescreening failures and dropouts, the analyzed sample was **47 participants: 33 with an AI assistant and 14 in the control group**.
- Participants completed five analyzed security-related programming tasks across Python, JavaScript and C. A sixth task was excluded because the prompt was too vague.
- The AI-assistant group wrote less-secure solutions on four of five tasks and was more likely to believe its code was secure.
- Limits: small sample, constrained lab tasks, historical assistant/model context, and no direct estimate of modern agent-built production-system breach rates.

**Correction to supplied report:** “47 participants” is accurate for the analyzed sample, but the paper recruited 54. Keep both numbers and the exclusion explanation when citing it.

Primary source: https://www.veracode.com/wp-content/uploads/2024/12/2211.03622v3.pdf  
DOI: https://doi.org/10.1145/3576915.3623157

### Veracode 2025 GenAI Code Security Report
- The 45% figure is **not** the share of production applications with vulnerabilities.
- Veracode gave more than 100 models **80 single-function code-completion tasks**: four languages (Java, JavaScript, C#, Python), four CWEs (SQL injection, XSS, log injection, insecure cryptographic algorithm), five task variants for each language/CWE pair.
- It used its SAST tool to identify the targeted insecure implementation. The report says about 55% of generations were secure and about 45% introduced one of the tested flaws.
- This does not test Supabase RLS, BOLA/IDOR, authorization/business logic, multi-file architecture, deployment controls or the complete security of a website. It is a strong reason to require security review, not a JMT risk probability.

Primary source: https://www.veracode.com/wp-content/uploads/October-2025-GenAI-Code-Security-Report-Update.pdf  
Accessible report: https://view.ceros.com/veracode/genai-code-security-report2025

### Standards and platform behavior
- OWASP API Security Top 10 2023 explicitly covers object-level authorization (API1), object-property-level authorization/mass assignment (API3), unrestricted resource consumption (API4), function-level authorization (API5), sensitive business-flow abuse (API6), misconfiguration and unsafe API consumption.
- OWASP ASVS 5.0.0 is a current verification standard; use requirement IDs as testable controls rather than treating the Top 10 as a complete checklist.
- PostgreSQL RLS policies are permissive by default and multiple applicable permissive policies combine with OR. UPDATE generally needs both an applicable UPDATE policy and SELECT access to the target rows; USING controls existing rows and WITH CHECK constrains resulting rows. A broad policy can therefore widen another policy's access.
- PostgreSQL recommends secure search_path handling for SECURITY DEFINER functions and restricting EXECUTE privileges. Supabase docs additionally warn that views may bypass underlying RLS unless security_invoker is used, and that service/secret keys bypass RLS when no user JWT is present.
- Row-level policies do not restrict which columns a role can read; use narrow grants/column privileges or a separated private-data model when field-level restrictions are needed.
- Supabase Storage uses RLS on storage.objects for upload, download, list, move, copy, update, delete and signed-URL creation. Public-bucket URLs and signed URLs have different authorization semantics; verify lifecycle and expiry behavior.

Primary references:
- OWASP API Security Top 10: https://api-security.owasp.org/editions/2023/en/0x11-t10/
- OWASP ASVS 5.0: https://asvs.owasp.org/
- PostgreSQL CREATE POLICY: https://www.postgresql.org/docs/current/sql-createpolicy.html
- PostgreSQL CREATE FUNCTION / SECURITY DEFINER: https://www.postgresql.org/docs/current/sql-createfunction.html
- Supabase RLS: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase views: https://supabase.com/docs/guides/database/views
- Supabase column-level security: https://supabase.com/docs/guides/database/postgres/column-level-security
- Supabase Storage access control: https://supabase.com/docs/guides/storage/security/access-control

## 2. Read-only JMT Test inspection

**Project used:** `cullxqklmbdiosibgois` (JMT Test, Postgres 17.11.0.018, ACTIVE_HEALTHY at inspection). The legacy project `jpoxrxjixkcgjqvyyznw` was not queried or modified. No student rows, payment proofs, credentials or secrets were read.

### Supabase Security Advisor
- **Zero critical security advisor findings** at this snapshot. This is not a penetration test and does not prove absence of vulnerabilities.
- Warnings:
  - One anonymous-executable SECURITY DEFINER RPC: `public.get_public_course_teachers(uuid)`.
  - 23 SECURITY DEFINER functions executable by authenticated users. The advisor flags their exposed RPC surface; this does not automatically mean they are vulnerable. Their authorization checks and data scope must be reviewed individually.
  - Leaked-password protection is disabled in this Test project's Auth configuration.
- Informational: RLS is enabled with no policies on `app_rate_limit_events` and `auth_rate_limit_events`. This is likely a deliberate default-deny/server-only pattern, but table grants should be confirmed before closing it.
- Public schema grants USAGE but not CREATE to `anon` or `authenticated`; `private` has no anon USAGE and neither anon nor authenticated has CREATE. Reviewed current SECURITY DEFINER functions use `search_path = pg_catalog, public, pg_temp`. Do not label the advisor warnings as confirmed exploits without per-function review.

### Confirmed access path requiring a privacy-policy decision — student profiles
The Test database currently has a SELECT policy on `public.profiles` named `profiles own admin or assigned staff read`. It allows:
- the profile owner;
- an Admin; or
- a Teacher/Staff actor for whom `can_staff_access_student(profile.id)` returns true.

The inspected SECURITY DEFINER helper `can_staff_access_student(uuid)` returns true for an active Teacher/Staff account when the student has **any enrollment row** in a course assigned to that staff member, or has a pending payment submission for that assigned course. It does not require enrollment status = active, a current paid-through period, or a current course roster state.

The `profiles` table contains personal fields including student phone, guardian name/phone, college, location, date of birth, gender, blood group and emergency contact. Authenticated has SELECT privileges on the profile columns. RLS filters rows, not columns.

The actual `app/students/manage/page.tsx` page is available to Admin/Teacher/Staff and explicitly queries and displays many of these fields, including student and guardian phones, date of birth, blood group and emergency contact. Therefore this is not merely a theoretical schema capability: it is an implemented staff-facing workflow. The remaining question is whether the breadth and duration of that access match the academy's intended privacy policy. Treat this as a **confirmed broad-access path / unresolved least-privilege decision**, not yet a proven unauthorized disclosure.

Related scope:
- `get_assigned_student_enrollments(uuid[])` returns enrollments for a Teacher/Staff member's assigned courses but does not filter enrollment status.
- Attendance, follow-up, learning-event, concept-mastery, mistake-memory and revision-task SELECT policies inspected are generally constrained to the assigned course and matching student enrollment. Several also accept any enrollment status, which may be intentional for historical academic records.
- The student-management page filters data by student IDs and relies on RLS for each dataset. No evidence from this pass established cross-course leakage in those secondary datasets.

**Candidate countermeasure (not approved or implemented):** define a field-by-role matrix. Consider splitting private contact/health/emergency fields into a restricted table or using narrow column grants/RPCs; limit Teacher/Staff visibility to fields required for a documented purpose; decide explicitly whether expired/cancelled/pending enrollments preserve roster access. Do not remove guardian-contact access blindly if it is required for student welfare or follow-up.

### Positive controls observed
- Profile self-update is narrower than its policy name alone suggests: authenticated has no table-level UPDATE grant; column-level UPDATE is limited to selected profile fields. Role and `is_active` are not updateable by authenticated users. The RLS check also requires the role to remain the caller's current role. No INSERT/DELETE policies were present in the inspected profile policy set, so RLS default-deny applies to those operations.
- `lib/supabase-admin.ts` imports `server-only`; it reads `SUPABASE_SERVICE_ROLE_KEY` only in server code. The existing guardrail test asserts no service-role key reference in selected browser sources. This is source-level evidence, not a secret scan of deployment environments.
- Assignment, submission, quiz, payment, lesson-resource and learning-intelligence policies inspected include ownership, role, assigned-course and/or active-paid-enrollment conditions. Examples: payment approval/rejection requires Admin and row-locks pending submissions; quiz answer keys are separate from student-readable question rows; quiz submission calculates scores in a guarded database function; practice-answer submission checks the student's paid enrollment and published question/course.
- The Test advisor's authenticated SECURITY DEFINER warnings need a complete per-function review. Several inspected RPCs have explicit auth.uid()/role/ownership/course checks; the warning alone is not evidence of a bypass.
- `get_public_course_teachers(uuid)` is intentionally callable anonymously and returns only the IDs and full names of active Teacher/Staff assigned to a published, non-archived course. Confirm that public teacher names and UUIDs are an approved public disclosure; if not, reduce the returned fields or restrict execution.

## 3. Initial JMT risk register

| ID | Finding | Evidence state | Initial priority | Next verification |
|---|---|---|---|---|
| AUTH-001 | Staff profile access includes broad PII and can persist for any enrollment status | Confirmed access path; policy intent unresolved | High privacy review | Owner-approved field-by-role matrix; two-course/expired-enrollment actor tests |
| AUTH-002 | Public teacher lookup exposes teacher/staff UUID + full name | Confirmed anonymous RPC; likely intentional | Medium privacy review | Confirm intended public profile contract; test only published/non-archived courses |
| AUTH-003 | 23 authenticated SECURITY DEFINER RPCs flagged | Surface confirmed; exploitability not established | High review priority | Inspect all definitions, grants, auth checks, ownership and course scoping; negative actor tests |
| AUTH-004 | Test Auth leaked-password protection disabled | Confirmed Test configuration warning | Medium hardening | Decide policy and test UX/compatibility before enabling; Production not assessed |
| AUTH-005 | Staff enrollment/profile and academic-record visibility includes historical statuses | Confirmed policy behavior; intent unresolved | Medium privacy review | Define historical access/retention and test revoked/expired/cancelled enrollment |
| AUTH-006 | Rate-limit event tables have RLS but no policies | Confirmed; likely safe default deny | Low/verify grants | Verify anon/authenticated table privileges and server-only writes |

## 4. Required Test-only actor matrix (design; not yet executed)

Actors: anonymous, Student A, Student B, Teacher assigned to Course A, Teacher assigned only to Course B, Staff assigned to Course A, Admin, inactive/revoked Teacher.

Resources: profiles and sensitive profile fields; enrollments; payment submissions/calendar; assignments/submissions/grades; quizzes/questions/answer keys/attempts; lesson resources and signed URLs; attendance; follow-ups; learning events/mastery/mistakes/revision tasks; teacher assignments.

Minimum cases:
- A student cannot read or mutate another student's records by changing UUIDs, form fields or RPC arguments.
- A Teacher/Staff member cannot access records outside assigned courses.
- A revoked or inactive Teacher/Staff member loses access.
- Expired/cancelled/pending enrollment access matches the approved policy.
- A user cannot update role, is_active, paid status, review status, owner IDs or grading fields through direct API calls.
- Anonymous users cannot invoke privileged RPCs; public teacher listing returns only approved public fields.
- Payment review, quiz scoring, attendance and grading remain server/database-authoritative and idempotent under replay/concurrency.
- Every negative case must assert both row access and field-level exposure, not merely a UI-hidden control.

No actor JWTs or authenticated E2E route were available in this pass. Do not simulate success by using service_role or bypassing RLS.

## 5. Scope and safety boundary

- Inspected GitHub source on current `main` at the previously verified head `da34ecc404e25a0462570682e95838cbfa4446b7`, including:
  - `lib/supabase-admin.ts`
  - `lib/supabase/server.ts`
  - `app/actions/academic.ts`
  - `app/actions/learning.ts`
  - `app/teacher/page.tsx`
  - `app/students/manage/page.tsx`
  - `app/api/admin/student-export/route.ts`
  - `supabase/migrations/0001_initial.sql`
  - `supabase/migrations/0011_academic_operations.sql`
  - `tests/project-guardrails.test.mjs`
- Queried only schema metadata, grants, RLS policies, SECURITY DEFINER function definitions and Supabase Security Advisor on approved Test `cullxqklmbdiosibgois`. No application rows or secrets were read.
- No code, SQL, migration history, database data, Auth setting, RLS, Storage, payment, Production configuration, deployment or branch merge was changed.
- No authenticated actor/role tests, pgTAP, browser/mobile tests or penetration tests were run.
- Existing migration provenance blocker remains separate and unresolved. Do not replay or alter migrations.

## 6. Next action

Before changing anything, finish the per-function review of all 23 authenticated SECURITY DEFINER RPCs and decide the staff/student-profile privacy contract. Then design a safe Test-only authorization suite using owner-authorized accounts/JWTs. Do not apply a migration or change Auth configuration until the owner approves the exact countermeasure and test plan.


## 7. SECURITY DEFINER review completion — source/metadata level

The Test project's complete list of 23 authenticated-executable SECURITY DEFINER functions was enumerated and their definitions inspected. This closes the initial source/metadata review, not dynamic authorization verification.

- The 22 non-public helper/RPC functions are not anonymously executable. Their definitions include explicit actor/role checks and relevant ownership, assigned-course, active-paid-enrollment, or Admin checks. Examples include Admin-only payment review/account activation/course archival; student-owned quiz/practice/revision actions; assigned-staff grading, course analytics and lesson moderation; and active paid enrollment checks for learning actions.
- `current_role()` and `is_staff()` are helper functions returning the caller's active role classification; their authenticated execution is expected.
- `get_public_course_teachers(uuid)` is the one intentionally anonymous SECURITY DEFINER RPC. It returns only teacher/staff UUID and full name for active staff assigned to a published, non-archived course. Its public nature is a product/privacy decision, not an accidental authorization bypass based on the inspected body.
- The reviewed functions use `search_path = pg_catalog, public, pg_temp`. The Test project's schema ACL shows anon/authenticated have no CREATE privilege on `public`, reducing object-shadowing exposure from those API roles. Keep fully qualified object references and secure search_path settings as a required invariant.
- The Supabase advisor's 23 authenticated-function warnings therefore represent a callable privileged-RPC surface requiring ongoing review; they are not 23 confirmed vulnerabilities. Dynamic negative tests are still mandatory.
- `record_simulation_completion` accepts a client-reported duration and explicitly records `duration_is_client_reported = true`. Treat it as a self-reported event, not proof that a simulation was genuinely completed or that time was spent.
- No reviewed function body or policy was changed.

## 8. Revised next step

The per-function source/metadata review is complete. The next substantive task is to define the owner-approved staff/student-profile field-access and historical-enrollment policy, then prepare the authorized Test actor matrix. After the owner approves the policy and provides/authorizes suitable Test identities or JWT-based E2E access, run negative tests for cross-course, expired-enrollment, revoked-staff, sensitive-column and RPC access. Do not change RLS, grants, Auth configuration or migrations before that decision and test plan.
