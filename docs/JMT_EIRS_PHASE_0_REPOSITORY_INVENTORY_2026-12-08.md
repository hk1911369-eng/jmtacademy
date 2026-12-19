# JMT-EIRS Phase 0 — Repository Control Inventory

**Snapshot date:** 8 December 2026  
**Inspected source:** canonical repository main at commit da34ecc404e25a0462570682e95838cbfa4446b7, plus the EIRS feature branch/PR #107 where noted.  
**Status:** Partial inventory of repository root, package scripts, tests, GitHub workflows and main branch protection metadata. This is not a full source/security audit.

## 1. Existing controls found

| Area | Evidence | Inventory status | Notes |
|---|---|---|---|
| TypeScript | package.json: typecheck script | Exists | Runs tsc --noEmit |
| Lint | package.json: lint script | Exists | ESLint over repository |
| Automated regression tests | package.json + tests/*.test.mjs | Exists | Node built-in test runner |
| Production build | package.json + quality workflow | Exists | Build runs with placeholder Supabase values |
| Production dependency audit | quality-checks.yml and lms-quality-checks.yml | Partial | Both audit production dependencies; thresholds differ |
| Application guardrails | tests/project-guardrails.test.mjs and other tests | Exists | Static source/schema contract checks; not hosted authorization proof |
| Supabase schema/migration checks | existing test files and dedicated migration workflow(s) | Partial | Do not establish actual hosted Test provenance or authenticated RLS behavior |
| Branch-pinned task scope | EIRS PR #107 | In progress | New capsule validator checks canonical origin, branch, starting-commit ancestry and changed paths |
| Durable project handoff | docs/CURRENT_WORK_STATE.md | Exists | Very large file; needs compact task capsules/context pack to avoid excessive context |
| Product/engineering standards | North Star and benchmark standard | Exists | Preserve and reuse; do not replace |

## 2. Gaps or risks confirmed in the inspected surface

### EIRS-INV-001 — Main branch protection is disabled
GitHub's branch endpoint for main returned protected=false and no required status checks. This is a confirmed repository governance gap. No settings were changed. Recommended follow-up: review required checks, review approvals, force-push/deletion restrictions and admin bypass policy; apply only after owner approval and a recovery plan.

### EIRS-INV-002 — No root agent instruction map found
A root AGENTS.md was not present in the main root listing. Nested agent instruction files were not exhaustively searched. Recommended follow-up: create a concise repository map only after inspecting nested instructions and existing docs, with explicit "read first" files, safe commands, prohibited actions and verification expectations.

### EIRS-INV-003 — No pull-request template found in inspected standard locations
No root PULL_REQUEST_TEMPLATE.md or .github/PULL_REQUEST_TEMPLATE.md was present; .github contained the workflows directory. Recommended follow-up: add a compact PR template covering task capsule, risk class, changed paths, acceptance criteria, evidence, environment, recovery and residual risk.

### EIRS-INV-004 — No browser E2E harness found in inspected root
No e2e directory was present, and package.json did not declare Playwright or another browser E2E runner. The tests directory contained 32 Node .test.mjs files at the time of inventory. This does not prove that no browser tooling exists elsewhere or in CI infrastructure; it establishes that a dedicated browser E2E setup was not visible in the inspected root/package surface.

### EIRS-INV-005 — CI workflows are overlapping and inconsistent
The inspected main branch has three workflows:
- ci.yml: Node 20; typecheck, regression tests and lint.
- quality-checks.yml: Node 22; tests, lint, typecheck, production build and npm audit --omit=dev --audit-level=high.
- lms-quality-checks.yml: Node 22; lint, tests, typecheck, production build and npm audit --omit=dev.

The workflows duplicate several jobs and differ in Node version, audit threshold and build behavior. Recommended follow-up: consolidate only after comparing branch/PR triggers, required status names, deployment dependencies and existing PR expectations. Do not remove or rename checks blindly.

### EIRS-INV-006 — Dedicated security/supply-chain gates were not visible in inspected workflows
The three inspected workflows do not define CodeQL/SAST, secret scanning, dependency review, SBOM generation or license policy checks. This is a workflow-surface finding, not proof that GitHub repository security settings or external scanners are disabled. Verify repository settings and existing alerts before adding duplicate scanners.

## 3. Current test surface

The main branch's tests directory contained 32 Node test files. The project-guardrails suite checks selected business/security contracts, including admin-created courses, student-owned payment submissions, teacher course scoping, browser-source service-role exclusion, payment review behavior, safe redirects, discussion identity/pinning and authentication throttling. These are valuable regression controls, but many are static source assertions; they do not replace live authenticated actor tests, browser journeys, real-device checks or penetration testing.

## 4. EIRS Phase 1 implementation — continuity and evidence verifier

### PR #107 — Continuity preflight MVP
- Draft PR: https://github.com/hk1911369-eng/jmtacademy/pull/107
- Branch: `feat/jmt-eirs-continuity-mvp`; base: `main`
- Exact head: `a1010252a64fe373771850957741f4adf8c05798`
- Adds a JSON task capsule, reusable template, Node-only preflight command, explicit branch/repository/ancestry/scope checks and real temporary-Git-worktree integration tests.
- Independent review fixed exact GitHub host parsing, rename path concealment, zero-directory double-star glob semantics and main/master branch rejection.
- Exact-head CI: CI `48128511200`, Quality `48128510994`, LMS Quality `48128510996` — all SUCCESS; 154/154 tests, zero failures; lint, typecheck, production build and dependency audit passed.
- Known limits: ignored untracked files are intentionally excluded; symlink target resolution is not enforced; preflight is not a sandbox or permission boundary.
- Remains open, draft and unmerged.

### PR #108 — Evidence Ledger / API-backed Claim Verifier
- Draft PR: https://github.com/hk1911369-eng/jmtacademy/pull/108
- Branch: `feat/jmt-eirs-evidence-ledger`; base: `main`
- Exact head: `4fab2ee2b72e60e6b247487e8259b086fc56eea4`
- Adds a versioned JSON ledger, record/task templates, claim-specific evidence policy, freshness validation and Node-only commands for ledger validation and claim-policy checks.
- CI evidence requires workflow ID/name, run ID/attempt, PR number, exact check-run ID/name, commit SHA, branch, environment, result, timestamp, artifact, scope and limitations.
- `npm run eirs:evidence:verify-github` retrieves workflow runs, jobs and commit check-runs and cross-checks the canonical repository, PR/head/branch/SHA, workflow identity, run attempt, exact job/check IDs, check suite, GitHub Actions app, conclusion, completion timestamp and exact job URL.
- It fails closed on API/network/rate-limit/pagination errors, missing/mismatched records, stale evidence and non-passing ledger results. Optional token is read from `GITHUB_TOKEN` or `GH_TOKEN`, never CLI arguments or files.
- Six stored CI records were manually cross-checked against live GitHub REST data and all matched. The check accounts for GitHub PR objects reflecting a newer head than an older run; the exact historical SHA is verified on the run, job and check-run. The Node verifier has deterministic mocked API tests for all six record identities and adversarial cases. Its CLI has not yet been run from a trusted checkout because this container could not resolve github.com.
- Exact-head CI: CI `48137869034`, Quality `48137869123`, LMS Quality `48137869294` — all SUCCESS; 185/185 tests, zero failures; lint, typecheck, production build and production dependency audits passed.
- Critical boundary: API metadata verification does not inspect test logs, prove test quality, authenticate non-CI evidence or verify signed build provenance. It is a developer report, not a CI gate, cryptographic attestation or security boundary.
- Remains open, draft and unmerged.

No new dependencies. No application UI/business logic, database, migrations, Auth/RLS/Storage, payment, student data, secrets, Render configuration or Production state changed in these PRs.

## 5. Next actions

1. Execute `npm run eirs:evidence:verify-github` from a trusted Node 20+ checkout of PR #108's exact branch. Capture the exact output and reconcile any API mismatch; use a read-capable token only if public API rate limits require it.
2. Investigate signed GitHub Artifact Attestations/SLSA provenance for actual build artifacts. Verify subject digest, source commit, workflow/builder identity and invocation; do not equate a green check with provenance.
3. Keep PR #107 and #108 draft/unmerged pending owner review. Re-fetch live heads, diffs and exact-head checks before further edits. Do not merge or deploy.
4. Continue the EIRS harness inventory: context-pack generator design, change/permission gates, independent verification mesh, runtime/performance and recovery. Reuse existing controls; avoid duplicate systems.
5. Keep the migration-provenance, staff/student privacy-policy and hosted Test actor-identity blockers separate. EIRS does not resolve them.
