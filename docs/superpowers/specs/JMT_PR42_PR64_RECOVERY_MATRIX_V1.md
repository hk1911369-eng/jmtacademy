# JMT Academy — PR #42 / PR #64 Recovery Matrix V1

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Execution branch:** `redesign/jmt-complete-product-experience-001`  
**Purpose:** Record source-grounded recovery findings from the two foundational open workstreams. This is an inventory and reuse-risk map, not an approval to merge either PR.

## 1. Evidence captured

- GitHub changed-file inventory for PR #42 returned exactly **424 paths**.
- GitHub changed-file inventory for PR #64 returned exactly **19 paths**.
- PR #64's 15 substantive design specifications were individually retrieved as validated PR file patches. The North Star was also retrieved. Patch extraction exposed their section structure and acceptance contracts. Four remaining PR #64 files are continuity/design-system/catalogue/benchmark documents and remain part of the source set.
- This inspection establishes changed-file scope and source content. It does **not** establish current PR head status, branch freshness, successful current CI, production deployment, or runtime behavior. Those must be checked separately before reuse.

## 2. PR #42 — 424-file implementation and research workstream

| Changed-file family | Count | Recovered content | Reuse decision / risk |
|---|---:|---|---|
| Database migrations and Supabase | 133 | Learning OS, practice, grading, payment guards, course publication, RLS, lab notebooks/evidence, attendance and integrity controls | **Do not merge wholesale.** These paths are outside this redesign task's allowlist. Preserve as a separate backend/security workstream; extract contracts and tests only. |
| Tests | 125 | Security/RLS, practice engine, assessment integrity, labs, learning graph, payments, attendance, curriculum and workflow regression coverage | High-value evidence. Map tests to product capabilities and current-main equivalents before reusing; test files do not prove current-main behavior. |
| Research/specification/docs | 54 | North Star, atomic backlog, roadmap, predictor validation, curriculum/source registries, open-source lab review, security and operational audits | Primary recovery source. Reconcile requirements and provenance; keep historical dates and evidence boundaries. |
| App pages/routes | 35 | Public pages, courses, student, teacher, admin, labs, practice, exam war room and receipt experiences | Candidate UX/workflow reference. Reconcile each file against current main and the new architecture; do not copy stale route structure blindly. |
| UI components | 26 | Learning OS dashboard, course catalogue, practice workspace, lab simulations, portal shell, payment reconciliation and written-exam builders | Candidate selective reuse after visual, accessibility, mobile and permission audit. |
| Server actions | 16 | Academic, finance, payment, learning OS, student practice, teacher learning, virtual labs, lab notebooks and course studio | Valuable behavioral contracts, but prohibited from this frontend redesign task's write scope. Do not modify or transplant server actions here. |
| Domain libraries | 13 | Simulation models, learning-action ranking, payment reconciliation and evidence signatures | Preserve as domain references; current task capsule prohibits `lib/**` changes. |
| API routes | 3 | Admin finance/student exports and private lab evidence download | Security-sensitive; inspect authorization and data minimization before any future backend task. |
| Scripts / operations | 3 | Backup and restore scripts, script documentation | Operationally sensitive; no changes in this task. |
| CI workflows | 3 | CI and LMS quality workflows | Reference only; no workflow changes in this task. |
| Curriculum/benchmark data | 4 | ACS benchmark and NCTB curriculum anchor datasets | Validate source provenance, version and rights before display or model use. |
| Deployment config | 1 | `render.yaml` | Prohibited path; do not modify. |
| Other | 8 | Root audits, deployment/development/security documents and related files | Review for durable constraints; distinguish historical snapshot from current status. |

### PR #42 capability map

1. **Learning OS:** subject catalogue/concept graph, learning events, study goals, mastery/mistake memory, adaptive spaced revision and Exam War Room.
2. **Practice and assessment:** question engine, attempt integrity, written exam workflows, assignment submission history, grading guards, teacher analytics and privacy.
3. **Virtual labs:** curriculum-linked simulation components, lab notebooks, evidence uploads, practical assessment, rubric review and learning-evidence linkage.
4. **Teacher operations:** teaching/practice views, assignments, assessment review, lab analytics and practical marking.
5. **Admin/finance:** payment reconciliation, finance/student exports and operational settings.
6. **Research/curriculum:** official-source research, subject and publisher registries, HSC syllabus boundary audits, predictor temporal-validation protocol and open-source virtual-lab review.
7. **Security:** broad RLS/migration/test work covering role checks, active accounts, course publication, payment integrity, grade integrity, student privacy and lab evidence access.

### Critical reuse boundary

PR #42 is a large, cross-cutting implementation stack. Its 133 Supabase/database paths, 16 server actions, 13 domain-library paths, 3 API routes, deployment config and scripts are not authorized by the current redesign task capsule. The correct strategy is **specification and behavior recovery**, not cherry-picking isolated UI while ignoring the contracts underneath. Any future backend reuse requires a separate task, fresh base/branch/PR/check inspection, dependency-order review and explicit authorization.

## 3. PR #64 — 19-file product and screen specification set

| Specification | Product contract recovered |
|---|---|
| `JMT_ACADEMY_PROJECT_NORTH_STAR.md` | Predictor and AI Teacher as separate systems; curriculum atlas; lawful, provenance-rich exam corpus; chronological validation; multi-subject scope; privacy, cost and academic-integrity rules. |
| `JMT_ADMIN_ACADEMY_OPERATIONS_WORKSPACE_DESIGN_SPEC_V1.md` | Admissions, enrolment, finance review, payment reconciliation, course/teacher governance, physical batches, offline recording entitlement, staff roles, audit, support and exports. |
| `JMT_APPLICATION_SCREEN_CATALOG_V1.md` | Existing route inventory and target student, teacher, admin and guardian screen families; responsive and acceptance gates. |
| `JMT_BEST_IN_CLASS_FEATURE_BENCHMARK_STANDARD_2026-11-14.md` | Benchmark-before-build method and evidence discipline. |
| `JMT_CROSS_ROLE_VISUAL_SYSTEM_AUDIT_AND_DIRECTION_V1.md` | Shared shell audit; student, teacher, admin and guardian interaction models; responsive, accessibility and prototype contracts. |
| `JMT_PARENT_GUARDIAN_WORKSPACE_DESIGN_SPEC_V1.md` | Verified relationship lifecycle, assent/consent, scoped visibility, revocation, guardian-safe communications and audit. |
| `JMT_SCREEN_DATA_PERMISSION_DESIGN_MATRIX_V1.md` | Route-to-screen data and permission contract; shared states and explicit unresolved permission questions. |
| `JMT_STUDENT_ASSIGNMENTS_ASSESSMENTS_DESIGN_SPEC_V1.md` | Assignment, timed quiz, written exam, submission, feedback, results and academic-integrity states. |
| `JMT_STUDENT_ATTENDANCE_PROGRESS_RESULTS_REPORT_CARD_DESIGN_SPEC_V1.md` | Attendance evidence, distinct progress dimensions, results/release integrity, report cards and guardian visibility. |
| `JMT_STUDENT_COURSE_HOME_LESSON_PLAYER_DESIGN_SPEC_V1.md` | Public course detail, authenticated course home, lesson player, resources, doubts and continuity. |
| `JMT_STUDENT_LIVE_CLASS_RECORDING_DESIGN_SPEC_V1.md` | Upcoming class, preflight, live/reconnect, after-class continuity and physical missed-class recording entitlement. |
| `JMT_STUDENT_PLANNER_CALENDAR_NOTIFICATIONS_DESIGN_SPEC_V1.md` | Structured event classes, daily/weekly planning, plan repair, notification preferences, delivery states and offline handling. |
| `JMT_STUDENT_PROFILE_ENROLMENT_PAYMENT_BILLING_DESIGN_SPEC_V1.md` | Profile/data classification, application/enrolment, fee quote, manual payment, review, receipt, offline entitlement and no-gateway finding. |
| `JMT_STUDENT_RESOURCES_NOTES_DOUBTS_DESIGN_SPEC_V1.md` | Course resources, private notes, structured doubts, teacher inbox and permission boundaries. |
| `JMT_STUDENT_TODAY_COURSE_LIBRARY_DESIGN_SPEC_V1.md` | Student Today hierarchy, mobile structure, course library, search/filter and recovery states. |
| `JMT_TEACHER_WORKSPACE_DESIGN_SPEC_V1.md` | Teacher Today, assigned courses/batches, lesson studio, attendance, review queues, grading, AI boundaries, privacy and operational acceptance. |
| `JMT_APPLICATION_DESIGN_SYSTEM_V1.md` | Design tokens, shared components and responsive visual-system foundations. |
| `JMT_PROJECT_CONTINUITY_CHECKPOINT_2026-11-15.md` | Historical continuity checkpoint; operational facts must be refreshed. |

The 19th changed file is `docs/CURRENT_WORK_STATE.md`, a historical handoff that must not override the active task's current handoff.

## 4. Cross-cutting rules that must survive the redesign

- Student Today is not a generic KPI dashboard: it presents one explainable next action, authorised agenda, honest source states and direct continuation.
- AI Teacher and Exam Question Predictor remain distinct, with different evidence and evaluation standards.
- Watch time is not mastery; a playback checkpoint is not lesson completion; a missing data source is not zero.
- Teacher access is scoped to assigned courses and, where applicable, separately authorised physical batches. Payment proofs, guardian contacts and sensitive profile fields are not routine teacher data.
- Guardian relationship is not role inheritance. Identity verification, learner assent/consent, scope, expiry, revocation and audit are required.
- Drafting, approval, publication and student release are separate states for lessons, assessments, grades and generated content.
- Financial states are server-authoritative. A manual payment claim is not a gateway; a frontend state cannot confirm payment.
- Offline recorded-class access is entitlement-controlled and separate from attendance. Expired/revoked access must stop working.
- Time and schedule handling must be explicit about Asia/Dhaka; no invented physical timetable.
- Empty, unavailable, denied, failed, stale and offline states are semantically different.
- Every large list needs pagination and honest counts; no silent truncation.
- Bengali, mobile, accessibility, low-bandwidth and interruption recovery are first-class acceptance requirements.

## 5. Gaps still requiring reconciliation

1. Read all 54 PR #42 research/specification files and map every atomic backlog item to a current route, component, test and status.
2. Inspect the full implementation patches for the PR #42 app pages/components and identify code that can be reused without crossing prohibited backend paths.
3. Reconcile PR #64 screen contracts with current main and the existing route matrix; resolve naming collisions and orphan routes.
4. Recheck live PR head/base/status/checks/reviews and branch ancestry before relying on historical snapshots.
5. Investigate the production-visible synthetic QA cohort through authorised, read-only evidence only; no deletion or modification.
6. Complete current-main component, server-action and permission audit.
7. Do not start the three coded design directions until these source and architecture gates are complete.

## 6. Status

**Completed in this document:** changed-file counts, file-family classification, feature-family map, PR #64 specification register, cross-cutting product constraints and safe reuse boundary.

**Not completed:** full line-by-line review of all 54 PR #42 research documents, runtime/visual verification of the old PR implementation, current live PR/check refresh, production synthetic-data investigation, or three-direction implementation.

**No application code, database, RLS, production data, credentials, provider configuration, deployment or unrelated PR was changed by this recovery matrix.
