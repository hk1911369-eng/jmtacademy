# JMT Academy — CURRENT WORK STATE (single authoritative handoff)

**Last refreshed:** 19 December 2026 (Asia/Dhaka)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**EIRS recovery integration checkpoint:** `1977c2ac6841e9f67dc9de88384c9db55dbb1eb5` (PR #112 squash merge into main)  
**Current handoff update:** PR #113, branch `docs/post-eirs-merge-handoff`. The merge commit above is a historical integration checkpoint; always fetch live `main` before acting.

## 0. Mandatory resume protocol
1. Read `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md`, this file, `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`, and `docs/archive/JMT_ACADEMY_HANDOFF_2026-11-21.md`.
2. Read `.jmt/task-capsule.json`, `.jmt/evidence-ledger.json`, and `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`.
3. Fetch the live main SHA, all open PRs relevant to the current task, their head/base SHAs, reviews, comments, exact-head checks and dependency graph. Never trust cached statuses.
4. Discover installed skills with `skills__list({})`; read and apply all relevant skills using `skills__read({uri})` before the corresponding workflow.
5. Run the active task's EIRS preflight and evidence verification before code changes.
6. After meaningful work, update this file and read it back from GitHub.

## 1. Permanent project direction
JMT Academy is a Bangladesh-focused, multi-subject Learning Operating System. Preserve the strategic order: (1) Learning Experience OS and student-first UX; (2) distinct AI Teacher and Exam Question Predictor capabilities; (3) complete learning ecosystem. Quality, security, accessibility, evidence-based design and ethical engagement apply to every feature. Benchmark before building. Do not restart, duplicate work, invent progress or drift from the existing product strategy. The archived handoff preserves the detailed owner policies, signature-feature ranking, offline-entitlement rules, cohort definitions and historical platform constraints.

## 2. EIRS completion state
- PR #112 — [reliable project continuity recovery](https://github.com/hk1911369-eng/jmtacademy/pull/112) — **merged** on 19 December 2026.
- Merge commit: `1977c2ac6841e9f67dc9de88384c9db55dbb1eb5`.
- Exact PR-head workflows all passed on `e3012a0603b5e4538443c821c5abce18291c1429`:
  - CI run [50517480806](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50517480806) — success.
  - Quality checks run [50517480804](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50517480804) — success.
  - LMS quality checks run [50517480824](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50517480824) — success, including EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification.
- Regression tests for empty workflow/check-run PR association fallback and mismatched fallback rejection passed as part of the full suite.
- The verifier now uses GitHub's exact commit-to-pull-requests association endpoint only when run/check-run PR metadata is missing or empty. Populated mismatches remain failures; fallback pagination is bounded and constrained to the exact HTTPS repository/commit endpoint.
- Canonical files now exist: `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md`, `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`, and `docs/archive/JMT_ACADEMY_HANDOFF_2026-11-21.md`.
- Pull-request CI now runs `npm run eirs:preflight`, `npm run eirs:evidence:validate` and `npm run eirs:evidence:verify-github` before the existing lint/test/typecheck/build/audit gates. These EIRS steps intentionally run on PR events, not pushes to main, because the task capsule is branch-specific.
- EIRS makes lost conversation context recoverable from repository state; it does not guarantee that the model itself cannot forget.

## 3. Main Academy checkpoint — Student Today
Live PR metadata last refreshed 19 December 2026:
- [PR #66 — Student Today: explainable next action](https://github.com/hk1911369-eng/jmtacademy/pull/66): open, draft; head `347031b9484afe6769bfdaeb9d4d130bc25cfa29`; base `main`.
- [PR #67 — secure lesson resume and playback checkpoints](https://github.com/hk1911369-eng/jmtacademy/pull/67): open, draft; head `84a2d3a8778bd887796a19be35410654adffea70`; base is PR #66 head `347031b9484afe6769bfdaeb9d4d130bc25cfa29`.
- [PR #68 — unified student academic calendar](https://github.com/hk1911369-eng/jmtacademy/pull/68): open, draft; head `0547adbe718271d0f0b15349d6617662e0e49413`; base is PR #67 head `84a2d3a8778bd887796a19be35410654adffea70`.
- Dependency order remains #66 → #67 → #68. All three were reported mergeable/clean at the last API read, but their exact-head checks and diffs must be refreshed before any action.
- **Important divergence:** PR #66 is 16 commits ahead and 7 commits behind current main, with merge base `141d49343d80452c0871cec77fbc02367346e847`. Main has advanced through seven commits since that base: the 21 Nov handoff refresh, learning-journey design brief, assignment migration inventory, AGPL open-source commit, EIRS preflight, EIRS evidence ledger and EIRS recovery. Do not merge PR #66 as-is. Review these main changes against PR #66, update/restack #66 on current main, then restack #67 and #68 in dependency order and rerun exact-head checks.
- Historical QA's next gate was owner-controlled authenticated sign-in in an isolated environment. The old deployment and browser-session references are historical. Re-discover a current safe QA environment only after the PR stack has been reconciled. The owner must enter credentials directly; never request them in chat.

## 4. Single next action
**Reconcile the Student Today PR stack with current main.**
1. Fetch current main and compare it with PR #66's head; review the seven main commits since the common base.
2. Update PR #66 to current main without dropping its feature commits; review the full diff and run the full checks.
3. Restack PR #67 on the updated #66 head, then PR #68 on the updated #67 head. Keep the order and preserve their existing feature work.
4. Only after the stack is current and checks pass, establish a fresh isolated QA deployment and resume owner-controlled authenticated Student Today QA.

Do not begin unrelated features or merge any of #66–#68 independently/out of order.

## 5. Safety and evidence rules
- No Production database, payment, secrets, environment-variable or deployment changes without explicit task-specific authorization and rollback.
- Never request or store credentials. Owner-controlled sign-in only.
- Distinguish source implementation, automated tests, isolated test-environment QA, owner review and Production verification.
- Archived evidence is historical only. Never refresh timestamps or invent evidence.
- Prefer free existing tools and CI; no new recurring costs without approval.

## 6. Current handoff task
Branch: `docs/post-eirs-merge-handoff`  
Starting commit: `1977c2ac6841e9f67dc9de88384c9db55dbb1eb5`  
Task capsule: `.jmt/task-capsule.json`  
Allowed paths: `.jmt/task-capsule.json`, `docs/CURRENT_WORK_STATE.md`.  
This is a docs-only post-merge handoff refresh. After PR #113 merges, its capsule is historical; create a new task capsule on a fresh branch for the Student Today stack reconciliation.


---

## Live continuation refresh — 20 December 2026 (Asia/Dhaka)

This section supersedes the older operational statuses above where they conflict with the live GitHub and QA-environment reads below. Historical entries are retained for audit.

### Repository and Student Today stack

- Live `main`: `22955a5e1e21336780f7b6ef0472a490e853eec9`.
- Active QA documentation branch: `qa/student-today-synthetic-fixtures-2026-12-20`, head `10c5d699ec789e8fcd2cf10ad3d9a95c49dd514e`; 2 commits ahead / 0 behind main. The branch-specific capsule matches the branch and starts at the current main SHA.
- PR #66: open/draft/unmerged; `feat/student-today-next-action`; head `3bc7ef51de14862e181bbe99b2322303de811406`, base main `22955a5e1e21336780f7b6ef0472a490e853eec9`; 17 ahead / 0 behind.
- PR #67: open/draft/unmerged; `feat/student-resume-progress`; head `09b211aa66bd536fbf0f2d83634451c83653813f`, base #66 head `3bc7ef51de14862e181bbe99b2322303de811406`; 54 ahead / 0 behind.
- PR #68: open/draft/unmerged; `feat/student-academic-calendar`; head `d206728638876d5e5b3526397c1e5c8a945bd223`, base #67 head `09b211aa66bd536fbf0f2d83634451c83653813f`; 39 ahead / 0 behind.
- Exact-head CI, Quality and LMS Quality workflows all completed successfully on each of those three heads. Run IDs:
  - #66: CI `50519464810`, Quality `50519464785`, LMS Quality `50519464789`.
  - #67: CI `50519998388`, Quality `50519998398`, LMS Quality `50519998414`.
  - #68: CI `50520273716`, Quality `50520273718`, LMS Quality `50520273770`.
- The LMS Quality jobs explicitly passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit. CI regression-test steps and Quality workflow steps also passed. Reviews, inline review threads and issue comments were empty for #66–#68.
- **Correction to the older handoff:** PR #66 is already based on the current main SHA and is not behind main. The previous 16-ahead/7-behind warning is stale. The #66 → #67 → #68 dependency chain is intact; no restack is currently required. Keep all three draft and unmerged pending owner review/approval.

### Isolated QA environment — read-only refresh

- Render QA service `jmtacademy-qa-20261116` (`srv-dbt15jt6e07s73b50l50`) is not suspended, uses the free plan, has auto-deploy off and PR previews off, and points at branch `feat/student-academic-calendar`. Public IP allow-list remains `0.0.0.0/0`; do not change it as part of this task.
- Deployment `dep-dcjds1ks728c7381firg` is live on PR #68 SHA `d206728638876d5e5b3526397c1e5c8a945bd223`. No deployment action was performed in this refresh.
- Supabase project `cullxqklmbdiosibgois` identifies as **JMT Test**, region `ap-south-1`, status `ACTIVE_HEALTHY`.
- Read-only Test database snapshot for course `d1000000-0000-4000-8000-000000000001` and synthetic student `ed43acfe-12ff-477a-8364-41b3cad18b57`: one active enrollment, `admission_fee_paid=true`, `paid_through=2026-11-30`; 0 chapters, 0 lessons, 0 assignments, 0 quizzes, 0 written exams, 0 revision tasks and 0 playback-progress rows.
- No database writes were made. The prior rejected fixture insert remains atomic and no rows were created. Do not bypass `public.enforce_teacher_curriculum_draft_integrity()`, fabricate JWT claims, disable triggers or use a service-role shortcut.
- The existing isolated admin browser profile has no confirmed saved sign-in for the QA host. An owner-controlled sign-in setup page was issued in this chat; **waiting for the owner to sign in to the QA app and save the browser session**. No password or token should be sent in chat.

### Exact next action

1. Owner completes the sign-in setup page supplied in this chat for `jmtacademy-qa-20261116.onrender.com` and returns after saving the authenticated synthetic admin session.
2. Use only supported authenticated admin UI flows to create the uniquely tagged synthetic curriculum and assessment fixtures permitted by the QA capsule. If the account lacks the required role or the UI does not support a fixture, stop and preserve the failure; do not bypass authorization.
3. Only after fixture creation is authorized and read back, use the permitted Test-only admin workflow to temporarily set the one synthetic enrollment's `paid_through` to `2026-12-31`; then perform student playback/calendar QA and fully roll back every fixture and the enrollment date.
4. Verify cleanup, restore `paid_through=2026-11-30`, and record exact browser/database evidence. No Production, payment, schema, RLS, migration, secret, environment or application-code changes.

### Other open PR note

- PR #114 remains open/draft and its exact-head CI, Quality and LMS Quality workflows passed on `4ebc0ab881f504f3e722c3ed59a6f537ea597f9f`.
- PR #115 remains open/draft on `fa0239343041e36c384784a7e3e5f1577bc8f03e`. CI passed, but LMS Quality run `50535232275` failed at **EIRS continuity preflight**; all later steps were skipped. This is not a product-code failure and is not part of the Student Today QA task. Investigate/fix the branch-specific capsule/preflight mismatch before claiming PR #115 checks are green.
- No PR was merged or closed during this refresh. No Production, payment, secret, environment or deployment changes were made.
