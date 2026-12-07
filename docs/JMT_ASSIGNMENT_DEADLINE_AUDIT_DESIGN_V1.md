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
- No generic audit trigger or assignment-specific due-date audit trigger was found in the inspected migration set. This is a source-repository finding, not a live database catalog query.

### Important existing authorization nuance

The assignment policy's `WITH CHECK(created_by = auth.uid())` means an UPDATE must leave `created_by` equal to the acting user's ID. Consequently, a course-assigned staff member or Admin who did not create the row may pass the policy's `USING` condition but fail its UPDATE `WITH CHECK`. Do not work around this by rewriting creator attribution. The audit trigger must not broaden UPDATE authorization. A separate policy decision is needed if Admins or assigned staff must edit assignments created by someone else.

No current student-facing due-date mutation action was found in `app/actions/academic.ts`; the student submission action targets `assignment_submissions`, not `assignments`.

## 3. Proposed audit event contract

Emit only for an actual due-date value change, including NULL-to-value and value-to-NULL transitions.

| Field | Proposed value |
|---|---|
| `audit_logs.actor_id` | `auth.uid()` for authenticated staff/Admin update |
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
2. Use a row-level `AFTER UPDATE OF due_at` trigger with a `WHEN (OLD.due_at IS DISTINCT FROM NEW.due_at)` condition.
3. Keep the function narrowly privileged, schema-qualify table/function references, and pin `search_path` to trusted schemas with `pg_temp` last.
4. Revoke default function execution privileges from PUBLIC/anon/authenticated as appropriate; the trigger must be created by the migration owner. No client RPC is exposed.
5. Keep `audit_logs` client INSERT policy unchanged. The trigger's privileged write is the only new path.
6. Keep the existing admin-only audit SELECT policy unchanged.
7. The event must be in the same transaction as the assignment update; if audit insertion fails, the deadline update must fail rather than commit unaudited.
8. The trigger does not create or modify assignment rows, deadlines, creator identity or publication state.

### Actor identity boundary

The initial contract covers authenticated Admin/assigned teaching-staff updates using a user JWT. A future service-role mutation path must not be treated as an attributable staff action unless it supplies a separately verified actor identity through a trusted, non-client-spoofable mechanism. Do not silently record an unattributed service-role deadline change as a normal staff event.

## 4. Authorization contract and unresolved policy decision

The trigger is audit instrumentation, not authorization. RLS and server-side action checks remain the authorization boundary.

Before enabling a deadline-edit action, verify and decide:

- Admin updating an assignment created by another user: currently blocked by `created_by = auth.uid()` WITH CHECK.
- Assigned Teacher/Staff updating an assignment created by another user: currently blocked by the same condition.
- Original creator who remains assigned: may update if all USING and WITH CHECK conditions pass.
- Unassigned teacher/staff: must be denied.
- Student and anonymous: must be denied.
- A staff account whose course assignment was revoked: must be denied.
- Cross-course assignment: must be denied.

Do not change the existing policy in this audit-only proposal. If broader Admin/assigned-staff editing is desired, a separate migration must preserve immutable `created_by` and explicitly scope UPDATE USING/WITH CHECK to Admin or currently assigned staff for the row's course. That is a separate authorization change and requires Test-only negative-matrix evidence.

## 5. Measurable acceptance criteria

- A due-date change produces exactly one audit event with correct actor, assignment, course, old and new values.
- NULL-to-date, date-to-NULL, and date-to-different-date changes are captured exactly.
- Updating title, instructions, attachment, publication or marks without changing `due_at` produces no deadline event.
- A no-op update where `due_at` remains identical produces no event.
- Audit event and assignment update are atomic: forced audit insert failure rolls back the assignment change.
- Student, anonymous, unassigned staff, revoked staff and cross-course attempts cannot change `due_at`.
- Current creator-attribution UPDATE behavior is tested and documented; no silent creator rewrite.
- Authenticated clients cannot insert, update or delete audit rows directly; only Admin can read them under current policy.
- No deadline-editing control is exposed to students.
- No Production migration/deploy occurs as part of this work.

## 6. Test-only verification plan (not executed)

Use synthetic fixtures only in the approved Test project `cullxqklmbdiosibgois`, after a separate owner-authorised Test execution approval and a secure authenticated test route/session are available.

1. Catalog inspection: verify effective trigger, function owner, function ACL, table grants and RLS policies after migration.
2. Role matrix: anonymous, student, assigned creator, assigned non-creator, unassigned teacher/staff, Admin creator, Admin non-creator, revoked assignment.
3. Value matrix: NULL-to-date, date-to-NULL, changed date, no-op, non-deadline update.
4. Atomicity: induce an audit write failure in an isolated transaction and verify assignment deadline rollback.
5. Tampering: attempt direct audit row insert/update/delete from authenticated student and staff sessions.
6. Verify exact event count and before/after values; ensure no duplicate event under retries or multi-column updates.

No Test database operation or migration was performed for this design.

## 7. Benchmark and technical basis

- PostgreSQL's official trigger documentation confirms row-level triggers can be limited to column updates and a trigger executes in the same transaction as the triggering statement; an error rolls back both. This supports a narrowly scoped `AFTER UPDATE OF due_at` audit event rather than a client-managed second write.
- PostgreSQL's official `CREATE FUNCTION` security guidance warns that `SECURITY DEFINER` code must exclude untrusted schemas from `search_path`, put `pg_temp` last, and revoke default PUBLIC execution where appropriate.
- PostgreSQL's official trigger-function documentation provides an audit-trigger pattern that stores row-change details in a separate audit table. JMT should use the pattern narrowly rather than adopting a broad generic audit framework.

References:
- https://www.postgresql.org/docs/current/trigger-definition.html
- https://www.postgresql.org/docs/current/plpgsql-trigger.html
- https://www.postgresql.org/docs/current/sql-createfunction.html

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


## 10. Recommended policy decision (design recommendation, not owner approval)

**Recommendation:** preserve created_by as immutable provenance, but permit Admins and currently assigned Teacher/Staff to update assignments for their authorised course. The current policy appears to conflate two separate concepts:

- **Creation provenance:** who originally created the assignment; this must not change during an edit.
- **Current authority:** whether the actor is an Admin or currently assigned teaching staff for the assignment's course; this should determine who may edit/delete it.

This recommendation is preferable to creator-only editing because the existing policy's USING clause explicitly recognises Admin and assigned Teacher/Staff as managers, while its WITH CHECK(created_by = auth.uid()) silently narrows successful UPDATEs to the original creator. It also preserves a reliable creator field instead of rewriting history to make the policy pass.

A future policy change should use a dedicated FOR UPDATE policy (not a broad FOR ALL policy) with:
- USING: Admin OR currently assigned Teacher/Staff for the existing row's course.
- WITH CHECK: the same Admin/current-assignment condition for the resulting row's course, plus immutable creator identity.
- Separate INSERT policy: require created_by = auth.uid() and Admin/current assignment.
- Separate DELETE policy: Admin/current assigned staff only, with no creator rewrite.
- Separate SELECT policy remains role/enrollment scoped.

Important implementation constraint: PostgreSQL RLS policies cannot directly compare OLD and NEW values. Do not try to enforce immutable creator attribution by naively querying the same RLS-protected row from WITH CHECK; that risks recursion and is not a valid OLD/NEW comparison. The implementation design must choose a safe immutable-column guard (for example, a narrowly scoped BEFORE UPDATE trigger that rejects changes to created_by) and independently authorise the update using the current course assignment. The trigger must not grant write authority.

**Why not creator-only?** It makes legitimate staff handover and Admin oversight brittle: a staff member who did not create the row cannot correct a deadline even when assigned to the course. It can also strand content when the creator leaves. If JMT intentionally wants creator-only editing, it must explicitly change the USING rule to creator-only too, rather than presenting Admin/assigned staff as managers while blocking their updates at WITH CHECK.

### Required policy regression suite before any migration is accepted

Follow Supabase's current RLS testing guidance: use pgTAP tests under supabase/tests/, assert both permitted and denied writes, use UPDATE ... RETURNING to prove an allowed update actually affected the row, and prove denied writes leave the row unchanged. The repository currently has no supabase/tests/ files on main; that absence is a test-infrastructure gap to address in the policy PR.

Required cases:
- Admin updates assignment created by another user; creator UUID remains unchanged.
- Assigned Teacher updates assignment created by another user; creator UUID remains unchanged.
- Assigned Staff updates assignment created by another user; creator UUID remains unchanged.
- Original creator who is still assigned can update.
- Formerly assigned/revoked teacher or staff cannot update.
- Unassigned teacher/staff cannot update.
- Student and anonymous cannot update or delete.
- Admin/assigned staff cannot move the assignment to a course they do not manage.
- A direct attempt to rewrite created_by is rejected for every actor, including Admin.
- Insert still requires created_by = auth.uid().
- Delete is restricted to current Admin/assigned staff.
- Read policies remain unchanged and students continue to see only published work in active enrollment.

This is a recommendation for review. It does not change the current policy, grant permission, or authorise a migration. Separate owner acceptance and approved Test-only execution remain required.
