# JMT-EIRS — Session-Independent Resume Prompt

**Purpose:** This is a self-contained continuation instruction for a new ChatGPT session, a different AI agent, or a human engineer. It must work even if the next agent has zero memory of prior conversations. The repository is the source of truth; chat memory is optional.

**Last prepared:** 9 December 2026  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Current governance branch:** `governance/founder-continuity-v2-clean`  
**Active implementation PR:** https://github.com/hk1911369-eng/jmtacademy/pull/107  
**PR branch:** `feat/jmt-eirs-continuity-mvp`  
**PR base:** `main`  
**Last verified PR head:** `30eebdcbb43420839f66cd6aebc7a6ef5a493b25`  
**PR state at last check:** open, draft, unmerged. Re-check live state before acting.

---

## COPY THIS INSTRUCTION WHEN RESUMING

Continue the existing **JMT Engineering Intelligence & Reliability System (JMT-EIRS)** inside the canonical repository:

https://github.com/hk1911369-eng/jmtacademy

The owner does **not** want rushed LMS feature delivery right now. The priority is to build permanent engineering capabilities that make AI-assisted work more reliable: reduce forgetting, context loss, instruction drift, hallucinated completion claims, unsafe changes, missed security/privacy issues, weak testing, performance regressions and poor recovery.

The aim is not to claim zero bugs or zero vulnerabilities. That is impossible. The aim is to make mistakes harder to introduce, easier to detect, constrained in impact, and recoverable with evidence.

### 1. First recover the project state from repository evidence

Do not assume this prompt's snapshot is still current. Fetch the latest repository state first.

Read these files in this order:

1. `docs/CURRENT_WORK_STATE.md`
2. `docs/JMT_ENGINEERING_INTELLIGENCE_RELIABILITY_SYSTEM_V1.md`
3. `docs/JMT_EIRS_PHASE_0_REPOSITORY_INVENTORY_2026-12-08.md`
4. `docs/JMT_RESILIENCE_AND_HARNESS_RESEARCH_REGISTER_2026-12-08.md`
5. `docs/JMT_SECURITY_AUTHORIZATION_RESEARCH_PASS_1_2026-12-08.md)
6. `docs/JMT_ACADEMY_PROJECT_NORTH_STAR.md`
7. `docs/JMT_BEST_IN_CLASS_FEATURE_BENCHMARK_STANDARD_2026-11-14.md)
8. This file: `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md)

If a path has moved or a file is missing, search the repository; do not invent its contents. Read relevant `AGENTS.md` files at root and nested directories before editing. Check current branch, commit, worktree state, open PRs, latest PR comments/reviews, changed files, exact-head workflow/check results and deployment status as applicable. Trust live repository evidence over this dated snapshot.

### 2. Understand the system being built

JMT-EIRS has eight connected capabilities:

1. **Continuity Kernel:** durable handoffs, task capsules, compact context packs, stale-state detection and contradiction handling.
2. **Task Contract & Change Planner:** explicit objective, allowed/prohibited paths, risk, dependencies, acceptance criteria and recovery.
3. **Evidence Ledger & Claim Verifier:** every material claim is tied to exact commit, test/check, environment, timestamp, result and limitations.
4. **Permission Firewall & Safe Tooling:** least privilege, task-scoped permissions, explicit approval for consequential operations and protection from destructive actions.
5. **Independent Verification Mesh:** tests beyond compilation, including authorization, browser, accessibility, weak-network, device, concurrency and negative tests.
6. **Runtime & Performance Observatory:** route budgets, mobile/low-end device performance, network resilience, errors, latency and safe retries.
7. **Recovery, Backup & Incident System:** tested backups/restores, RPO/RTO, runbooks, rollback/containment and incident learning.
8. **Domain Truth & Human Review:** correct JMT business rules, educational quality, Bangladesh context, privacy, human review and accountable decisions.

Also cover cross-cutting supply-chain integrity, dependency provenance, data lifecycle, concurrency/idempotency, observability, accessibility, SEO, provider resilience and AI prompt/tool security.

Do not turn these into eight documents only. Build working controls, tests and operational workflows in small reviewable increments.

### 3. Current implementation baseline — verify before relying on it

Draft PR #107, **JMT EIRS Continuity Preflight MVP**, is currently at exact head:

a1010252a64fe373771850957741f4adf8c05798

It adds:
- JSON task capsule and reusable template;
- required objective, scope, risk, acceptance, verification, recovery and resume fields;
- exact GitHub HTTPS/SSH origin parsing (lookalike hosts rejected);
- expected feature/governance branch enforcement (main/master rejected);
- starting-commit ancestry/stale-history check;
- changed-file checks covering committed, staged, unstaged and untracked non-ignored paths;
- prohibited-path precedence and glob matching, including zero-directory double-star slash patterns;
- rename detection disabled during path collection so both removed and added paths are checked;
- npm run eirs:preflight;
- Node tests including temporary real-Git-worktree integration tests;
- no new dependencies.

Independent review found and fixed four defects: substring-based GitHub host matching, rename source-path concealment, incorrect double-star slash glob behavior for direct children, and acceptance of main/master as task branches.

At exact head a1010252a64fe373771850957741f4adf8c05798, all three GitHub workflows passed:
- CI run 48128511200 — success;
- Quality checks run 48128510994 — success;
- LMS quality checks run 48128510996 — success.

The CI logs report 154/154 tests passing, zero failures. Quality workflows also completed lint, typecheck, production build and dependency audit successfully. Build logs include a non-fatal existing webpack CSS-cache warning; Node/toolchain deprecation warnings were also present.

This is exact-head GitHub CI evidence only. It is not proof of browser, mobile, hosted authorization/RLS, penetration, Production or disaster-recovery readiness. The PR remains open, draft and unmerged. No submitted PR reviews or comments were present at the latest refresh.

Known limitations still under review:
- ignored untracked files are excluded by git ls-files --others --exclude-standard; explicitly staged ignored files are included in staged diffs;
- symlink target resolution is not checked, so this preflight is not a security sandbox;
- no separate local clone run was completed.

### 4. The next task — proceed in this order

**First: finish the independent review of PR #107.**
- Review the exact current diff and all five changed files at the current head; re-fetch the live head before acting.
- Focus on symlink/path traversal semantics, ignored-file policy, malformed capsule edge cases, branch/origin parsing and read-only behavior.
- Confirm that the preflight does not mutate the worktree and that errors fail closed.
- Exact-head CI passed at a1010252a64fe373771850957741f4adf8c05798; if the branch changes again, do not reuse that evidence.
- Keep the PR draft and unmerged pending owner review. Do not merge or deploy.

**Second: build the Evidence Ledger / Claim Verifier as the next small feature.**
- Define a machine-readable evidence record with: evidence ID, claim/requirement ID, claim type, repository, exact commit SHA, branch/PR, workflow/run/check ID, command or test name, environment, timestamp, result, artifact/log reference, scope, limitations, freshness/expiry and verifier.
- Distinguish at least: source-inspected, locally-tested, CI-tested, Test-environment-tested, browser-tested, real-device-tested, Production-observed, inferred, unknown, failed, skipped and flaky.
- Do not let a green build prove security, RLS, accessibility, mobile behavior or Production readiness.
- A verifier must reject evidence from the wrong commit, stale evidence, missing environment, skipped/failed jobs and unsupported claim classes.
- Keep failed and unavailable evidence visible; never silently convert unknown to pass.
- Add unit tests and fixtures for valid, stale, wrong-SHA, missing-log, failed, skipped, flaky and insufficient-evidence cases.
- Start as a developer tool/report. Do not make it a mandatory CI gate until its behavior and integration are reviewed.

**Third: improve continuity and change discipline.**
- The latest repository tree at the PR head contained no root or nested AGENTS.md; confirm again before adding a concise root instruction map.
- No root or .github PR template was found in the inspected main tree; confirm again before adding one.
- Design a context-pack generator only after mapping authoritative handoff docs and deciding which fields are generated versus owner-authored.

**Fourth: proceed through remaining EIRS capabilities** using the architecture's phases and research register. Inventory existing controls before adding new ones. Prefer reuse and integration over duplicate tools.

### 5. Non-negotiable safety boundaries

- Work only in `hk1911369-eng/jmtacademy`.
- Use feature branches and PRs for implementation. Never commit directly to `main`.
- Explicitly pass the target branch in every GitHub file create/update operation.
- Do not merge PRs or deploy unless the owner explicitly authorizes that exact action.
- Do not change Render Production configuration, trigger Production deploys, or change deployment settings.
- Approved Supabase Test project is `cullxqklmbdiosibgois`.
- The retired/cleaned Supabase project `jpoxrxjixkcgjqvyyznw` must remain untouched.
- No SQL migrations, schema changes, Auth, RLS, Storage, payment, student data, secrets or Production changes without the required provenance, test plan, explicit approval and recovery plan.
- Do not read real student rows, payment proofs, credentials or secrets for convenience.
- Never use service-role credentials to impersonate a student/teacher/admin in authorization tests.
- Do not replay or apply migrations until the outstanding migration provenance blocker is resolved and execution is separately approved.
- The owner has not yet approved the proposed staff/student PII field-access policy. Do not silently change it.
- Keep the existing JMT product vision and multi-subject scope. Do not replace it with a generic LMS or rewrite functioning parts without evidence.

### 6. Existing blockers that must not be forgotten

1. **Test migration provenance:** Test ledger version `20261107152209 / jmt_academy_remaining_0009_0020` lacks the original owner-held SQL export/application record. The migration source map records 259 ledger rows, including 11 without exact filename matches and four same-name divergent source pairs. A candidate consolidated SQL bundle exists but there is no evidence it was applied for that ledger version. Do not infer, replay, rewrite the ledger or apply new SQL. See the current work state and assignment-audit source map for full detail.
2. **Student/staff privacy policy:** Test audit found a broad staff profile-read path based on any historical enrollment/pending payment, and the profile contains sensitive personal/contact fields. This is a confirmed access-path concern requiring an owner-approved field-by-role policy and authenticated actor tests before remediation. No change has been authorized.
3. **Hosted authorization testing:** the designed multi-actor matrix has not yet been executed with legitimate synthetic Student A/B, Teacher, Staff, Admin and inactive/revoked test identities. Do not represent source inspection as proof of hosted RLS behavior.
4. **Repository governance:** the earlier inventory found main branch protection disabled and no required status checks. Recheck live settings. Propose protections; do not change settings without owner approval.
5. **Production deployment incident history:** a prior docs-only direct main commit triggered Render Production auto-deploys. Treat all main writes and deployment settings as high-risk. No rollback or deployment without explicit approval.

### 7. Required working method for every task

For each proposed control or fix, record:
1. Failure mode / threat.
2. Evidence and source strength.
3. Exact JMT exposure (confirmed, plausible or unknown).
4. Existing controls and gaps.
5. Proposed countermeasure.
6. Acceptance criteria and negative tests.
7. Implementation branch/files and risk class.
8. Exact verification evidence and limitations.
9. Recovery/rollback method.
10. Residual risk and next action.

Before editing: inspect existing code/docs/tests and define a narrow task capsule. During work: make small changes, avoid broad rewrites, and stop if the task exceeds scope or needs owner approval. After editing: inspect the full diff, run relevant tests, inspect exact-head CI, record evidence and update the handoff.

### 8. Required end-of-session handoff

Update `docs/CURRENT_WORK_STATE.md` and this resume file when the active branch, PR, head, blockers or next action changes. Record:
- completed work and exact commit/PR;
- files changed;
- tests/checks with exact result and SHA;
- what was not tested;
- approvals obtained/not obtained;
- safety boundary respected;
- open blockers;
- exactly one next action.

Never write “done”, “secure”, “fixed”, “world-class” or “production-ready” without specifying the evidence level and limitations.

**The first thing to do in a new session is recover live repository state, then independently review PR #107. Do not ask the owner to repeat this prompt or reconstruct the project from chat memory.**

---

## END OF COPYABLE RESUME INSTRUCTION

This document is the continuity anchor for JMT-EIRS. If it conflicts with live repository state, the latest verified repository evidence wins. If it conflicts with an explicit newer owner decision, record the newer decision and its scope in the project handoff before proceeding.
