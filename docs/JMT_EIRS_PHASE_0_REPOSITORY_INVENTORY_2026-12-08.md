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

## 4. EIRS Phase 1 implementation in progress

Draft PR #107: https://github.com/hk1911369-eng/jmtacademy/pull/107  
Branch: feat/jmt-eirs-continuity-mvp  
Base: main  
Scope: developer tooling, JSON task capsule, Node tests and package script only.

The initial slice adds:
- a reusable task-capsule template;
- required objective, branch, canonical repository, starting commit, risk, allowed/prohibited paths, acceptance criteria, verification, recovery and resume instruction fields;
- a preflight command that checks the canonical GitHub origin, expected branch, starting-commit ancestry and changed/staged/unstaged/untracked file scope;
- unit tests and a temporary real-Git-worktree integration test.

**Verification status:** an early exact-head CI run failed because the integration test expected a prohibited-path message while its fixture had not marked that path prohibited. The fixture was corrected. At latest exact PR head 30eebdcbb43420839f66cd6aebc7a6ef5a493b25, all three GitHub checks passed: Test/lint/typecheck/build; typecheck/tests/lint; and LMS quality verify. The EIRS integration test passed against a temporary real Git worktree; the suite reported 150/150 tests passing. The container could not clone GitHub in this session, so no separate local clone run was completed. No app code, database, Auth/RLS/Storage, payment, secret or Production state was changed.

## 5. Next actions

1. Verify the latest PR #107 exact-head CI result after the test-fixture correction. Fix any genuine defects; do not merge.
2. Complete the repository instruction-map and PR-template inventory; then implement only if equivalent controls are absent.
3. Design an evidence manifest that binds each check to commit SHA, workflow run, environment, timestamp and limitations.
4. Review main branch protection and propose settings for explicit owner approval; do not silently change settings.
5. Add browser E2E only after selecting a free, maintainable tool and identifying the highest-risk student journeys.
6. Keep existing migration-provenance, privacy-policy and Test actor-identity blockers separate; EIRS work does not resolve them.
