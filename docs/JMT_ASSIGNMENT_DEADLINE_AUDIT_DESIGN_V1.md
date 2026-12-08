# JMT Academy — Assignment Deadline Audit Design V1

**Date:** 7 December 2026 (Asia/Dhaka)  
**Status:** Design proposal only — not approved for migration or deployment  
**Scope:** Student Today P0 deadline integrity; assignment due-date changes only

## 1. Decision summary

Use the existing `public.audit_logs` table and add a dedicated row-level `AFTER UPDATE` trigger on `public.assignments`. The trigger should write one audit row only when `OLD.due_at IS DISTINCT FROM NEW.due_at`. The audit write must occur in the same transaction as the assignment update, so the deadline update and its audit record commit or roll back together.

Do not add a client-callable audit RPC, broad INSERT policy on `audit_logs`, generic all-table audit framework, or deadline-editing student UI. Do not apply a migration until the design, authorization behavior and Test-only verification route are separately approved.

## 2. Repository evidence verified on 7 December 2026

Inspected current `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`:

- `supabase/migrations/0001_initial.sql`: `audit_logs` already has `id`, nullable `actor_id`, `action`, `target_type`, nullable `target_id`, `metadata jsonb`, and `created_at`. RLS is enabled; the only policy created there is admin-only SELECT.
- `supabase/migrations/20261108221907_audit_and_scope_teacher_revision_assignments.sql`: existing precedent writes a narrowly defined audit event inside a `SECURITY DEFINER` function with a fixed `search_path`, followed by explicit PUBLIC/anon execute revocation and authenticated execute grant. This is an RPC precedent, not a generic table trigger.
- `supabase/migrations/0011_academic_operations.sql`: assignment management is an authenticated `FOR ALL` policy for Admin or course-assigned Teacher/Staff; its `WITH CHECK` requires `created_by = auth.uid()`. Student reads are limited to published assignments and active enrollment. Student submissions write to `assignment_submissions`.
- `supabase/migrations/20261108183319_protect_student_submission_integrity.sql`: assignment-submission guard protects ownership and grading fields; it does not audit assignment deadline changes.
- No generic audit trigger or assignment-specific due-date audit trigger was found in the inspected current-main migration set.
- Read-only catalog inspection of the approved Test project `cullxqklmbdiosibgois` confirmed `audit_logs` is owned by `postgres`, RLS is enabled (not FORCE RLS), and its only policy is Admin-only SELECT. The table ACL includes `authenticated=arwdxm`, but there is no authenticated INSERT/UPDATE/DELETE policy; RLS therefore continues to block direct client writes despite table-level grants.
- Test has specific audit implementations, not a generic audit framework: `finance_entries.finance_entry_audit_insert` invokes `public.audit_finance_entry_insert()`; offline roster and recording audit triggers invoke private-schema functions. No trigger on `public.assignments` writes a deadline audit event. The two existing assignment triggers are publication notification and published-content integrity.
- The Test finance audit function is owned by `postgres`, is `SECURITY DEFINER`, pins `search_path` to `pg_catalog, public, pg_temp`, and has EXECUTE ACL for `postgres` and `service_role` only. This is a useful privilege-boundary precedent, but its use of `NEW.recorded_by` is not copied as the actor source for assignment edits; the deadline event must use a verified authenticated actor and reject unattributed writes.
- The Test `assignments.due_at` column is `timestamp with time zone`. These are read-only observations of the approved Test project, not proof that Test and Production have identical grants or schema. No Test or Production data/schema was changed.

### Important existing authorization nuance

The assignment policy's `WITH CHECK(created_by = auth.uid())` means an UPDATE must leave `created_by` equal to the acting user's ID. Consequently, a course-assigned staff member or Admin who did not create the row may pass the policy's `USING` condition but fail its UPDATE `WITH CHECK`. Do not work around this by rewriting creator attribution. The audit trigger must not broaden UPDATE authorization. A separate policy decision is needed if Admins or assigned staff must edit assignments created by someone else.

No current student-facing due-date mutation action was found in `app/actions/academic.ts`; the student submission action targets `assignment_submissions`, not `assignments`.

## 3. Proposed audit event contract

Emit only for an actual due-date value change, including NULL-to-value and value-to-NULL transitions.

| Field | Proposed value |
|---|---|
| `audit_logs.actor_id` | `auth.uid()` for the authenticated creator or explicitly delegated Admin/Staff editor |
| `action` | `assignment_due_date_changed` |
| `target_type` | `assignment` |
| `target_id` | Assignment UUID as text |
| `metadata.assignment_id` | Assignment UUID |
| `metadata.course_id` | Course UUID |
| `metadata.old_due_at` | Exact prior timestamptz, or JSON null |
| `metadata.new_due_at` | Exact new timestamptz, or JSON null |
| `created_at` | Existing audit table default timestamp |

Requirements:

1. A dedicated trigger function handles only this event; it does not log assignment title/body/attachment or unrelated row updates.
2. Use a row-level `AFTER UPDATE` trigger with a `WHEN (OLD.due_at IS DISTINCT FROM NEW.due_at)` condition. Do not rely only on `UPDATE OF due_at`: PostgreSQL fires a column-specific trigger when `due_at` appears in the command's `SET` list, which can miss a final `due_at` value change made by another `BEFORE UPDATE` trigger when the caller did not name that column. The row-level `AFTER UPDATE` trigger's `WHEN` condition cheaply skips unchanged values.
3. Keep the function narrowly privileged, schema-qualify table/function references, and pin `search_path` to trusted schemas with `pg_temp` last.
4. Revoke default function execution privileges from PUBLIC/anon/authenticated as appropriate; the trigger must be created by the migration owner. No client RPC is exposed.
5. Keep `audit_logs` client INSERT policy unchanged. The trigger's privileged write is the only new path.
6. Keep the existing admin-only audit SELECT policy unchanged.
7. The event must be in the same transaction as the assignment update; if audit insertion fails, the deadline update must fail rather than commit unaudited.
8. The trigger does not create or modify assignment rows, deadlines, creator identity or publication state.
9. Require `auth.uid()` to be non-null for this event. If a service-role or other unattributed write reaches the trigger without a separately verified actor identity, raise an exception so the deadline change rolls back; never write a normal owner/delegate event with a null or invented actor.

### Actor identity boundary

The contract covers authenticated creator updates and authenticated Admin/Staff updates backed by an active creator-issued edit grant, using the acting user's JWT. A role or course assignment alone does not authorize a non-creator update. A future service-role mutation path must not be treated as an attributable creator/delegate action unless it supplies a separately verified actor identity through a trusted, non-client-spoofable mechanism. Do not silently record an unattributed service-role deadline change as a normal owner/delegate event.

## 4. Authorization contract and owner decision

The trigger is audit instrumentation, not authorization. RLS and server-side action checks remain the authorization boundary.

The owner decision recorded on 7 December 2026 is **creator-controlled ownership with explicit, creator-issued delegation**. The creator remains the default and controlling editor. Admin or Staff status alone grants no right to modify another person's assignment. The creator may explicitly grant editing permission to selected Admin/Staff users; the grant is revocable by the creator and does not transfer ownership.

The existing broad `FOR ALL` policy is not compatible with this rule: its `USING` clause can permit Admin/currently assigned teaching staff to DELETE rows even where the actor is not the creator. The implementation must replace the broad policy with separate operation-specific policies. At minimum:

- UPDATE: allow the authenticated creator, or a specifically delegated editor whose assignment-scoped grant remains active and whose current profile is active with role exactly `admin` or `staff`. Course assignment alone is not authority and is not an additional grant prerequisite under this contract. Keep `created_by` immutable.
- DELETE: creator only by default. Do not infer delete permission from an edit grant; a future separate explicit delete capability would require a distinct owner decision.
- INSERT: creator attribution must be `auth.uid()`; require the existing valid course-management/creation constraints.
- SELECT: preserve the existing role/enrollment visibility rules.
- Students and anonymous users: never edit or delete assignments.
- Revoked, expired, or role-ineligible delegated access: deny. A direct creator-issued grant is the authority for that one assignment; ordinary course assignment alone never substitutes for a grant.

No Admin or Staff override, implicit delegation, delegation chaining, or self-grant is permitted. This records the product rule; it does not authorize a migration or Test database write.

## 5. Measurable acceptance criteria

- A due-date change produces exactly one audit event with correct actor, assignment, course, old and new values.
- NULL-to-date, date-to-NULL, and date-to-different-date changes are captured exactly.
- Updating title, instructions, attachment, publication or marks without changing `due_at` produces no deadline event.
- A no-op update where `due_at` remains identical produces no event.
- Audit event and assignment update are atomic: forced audit insert failure rolls back the assignment change.
- Student, anonymous, Admin/Staff without an explicit grant, revoked/expired grants, role-ineligible grantees and cross-assignment attempts cannot change `due_at`.
- Current creator-attribution UPDATE behavior is tested and documented; no silent creator rewrite.
- Authenticated clients cannot insert, update or delete audit rows directly; only Admin can read them under current policy.
- A mutation without a verified authenticated actor (including an unattributed service-role write) fails closed and leaves the deadline unchanged.
- No deadline-editing control is exposed to students.
- No Production migration/deploy occurs as part of this work.

## 6. Test-only verification plan (not executed)

Use synthetic fixtures only in the approved Test project `cullxqklmbdiosibgois`, after a separate owner-authorised Test execution approval and a secure authenticated test route/session are available.

1. Catalog inspection: verify effective trigger, function owner, function ACL, table grants and RLS policies after migration.
2. Role matrix: anonymous, student, creator, explicitly delegated Admin, explicitly delegated Staff, ungranted Admin, ungranted Staff, revoked/expired grant, role-ineligible grantee.
3. Value matrix: NULL-to-date, date-to-NULL, changed date, no-op, non-deadline update.
4. Atomicity: induce an audit write failure in an isolated transaction and verify assignment deadline rollback.
5. Tampering: attempt direct audit row insert/update/delete from authenticated student and staff sessions.
6. Verify exact event count and before/after values; ensure no duplicate event under retries or multi-column updates.
7. Attempt an unattributed service-role deadline update in an isolated transaction and verify the trigger rejects it and the assignment remains unchanged; do not weaken this guard by accepting a client-supplied actor field.

No Test database operation or migration was performed for this design.

## 7. Benchmark and technical basis

- PostgreSQL's official trigger documentation distinguishes `UPDATE OF due_at` from a row-level `AFTER UPDATE` trigger with `WHEN (OLD.due_at IS DISTINCT FROM NEW.due_at)`: a column-specific trigger fires only when `due_at` appears in the command's `SET` list and can miss a final value change made by another `BEFORE UPDATE` trigger. Use the row-level `AFTER UPDATE` form with the `WHEN` predicate, as specified in Section 3. PostgreSQL also documents that an `AFTER` trigger sees the final row and its work remains in the triggering transaction, so an audit failure rolls back the assignment update.
- PostgreSQL's official `CREATE FUNCTION` security guidance warns that `SECURITY DEFINER` code must exclude untrusted schemas from `search_path`, put `pg_temp` last, and revoke default PUBLIC execution where appropriate.
- PostgreSQL's official trigger-function documentation provides an audit-trigger pattern that stores row-change details in a separate audit table. JMT should use the pattern narrowly rather than adopting a broad generic audit framework.
- OWASP's Logging Cheat Sheet distinguishes audit/transaction trails from security-event logs and recommends recording enough attributable context to reconstruct the event without collecting excessive data. JMT therefore records only actor, assignment/course identity, action, timestamp and the changed deadline values—not assignment content, student answers or unrelated personal data.

References:
- https://www.postgresql.org/docs/current/trigger-definition.html
- https://www.postgresql.org/docs/current/plpgsql-trigger.html
- https://www.postgresql.org/docs/current/sql-createfunction.html
- https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## 8. Explicit non-goals

- No migration creation/application or database catalog mutation.
- No changes to assignment RLS, creator attribution, server actions or UI.
- No broad audit framework or new audit table.
- No student deadline editing.
- No Test/Production database writes, Render configuration, deployments, merges or payment changes.

## 9. Review gates

This document is a design proposal only. Before implementation, review:
1. Whether the current creator-only UPDATE consequence is intended or whether a separate Admin/assigned-staff UPDATE policy is needed.
2. The exact authenticated actor assumptions for all assignment mutation paths.
3. The trigger function owner/ACL and audit-table grants in the approved Test project.
4. The Test-only E2E route/session and negative test matrix.

Only after those are accepted should a separate migration PR be prepared. Applying it to Test remains a distinct, explicitly approved operation.


## 10. Earlier policy recommendation — superseded by owner decision

The earlier recommendation in this section proposed allowing Admins and currently assigned Teacher/Staff to edit assignments created by other users based on role/course assignment alone. **That recommendation is rejected and superseded by the explicit creator-controlled delegation decision in Section 11.** It must not be used as implementation authority.

## 11. Owner-approved assignment ownership and delegation contract — 7 December 2026

**Decision:** the person who creates an assignment owns its editing authority. Admin and Staff roles do not automatically confer authority over an assignment created by someone else. The creator may choose to grant editing permission to specific Admin/Staff users. Without an explicit grant, no other user may alter or interrupt the creator's assignment.

This decision approves the authorization model, not a database migration, Test execution, Production change, or deployment.

### 11.1 Permission semantics

1. `created_by` is immutable provenance and identifies the owner/creator.
2. The creator can edit their assignment without needing a separate grant to themselves.
3. The creator may grant and revoke an **edit-only** permission for a named Admin or Staff user. A Teacher may be included only if the owner later confirms that “staff” includes Teacher accounts; until then, the first implementation should accept only the repository's Admin and Staff roles. Do not silently widen the target roles.
4. An edit grant does not transfer ownership, permit re-delegation, permit changing `created_by`, or confer delete permission.
5. Delete remains creator-only. A separate delete delegation is out of scope and requires a separate explicit owner decision.
6. A grant must be scoped to one assignment and must not authorize edits to other assignments or courses.
7. Revocation takes effect on the next authorization check. A deleted, revoked, expired, role-ineligible, or otherwise invalid grant must fail closed.
8. Admin/Staff role alone, course assignment alone, platform seniority, or possession of an assignment URL is never sufficient authority to edit another creator's assignment.
9. The creator alone may grant or revoke editors. A delegated editor cannot add another editor or modify grant records.
10. Students and anonymous users cannot edit, delete, grant or revoke assignment permissions.

### 11.2 Implementation shape to validate before coding

- Replace the existing broad assignment `FOR ALL` policy with distinct SELECT, INSERT, UPDATE and DELETE policies. In particular, eliminate the existing unintended path by which Admin/currently assigned Teacher/Staff can delete a non-owned assignment.
- Represent delegation as a dedicated assignment-scoped grant record, keyed so duplicate active grants cannot accumulate. Record assignment ID, grantee user ID, grantor/creator user ID, permission (`edit` only), creation time and revocation state/time. The grantor must equal the assignment's immutable `created_by`.
- Grant/revoke operations must be authenticated and creator-authorized. The target must have an active Admin or Staff role at grant time and every later edit. The explicit grant is scoped to the single assignment and does not depend on unrelated course-assignment membership. Do not permit client-supplied grantor identity.
- Evaluate delegation server-side and in RLS. Client-side UI visibility is not authorization. Any helper function used to avoid RLS recursion must be narrowly scoped, schema-qualified, use a pinned safe `search_path`, have explicit EXECUTE ACLs, and expose only the boolean authorization check needed. Do not expose a general privileged data API.
- Add an immutable-column guard for `created_by`; RLS `WITH CHECK` alone cannot compare OLD and NEW. Also prevent a delegated editor from moving an assignment into another course or altering permission/grant records. Keep `course_id` immutable for delegated editors; a creator-initiated course move must invalidate/revoke existing grants or require them to be reissued.
- Preserve existing student SELECT behavior and assignment-submission ownership/grade protections. Do not change audit-log read access.
- The due-date audit trigger remains separate from authorization. Its actor must be the authenticated user who actually performed the permitted update.

### 11.3 Required pgTAP authorization matrix (not yet implemented or executed)

Use synthetic identities and rows only. The tests must prove both affected-row behavior and denied-state immutability:

- Creator edits own assignment: allowed; creator UUID unchanged.
- Creator grants edit to an eligible Admin: grantee can edit only that assignment; cannot delete, re-delegate, or rewrite creator.
- Creator grants edit to an eligible Staff user: same narrow behavior.
- Admin/Staff without a grant: UPDATE denied and row unchanged; DELETE denied and row unchanged.
- Grant revoked: next UPDATE denied and row unchanged.
- Grantee loses Admin/Staff role or grant is revoked/expired: access denied.
- Grant for assignment A cannot edit assignment B, including another assignment in the same course.
- Cross-course reassignment or unauthorized destination course: denied.
- Grantee attempts to change `created_by`, grantor, grantee, permission, or revocation fields directly: denied.
- Grantee attempts to grant permission to a second user: denied.
- Student and anonymous UPDATE/DELETE/grant/revoke attempts: denied.
- Creator can revoke; delegated user cannot revoke or modify grant records.
- Existing SELECT visibility and student submission behavior remain unchanged.
- Audit trigger records one accurate event for each permitted due-date change and no event for denied/no-op/non-deadline changes.

For allowed UPDATEs, use `RETURNING` and assert the expected row was affected. For denied writes, assert zero rows or the expected denial and verify the stored row/grant remains unchanged. Test revocation and role changes in separate transactions so stale JWT claims or transaction snapshots cannot mask behavior.

### 11.4 Explicit non-authorization and safety boundaries

- No RLS migration has been written or applied by this decision.
- No Test database operation is authorized by this document update. A separate explicit Test execution approval and secure owner-controlled Test Auth session/route are still required.
- No Production change, merge, deployment, payment activation, or secret handling is authorized.
- Do not implement the earlier role-based cross-creator recommendation in Section 10; it is superseded.


## 12. Repository test-harness readiness audit — 7 December 2026

Inspected the current main tree and CI definitions after the owner decision:

- The repository has Node source-contract tests under `tests/*.test.mjs`; `package.json` runs them with `node --test tests/*.test.mjs`.
- No `supabase/config.toml` exists in the current main tree.
- No `supabase/tests/` directory or pgTAP SQL tests exist.
- The three current workflows (`.github/workflows/ci.yml`, `.github/workflows/lms-quality-checks.yml`, `.github/workflows/quality-checks.yml`) run Node tests, lint, typecheck and/or build; none starts a Supabase local stack or invokes `supabase test db`.
- The migration directory mixes legacy short numeric prefixes (`0001` through `0049`) with 14-digit timestamped migrations. It also contains duplicate short prefixes `0041` and `0042` on different filenames. This is a migration-tooling compatibility risk, not a confirmed local CLI failure; the CLI has not been run against this repository. Do not rename/rewrite historical migrations or repair any remote migration ledger as part of this feature. First prove the existing migration chain can be loaded in an isolated local environment, or document a safe test-harness alternative.
- Existing CI therefore provides source-level regression coverage, not PostgreSQL RLS execution evidence.

Supabase's current official guidance uses `supabase/tests/` pgTAP files and `supabase test db` against a local Supabase stack. The RLS guide demonstrates switching to `anon`/`authenticated`, setting JWT subject claims, and asserting that denied updates affect no rows. JMT should follow that approach only after local migration-chain compatibility is established; do not use the linked Test or Production database as a substitute for local pgTAP.

References:
- https://supabase.com/docs/guides/database/testing
- https://supabase.com/docs/guides/database/postgres/testing-row-level-security
- https://supabase.com/docs/reference/cli/introduction

No Supabase CLI, Docker, pgTAP, local database or hosted database command was run during this repository audit.


## 13. Concrete implementation contract for the separate authorization migration

This section converts the owner decision into a reviewable database contract. It is still a design artifact; no SQL migration has been created or applied.

### 13.1 Existing schema facts that constrain the design

- `public.assignments` has `id`, `course_id`, `created_by`, assignment content, publication/deadline fields and timestamps. `created_by` is NOT NULL.
- The current role enum has distinct `teacher`, `staff` and `admin` values. The owner said Admin and Staff; the first implementation must interpret that as the literal `admin` and `staff` roles. Do not silently include the separate `teacher` role in delegation eligibility. Existing course-assigned Teacher/Staff creation and read behavior must be considered separately and preserved where compatible.
- Current assignment SELECT policy allows Admin, course-assigned Teacher/Staff, or active enrolled students for published assignments. It does not explicitly guarantee visibility to the creator if the creator is no longer course-assigned.
- Current assignment management is one broad `FOR ALL` policy. It permits Admin or course-assigned Teacher/Staff in `USING`, while `WITH CHECK` requires `created_by = auth.uid()`. This is not a sound owner/delegate model and can leave a non-owner DELETE path.
- `app/actions/academic.ts` contains `createAssignment`, but no assignment edit/delete/delegate/revoke server actions were found in that file. The assignment update UI/action flow therefore needs a separate application integration task; a database policy alone will not create a usable creator delegation experience.
- `profiles.is_active` is referenced by current trusted server-side code and should be checked in the final migration against the exact latest schema before use.

### 13.2 Proposed grant record

Use a dedicated `public.assignment_edit_grants` table, assignment-scoped, with one row per assignment/grantee:

- `assignment_id` UUID FK to `assignments(id)` with `ON DELETE CASCADE`.
- `grantee_id` UUID FK to `profiles(id)`.
- `granted_by` UUID FK to `profiles(id)`, required to equal the assignment's immutable `created_by`.
- `granted_at` timestamptz, server-generated.
- `revoked_at` timestamptz nullable.
- `revoked_by` UUID nullable FK to `profiles(id)`; when revoked, must equal the creator.
- Primary key `(assignment_id, grantee_id)`; no duplicate parallel active grants.
- No client-supplied permission scope: this table represents edit-only authority. Delete, re-delegation, and grant-management are deliberately not encoded as capabilities.

A re-grant after revocation reactivates the same assignment/grantee row, refreshes `granted_at`, and clears revocation fields. If durable grant/revoke history is required, record each transition in the existing audit log or a dedicated append-only event table; do not pretend the active-state row alone is a full history.

### 13.3 Narrow database API and helper behavior

- `grant_assignment_editor(assignment_id, grantee_id)`: SECURITY DEFINER RPC; require non-null `auth.uid()`, require the caller to equal the assignment's `created_by`, reject self-grant, require the target profile to be active and have role exactly `admin` or `staff`, and upsert only the caller-owned assignment/grantee pair.
- `revoke_assignment_editor(assignment_id, grantee_id)`: SECURITY DEFINER RPC; require caller to equal the assignment creator; revoke only that exact grant. Repeated revoke may be idempotent.
- `can_edit_assignment(assignment_id)`: narrowly scoped SECURITY DEFINER boolean helper for RLS. Return true only for the creator, or an authenticated active `admin`/`staff` grantee with an active grant whose `granted_by` still equals the assignment's `created_by`. Do not accept caller-supplied creator, course, or role values. Read the authoritative assignment/grant/profile rows internally.
- All SECURITY DEFINER functions must schema-qualify referenced objects, pin `search_path` to the repository's hardened convention (`pg_catalog, public, pg_temp`), fail closed for null identity/missing profile/unknown role, revoke EXECUTE from PUBLIC and `anon`, and grant only the minimum required function execution to `authenticated`. Do not expose table-writing RPCs to anonymous users.
- Revoke direct client INSERT/UPDATE/DELETE privileges on the grant table. The creator manages grants only through the narrow grant/revoke functions. Grant-table SELECT should be creator-only unless a later UI requirement justifies exposing a narrower view.

### 13.4 Operation-specific assignment policies and immutable fields

- Remove the broad `assigned staff manage assignments` FOR ALL policy.
- SELECT: preserve existing student and course-assigned teaching visibility, and add visibility for the creator and active explicit delegate. PostgreSQL UPDATE requires row visibility; a grant that cannot see the assignment row is not a usable grant.
- INSERT: preserve the current valid creation rule (Admin or currently course-assigned Teacher/Staff) and require `created_by = auth.uid()`. This allows a Teacher/Staff to create and own an assignment without granting them implicit access to another creator's assignment.
- UPDATE: `USING` and `WITH CHECK` must call the narrow `can_edit_assignment(id)` helper. This helper must inspect the persisted assignment and current grant, not trust client-supplied values.
- DELETE: creator only (`created_by = auth.uid()`). An edit grant must never imply delete. Admin role alone must not bypass this.
- Add a BEFORE UPDATE guard that always rejects any change to `created_by`. A delegated editor must also be rejected if `course_id` changes. If the creator changes `course_id`, automatically revoke all active grants in the same transaction so an old grant cannot silently follow the assignment into a different course.
- Keep existing assignment submission SELECT/INSERT/UPDATE and grading policies unchanged. The creator/delegate assignment editor must not inherit grading or submission privileges merely from this grant.

### 13.5 Application integration and acceptance criteria

The database contract is necessary but not sufficient. Add authenticated server actions and creator-facing UI in a separate application PR:

- Creator can see current editors, grant an eligible Admin/Staff account, and revoke access.
- Only the creator sees and can invoke grant/revoke controls.
- Delegated Admin/Staff can edit only the granted assignment; the UI does not show delete, re-delegate, or course-move controls.
- Creator and delegate edits use authenticated Supabase user sessions; never use a service-role bypass for ordinary edits.
- All mutations re-check identity and authorization server-side. UI hiding is not the security boundary.
- A revocation takes effect on the next database authorization check. Existing sessions do not preserve revoked rights.
- Acceptance: creator edit/delete allowed; explicit Admin grant allows edit-only; explicit Staff grant allows edit-only; ungranted Admin/Staff cannot edit/delete; Teacher cannot receive a grant under the literal-role interpretation; revoked grant denied; grantee role loss denied; assignment A grant cannot affect B; creator cannot be rewritten; delegated course move denied; creator course move revokes grants; anonymous/student cannot grant/revoke/edit/delete; student read/submission behavior unchanged.

### 13.6 Migration and test-harness prerequisite

The repository currently has no `supabase/config.toml`, no `supabase/tests/`, and no CI job that runs a local Supabase database. Historical migration filenames mix legacy numeric versions and timestamped versions, with duplicate legacy prefixes observed. Before authoring the migration, establish in a disposable local environment whether the entire current migration chain can be loaded by the intended Supabase CLI version. Do not rename historical migrations or modify any remote migration ledger to make the test pass. If the historical chain cannot be loaded safely, document a reproducible isolated baseline strategy before writing pgTAP assertions.

The migration and pgTAP test PR must be independent of the PR #105 audit-trigger design and must not be applied to either hosted Supabase project as part of this work. Test-only hosted execution requires separate explicit approval and secure owner-controlled authentication.
