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


## 8. Source inventory — first pass (8 December 2026)

This section records source-level facts verified after the owner accepted the design contract. It supersedes any assumption that the earlier implementation plan's source inventory was already exhaustive.

### Audit log definition and source writers

- `supabase/migrations/0001_initial.sql` defines `public.audit_logs` with:
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `actor_id uuid REFERENCES public.profiles(id)` (nullable; no `ON DELETE` action specified)
  - `action text NOT NULL`
  - `target_type text NOT NULL`
  - `target_id text` (nullable)
  - `metadata jsonb NOT NULL DEFAULT '{}'`
  - `created_at timestamptz NOT NULL DEFAULT now()`
- The same migration enables RLS and creates only the `staff read audit` SELECT policy, whose predicate is `public.current_role()='admin'`. It does not create an INSERT policy. The base migration does not explicitly define table grants, owner, FORCE RLS, or audit-log indexes; those cannot be inferred from this source file.
- Source audit writers identified in the inspected migrations:
  1. `supabase/migrations/0036_align_mode_aware_billing_schema.sql` defines `public.approve_manual_payment_submission(uuid,text)` as SECURITY DEFINER with an empty search_path and inserts a `manual_payment_approved` event using `auth.uid()`.
  2. `supabase/migrations/20261108221907_audit_and_scope_teacher_revision_assignments.sql` defines `public.assign_teacher_revision_task(...)` as SECURITY DEFINER with `search_path TO pg_catalog, public, pg_temp` and inserts a `teacher_revision_assigned` event using `auth.uid()`.
- These are source-level examples of privileged transactional audit writes. They are not generic audit triggers. The exact function owners, current EXECUTE ACLs, table ACLs and effective RLS bypass behavior in each hosted environment remain unverified from repository source alone.

### Assignment policies and triggers — first pass

- `0011_academic_operations.sql` creates the `assignments scoped read` SELECT policy and the broad `assigned staff manage assignments` FOR ALL policy. The latter's USING permits Admin or course-assigned Teacher/Staff, while WITH CHECK requires `created_by = auth.uid()` and repeats the role/course-assignment test.
- The same migration grants authenticated users SELECT, INSERT, UPDATE and DELETE table privileges across assignments and related academic tables. Effective access is therefore controlled by the combination of SQL privileges, RLS policies and triggers; the broad grant does not itself grant row access.
- `20261108183319_protect_student_submission_integrity.sql` and `20261108183352_fail_closed_submission_role_guards.sql` define a BEFORE UPDATE trigger on `public.assignment_submissions`, not on `public.assignments`. It protects submitted answer ownership and grading fields; it does not audit or guard assignment deadline edits.
- `20261108205040_revoke_client_execution_of_new_trigger_functions.sql` revokes client EXECUTE for the submission guard trigger function; again this is not an assignment-row trigger.
- `20261108205520_fail_closed_course_assignment_admin_guard.sql` hardens the course-teacher assignment replacement RPC; it does not alter `public.assignments` RLS.
- `20261108221907_audit_and_scope_teacher_revision_assignments.sql` writes an audit row for a teacher-created revision task, not for `public.assignments`.
- `20261110251000_fix_practical_assignment_publication_timestamp_integrity.sql` guards a separate practical-lab assignment entity; it is not a trigger on `public.assignments`.
- No later migration among the directly inspected assignment/submission/teacher-revision/practical-assignment candidates was found to create a trigger on `public.assignments` or replace its broad management policy. This is a scoped first-pass finding, not yet a certified exhaustive repository-wide search.

### Identity and active-profile caveat

- `0001_initial.sql` defines `public.app_role` initially as `student, teacher, admin` and `public.current_role()` as a SECURITY DEFINER SQL function returning the profile role for `auth.uid()`. The original function does not test an active-account column.
- Later source migrations use the `staff` role and reference `profiles.is_active`, showing the role/profile schema evolves after the initial migration. The exact final `profiles` DDL, active-account constraint/default, final `current_role()` definition, owner, function ACL and all replacements still require a complete source trace before writing SQL.
- The source migration `20261108120926_remove_broad_active_account_policies.sql` explicitly says active-account checks remain in `public.current_role()`, but the exact current function definition must be identified and verified rather than inferred from this comment.
- `0024_restrict_anonymous_role_helper_execution.sql` revokes PUBLIC/anon execution of `current_role()` and `is_staff()`, then grants them to authenticated and service_role. Subsequent changes may further affect function definitions or ACLs; inspect the final effective migration state.

### Remaining source inventory blockers

1. Exhaustively locate every source definition/replacement/grant/revoke involving `public.audit_logs`, `public.current_role()`, `public.profiles.is_active`, and every policy/trigger on `public.assignments`; inspect relevant full files and record blob SHAs.
2. Verify the final `profiles` table definition and enum values, including `staff` and `is_active`.
3. Establish exact source-level grants/owners/SECURITY DEFINER status for the two existing audit writer functions and effective audit table privileges; hosted Test catalog evidence is not a substitute for current-main source.
4. Verify that the accepted trigger's `auth.uid()` actor contract is compatible with all legitimate assignment mutation paths; service-role or background updates without a user JWT must remain blocked or be given a separately approved attribution contract.
5. Reconcile migration-chain defects and Test drift before any Test migration; PR #106's normalized/shimmed replay is diagnostic only.

**No SQL has been authored or applied.** The next safe action is to finish this source inventory, not to start a migration.


## 9. Exhaustive current-main source inventory and Test catalog comparison — 8 December 2026

This section supersedes the first-pass findings and remaining-source-inventory checklist in Section 8. The current-main migration tree was enumerated at `e6c7fb6c66323f1b4493be3bf0a20134026f0f53` (116 SQL migration files, tree not truncated). Relevant definitions, replacements, grants/revokes, assignment policies and trigger candidates were searched across that migration set; the files listed below were fetched and their blob SHAs recorded. This is a source inventory, not a claim that Production has the same catalog.

### 9.1 Audit table, policy and source writers

- `0001_initial.sql` (blob `f757ec92be131b0c1f876121aa0d600bc7d065cd`) defines `public.audit_logs`: UUID primary key/default, nullable `actor_id` FK to profiles, non-null `action` and `target_type`, nullable text `target_id`, non-null JSONB `metadata` defaulting to `{}`, and non-null `created_at` defaulting to `now()`. RLS is enabled. The only policy created here is Admin-only SELECT named `staff read audit`.
- `20261108131404_scope_user_and_staff_policies_to_authenticated.sql` (blob `f140e8230b6e70fe767c68b66a330a9c4359e896`) changes that policy's target to `authenticated`; it does not add an audit write policy.
- `0023_restrict_anonymous_table_privileges.sql` (blob `16b564cfaa975d2d1139b5dee6dfcf23beb430fa`) revokes all table privileges in `public` from `anon`; it does not grant audit-log DML to authenticated.
- `0026_index_uncovered_foreign_keys.sql` (blob `c48d9ff6be5721203773fc9187e173271a0d14c2`) adds `audit_logs_actor_id_idx`.
- The complete source writer history identified:
  1. `0004_secure_manual_payment_workflow.sql` (blob `c24fc4a0546bc59bd99543c0150267eb34fca8c6`) first defines SECURITY DEFINER approve/reject manual-payment functions that insert audit rows. The reject function remains the source definition; the approve function is replaced by later migrations.
  2. `0007_learning_content_and_teacher_scope.sql` (blob `b2699dcdfbbf70a8d3b9dfa4976e13eb17aa61e0`), `0008_admission_and_monthly_fees.sql` (blob `0546989289c8a2ebc54996329a1cd78e42dcaa16`), and `0019_mode_aware_enrolment_billing.sql` (blob `ad11e161383493a3078da96dd9a897eb5d3794bd`) successively replace the manual-payment approval writer; these are historical definitions, not additional final writer paths.
  3. `0017_finance_entries.sql` (blob `a0b67bed6af6cfeb7f3a028b5fe9fb84d85c4ff4`) defines the SECURITY DEFINER `audit_finance_entry_insert()` trigger function and an AFTER INSERT trigger on `finance_entries`. It uses `NEW.recorded_by` as actor, pins an empty source search_path, and revokes direct EXECUTE from PUBLIC/anon/authenticated.
  4. `0036_align_mode_aware_billing_schema.sql` (blob `88bf10b602a9cc3ec66d4164cb12c1fd7a2a25cb`) is the final current-main definition of `approve_manual_payment_submission(uuid,text)`; SECURITY DEFINER, empty source search_path, authenticated actor via `auth.uid()`, explicit PUBLIC/anon EXECUTE revocation and authenticated EXECUTE grant.
  5. `0047_course_archive_student_deactivation.sql` (blob `29129b8874a49830ed218a91a243c2ce847275f7`) defines `set_student_account_active(uuid,boolean)` and `set_course_archived(uuid,boolean)`; both are SECURITY DEFINER, use empty source search_path, require an authenticated Admin, and write attributable audit events using `auth.uid()`.
  6. `20261108221907_audit_and_scope_teacher_revision_assignments.sql` (blob `77addf9d786eb39d30b54419c24de2c8df405466`) defines `assign_teacher_revision_task(...)`; SECURITY DEFINER with `search_path TO pg_catalog, public, pg_temp`, validates active staff/student/course/paid entitlement, and writes `teacher_revision_assigned` using `auth.uid()`.
- `0002_manual_payment_review.sql` (blob `8b804f8bce0b71f4bf253bf28702ea97b2619ebe`) contains an audit reference in a comment, not an additional writer.
- No generic all-table audit trigger and no current-main trigger on `public.assignments` that records deadline changes were found. The existing finance trigger and narrow RPC writers are separate patterns; do not convert them into a generic audit framework.

### 9.2 Role and active-profile source state

- `0001_initial.sql` (blob above) initially defines `public.app_role` as `student, teacher, admin` and an initial SECURITY DEFINER `current_role()` that returns the profile role for `auth.uid()`, without checking active status.
- `0009_student_management.sql` (blob `40b600653004b4415255f7fd91f605c86a62f920`) introduces Staff-role usage and staff-aware policies/guards.
- `0047_course_archive_student_deactivation.sql` adds `profiles.is_active boolean NOT NULL DEFAULT true` and replaces `current_role()` with a SECURITY DEFINER SQL function that returns a role only for the authenticated profile when `is_active IS TRUE`. It revokes PUBLIC/anon execution and grants authenticated/service_role execution.
- `0024_restrict_anonymous_role_helper_execution.sql` (blob `20638ab4ea88c5f26b4e0bea0c62f5368e283c9b`) earlier revokes PUBLIC/anon execution of `current_role()` and `is_staff()`; `0043_staff_notice_visibility.sql` (blob `a7bb9e07d1a3aced06d856e89ea86cec02c228e4`) replaces `is_staff()` and grants it to authenticated after revoking PUBLIC/anon.
- `20261108184125_restrict_profile_update_columns.sql` (blob `5106f42cf526c904351835cd4471ad13825fe235`) revokes broad authenticated profile UPDATE and re-grants only a safe column list; `is_active` is not in that list.
- Current-main source establishes the above definitions. Live Test catalog below independently confirms role enum and active-profile column/default.

### 9.3 Assignment policy and trigger history on current main

- `0011_academic_operations.sql` (blob `d2bed0b7da3b7e3bae9546a111436823e0747bd0`) creates `public.assignments` with `course_id`, nullable `chapter_id`, title/instructions/attachment, nullable `due_at timestamptz`, marks, publication flag, non-null `created_by`, and timestamps. It enables RLS, creates a scoped SELECT policy, and creates the broad authenticated `assigned staff manage assignments` FOR ALL policy. It grants authenticated SELECT/INSERT/UPDATE/DELETE.
- `0019_mode_aware_enrolment_billing.sql` (blob above) and `0036_align_mode_aware_billing_schema.sql` replace the assignment SELECT policy as enrolment/billing rules evolve; neither replaces the broad assignment management policy.
- `0012_in_app_notifications.sql` (blob `c1ed68b9d3cddaad3397ff04745d1d77dab05455`) creates `assignment_published_notification`, an AFTER INSERT OR UPDATE OF published notification trigger. It is not an audit trigger.
- `0049_student_submission_role_guards.sql` (blob `911de77f455567600b905f4086ddcfa259b09596`) changes student submission policies; its references to `public.assignments` are lookup predicates, not policies on the assignment table.
- `20261108183319_protect_student_submission_integrity.sql` (blob `52f7bf05da23362542b3980b14806c3b9d6e1565`) and `20261108183352_fail_closed_submission_role_guards.sql` (blob `172f2d8c19101f011dbf0050f17e27a2661af9b2`) guard `assignment_submissions`, not `assignments`.
- `20261108205040_revoke_client_execution_of_new_trigger_functions.sql` revokes client EXECUTE on submission-guard functions; `20261108205520_fail_closed_course_assignment_admin_guard.sql` (blob `1f1dbd303940b0fb277769c1b23cac6af9545a4f`) hardens the separate `course_assignments` replacement RPC; `20261110251000_fix_practical_assignment_publication_timestamp_integrity.sql` (blob `06de26695998d25ef9576bc0d98d5527e995d2a7`) concerns a separate practical-lab assignment entity.
- Across the current-main migration set, no assignment due-date audit trigger or later replacement of the broad assignment-management policy was found. This conclusion is limited to the enumerated current-main source tree; it does not describe Test's additional branch-only migrations.

### 9.4 Approved Test catalog — read-only SQL, 8 December 2026

Project `cullxqklmbdiosibgois` was confirmed `ACTIVE_HEALTHY`. Two successful read-only catalog queries inspected owners, ACLs, RLS flags, policies, columns, function definitions/configuration, triggers and indexes. An initial query using unsupported `has_table_privilege(...,'ALL')` failed with PostgreSQL error 22023; it made no changes. The corrected SELECT queries succeeded. No Test schema/data writes were performed.

- `public.audit_logs`: owner `postgres`; RLS enabled; FORCE RLS false; anon has no table privileges; authenticated and service_role have table-level CRUD privileges. Its only policy is authenticated Admin-only SELECT. There are no authenticated INSERT/UPDATE/DELETE policies, so table grants alone do not authorize direct client DML under RLS. Columns match the source definition; primary-key and actor_id indexes exist.
- `public.current_role()`: owner `postgres`; SECURITY DEFINER; live search_path `pg_catalog, public, pg_temp`; effective EXECUTE ACL includes postgres, authenticated and service_role, not PUBLIC or anon.
- Current Test `app_role` enum is `student, teacher, admin, staff`. `profiles.is_active` is boolean, NOT NULL, default true.
- Audit writer function catalog: `approve_manual_payment_submission`, `reject_manual_payment_submission`, `set_student_account_active`, `set_course_archived` and `assign_teacher_revision_task` are owned by postgres, SECURITY DEFINER, with the live pinned search_path and EXECUTE restricted to postgres/authenticated/service_role. `audit_finance_entry_insert()` is owned by postgres, SECURITY DEFINER, with EXECUTE restricted to postgres/service_role only. No PUBLIC/anon EXECUTE was present for these functions.
- `public.assignments`: owner postgres; RLS enabled; FORCE RLS false; authenticated has table-level CRUD, anon has none. Its live columns include nullable `due_at timestamptz` and non-null `created_by uuid`.
- Test has four operation-specific assignment policies: scoped SELECT; constrained staff/Admin INSERT; Admin-only UPDATE; Admin-only DELETE. This is materially different from current-main migration 0011's broad FOR ALL policy.
- Test has two triggers on `public.assignments`: AFTER INSERT OR UPDATE OF `published` notification; and BEFORE INSERT OR UPDATE OR DELETE `lock_assignment_content_after_publish`. The latter invokes `enforce_assessment_content_draft_integrity()`, which is SECURITY INVOKER, owner postgres, pinned search_path, and rejects non-Admin edits/deletes of published assessment content and course moves by non-Admin teaching staff. There is no due-date audit trigger.
- Test's `assignment_submissions` has separate BEFORE INSERT/UPDATE integrity triggers and an AFTER version-history/graded-notification path. Do not confuse these with assignment-row triggers.

### 9.5 Why Test differs from current main — traced branch source

- Test's migration ledger contains 259 applied entries. It includes `20261110115355 lock_published_assessment_content` and `20261110115408 restrict_teacher_direct_writes_to_supported_workflows`, as well as the already-approved offline migrations `20261126072557` and `20261126073045`.
- The first two assessment migrations are present on the unmerged branch `audit/jmt-master-prompt-follow-through` (PR #42), not in the current-main tree:
  - `20261110115355_lock_published_assessment_content.sql`, blob `539092e41653a1f808dbabe48fd7ee536462c66d`, creates the published-content integrity trigger observed in Test.
  - `20261110115408_restrict_teacher_direct_writes_to_supported_workflows.sql`, blob `63b3c8326c72f9a55ad1d132d0aa101af2100aff`, drops the broad `assigned staff manage assignments` policy and creates the exact three assignment DML policies observed in Test.
- PR #42 is still OPEN/DRAFT/UNMERGED, head `5574013d5ee2e6f02a7a487ca30ecd4e7ca3927a`, base recorded as `883b07a2c8abf916df96c5f2a68db9877aaaad65`; it is a large, older-base branch and must not be merged as a shortcut. Its exact-head Quality workflow `43616049719` completed SUCCESS; no submitted reviews; five issue comments.
- This explains the specific assignment-policy/trigger difference: Test contains behavior sourced from PR #42's unmerged branch. The migration ledger also contains many other Test-applied migrations not represented in current main, including offline-recording migrations from PR #73.
- Current main has 116 migration files; Test's migration ledger has 259 entries. Do not treat those counts as equivalent schema versions or assume the PR #106 normalized/shimmed local replay proves the unmodified main chain matches Test.

### 9.6 Implementation implications and remaining gates

1. The accepted creator/delegation contract must be implemented against both known assignment baselines: current-main's broad FOR ALL policy and Test's separate INSERT/UPDATE/DELETE policies. The migration must explicitly remove whichever legacy policy names exist and create one consistent operation-specific policy set without leaving permissive policy OR-combinations behind.
2. Preserve the Test published-content integrity trigger. The owner-approved assignment edit/delegation model does not approve weakening published assessment immutability. Define and test the exact draft/published behavior for creator and delegated Admin/Staff; a delegated Staff member must not bypass the existing published-content guard.
3. Add a dedicated immutable-`created_by` guard and delegated course-move restriction. A creator-initiated course move must revoke existing grants atomically, as required by the accepted contract.
4. Keep deadline audit instrumentation separate from assignment authorization. The trigger must record only authenticated actor and deadline-change metadata, and must fail closed on an unattributed write.
5. Reconcile the 259-entry Test migration ledger against the current-main 116-file migration tree and the relevant unmerged branch sources before any hosted Test execution. Do not rewrite or reset the Test migration ledger. Production catalog was not queried; the old cleaned project remains untouched.
6. The Test read-only catalog queries do not constitute authenticated role-matrix E2E, pgTAP, browser/device QA or Production verification.

**Source inventory status:** complete for the current-main migration tree and relevant Test catalog objects listed above. **Migration implementation status:** not started; no SQL migration or pgTAP test has been authored/applied.

**Single next task:** reconcile the full Test migration ledger with current-main and unmerged branch migration sources. First action: build a version-to-file/branch mapping for all 259 Test migration entries, starting with the Test-only assessment migrations already traced to PR #42 and the offline migrations already traced to PR #73; identify the exact clean migration baseline for a future draft implementation without changing any database.


## 10. Initial Test migration-ledger mapping — 8 December 2026

A first name-based reconciliation was run against the 259 Test migration ledger entries and migration trees from current `main`, PR #42's `audit/jmt-master-prompt-follow-through` head, and PR #73's `feat/offline-recording-entitlements` head. Matching normalized migration basenames (not version prefixes, because the Test ledger contains generated timestamps) produced:

- 101 Test entries whose migration names match files present on current `main`.
- 142 entries whose names match files present on PR #42's branch but absent from current `main`.
- 4 entries whose names match files present only on PR #73's branch.
- 12 entries not matched in those three trees.
- A follow-up search across selected candidate branches located `0047_profile_active_flag.sql` (blob `8eb83f47cfd97e8cc18f29217ba9ac88c78c99b3`) on `fix/align-profile-active-flag`. Therefore 11 ledger entries remain unmapped after that additional branch check.

This is a name-based first-pass reconciliation, not a claim that all 259 migration SQL bodies have been compared byte-for-byte or that migration ordering is safe. Several ledger entries reuse the same migration name under different version IDs; duplicates must remain separate ledger records and be reconciled, not silently deduplicated. The combined `jmt_academy_remaining_0009_0020` entry and the remaining unmatched names still require source provenance. The exact source for the Test-only assessment policies is already established: PR #42's migrations `20261110115355` and `20261110115408`. The two offline migrations are established on PR #73.

**Next reconciliation action:** locate the remaining 11 source files/temporary migration artifacts and map every Test ledger version to its exact source commit/blob and application order. Then compare relevant SQL bodies where the same logical migration exists on multiple branches. Do not edit the Test ledger, reset the project, or apply any migration during reconciliation.


## 11. Candidate semantic counterparts for unmatched Test ledger entries — not confirmed

Additional branch-tree inspection found similarly purposed migrations on PR #42's branch, but their basenames and migration versions differ from the unmatched Test ledger records. They are candidates for investigation only; do not mark them as exact source mappings without comparing the original SQL body or recovering the temporary artifact:

- Test ledger `refresh_guard_payment_approval_period_and_fees`: candidate `20261109150000_guard_payment_approval_period_and_fees.sql`, PR #42 blob `909d55fffdf55dc8d9501720306b3e0a2ca8929a`.
- Test ledger `limit_assessment_grade_guard_to_inserts`: candidate `20261109170000_enforce_assessment_grading_integrity.sql`, PR #42 blob `c74c6ca1300d296826476fbd25cbdddc1979e751`.
- Test ledger `revoke_direct_quiz_attempt_updates` (two distinct version IDs): candidate `20261109282000_revoke_client_payment_and_quiz_mutations.sql`, PR #42 blob `dc46723b2f870fc83c6dd5a63526f9f57983a901`. This file revokes direct client mutations on payment and quiz tables; equivalence to both Test ledger entries is not established.
- Test ledger `add_double_pendulum_virtual_lab_template`: candidate `20261110150000_add_double_pendulum_simulation.sql`, PR #42 blob `d0b9e55ef283dc47f1b72196e34b97097e26c6dc`.
- Test ledger `add_biology_photosynthesis_lab` (two distinct version IDs): candidate `20261110254900_add_photosynthesis_lab.sql`, PR #42 blob `19533594882ed8979cb9905913a26aefaf5d116a`. The Test entries may be earlier template/seed stages; do not collapse them into the later catalog migration.
- No exact source file for `restrict_payment_approval_trigger_execute` or `allow_photosynthesis_template` was found in the selected current-main, PR #42, PR #73, setup, payment-fix, or selected security branch trees.
- No exact `jmt_academy_remaining_0009_0020` migration file was found on the setup branch; that branch contains the original numbered 0001–0020 files. The Test ledger's combined entry may reflect a bundled migration applied from a temporary working tree.

GitHub path-history queries for the exact missing timestamped filenames returned no commits on PR #42's branch. The remaining task is to recover the actual temporary SQL artifact or prove its absence and document the resulting provenance gap. Do not infer equivalence from similar names or current catalog state alone.


## 12. Provenance recheck across selected live branch heads — 8 December 2026

The Test ledger and branch mapping was recomputed using normalized migration basenames on this date. This avoids a false mismatch for entries whose ledger `name` itself includes the original numeric/timestamp prefix.

**Recomputed result (259 distinct Test ledger records):**
- 101 match migration basenames on current `main`.
- 142 match basenames present on PR #42's branch but absent from current `main`.
- 4 match basenames present on PR #73's branch but absent from both current `main` and PR #42.
- 1 additional record, `0047_profile_active_flag`, matches a file on `fix/align-profile-active-flag`.
- 11 remain without an exact basename match in those source trees.

The 11 exact unresolved ledger records are:
1. `20261107152209 / jmt_academy_remaining_0009_0020`
2. `20261109100748 / refresh_guard_payment_approval_period_and_fees`
3. `20261109100830 / restrict_payment_approval_trigger_execute`
4. `20261109101305 / limit_assessment_grade_guard_to_inserts`
5. `20261109125125 / revoke_direct_quiz_attempt_updates`
6. `20261109125340 / revoke_direct_quiz_attempt_updates` (separate ledger version; do not deduplicate)
7. `20261109161755 / add_double_pendulum_virtual_lab_template`
8. `20261110073023 / allow_photosynthesis_template`
9. `20261110073027 / add_biology_photosynthesis_lab`
10. `20261110074526 / allow_photosynthesis_template` (separate ledger version; do not deduplicate)
11. `20261110074533 / add_biology_photosynthesis_lab` (separate ledger version; do not deduplicate)

A further 31 selected branch heads were inspected for exact matching filenames, including course archive, billing, payment-proof, active-account, discussion, security, learning-progress, student dashboard and virtual-lab branches. No additional exact matching file was found. Together with current main, PR #42, PR #73 and the profile-active branch, the exact-name scan covered 35 selected branch heads. This was not a full scan of all 97 repository branches, so do not describe it as exhaustive across every branch.

Semantic candidates from PR #42 remain unconfirmed:
- `refresh_guard_payment_approval_period_and_fees` ↔ `20261109150000_guard_payment_approval_period_and_fees.sql` (blob `909d55fffdf55dc8d9501720306b3e0a2ca8929a`).
- `limit_assessment_grade_guard_to_inserts` ↔ `20261109170000_enforce_assessment_grading_integrity.sql` (blob `c74c6ca1300d296826476fbd25cbdddc1979e751`).
- Both `revoke_direct_quiz_attempt_updates` records ↔ possible `20261109282000_revoke_client_payment_and_quiz_mutations.sql` (blob `dc46723b2f870fc83c6dd5a63526f9f57983a901`); not proven to be two separate source files or equivalent SQL.
- `add_double_pendulum_virtual_lab_template` ↔ possible `20261110150000_add_double_pendulum_simulation.sql` (blob `d0b9e55ef283dc47f1b72196e34b97097e26c6dc`).
- Both photosynthesis lab/template pairs ↔ possible `20261110254900_add_photosynthesis_lab.sql` (blob `19533594882ed8979cb9905913a26aefaf5d116a`); the earlier template-seed stages cannot be collapsed into this later catalogue migration without source evidence.
- No exact file was found for `restrict_payment_approval_trigger_execute`, `allow_photosynthesis_template`, or the combined `jmt_academy_remaining_0009_0020` artifact. The setup branch contains original numbered migrations 0001–0020 but not that combined filename.

**Provenance conclusion:** GitHub source evidence currently available does not recover the exact SQL body for these 11 Test ledger entries. The Test migration ledger stores version/name metadata, not the original SQL body. Current catalog state may show some resulting effects but cannot prove the historical SQL text, ordering or source commit. Unless a separate owner-held local backup/archive is found, these 11 records must be treated as a documented source-provenance gap. Do not reconstruct or replay them by guessing, and do not change the Test ledger.

**Next action:** record this bounded provenance gap in the handoff and continue only with source-only preparation. Before any hosted Test execution, the owner must explicitly approve the exact migration and provide a secure owner-controlled Test Auth/E2E path. Production remains outside scope.


## 13. Recovered consolidated 0009–0020 SQL candidate — 8 December 2026

A deeper inspection of the setup branch's complete SQL file list recovered a likely source artifact that the earlier migration-directory-only filename scan missed:

- Branch: `setup/jmt-academy-one-shot-db-0009-0020`
- Branch head / adding commit: `e82647bcabd30b63802e5a30580f1036d0597907`
- Commit timestamp: `2026-11-07T15:02:48Z`
- Path: `supabase/JMT_ACADEMY_REMAINING_DATABASE_SETUP_0009_0020.sql`
- Blob: `50be36577e3f6d0d37946d709482df9b14a5f50f`
- Size: 110,684 bytes
- Header states this is a consolidated remaining database setup for Test project `cullxqklmbdiosibgois`, covering reviewed repository migrations 0009–0020 in dependency order, with 0001–0008 as prerequisites; it says to run the complete file once and not then run 0009–0020 individually.
- The Test ledger contains `20261107152209 / jmt_academy_remaining_0009_0020`, timestamped 19 minutes 21 seconds after the Git commit. This is a strong temporal and semantic correlation, but the ledger name is not an exact normalized match for the file basename (the file includes `database_setup`). No deployment/application log or migration metadata ties this exact blob to that ledger row. Therefore classify this as a **strong candidate source artifact, not yet a proven exact ledger-to-blob mapping**.

**Content comparison executed:** fetched the bundle and the twelve numbered source migrations 0009–0020 from the same setup branch. Extracted each delimited section from the bundle and compared it to its corresponding migration file after excluding only the bundle's section-separator banner. All twelve comparisons were byte-for-byte equal after that separator removal:
- 0009 `40b600653004b4415255f7fd91f605c86a62f920`
- 0010 `68b3e4ce1cfca6fa918a035716747748f75bf529`
- 0011 `d2bed0b7da3b7e3bae9546a111436823e0747bd0`
- 0012 `c1ed68b9d3cddaad3397ff04745d1d77dab05455`
- 0013 `8ca2d17293f1feeb4c487ceb8fdb26fa71955e32`
- 0014 `f99a8c0254aec07bb004bcb22b9e075b38f72432`
- 0015 `a54e4fec916befb028e45863a5becc598d727bbd`
- 0016 `65c8ccbf24eec3aa0133c2e9f6fe7c0d911e8c92`
- 0017 `a0b67bed6af6cfeb7f3a028b5fe9fb84d85c4ff4`
- 0018 `4f84ce7104a476b63e7939c0dfa7645616be3bac`
- 0019 `ad11e161383493a3078da96dd9a897eb5d3794bd`
- 0020 `a980609df09bcc8382ad4ef580c5118ac551c665`

**Updated reconciliation interpretation:** the Test ledger still has 11 entries without exact filename matches across repository branches. One now has a strong, complete 0009–0020 candidate bundle with 12/12 exact section comparisons; ten other entries still lack their exact SQL source artifacts. Do not silently promote the bundle to a proven mapping or rewrite the Test ledger. Exact source provenance requires an owner-held application record, original filename/version record, or other direct evidence tying the bundle blob to ledger version `20261107152209`.

A fresh branch-head scan covered all 96 unique commit heads represented by the 97 GitHub branches for exact occurrences of the remaining ledger names across repository paths. No exact-named file was found. This scan does not establish that untracked local files or unconnected archives do not exist. The setup branch's differently named consolidated bundle was found by separately enumerating all SQL paths.

**No database writes or migration replay occurred.** No Test/Production catalog, migration ledger, Auth, RLS, Storage or application data was changed.

**Next action:** seek direct owner-held evidence that the recovered bundle blob was the artifact applied for Test ledger version `20261107152209`; meanwhile, continue source-only recovery for the ten remaining unmatched records. Do not apply or reconstruct anything.


## 14. Full Test migration-ledger source map — 8 December 2026

Created companion artifact: [JMT_TEST_MIGRATION_LEDGER_SOURCE_MAP_2026-12-08.md](JMT_TEST_MIGRATION_LEDGER_SOURCE_MAP_2026-12-08.md), commit `a3803f86e2a3c2be2e53eaf83324f4aa1d905b1c`. It contains all 259 Test ledger rows, preserves duplicate version/name records, and records candidate source path, blob SHA and branch for each exact filename match.

Fresh read-only reconciliation:
- 259 Test ledger rows.
- 248 rows have an exact normalized filename match across the inspected source trees.
- 11 rows have no exact filename match.
- Four of the matched rows have multiple distinct source blobs under the same normalized name. One pair differs only in comments/whitespace; three pairs differ materially in SQL body.
- 244 rows map to a single source blob by normalized filename; four rows remain ambiguous between divergent same-name source bodies.
- Five source trees were inspected: current main, PR #42, PR #73, `fix/align-profile-active-flag`, and the setup branch containing the consolidated 0009–0020 bundle.
- The mapping is a source-filename/blob reconciliation, not proof of historical application. It does not identify exact applied bodies for the 11 unmatched rows or the four divergent variants, and does not establish Production equivalence.

No database writes, migration replay, Test ledger edits, SQL authoring, merge, or deployment occurred.

**Updated single next action:** obtain the owner-held original SQL export/application record or other direct provenance evidence for the 11 unmatched rows and four divergent source variants, beginning with evidence tying bundle blob `50be36577e3f6d0d37946d709482df9b14a5f50f` to Test ledger version `20261107152209`. Until then, keep assignment-audit migration implementation and hosted execution blocked.

## 7. Source-only verification addendum — 8 December 2026

This addendum records additional direct inspection of the current main source at e6c7fb6c66323f1b4493be3bf0a20134026f0f53. It does not resolve the Test migration-provenance gap and does not author or authorize SQL.

### 7.1 Direct source evidence

- supabase/migrations/0001_initial.sql (blob f757ec92be131b0c1f876121aa0d600bc7d065cd) creates public.audit_logs with actor_id nullable, action, target_type, text target_id, JSONB metadata and created_at; RLS is enabled and the only initial read policy is Admin-only. The same migration creates current_role() as SECURITY DEFINER.
- supabase/migrations/0017_finance_entries.sql (blob a0b67bed6af6cfeb7f3a028b5fe9fb84d85c4ff4) provides an existing audit-trigger precedent: SECURITY DEFINER, empty search_path, schema-qualified insert into public.audit_logs, and EXECUTE revoked from PUBLIC/anon/authenticated. It attributes the event from the trusted NEW.recorded_by field rather than auth.uid(); it is a precedent for hardening, not a drop-in implementation.
- supabase/migrations/0047_course_archive_student_deactivation.sql (blob 29129b8874a49830ed218a91a243c2ce847275f7) introduces profiles.is_active, replaces current_role() to return a role only for active profiles, and writes audit events using auth.uid() inside trusted SECURITY DEFINER functions. This confirms the active-profile dependency exists in current main source.
- supabase/migrations/0009_student_management.sql (blob 40b600653004b4415255f7fd91f605c86a62f920) adds the distinct staff role. Teacher and Staff remain separate enum values.
- supabase/migrations/0011_academic_operations.sql (blob d2bed0b7da3b7e3bae9546a111436823e0747bd0) creates assignments and the current broad FOR ALL management policy. Its USING admits Admin or course-assigned Teacher/Staff; its WITH CHECK additionally requires created_by = auth.uid(). Therefore a non-creator may have a DELETE path through USING, while the policy does not provide a sound delegated UPDATE model. The separate SELECT policy does not explicitly preserve creator visibility when the creator is no longer Admin or course-assigned.
- app/actions/academic.ts (blob 2beb8062f199ef63e589e76f2a09e1f37170ff38) has assignment creation, student submission and grading actions, but no edit/delete/grant/revoke action. app/academic/page.tsx (blob 38a58b343c1f2f5c167dbacff8e9dcfc4987bb16) exposes assignment creation and student submission, not an existing creator/delegate editing workflow.
- supabase/migrations/20261108122640_harden_security_definer_search_paths.sql (blob 4675bf2a2fa80f1c8dabab984f3d10f63cc44a95) records the repository's later hardened convention for privileged functions: pg_catalog, public, pg_temp. The finance audit trigger's empty search path and full qualification are also a valid narrower precedent.

### 7.2 Design consequences and remaining checks

1. Keep the deadline audit trigger and assignment authorization/delegation migration logically separate, as already specified.
2. The trigger must explicitly reject a null auth.uid(); audit_logs.actor_id is nullable at the schema level, so the table alone cannot enforce attributable events. Store only assignment/course identifiers and old/new deadline values in metadata.
3. Preserve Admin-only audit-log reads; do not add a client INSERT policy or expose a general audit-writing RPC.
4. Preserve creator visibility in assignment SELECT so the creator can perform UPDATE under PostgreSQL's RLS SELECT prerequisite, even if course assignment changes.
5. Replace the broad FOR ALL assignment policy with operation-specific policies. Explicitly test and close the non-owner DELETE path, as well as creator/delegate UPDATE behavior.
6. Keep delegation eligibility literal: active admin and staff only; do not silently include the distinct teacher role.
7. Before choosing any SECURITY DEFINER helper, inspect exposed-schema configuration and function ACLs. Prefer a non-exposed private schema for internal privileged helpers where repository architecture permits; if a public-schema helper is unavoidable, explicitly revoke PUBLIC/anon execution, grant only the minimum required role, validate auth.uid() inside the function, pin search_path, and inspect with Supabase advisors. SECURITY DEFINER is not a generic RLS workaround.
8. A full migration-history scan for any later assignment/audit alterations and the required hosted Test provenance evidence remain outstanding. The targeted source reads above are not represented as a complete scan.

### 7.3 Verification boundary

Source inspection only. No local tests, PostgreSQL/pgTAP tests, Supabase SQL, Test/Production writes, migration replay, browser/mobile QA, merge or deployment were performed in this addendum. The existing PR #106 local replay result remains limited to its two documented disposable-copy compatibility shims; it does not validate the original unmodified migration chain.

### 7.4 Additional later-migration findings — 8 December 2026

A filename-filtered pass over 39 current-main migration files covering assignment, audit, role, profile, policy, submission, active-account, security, auth, academic and enrollment terms identified these additional relevant effects:

- supabase/migrations/0027_optimize_rls_auth_initplans.sql (blob 400b05af980ac321bb1017322c31c2f678689af3) dynamically rewrites existing public policies to wrap stable auth.uid()/current_role()/is_staff() calls in scalar SELECTs. Its stated intent and generated statements preserve policy predicates; it does not introduce a creator/delegate assignment authorization model.
- supabase/migrations/0049_student_submission_role_guards.sql (blob 911de77f455567600b905f4086ddcfa259b09596) tightens student assignment-submission eligibility and ownership. It changes the submission policy, not the parent public.assignments management policy.
- supabase/migrations/20261108131404_scope_user_and_staff_policies_to_authenticated.sql (blob f140e8230b6e70fe767c68b66a330a9c4359e896) changes the existing audit-log read policy target to authenticated. It does not create a client audit-write policy.
- supabase/migrations/20261108221907_audit_and_scope_teacher_revision_assignments.sql (blob 77addf9d786eb39d30b54419c24de2c8df405466) writes an attributable audit_logs event from a SECURITY DEFINER function using auth.uid(), a pinned pg_catalog/public/pg_temp search_path, and a narrowly granted function. This is a useful current-main precedent for authenticated actor attribution; it audits revision-task assignment, not due-date changes to public.assignments.
- supabase/migrations/20261110251000_fix_practical_assignment_publication_timestamp_integrity.sql (blob 06de26695998d25ef9576bc0d98d5527e995d2a7) governs a separate lab_practical_assignments workflow. Do not confuse that table or its trigger with public.assignments.
- The targeted 39-file pass found no later migration explicitly replacing the parent public.assignments management policy. This is not a claim that all 116 SQL files have been exhaustively content-scanned; the remaining generic-name migrations still require the complete inventory pass before implementation.

The current source picture therefore remains: public.assignments is created and governed by the broad 0011 FOR ALL policy, with 0027's caller-context wrappers and no later explicit replacement found in the targeted pass; 0049 modifies only student submissions. Confirm the complete chain before writing a migration.

## 8. Complete current-main migration scan — 8 December 2026

The complete migration inventory is recorded in `docs/JMT_ASSIGNMENT_AUDIT_MIGRATION_INVENTORY_2026-12-08.md` (creation commit `da34ecc404e25a0462570682e95838cbfa4446b7`). It records all 116 migration paths and Git blob SHAs at main `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`: 39 filename-targeted migrations and 77 remaining migrations. All 116 were fetched and inspected for assignment, audit-log, role, active-profile, policy, submission, and auth-related source effects.

### 8.1 Final lineage result

- No later migration in this complete 116-file current-main snapshot was found to replace the `public.assignments` management policy created by `0011_academic_operations.sql`.
- No later migration was found to add a deadline-change audit trigger for `public.assignments`.
- `0027_optimize_rls_auth_initplans.sql` rewrites stable auth/helper calls in policy expressions; it does not create creator/delegate assignment authorization.
- `0049_student_submission_role_guards.sql` hardens student submission policy only, not parent assignment management.
- `20261108221907_audit_and_scope_teacher_revision_assignments.sql` audits the distinct teacher revision-assignment workflow, not `public.assignments`.
- `20261110251000_fix_practical_assignment_publication_timestamp_integrity.sql` applies to the separate `lab_practical_assignments` table/workflow.
- Later Learning OS migrations contain many `current_role()` guards for student/staff workflows, but no matching parent-assignment management or audit-log change was identified.

### 8.2 Implementation consequences

The implementation plan can now treat the current-main source lineage for `public.assignments` as resolved at the repository snapshot level. It must still treat hosted Test schema/provenance as unresolved. Before implementation, the remaining source design work is to specify the exact operation matrix and policy behavior for: Admin create/update/delete; creator update/delete; explicitly delegated active Staff update; non-owner Staff denial; Teacher denial unless separately authorised by a future product decision; student read of published active-course assignments; and student submission-only writes. Preserve creator SELECT visibility so PostgreSQL's UPDATE RLS prerequisite is satisfied. The deadline audit trigger must reject missing `auth.uid()`, write only trusted assignment/course IDs and old/new deadline values, and remain inaccessible to client roles.

The Test migration ledger still has 11 unmatched rows and four divergent matches. The current-main source scan does not prove which exact SQL was applied to Test, and does not justify migration replay or hosted schema changes. Do not author/apply the migration until owner-held provenance evidence or a separately approved, verified schema-reconciliation path resolves that gap.

### 8.3 Verification boundary

This was Git-source inspection only. No local tests, SQL parser/pgTAP tests, Supabase Test/Production queries or writes, migration replay, application tests, browser/mobile QA, merge, or deployment occurred. The successful PR #106 local migration-chain workflow remains its previously documented disposable-copy check with compatibility shims; it is not hosted migration provenance evidence.

## 9. Explicit operation-by-role authorization matrix — 8 December 2026

This matrix transcribes the owner-approved contract in PR #105 (design branch `docs/assignment-deadline-audit-design-v1`, document Section 11) and its concrete implementation contract in Section 13. It is not a new permission grant.

| Actor state | SELECT assignment | INSERT assignment | UPDATE assignment | DELETE assignment | Grant/revoke editor |
|---|---|---|---|---|---|
| Active creator (Admin, Staff or Teacher who created the row) | Own row, even if course assignment later changes | Existing creation rules only | Own row | Own row only | Own row only |
| Active Admin, explicitly delegated by creator | Row covered by active grant | Existing Admin creation rule; creator is self | Edit-only on granted row | No | No |
| Active Staff, explicitly delegated by creator | Row covered by active grant | Existing course-assigned Staff creation rule; creator is self | Edit-only on granted row | No | No |
| Admin without a grant and not creator | Admin read visibility | Existing Admin creation rule | No | No | No |
| Staff without a grant and not creator | Existing course-assigned staff read visibility | Existing course-assigned Staff creation rule | No | No | No |
| Teacher who did not create the row | Existing course-assigned teaching read visibility | Existing course-assigned Teacher creation rule; creator is self | No | No | No |
| Active enrolled Student | Published assignment in active enrolled course | No | No | No | No |
| Anonymous / inactive / unknown role | No | No | No | No | No |

### 9.1 Critical invariants

1. **Creator ownership is the authority.** A valid creator can be Admin, Staff or Teacher, depending on the existing creation policy. Teacher is excluded only as a *delegation target*; a Teacher who created an assignment remains its creator and retains creator permissions.
2. **Admin is not a bypass.** An Admin who did not create the assignment and has no explicit grant cannot update or delete it. Admin read visibility and Admin assignment creation remain separate permissions.
3. **Delegation is one-assignment, edit-only.** An active Admin or Staff grantee may update that assignment only. The grant does not require course-assignment membership, does not extend to another assignment in the same course, and does not grant delete, re-delegation, grant management, or course reassignment.
4. **Creator SELECT must survive course unassignment.** The creator must still be able to read their own row. Active grantee SELECT must be available while the grant is valid. Otherwise an UPDATE can fail even when its UPDATE policy would allow it.
5. **Creator and delegate field boundaries differ.** All actors are blocked from changing `created_by`. A delegate is blocked from changing `course_id`; a creator-initiated course move must revoke all active grants atomically.
6. **Creation is not editing.** Course-assigned Teacher/Staff may create their own assignments under existing creation rules. That does not give them edit/delete authority over another creator's assignment.
7. **Student writes stay on submissions.** Student submission and resubmission remain scoped to the student's own `assignment_submissions` row and do not grant UPDATE on `public.assignments`.
8. **RLS is not the whole privilege model.** Verify table GRANT/REVOKE state as well as policies. Remove the old broad `FOR ALL` policy; do not leave a permissive policy that OR-combines with the new operation-specific rules.

### 9.2 Required positive and negative regression cases

- Creator Admin, creator Staff and creator Teacher each update their own row; all retain the same `created_by`.
- Creator deletes own row; no non-creator, including an ungranted Admin, can delete it.
- Creator grants an active Admin and active Staff separately; each can update only the granted assignment and neither can delete, re-delegate, modify grant rows, rewrite creator, or move the assignment to another course.
- Admin/Staff without a grant cannot update or delete another creator's row, even if Admin has global read access or Staff is assigned to the course.
- Teacher who did not create the assignment cannot update/delete it and cannot be a grantee under the literal-role decision.
- Revoked grant, inactive grantee, role changed away from Admin/Staff, invalid grantor, wrong assignment, and cross-assignment/cross-course attempts all deny.
- Creator retains SELECT and UPDATE after losing course assignment; a grantee's UPDATE works only while the active grant and eligible profile remain valid.
- Creator course move revokes all active grants in the same transaction; delegate course move is denied.
- Student sees only published assignments in active enrolled courses and can submit only their own submission row; no assignment mutation path exists.
- For each permitted due-date change, exactly one audit event records the actual authenticated actor and exact old/new values. Denied, no-op and non-deadline updates produce no deadline event. Audit insertion failure rolls back the due-date change.

### 9.3 PostgreSQL/Supabase policy mechanics to preserve

Supabase's current RLS guide recommends operation-specific policies and pgTAP allow/deny assertions for SELECT, INSERT, UPDATE and DELETE. It explicitly notes that UPDATE requires a corresponding SELECT policy. PostgreSQL's CREATE POLICY reference explains that UPDATE's USING checks the existing row and WITH CHECK checks the resulting row; SELECT policies also filter rows used by UPDATE/DELETE statements. Multiple permissive policies combine with OR, so leaving the old broad FOR ALL policy would undermine the new matrix. These are implementation mechanics, not permission decisions.

References:
- Supabase RLS guide: https://supabase.com/docs/guides/database/postgres/row-level-security
- PostgreSQL CREATE POLICY: https://www.postgresql.org/docs/current/sql-createpolicy.html
- PostgreSQL row security: https://www.postgresql.org/docs/current/ddl-rowsecurity.html

### 9.4 Remaining design gates

- Confirm exact table privileges and whether assignment policies are PERMISSIVE or RESTRICTIVE in the final target schema; source migrations alone do not prove hosted Test ACLs.
- Validate whether current server actions or any other application mutation path uses a service-role client. Ordinary edits must use the authenticated actor session so audit attribution is trustworthy.
- Confirm the exact grant table and helper-function ACL/search_path design against the repository's latest private-schema conventions before authoring SQL.
- Hosted Test migration provenance remains unresolved (11 unmatched ledger rows, four divergent variants). No SQL authoring/application or hosted schema change is authorised by this matrix.

## 10. Application mutation-path inspection — 8 December 2026

Current-main source blobs inspected:

- `lib/supabase/server.ts` blob `6a5b68597cd32775c42c2c163c7b302284bf7182`: creates the cookie-backed Supabase SSR client with the public anon key, preserving the user's authenticated session.
- `app/actions/academic.ts` blob `2beb8062f199ef63e589e76f2a09e1f37170ff38`: the shared `actor()` helper obtains the authenticated user through `auth.getUser()`, reads the profile role, and returns the session-bound SSR client. `createAssignment` writes with that client and sets `created_by` from the authenticated user ID. `submitAssignment` is student-only at the action layer and writes only to `assignment_submissions`.
- The inspected academic action file contains no assignment UPDATE, DELETE, grant, or revoke action. No application editor/delegation flow currently exists in this file.
- `lib/supabase-admin.ts` blob `6f982871afb680e669115e78356acf46e91a3756` defines a server-only service-role client helper. It is not imported by the inspected `app/actions/academic.ts`. This does not establish that no other repository path uses it; the GitHub code-search connector returned no indexed matches for `supabaseAdmin` or `SUPABASE_SERVICE_ROLE_KEY`, so repository-wide usage remains unverified.
- `lib/supabase/public.ts` blob `aa54530ef7b08e9e7ef777d5b7b4d4c6f8598661` creates a public anon client without a user session. It must not be used for authenticated assignment edit/delegation mutations.
- `actor()` reads the profile role but does not explicitly select `is_active`. The current database `current_role()` helper is active-profile-aware in later migrations, so database RLS must remain authoritative. New application actions should also fail closed for inactive profiles rather than treating the raw profile role alone as sufficient.

### Application implementation constraints

1. Implement edit, grant and revoke actions with the cookie-backed authenticated SSR client, not the service-role helper or public anon client.
2. Derive actor identity only from `auth.getUser()`; never accept actor, creator, grantor, or role IDs from FormData.
3. Re-check creator/grantee authorization in PostgreSQL/RLS for every mutation. UI state and TypeScript role checks are not the security boundary.
4. Explicitly check active-profile status in the action flow for a clear failure path, while retaining the database's active-profile and grant checks as the final authority.
5. Keep student submission action separate; it must never update `public.assignments`.
6. Before claiming repository-wide service-role isolation, perform a complete source usage scan or a reliable code-search/index refresh. The current evidence is scoped to the inspected files.

No application code was changed and no runtime tests were executed in this inspection.
