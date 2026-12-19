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
