# Assignment Deadline Audit — Source-Only Implementation Plan V1

**Status:** Draft implementation plan; no SQL migration or database operation is authorised by this document.
**Related design contract:** [PR #105](https://github.com/hk1911369-eng/jmtacademy/pull/105)
**Base inspected:** `main` at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53` (8 December 2026).

## 1. Scope and separation

Prepare a reviewable implementation PR for the accepted assignment deadline audit contract. This plan covers the database change and its automated verification only. It does not implement assignment edit/delegation UI or server actions, and it does not authorise applying any migration to hosted Test or Production.

The implementation should preserve the separately owner-approved assignment ownership model in PR #105:
- creator retains ownership and immutable `created_by`;
- creator may grant edit-only rights to active Admin or Staff accounts;
- Teacher is not included in delegation eligibility unless separately approved;
- delegated editors cannot delete, re-delegate, change creator, or move an assignment to another course;
- delete remains creator-only.

Keep the deadline audit trigger and assignment authorization work as distinct logical units, even if repository migration ordering ultimately requires one migration PR. Avoid broad audit-framework changes.

## 2. Source facts verified

- `public.assignments` is introduced in `supabase/migrations/0011_academic_operations.sql`; it has UUID `id`, UUID `course_id`, nullable `due_at timestamptz`, non-null `created_by`, and an `updated_at` field.
- That migration creates the broad `assigned staff manage assignments` `FOR ALL` policy. Its `USING` permits Admin or course-assigned Teacher/Staff; the `WITH CHECK` requires `created_by = auth.uid()`. The separate student/teaching SELECT policy is also defined there.
- `app/actions/academic.ts` currently contains assignment creation and submission/grading actions; no assignment edit/delete/delegate/revoke actions were found in the inspected file.
- The handoff's approved-Test read-only catalog audit reports `public.audit_logs` already exists, RLS is enabled, Admin-only SELECT is the only policy, and no generic assignment deadline trigger exists there. This is Test evidence, not proof that hosted Test and current `main` are identical.
- The current repository migration directory contains 116 SQL files. It mixes legacy short numeric versions and timestamped versions; duplicate legacy numeric prefixes were previously identified.
- PR #106 adds a local migration-chain audit workflow. Its implementation normalizes migration filenames in a disposable copy and applies two explicitly local-only compatibility shims before replay. Its successful run is useful evidence that the shimmed local copy can replay; it is **not** proof that the original unmodified chain replays unchanged, nor proof of hosted Test/Production equivalence.
- The current source file `app/actions/academic.ts` confirms the application integration gap: the accepted grant model will not become a usable feature through SQL/RLS alone.

## 3. Required pre-implementation source inspection

Before writing SQL, inspect the exact current-main definitions and dependencies for:
1. `public.audit_logs`: columns, constraints, indexes, ownership, RLS, grants, existing triggers and all writers/readers.
2. Every assignment policy and trigger created or altered after migration 0011; search the entire current migration history, not just the introducing migration.
3. `public.profiles`: role enum/text values, active-account field and its constraints; confirm the exact meaning and availability of `is_active`.
4. `public.current_role()` and any active-profile helper, including SECURITY DEFINER ownership, pinned search_path, EXECUTE ACLs and fail-closed behavior.
5. Existing assignment grants/ACLs and whether table-level privileges plus RLS match the intended policy operations.
6. Existing audit trigger conventions and whether a trigger can safely derive the actor from `auth.uid()` in every supported authenticated mutation path.
7. Migration ordering and Test drift. Do not assume a Test catalog observation matches current `main`.

Do not infer schema from a stale branch or from Test alone. If any required fact cannot be established from source, stop and record it as an unresolved prerequisite rather than inventing SQL.

## 4. Proposed implementation sequence

### A. Deadline-change audit migration
- Reuse `public.audit_logs`; do not create a second audit table.
- Add a dedicated row-level `AFTER UPDATE` trigger on `public.assignments`, scoped with `WHEN (OLD.due_at IS DISTINCT FROM NEW.due_at)`.
- Record only the required event metadata: authenticated actor, assignment/course identity, action, timestamp, old deadline and new deadline. Do not copy assignment instructions, student work or unrelated personal data.
- Require non-null `auth.uid()`. An unattributed service-role mutation must fail closed; do not fabricate a user actor or silently write an anonymous audit event.
- Keep audit insertion in the same transaction as the assignment update. Audit failure must roll back the deadline update.
- Preserve existing audit-log read/write policies and unrelated audit triggers. Do not add a client-facing audit INSERT policy or general-purpose RPC.
- Verify the precise audit table schema and insert privileges before choosing the final trigger function owner/ACL. Pin a safe search_path and schema-qualify referenced objects if SECURITY DEFINER is required.

### B. Assignment ownership/delegation migration
- Replace the broad assignment `FOR ALL` policy with operation-specific SELECT, INSERT, UPDATE and DELETE policies.
- Add an assignment-scoped edit-grant relation with a single active grant per assignment/grantee, creator-only grant/revoke operations and edit-only semantics.
- Use narrowly scoped helper/RPC functions only where needed to avoid RLS recursion; require authenticated identity, fail closed, pin search_path, schema-qualify references, revoke PUBLIC/anon execution and grant only minimum authenticated execution.
- Enforce immutable `created_by`; delegated editors cannot change `course_id`. A creator-initiated course move must revoke active grants atomically.
- Preserve current student SELECT visibility, assignment submission ownership, grading boundaries and valid Admin/course-assigned Teacher/Staff assignment creation.
- Do not expand Teacher eligibility for delegation. Do not grant delete or re-delegation rights.

### C. pgTAP and test harness
- Add tests under the repository's established Supabase database-test layout only after the local test harness is proven reproducible.
- Use synthetic users, profiles, courses, assignments and grants only.
- Assert both affected-row behavior and stored-row immutability after denied operations.
- Test actor attribution, exactly-one audit event for a real deadline change, no event for unrelated/no-op updates, and transaction rollback when audit insertion fails.
- Test creator, granted Admin, granted Staff, ungranted Admin/Staff, Teacher, Student, anonymous, revoked grant, inactive grantee, cross-assignment, cross-course and role-change cases.
- Test `created_by` immutability, creator-only delete, no re-delegation, and unchanged student submission/read behavior.
- Keep local replay tests isolated from hosted credentials and linked project refs.

## 5. Measurable acceptance criteria

1. A real `due_at` change creates exactly one audit event with correct authenticated actor and exact old/new values.
2. An update that does not change `due_at` creates no deadline audit event.
3. An unauthenticated or unattributed mutation cannot produce a misleading audit event; audit failure rolls back the mutation.
4. Creator can edit and delete their assignment.
5. A creator-granted active Admin or Staff can edit only that assignment.
6. Ungranted Admin/Staff, Teacher, Student and anonymous users cannot edit another creator's assignment.
7. Delegates cannot delete, re-delegate, rewrite `created_by`, or move the assignment between courses.
8. Revocation and loss of eligible role deny the next edit authorization check.
9. Existing student visibility, submission ownership and grading behavior remain unchanged.
10. Automated PostgreSQL tests pass against the intended disposable local baseline; the test report identifies any local-only compatibility shims.
11. No hosted Test or Production database was changed as part of source implementation.

## 6. Explicit non-goals and gates

- No hosted Supabase migration application or catalog/data write.
- No Production access/change, merge, release or deployment.
- No service-role bypass for normal assignment edits.
- No new audit framework, broad audit write policy or unrelated schema cleanup.
- No UI/server-action implementation in this database PR; schedule that as a separate application PR after database contract and tests are reviewable.
- Hosted Test execution requires separate explicit owner approval and a secure owner-controlled Test Auth session/route.
- Production migration/release requires a separate approval and verified prerequisites.

## 7. First implementation action

Complete the source inspection in Section 3, beginning with the exact `public.audit_logs` definition and all migration references to it, then map every post-0011 assignment policy/trigger change. Do not write SQL until this inventory is complete.
