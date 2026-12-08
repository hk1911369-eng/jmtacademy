# JMT-EIRS — Session-Independent Resume Prompt

**Purpose:** This is a self-contained continuation instruction for a new ChatGPT session, a different AI agent, or a human engineer. It must work even if the next agent has zero memory of prior conversations. The repository is the source of truth; chat memory is optional.

**Last prepared:** 9 December 2026  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Current governance branch:** `governance/founder-continuity-v2-clean`  
**Active implementation PR:** [#108 — Evidence Ledger / API-backed verifier](https://github.com/hk1911369-eng/jmtacademy/pull/108)  
**Related implementation PR:** [#107 — Continuity preflight](https://github.com/hk1911369-eng/jmtacademy/pull/107)  
**PR #108 branch:** `feat/jmt-eirs-evidence-ledger`  
**PR base:** `main`  
**Last verified PR #108 head:** `4fab2ee2b72e60e6b247487e8259b086fc56eea4`  
**PR #108 state at last check:** open, draft, unmerged. Re-check live state before acting.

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
5. `docs/JMT_SECURITY_AUTHORIZATION_RESEARCH_PASS_1_2026-12-08.md
6. `docs/JMT_ACADEMY_PROJECT_NORTH_STAR.md`
7. `docs/JMT_BEST_IN_CLASS_FEATURE_BENCHMARK_STANDARD_2026-11-14.md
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

**PR #107 — continuity preflight MVP**
- Draft PR: https://github.com/hk1911369-eng/jmtacademy/pull/107
- Branch: feat/jmt-eirs-continuity-mvp; base: main
- Exact head: a1010252a64fe373771850957741f4adf8c05798
- Independent review found and fixed four defects: lookalike GitHub host acceptance, rename source-path concealment, zero-directory double-star glob behavior and acceptance of main/master task branches.
- Exact-head CI: CI 48128511200, Quality 48128510994, LMS Quality 48128510996 — all SUCCESS; 154/154 tests, zero failures; lint, typecheck, build and dependency audit passed.
- Remains open, draft and unmerged. No owner review/comments at last refresh.
- Known limits: ignored untracked files are intentionally excluded; symlink target resolution is not enforced; preflight is not a security sandbox or permission boundary.

**PR #108 — Evidence Ledger / API-backed Claim Verifier**
- Draft PR: https://github.com/hk1911369-eng/jmtacademy/pull/108
- Branch: feat/jmt-eirs-evidence-ledger; base: main
- Exact head: 4fab2ee2b72e60e6b247487e8259b086fc56eea4
- Adds a versioned JSON evidence ledger, task capsule, reusable template, policy documentation and Node-only validator/claim verifier. No new dependencies.
- CI records bind claim ID/type to repository, exact commit SHA, branch, PR number, workflow ID/name, run ID/attempt, exact check-run ID/name, environment class and ID, command, timestamp, result, artifact reference, scope, limitations, expiry and verifier.
- Claim policy distinguishes build/unit-test/source/security/authorization/RLS/browser/accessibility/mobile/Production-observation/recovery/domain/performance/data-integrity/privacy claims. Stronger claims require stronger evidence classes.
- Rejects wrong SHA, stale/future evidence, missing artifact/environment, duplicate IDs, unsupported claims, failed/skipped/flaky/unavailable/inconclusive results and conflicting latest timestamps.
- Adds `npm run eirs:evidence:verify-github`, which fetches workflow runs, jobs and commit check-runs from GitHub's API and cross-checks the canonical repository, PR number, head branch/repository and `main` base; the run, job and check-run separately bind the exact historical commit SHA. It also checks workflow ID/name, run attempt, exact job/check IDs, suite, app, conclusion, timestamps and canonical job URL. It allows a PR's current head to advance after an older workflow run.
- API failures, rate limits, pagination anomalies, mismatches and expired evidence fail closed. Optional token comes only from `GITHUB_TOKEN` or `GH_TOKEN`; no secret is stored or printed.
- Six actual GitHub CI records are stored for PR #107 and PR #108 baseline commits. All six were manually cross-checked against live GitHub REST data and matched, including PR number/branch/repository/main-base association and exact historical SHA on the run/job/check.
- Exact-head CI on 4fab2ee2b72e60e6b247487e8259b086fc56eea4: CI 48137869034, Quality 48137869123, LMS Quality 48137869294 — all SUCCESS; 185/185 tests, zero failures; lint, typecheck, production build and dependency audits passed.
- Remains open, draft and unmerged. No submitted reviews/comments at latest refresh.

**Critical trust limitation:** the Evidence Ledger validates consistency and policy but does not authenticate manually entered evidence or independently fetch GitHub workflow/check results. It is not a signed attestation, trusted audit trail, security boundary or CI gate. Build success does not prove RLS, accessibility, mobile or Production readiness. Later hardening must independently query GitHub run/check APIs and verify signed artifact attestations/SLSA provenance where available.

### 4. The next task — proceed in this order

**First: execute the API-backed verifier against live GitHub.**
- In a trusted Node 20+ checkout of branch `feat/jmt-eirs-evidence-ledger`, run `npm run eirs:evidence:verify-github`.
- Use a read-capable `GITHUB_TOKEN` or `GH_TOKEN` only if unauthenticated public API rate limits are exceeded. Never put a token in command-line arguments or files.
- Capture the exact output and reconcile any API mismatch. The verifier has deterministic mocked-response tests, including all six stored evidence identities, but its CLI has not yet been executed from a trusted checkout against live GitHub because the current container could not resolve github.com.
- The six existing records were independently manually cross-checked using GitHub's live workflow-run, jobs and commit check-runs APIs; all repository, PR number, branch/repository/main-base association, exact run/job/check SHA, workflow ID/name, attempt, job/check IDs, suite, app, conclusion, timestamp and URL values matched.

**Second: assess signed build provenance.**
- Investigate GitHub Artifact Attestations and SLSA provenance for the actual workflows/build artifacts.
- Verify subject digest, source repository/commit, workflow identity, builder identity, invocation and dependencies; do not infer provenance from a green check.
- Keep this as a developer report. No mandatory CI gate until independently reviewed.

**Third: strengthen the continuity and execution harness.**
- Reconfirm root/nested AGENTS.md and PR-template inventory before adding anything.
- Design a context-pack generator only after mapping authoritative handoff docs and deciding generated versus owner-authored fields.

**Fourth: continue remaining EIRS capabilities** using the architecture and research register. Inventory existing controls before adding duplicates.

**PR review status:** independent diff/source review of #107 and #108 has been performed. Both remain draft/unmerged; no owner approval or submitted GitHub review exists. Re-fetch exact heads/diffs/checks before any further action.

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

**The first thing to do in a new session is recover live repository state, then run `npm run eirs:evidence:verify-github` against the live ledger. Re-check PR #107 and #108 only if their heads or diffs have changed. Do not ask the owner to repeat this prompt or reconstruct the project from chat memory.**

---

## END OF COPYABLE RESUME INSTRUCTION

This document is the continuity anchor for JMT-EIRS. If it conflicts with live repository state, the latest verified repository evidence wins. If it conflicts with an explicit newer owner decision, record the newer decision and its scope in the project handoff before proceeding.
