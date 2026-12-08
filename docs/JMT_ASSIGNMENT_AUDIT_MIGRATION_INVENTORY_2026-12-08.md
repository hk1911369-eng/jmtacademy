# JMT Assignment Deadline Audit — Complete Main Migration Inventory

**Snapshot:** 8 December 2026  
**Repository:** `hk1911369-eng/jmtacademy`  
**Main commit:** `e6c7fb6c66323f1b4493be3bf0a20134026f0f53`  
**Inventory source:** GitHub Contents API for `supabase/migrations` at the main commit.  
**Scope:** 116 SQL migration files. Every file was fetched from this immutable main snapshot and inspected for assignment/audit/role/profile/policy/submission/auth references. This is source lineage evidence, not evidence of which SQL was applied to hosted Test.

## Result

- Total migration files: **116**
- Filename-targeted migrations fetched and inspected: **39**
- Other migrations fetched and inspected: **77**
- No later migration in this 116-file source snapshot was found to replace the parent `public.assignments` broad management policy or add a deadline-change audit trigger for that table.
- `0027_optimize_rls_auth_initplans.sql` rewrites policy expressions to wrap stable auth/helper calls; it does not add creator/delegate assignment authorization.
- `0049_student_submission_role_guards.sql` changes student submission access, not parent assignment management.
- `20261108221907_audit_and_scope_teacher_revision_assignments.sql` audits the distinct teacher revision-assignment workflow; it is not a `public.assignments` deadline audit.
- `20261110251000_fix_practical_assignment_publication_timestamp_integrity.sql` applies to the separate `lab_practical_assignments` workflow.
- Other hits for `current_role()` in Learning OS migrations are unrelated student/staff policies or RPC guards. No matching assignment-policy or audit-log mutation was identified there.

## Relevant source findings

1. `0011_academic_operations.sql` creates `public.assignments` and the broad `FOR ALL` management policy. Current policy semantics still require explicit redesign into operation-specific policies; in particular, DELETE authorization must not be inherited by every course-assigned staff member, and UPDATE delegation must be explicit.
2. `0001_initial.sql` creates `public.audit_logs`, allows nullable `actor_id`, enables RLS, and initially grants Admin-only reads.
3. `0017_finance_entries.sql` supplies a hardened audit-trigger precedent (trusted trigger context, pinned/empty search path, schema-qualified writes, and no client execution), but it uses a different actor source and is not a drop-in.
4. `0047_course_archive_student_deactivation.sql` makes `current_role()` active-profile-aware and uses `auth.uid()` in trusted audit functions.
5. `0009_student_management.sql` adds `staff` as a distinct role; Teacher must not be silently treated as Staff.
6. `20261108131404_scope_user_and_staff_policies_to_authenticated.sql` scopes the audit-log read policy to authenticated users; it does not add a client write path.
7. Existing UI/actions have no assignment edit/delete/delegation workflow. The plan must not assume that an unimplemented UI workflow already exists.

## Filename-targeted inventory (39)

- `supabase/migrations/0005_auth_roles_and_course_guardrails.sql` — blob `c0c3c8184e536d82ebe079a2546cb34fec52cf63`
- `supabase/migrations/0011_academic_operations.sql` — blob `d2bed0b7da3b7e3bae9546a111436823e0747bd0`
- `supabase/migrations/0020_academy_public_profile.sql` — blob `a980609df09bcc8382ad4ef580c5118ac551c665`
- `supabase/migrations/0022_tighten_auth_trigger_function_permissions.sql` — blob `7f8b2bedadb107f0dbf237f5ddaaa466ce176a9e`
- `supabase/migrations/0024_restrict_anonymous_role_helper_execution.sql` — blob `20638ab4ea88c5f26b4e0bea0c62f5368e283c9b`
- `supabase/migrations/0025_remove_duplicate_course_admin_policy.sql` — blob `30d21402669bf835a23eb0455bba32c1d3518b7e`
- `supabase/migrations/0027_optimize_rls_auth_initplans.sql` — blob `400b05af980ac321bb1017322c31c2f678689af3`
- `supabase/migrations/0029_restrict_discussion_body_edits_to_authors.sql` — blob `1204e58167705c828fe6ef04b6e0a8c88c6b3bc0`
- `supabase/migrations/0034_teacher_safe_enrollment_overview.sql` — blob `8be5d487ac927adbe2be15c0c8b66d679a0dca8c`
- `supabase/migrations/0035_academy_facebook_profile.sql` — blob `f61cc085caeb1ddf775c181b30b7a4a646fbfb68`
- `supabase/migrations/0037_remove_duplicate_enrollment_read_policy.sql` — blob `a38b696eac36838c896e6dac0f3c9c67c05da92d`
- `supabase/migrations/0038_atomic_course_assignments_and_password_reset_limit.sql` — blob `8ca412edcd99cf2e61d04f5eb6c069479ec9c31a`
- `supabase/migrations/0049_student_submission_role_guards.sql` — blob `911de77f455567600b905f4086ddcfa259b09596`
- `supabase/migrations/20261108120926_remove_broad_active_account_policies.sql` — blob `88f6067fa90ecf1fca3e62ecbbabfee3649d07e7`
- `supabase/migrations/20261108122640_harden_security_definer_search_paths.sql` — blob `4675bf2a2fa80f1c8dabab984f3d10f63cc44a95`
- `supabase/migrations/20261108123210_fail_closed_admin_rpc_role_guards.sql` — blob `36221baae4c53bbfe485b1dffbe4ebf24e05c73f`
- `supabase/migrations/20261108123730_require_active_profile_for_app_rate_limits.sql` — blob `b0d9b3898445ddc255d2117b5e6fbe79bcbd2c4f`
- `supabase/migrations/20261108125442_remove_redundant_manual_payment_select_policy.sql` — blob `5fce7e09e14754be5bfab26000ca705653001c33`
- `supabase/migrations/20261108130758_scope_course_role_visibility_to_authenticated.sql` — blob `6efed26c537e2f1d6ff4c41a47263ea1b37bbe11`
- `supabase/migrations/20261108130808_scope_course_admin_policies_to_authenticated.sql` — blob `193303a10006a71a13db9f6c31bb06a1b7e070c1`
- `supabase/migrations/20261108130902_scope_notice_admin_policy_to_authenticated.sql` — blob `17e7e7c4e9160637fa230581224caca415c8edef`
- `supabase/migrations/20261108131404_scope_user_and_staff_policies_to_authenticated.sql` — blob `f140e8230b6e70fe767c68b66a330a9c4359e896`
- `supabase/migrations/20261108132143_scope_private_storage_policies_to_authenticated.sql` — blob `34f9b6f121940a568abeb2c5b0bc6517621f18c9`
- `supabase/migrations/20261108134500_enforce_attendance_course_enrollment_scope.sql` — blob `d0f3fae337dd18aa65a52768970e8c6bba72ee70`
- `supabase/migrations/20261108183319_protect_student_submission_integrity.sql` — blob `52f7bf05da23362542b3980b14806c3b9d6e1565`
- `supabase/migrations/20261108183352_fail_closed_submission_role_guards.sql` — blob `172f2d8c19101f011dbf0050f17e27a2661af9b2`
- `supabase/migrations/20261108184125_restrict_profile_update_columns.sql` — blob `5106f42cf526c904351835cd4471ad13825fe235`
- `supabase/migrations/20261108185000_remove_redundant_quiz_answer_key_read_policy.sql` — blob `7787b6b00e5fa733b9eb31d043f5a2f77d6816e5`
- `supabase/migrations/20261108201953_bound_written_exam_scores_and_fail_closed_grader_role.sql` — blob `fdb7b379ed03c253d4389174f386ee86c7c162ba`
- `supabase/migrations/20261108205436_fail_closed_student_register_export_role_guard.sql` — blob `38c9a2f9ccb5d8bd47b6cadb99b7e8dc1e604f75`
- `supabase/migrations/20261108205520_fail_closed_course_assignment_admin_guard.sql` — blob `1f1dbd303940b0fb277769c1b23cac6af9545a4f`
- `supabase/migrations/20261108212228_learning_os_scope_academic_twin_staff_visibility.sql` — blob `bf39d2ad255be46770999cfaf2d0734e363a2ba5`
- `supabase/migrations/20261108213855_learning_os_remove_permissive_learning_event_insert_policy.sql` — blob `46692a3f20094823ac4d509c79a59c31913669bd`
- `supabase/migrations/20261108214859_learning_os_consolidate_verified_event_insert_policy.sql` — blob `ebb2e79751ffb15e875f7dc12e1fe3ed7eb62694`
- `supabase/migrations/20261108221622_add_secure_teacher_revision_assignment.sql` — blob `96c70409ccf5e186bb6689bcbc6fe7c911291e65`
- `supabase/migrations/20261108221747_fail_closed_teacher_revision_assignment_role_guard.sql` — blob `a6892caa053e1164b01499d1d26785e1aea8bb44`
- `supabase/migrations/20261108221803_secure_teacher_revision_assignment_fail_closed_role_guard.sql` — blob `b880bc59eb76fde37bad7d0292a589a81108807e`
- `supabase/migrations/20261108221907_audit_and_scope_teacher_revision_assignments.sql` — blob `77addf9d786eb39d30b54419c24de2c8df405466`
- `supabase/migrations/20261110251000_fix_practical_assignment_publication_timestamp_integrity.sql` — blob `06de26695998d25ef9576bc0d98d5527e995d2a7`

## Remaining migration inventory (77)

- `supabase/migrations/0001_initial.sql` — blob `f757ec92be131b0c1f876121aa0d600bc7d065cd`
- `supabase/migrations/0002_manual_payment_review.sql` — blob `8b804f8bce0b71f4bf253bf28702ea97b2619ebe`
- `supabase/migrations/0003_hsc_admission_configuration.sql` — blob `ba8ff39a20e6a45e2a265317430a68e4f0b99f11`
- `supabase/migrations/0004_secure_manual_payment_workflow.sql` — blob `c24fc4a0546bc59bd99543c0150267eb34fca8c6`
- `supabase/migrations/0006_manual_payment_ui_support.sql` — blob `bb7fcc3cfcfe09ae9cfa8669fe32126a6e3e646f`
- `supabase/migrations/0007_learning_content_and_teacher_scope.sql` — blob `b2699dcdfbbf70a8d3b9dfa4976e13eb17aa61e0`
- `supabase/migrations/0008_admission_and_monthly_fees.sql` — blob `0546989289c8a2ebc54996329a1cd78e42dcaa16`
- `supabase/migrations/0009_student_management.sql` — blob `40b600653004b4415255f7fd91f605c86a62f920`
- `supabase/migrations/0010_lesson_resources_discussions.sql` — blob `68b3e4ce1cfca6fa918a035716747748f75bf529`
- `supabase/migrations/0012_in_app_notifications.sql` — blob `c1ed68b9d3cddaad3397ff04745d1d77dab05455`
- `supabase/migrations/0013_question_bank.sql` — blob `8ca2d17293f1feeb4c487ceb8fdb26fa71955e32`
- `supabase/migrations/0014_written_exams.sql` — blob `f99a8c0254aec07bb004bcb22b9e075b38f72432`
- `supabase/migrations/0015_jmt_academy_course_studio.sql` — blob `a54e4fec916befb028e45863a5becc598d727bbd`
- `supabase/migrations/0016_course_applications.sql` — blob `65c8ccbf24eec3aa0133c2e9f6fe7c0d911e8c92`
- `supabase/migrations/0017_finance_entries.sql` — blob `a0b67bed6af6cfeb7f3a028b5fe9fb84d85c4ff4`
- `supabase/migrations/0018_course_application_notifications.sql` — blob `4f84ce7104a476b63e7939c0dfa7645616be3bac`
- `supabase/migrations/0019_mode_aware_enrolment_billing.sql` — blob `ad11e161383493a3078da96dd9a897eb5d3794bd`
- `supabase/migrations/0021_secure_discussions_and_rate_limits.sql` — blob `e41cf849f6c51335cc3409a5fe54ab35119e15df`
- `supabase/migrations/0023_restrict_anonymous_table_privileges.sql` — blob `16b564cfaa975d2d1139b5dee6dfcf23beb430fa`
- `supabase/migrations/0026_index_uncovered_foreign_keys.sql` — blob `c48d9ff6be5721203773fc9187e173271a0d14c2`
- `supabase/migrations/0028_scope_discussion_reactions.sql` — blob `450ed050e8b4480a27fb716587fab1bc0d358839`
- `supabase/migrations/0030_admin_payment_calendar_and_paid_quiz_access.sql` — blob `0e546a2a2f10eb5ac9d5b9aec52bd242335fa7c1`
- `supabase/migrations/0031_optimize_storage_rls_initplans_and_public_settings.sql` — blob `ebb8d3e670c6e6113ebc7987bcf3ba9207f75229`
- `supabase/migrations/0032_student_payment_instructions_rpc.sql` — blob `30b4b7cbbe1e32c99b769b0012d2b07fb35347e0`
- `supabase/migrations/0033_public_published_course_access.sql` — blob `339901c2e848642bd0f29c373a7e66da7949bd0e`
- `supabase/migrations/0036_align_mode_aware_billing_schema.sql` — blob `88bf10b602a9cc3ec66d4164cb12c1fd7a2a25cb`
- `supabase/migrations/0039_jmt_student_code_prefix.sql` — blob `6e92815f0cd298585db5dac5d1c0048837cbaad2`
- `supabase/migrations/0040_private_manual_payment_proofs.sql` — blob `2addff90dda573f7842c8b1fc582a19b51703267`
- `supabase/migrations/0041_align_course_guards_and_application_notifications.sql` — blob `faa0a1009ba656dbf9e9e83b0670753b3d1a3263`
- `supabase/migrations/0041_enforce_payment_proof_ownership.sql` — blob `e82f8839ef1e42e396df0eeb6aaf439db1a75959`
- `supabase/migrations/0042_students_read_own_payment_proofs.sql` — blob `d3fa7c18bd69c096c79cd1066d84744c80e8a454`
- `supabase/migrations/0042_verify_payment_proof_ownership.sql` — blob `cda3e8346dce3cdba69b496d69506b417166e978`
- `supabase/migrations/0043_staff_notice_visibility.sql` — blob `a7bb9e07d1a3aced06d856e89ea86cec02c228e4`
- `supabase/migrations/0044_complete_payment_proof_ownership.sql` — blob `141d6c617415d02273276568f30350195c6f26ff`
- `supabase/migrations/0045_student_register_export_rpc.sql` — blob `5bd34d86dd0bbd6088c873526148ee67754aa90b`
- `supabase/migrations/0046_atomic_lesson_chapter_order.sql` — blob `08c35145628307395601ef7532ea0e2e8bacea82`
- `supabase/migrations/0047_course_archive_student_deactivation.sql` — blob `29129b8874a49830ed218a91a243c2ce847275f7`
- `supabase/migrations/0048_align_video_and_sender_phone_constraints.sql` — blob `ac5ff7cd7620ddacba6e2cedf5958135c86d9847`
- `supabase/migrations/20261108134719_allow_admin_attendance_corrections.sql` — blob `f2de4aa81139cb03aeaaf390a3deb3481529317e`
- `supabase/migrations/20261108183448_scope_student_followup_updates.sql` — blob `0b5e89412516332928eb201dcbc41ea39471c779`
- `supabase/migrations/20261108183651_restrict_followup_student_visibility_on_insert.sql` — blob `3cd7f8dceae54dbcfdc889f7dc094961ba95e8d9`
- `supabase/migrations/20261108184201_prevent_student_application_admin_note_spoofing.sql` — blob `49e3107ad3c5bf4673560389030433071c36b219`
- `supabase/migrations/20261108202657_fail_closed_student_identity_field_guard.sql` — blob `8d6bb4e7cc0c0637c1e3ff023bb084d08ecdcb1f`
- `supabase/migrations/20261108204938_remove_duplicate_manual_payment_validation_trigger.sql` — blob `326c81c6ed9bde77f00fe7886df813f3d5122c2e`
- `supabase/migrations/20261108205040_revoke_client_execution_of_new_trigger_functions.sql` — blob `0154989b79b3ab93fe2a6f33b5479f1375c77b3e`
- `supabase/migrations/20261108211708_learning_os_multi_subject_foundation.sql` — blob `25e9541f7ab09cd21f6d5df58f5361b104f3a88a`
- `supabase/migrations/20261108211734_learning_os_event_integrity_and_staff_scope.sql` — blob `e0d257783b9c2ab243bb4f99b9f868d3ad32bc2f`
- `supabase/migrations/20261108212724_learning_os_cover_foreign_key_indexes.sql` — blob `d96c6cc64fd8336c6262acc08dbf8b1cee56617f`
- `supabase/migrations/20261108213328_learning_os_trusted_study_goal_progress.sql` — blob `3a0e7103f032c4684bb935d0630275b76a97722f`
- `supabase/migrations/20261108213338_learning_os_count_study_session_minutes.sql` — blob `433be970c8d5dd97dc6eba6d8a874429410deedc`
- `supabase/migrations/20261108213401_learning_graph_integrity_guards.sql` — blob `e22321172bb930e487807a311e5d6a8dcbb824f3`
- `supabase/migrations/20261108213407_learning_os_verified_lesson_goals_and_events.sql` — blob `dee2bc5af08ffc3442adf77f2bb7329a3170f013`
- `supabase/migrations/20261108213452_learning_os_secure_revision_task_completion.sql` — blob `ac70554f0d0f8de3971850bf01a8f79f3661b787`
- `supabase/migrations/20261108213521_learning_os_dedupe_lesson_completion_progress.sql` — blob `5dc1e3a98d0143e8b924725c8bba99f24dd5c517`
- `supabase/migrations/20261108213614_learning_os_dedupe_lesson_completion_events.sql` — blob `083766898b898d1cd05cfbb164135423eb88c681`
- `supabase/migrations/20261108213723_learning_os_remove_redundant_lesson_completion_index.sql` — blob `ad2efbcf21cccf8cef34409939f4e08ee2298a76`
- `supabase/migrations/20261108214010_learning_os_adaptive_spaced_revision_scheduler.sql` — blob `4742b5cddc043230c3dfd6eb04b9b901333cf0ef`
- `supabase/migrations/20261108214359_learning_os_staff_course_goal_visibility.sql` — blob `8a75c915978471909a674aeaee453a0fe9ce5f56`
- `supabase/migrations/20261108214410_learning_os_require_verified_lesson_completion_event.sql` — blob `5807a0af00c26fa1746c2533e331531577f38e2b`
- `supabase/migrations/20261108214411_learning_os_generalize_programme_groups.sql` — blob `99fb0e11b5b2f8c9b355239a9fc99fa538c9034d`
- `supabase/migrations/20261108214832_learning_os_quiz_concept_evidence_and_mistake_memory.sql` — blob `d5c514d9ed955d38932b6ebd2c0ba10a30b29067`
- `supabase/migrations/20261108214922_learning_os_quiz_evidence_conflict_aliases.sql` — blob `027d5f3afed35260b04d125ea7f09f9bc40fbafa`
- `supabase/migrations/20261108215214_learning_os_reusable_question_identity_and_mistake_resolution.sql` — blob `898490ccdb5678fc0ecc352bdbc34bab33b334a3`
- `supabase/migrations/20261108215223_learning_os_aggregate_repeated_bank_question_mistakes.sql` — blob `7fedab34ddf88bce0dc0edadc328752988c77ccf`
- `supabase/migrations/20261108215412_learning_os_finalize_question_bank_mistake_memory.sql` — blob `130f501a14d64e523902939234483ae4cb6d8401`
- `supabase/migrations/20261108215559_learning_os_record_virtual_lab_completion.sql` — blob `c7a0b38208bd4ccb78a6bb942787b4743cec319e`
- `supabase/migrations/20261108215837_learning_os_validate_virtual_lab_course_subject.sql` — blob `bf8f6259f0c3bb4e9b583623383f186f1be9c850`
- `supabase/migrations/20261108215856_learning_os_enforce_quiz_schedule_and_answer_integrity.sql` — blob `6a8fa7cb3029837dfbd9c7a815155344a4387556`
- `supabase/migrations/20261108215857_learning_os_secure_simulation_completion_rpc.sql` — blob `8e094d068d81cc319eae6f6b5b638e08830ef70f`
- `supabase/migrations/20261108220330_learning_os_exam_war_room_targets_and_revision_plans.sql` — blob `a0be6b2e62c1b81ac53abb3f378b28f94bc5188a`
- `supabase/migrations/20261108220456_learning_os_align_exam_war_room_with_revision_task_enums.sql` — blob `8731210b40e772958115f3eb50694083f4db6743`
- `supabase/migrations/20261108220538_learning_os_serialize_exam_war_room_plan_limits.sql` — blob `bcac64d6b6caaf540b9709b53ad6f98378b69dc8`
- `supabase/migrations/20261108220556_learning_os_exam_war_room_task_constraints_and_evidence_thresholds.sql` — blob `d3972054e17875d5d820e97464ef1917411b8542`
- `supabase/migrations/20261108220618_fix_exam_war_room_cancel_revision_tasks.sql` — blob `ffcb147363b4f58450502ae9201765d8ce2b8716`
- `supabase/migrations/20261108220718_learning_os_align_exam_war_room_task_source_with_ui.sql` — blob `a9b6da3ae78fbac4b6795a96df1a6645e6350ec3`
- `supabase/migrations/20261108221241_index_exam_war_room_course_foreign_key.sql` — blob `6b0a257bc75e3a0596208fe2e7a89fb6f2b0b263`
- `supabase/migrations/20261111140000_harden_spaced_review_scheduler.sql` — blob `9456b8420c714c3ee30476b2d140988b13bc399f`

## Limits and unresolved questions

- This is a complete inventory/content-inspection pass over the **current main Git source**, using targeted textual pattern inspection and manual review of relevant hits. It is not a SQL parser proof of every dynamic SQL side effect.
- It does not establish the SQL body applied to hosted Test or Production. The 259-row Test migration ledger map still has 11 unmatched names and four divergent filename matches; the bundle-to-ledger link for Test version `20261107152209` remains unproven.
- Before implementation, resolve migration provenance, then validate the final migration against the exact hosted Test schema in a disposable or owner-authorised environment. Do not replay or mutate hosted migration history to resolve this documentation gap.
- No SQL was authored/applied and no database, auth, Storage, Production, merge or deployment action was performed as part of this inventory.
