# JMT Academy — CURRENT WORK STATE (single authoritative handoff)

**Last refreshed:** 19 December 2026 (Asia/Dhaka)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Verified main commit:** `0bbcae824f8b35f10d08045af220fd5cb4a8f6e3`  
**Handoff delivery:** PR #112 carries this handoff update into `main`. This file remains authoritative after merge; refresh its operational facts on every resume.

## 0. Resume protocol
1. Read `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md`, this file and `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`.
2. Read `.jmt/task-capsule.json`, `.jmt/evidence-ledger.json` and `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`.
3. Refresh live GitHub main SHA, PRs, branches, exact heads/bases, reviews and checks. This file is a checkpoint, not a substitute for live verification.
4. Discover relevant installed skills with `skills__list({})`; read and apply them before acting.
5. Run EIRS preflight and evidence validation for the active task. Continue from the single next action below.
6. After meaningful work, update this handoff and verify the stored version by fetching it back from GitHub.

## Historical context retained
The detailed 21 November handoff has been preserved at [docs/archive/JMT_ACADEMY_HANDOFF_2026-11-21.md](archive/JMT_ACADEMY_HANDOFF_2026-11-21.md). It contains the longer product policy history, signature-feature priorities, offline academy entitlement rules, cohort definitions, hosting topology and prior QA notes. Treat it as historical context only; never reuse its old operational state, PR SHAs, QA session identifiers or next actions without live verification.

## 1. Permanent project direction
JMT Academy is a Bangladesh-focused, multi-subject Learning Operating System. Preserve the strategic order: (1) Learning Experience OS and student-first UX; (2) distinct AI Teacher and Exam Question Predictor capabilities; (3) complete learning ecosystem. Quality, security, accessibility, evidence-based design and ethical engagement apply to every feature. Benchmark before building. Do not restart, duplicate work, invent progress or drift from the existing product strategy.

## 2. EIRS state
- Phase 1 EIRS continuity preflight and evidence-ledger implementation is merged into `main` at `0bbcae824f8b35f10d08045af220fd5cb4a8f6e3`; PR #107 and #108 are merged.
- The merged PR #108 description records 29 evidence records: 10 active and 19 archived. Archived records are audit history only.
- Existing commands: `npm run eirs:preflight`, `npm run eirs:evidence:validate`, `npm run eirs:evidence:verify`, `npm run eirs:evidence:verify-github`.
- Post-merge continuity gap addressed in this branch: when GitHub workflow/check-run metadata omits `pull_requests`, verify the exact commit's PR association through GitHub's commit-to-pulls endpoint. Populated mismatched associations remain failures; missing or mismatched fallback data fails closed.
- The canonical resume prompt was absent from main. This branch restores it and adds a separate Academy master execution prompt.
- Closure gate: if PR #112 is still open, finish its exact-head checks and review. If merged, confirm its merge commit is on `main`, post-merge workflows pass, and the prompt/handoff files are readable from `main` before calling this recovery closed.

## 3. Main Academy checkpoint — Student Today
Live GitHub PR metadata refreshed 19 December 2026:
- [PR #66 — Student Today: explainable next action](https://github.com/hk1911369-eng/jmtacademy/pull/66): open, draft; head `347031b9484afe6769bfdaeb9d4d130bc25cfa29`; base `main`.
- [PR #67 — secure lesson resume and playback checkpoints](https://github.com/hk1911369-eng/jmtacademy/pull/67): open, draft; head `84a2d3a8778bd887796a19be35410654adffea70`; base is PR #66 head `347031b9484afe6769bfdaeb9d4d130bc25cfa29`.
- [PR #68 — unified student academic calendar](https://github.com/hk1911369-eng/jmtacademy/pull/68): open, draft; head `0547adbe718271d0f0b15349d6617662e0e49413`; base is PR #67 head `84a2d3a8778bd887796a19be35410654adffea70`.
- These are a dependency stack: #66 → #67 → #68. Do not merge independently or out of order. Refresh heads, bases, diffs, reviews and exact-head checks before integration.
- Historical product handoff identifies owner-controlled authenticated QA as the blocker. Its deployment/session details are historical, not proof of a currently available QA environment. Re-discover a safe isolated QA environment and ask the owner to take over authentication directly; never request credentials in chat.

## 4. Single next action
At every resume, inspect [PR #112](https://github.com/hk1911369-eng/jmtacademy/pull/112) live.
- If it is open: review its exact diff, head SHA, dependency state and checks. Finish any failed or pending gates; merge only after all required checks pass and the existing owner-approval rule is satisfied.
- If it is merged: verify the merge commit is on `main`, verify post-merge workflows, fetch the two prompt files and this handoff from `main`, and then treat EIRS recovery as closed.
- After closure, return to Student Today. Re-check #66–#68 and the isolated QA environment. The next product task remains owner-controlled authenticated QA of the Student Today journey, then continue in dependency order. Do not begin unrelated feature work.

## 5. Safety and scope
- No Production database, application runtime, payments, secrets, environment variables or deployment changes in the EIRS recovery task.
- No credentials in chat or repository. Owner-controlled sign-in only.
- Keep PRs #66–#68 draft until their own review, exact-head checks and authenticated QA gates are satisfied.
- Treat tests, deployment and QA records as time- and environment-bounded evidence.
- No paid services, subscriptions or metered tools without explicit approval.

## 6. EIRS recovery task
Branch: `docs/eirs-academy-resume-recovery`  
Starting commit: `0bbcae824f8b35f10d08045af220fd5cb4a8f6e3`  
Task capsule: `.jmt/task-capsule.json`  
Allowed paths: task capsule, current handoff, historical handoff archive, two prompt documents, GitHub evidence verifier and its regression tests, plus the existing LMS quality workflow that runs EIRS gates on pull requests. PR: https://github.com/hk1911369-eng/jmtacademy/pull/112.  
After any path expansion, stop and update the capsule before proceeding. Once PR #112 is merged, this capsule describes a completed branch task; do not run it against `main`. Create a fresh task capsule on a new branch for the next Academy task.
