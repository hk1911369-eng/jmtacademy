# JMT Engineering Intelligence & Reliability System (JMT-EIRS) — V1 Architecture

**Owner direction:** 8 December 2026  
**Status:** Architecture specification; not yet implemented or independently verified.  
**Purpose:** Build permanent engineering capabilities that compensate for predictable weaknesses in AI-assisted development and ordinary software operations.

## 1. Objective and honest boundary

JMT-EIRS is an internal engineering system, not a student-facing LMS feature. It should make project context recoverable, requirements explicit, changes constrained, failures observable, and claims of correctness evidence-based.

No system can promise zero vulnerabilities, bugs or outages. The target is measurable risk reduction: prevent known unsafe actions; detect defects before release; limit blast radius; recover within tested objectives; and preserve enough evidence for another engineer or agent to continue without guessing.

A control is "fixed" only when it exists in the real workflow, has a reproducible test, passes in the relevant environment, and has an owner and revalidation method. A document, code change, static scan or green build alone is not proof.

## 2. Design principles

1. Repository artifacts—not chat history—are the durable memory.
2. Evidence beats confidence. Material claims link to source, test output, commit, environment and timestamp.
3. Fail closed on uncertainty: missing identity, authorization, required data or verification must not silently become success.
4. Least privilege by default for agents, staff, services and workflows.
5. Small, reversible changes: narrow branches/PRs, staged rollout, explicit approvals and recovery paths.
6. Independent verification: the agent that writes a change must not be its only judge.
7. Test real failure conditions: weak Android devices, interrupted networks, stale sessions, concurrency and malicious inputs.
8. Humans own consequential decisions: business rules, privacy, educational truth and Production release.

## 3. Eight core capabilities

### EIRS-01 — Continuity Kernel (anti-forgetting)
**Failure addressed:** context rot, lost-in-the-middle retrieval, contradictory instructions, forgotten decisions and repeated work.

**Capabilities**
- One authoritative CURRENT_WORK_STATE handoff: exact task, branch/head, completed evidence, blockers, approvals and one next action.
- Product rules stay in the North Star; engineering standards in benchmark/security documents; task details in short task capsules.
- Each capsule records objective, scope, non-goals, source-of-truth paths, assumptions, decisions, commit/PR, tests, results, unresolved questions and resume instruction.
- Session preflight checks recorded branch/commit/file hashes against live repository state.
- Contradictions are surfaced. New owner decisions supersede old ones only when recorded with date and scope.
- A bounded context-pack generator replaces dumping huge chat logs.

**Acceptance tests:** a fresh session resumes a sampled task from repository artifacts alone; stale references are detected; conflicting instructions stop affected work; context packs stay within a defined size while retaining mandatory fields.

### EIRS-02 — Task Contract & Change Planner
**Failure addressed:** vague requests, scope drift, hidden dependencies, speculative rewrites and unrelated edits.

**Capabilities**
- Machine-readable task contract: outcome, allowed paths, prohibited paths/actions, dependencies, acceptance criteria, risk class and recovery plan.
- Preflight impact map for routes, server actions, database objects, RLS, Storage, providers and student journeys.
- Inventory existing behavior/tests before editing.
- Split work into reviewable slices; broad rewrites require evidence.
- Block when owner decisions, migration provenance, test identities or environment access are missing.

**Acceptance tests:** vague tasks cannot enter implementation without measurable criteria; protected-path changes fail preflight without authorization; unexplained scope expansion fails diff review.

### EIRS-03 — Evidence Ledger & Claim Verifier
**Failure addressed:** hallucinated completion, false test claims, stale evidence and confusing source checks with hosted/Production proof.

**Capabilities**
- Evidence classes: observed, source-inspected, locally tested, CI-tested, Test-environment tested, real-device tested, Production-observed, inferred or unknown.
- Record commit SHA, exact command/test, environment, timestamp, result, artifact/log pointer and limitations.
- Check claims such as fixed, secure, accessible, offline-capable and production-ready against required evidence classes.
- Keep failed, skipped, flaky and unavailable tests visible.
- Risk status changes only through evidence-backed transitions.

**Acceptance tests:** missing/skipped/stale jobs or wrong-commit results cannot be reported as passing; source inspection cannot satisfy hosted RLS/browser requirements; a fix cannot be verified without its acceptance test and result.

### EIRS-04 — Permission Firewall & Safe Tooling
**Failure addressed:** destructive commands, Production mistakes, secret leakage, privilege escalation and actions outside task authority.

**Capabilities**
- Separate read-only, Test-write and Production capabilities; read-only is the default.
- Production operations, migrations, RLS/Auth/Storage changes, payment activation, destructive deletes, credential rotation and merges require explicit approval and preflight.
- Secret scanning and environment separation; service-role credentials stay server-side and never impersonate authenticated test users.
- SQL guardrails classify statements; migration execution requires provenance and recovery review.
- GitHub automation pins an explicit branch; no ambiguous default-branch writes.
- Tool allowlists are task-scoped, time-bounded and logged.

**Acceptance tests:** simulated attempts at Production access, protected-setting mutation, secret exposure and destructive SQL are blocked without approval; client-supplied role/owner/payment/grade fields cannot elevate privilege; service credentials are absent from browser bundles and client responses.

### EIRS-05 — Independent Verification Mesh
**Failure addressed:** compilation-only confidence, blind UI coding, missed edge cases and self-approval.

**Capabilities**
- Layered checks: format/types/lint/unit; integration/contracts; database policy; API authorization; browser E2E; accessibility; visual regression; real-device smoke tests.
- Independent reviewer reads requirement and diff, then attempts to falsify the implementation.
- Security tests cover two-user/two-course isolation, object/property/function authorization, replay, concurrency, mass assignment and expired/revoked access.
- Critical journeys use named test identities and synthetic fixtures, never real student/payment data.
- CI evidence binds to exact commit SHA and environment.

**Acceptance tests:** cross-user/course negative tests fail safely; retries do not duplicate payments/submissions/progress/notifications; browser tests cover loading, empty, partial, error, offline/reconnect and denied states; critical flows receive keyboard/assistive-technology review.

### EIRS-06 — Runtime & Performance Observatory
**Failure addressed:** slow pages, blank screens, N+1 queries, silent client failures and weak low-end/network behavior.

**Capabilities**
- Route-level budgets derived from JMT baselines, not arbitrary universal limits.
- Monitor Core Web Vitals, JS errors, API latency, query counts, failed actions and resource failures.
- Test representative Android devices, constrained networks, high latency, packet loss, offline transitions and low memory.
- Deliver useful first content; avoid unnecessary JS, oversized assets and request waterfalls.
- Provide user-visible retry, idempotent submission and clear saved/pending/failed states.
- Privacy-aware telemetry with minimization and retention rules.

**Acceptance tests:** every P0 journey has a measured baseline and route budget; interrupted critical actions have unambiguous state and safe retry; mobile-profile regressions are detected.

### EIRS-07 — Recovery, Backup & Incident System
**Failure addressed:** unrecoverable data loss, deployment incidents, provider outages and improvised emergency actions.

**Capabilities**
- Define recovery point/time objectives (RPO/RTO) per critical data/service class.
- Independent backups/exports, access-controlled retention and periodic restore drills.
- Runbooks for auth outage, database corruption, accidental migration, leaked credential, payment mismatch, provider outage and bad release.
- Feature flags/kill switches and reversible deployments where supported.
- Incident timeline, impact assessment, root-cause analysis and corrective-action tracking.
- Vendor exit/export plan for critical data and media.

**Acceptance tests:** restore drills prove recovery, not just backup creation; measured RPO/RTO meet approved objectives; bad releases can be contained without improvising database reversal; incident exercises produce verified follow-up actions.

### EIRS-08 — Domain Truth & Human Review
**Failure addressed:** technically plausible but educationally wrong content, misunderstood Bangladesh academic rules, privacy mistakes and generic design.

**Capabilities**
- Explicit business-rule catalogue for enrollment, payment, access, deadlines, offline entitlements, grading, attendance and guardian workflows.
- Source-backed curriculum/question provenance and teacher review for AI Teacher and Exam Question Predictor.
- Human approval for privacy policy, consequential grading, exam predictions, payments and Production release.
- Bangla/English quality, accessibility, cultural context and real-student evaluation.
- Design quality measured by task success and clarity, not superficial imitation of other brands.

**Acceptance tests:** domain-critical outputs are evaluated against teacher-reviewed cases and unseen sets; AI claims expose sources/uncertainty; high-impact actions require correct role/confirmation and produce audit history.

## 4. Cross-cutting controls

Every capability must account for:
- **Supply chain:** lockfiles, pinned/verified dependencies, provenance, vulnerability review, typosquatting controls and SBOM where practical.
- **Data lifecycle:** minimization, field-level access, retention, export/deletion and auditability.
- **Concurrency/integrity:** transactions, unique constraints, idempotency keys, optimistic concurrency and race tests.
- **Observability:** structured logs, correlation IDs, actionable alerts and privacy-aware retention.
- **Accessibility/SEO:** semantic HTML, keyboard/focus, screen-reader labels, responsive reflow, metadata and crawlable routes.
- **Provider resilience:** timeouts, bounded retries, graceful degradation and data portability.
- **AI integration:** prompt/version tracking, grounding, output evaluation, prompt-injection boundaries, tool permissions and human escalation.

## 5. Implementation sequence

**Phase 0 — Inventory (before coding)**
- Inspect existing workflows, branch protections, PR templates, agent instructions, scripts, tests, browser setup, dependency policies and deployment hooks.
- Map proposed controls to existing implementation: exists / partial / missing / unknown. Do not duplicate working controls.
- Identify controls safe to enforce now and those needing credentials, fixtures or owner decisions.

**Phase 1 — Continuity and evidence MVP**
- Task capsule format and session-start/resume script.
- Handoff validator with stale-head detection.
- Structured evidence record for exact-commit checks and environment-specific tests.
- PR template requiring risk class, affected paths, acceptance tests, evidence and recovery plan.
- No Production credentials or writes.

**Phase 2 — Change and permission gates**
- Changed-path risk classifier and protected-operation preflight.
- Secret/dependency scanning and migration-provenance gate.
- Explicit Test/Production separation and branch-pinned automation.
- Human approval for high-risk actions.

**Phase 3 — Independent test mesh**
- Synthetic role fixtures and authenticated Test actor matrix.
- Browser E2E for critical journeys, network interruption and idempotency.
- Accessibility and visual regression on representative profiles.
- Independent security review and evidence-bound release report.

**Phase 4 — Runtime and recovery**
- Privacy-aware performance/error telemetry.
- Backup restore exercises, incident runbooks and vendor exit drills.
- Controlled rollout, feature flags and recovery verification.

**Phase 5 — Educational and product assurance**
- Teacher-reviewed evaluation sets for AI Teacher and Exam Question Predictor.
- Bangla/English correctness, accessibility and real-student studies.
- Continuous benchmark against measurable outcomes.

## 6. Governance and non-goals

- This specification does not authorize changes to authentication, RLS, Storage, payments, migrations, Production infrastructure or secrets.
- No merge, Production release/deployment or retired-project access is authorized.
- Approved Test Supabase project remains cullxqklmbdiosibgois; retired project jpoxrxjixkcgjqvyyznw remains untouched.
- The migration-provenance blocker remains separate and unresolved; no migration replay.
- Do not replace the existing LMS or restart feature development. JMT-EIRS strengthens the engineering system supporting it.
- Do not claim a capability is implemented until inventory and tests prove it.

## 7. First implementation task

Start with Phase 0 inventory, then Phase 1 continuity/evidence MVP. This addresses the already-observed context-loss and unsupported-completion problem, has lower risk than changing application authorization/schema, and creates the control plane needed for later work.

Deliverables:
1. Inventory existing continuity and CI controls.
2. Task capsule schema.
3. Resume/preflight script with tests.
4. Evidence record schema and exact-commit verification.
5. PR template update only if equivalent fields are absent.
6. Updated handoff with exact commit, tests, limitations and next action.

**Completion condition:** a fresh session can recover a real open JMT task from repository artifacts, detect stale context, identify prohibited actions and produce a truthful evidence summary without relying on the prior chat.
