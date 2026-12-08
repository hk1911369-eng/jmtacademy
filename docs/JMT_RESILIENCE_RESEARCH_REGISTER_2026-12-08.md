# JMT Academy — Resilience, Security & World-Class Quality Research Register

**Opened:** 8 December 2026  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Owner direction:** Research first. Analyze the owner's supplied report, independently research what it missed, map verified findings to JMT, then implement countermeasures and prove them. Do not start speculative code changes.

## 1. Mission

Make JMT Academy resilient, secure, recoverable, accessible, performant and distinctive through evidence-led engineering. No claim of “unbreakable” or “number one” is warranted. The standard is to reduce failure likelihood and blast radius, detect problems, preserve data and learning continuity, and recover predictably.

## 2. Owner-supplied research — source inventory

The owner supplied a report titled **“What Breaks AI Software Projects—and Whether Fixing Everything Could Yield a World-Class Website”** in the 8 December 2026 conversation. Its full text remains in that conversation; this register preserves its substance and continuation instructions.

### A. Report's failure catalogue
- Weak internet and low-powered devices: client-heavy SPAs, blank screens, JS parse/hydration delays, oversized images/fonts, sequential fetch waterfalls, blocked main thread, dropped actions and unreliable connectivity.
- AI cognition and agent limitations: context rot, lost-in-the-middle retrieval, persona/instruction drift, blind UI coding, destructive tool access and long-session degradation.
- Codebase decay: copy/paste bloat, abandoned refactoring, error masking, fragile changes, dependency hallucination/slopsquatting and weak module boundaries.
- Frontend: bundle bloat, poor Core Web Vitals, layout shifts, excessive rerenders, generic AI design patterns, accessibility failures, missing edge states and technical SEO defects.
- Backend: N+1 queries, synchronous blocking, inefficient algorithms, missing indexes, unbounded queries, missing staging/CI, rate limiting and backup testing.
- Security: exposed keys, permissive/missing Supabase RLS, insecure views/functions, client-controlled admin/payment fields, weak Server Actions/Edge Function authorization, exposed storage and missing webhook signature checks.
- Product quality: top-tier websites combine performance, interaction craft, visual restraint, complexity absorption, documentation quality, domain knowledge and deliberate human judgment.
- Harness engineering: short context maps, isolated agents, browser-driven inspection, design tokens, security gates, dependency controls, progressive delivery and ongoing codebase cleanup.

### B. Report's proposed research directions
Treat these as hypotheses and candidate controls, not automatically approved implementation:
- Progressive/server-rendered delivery, streaming and HTML fallbacks.
- Device/network throttling and route-level JS budgets.
- Context isolation, concise repository instructions and task-specific evidence.
- Browser automation and visual/accessibility-tree inspection.
- Design-system constraints and explicit edge-state coverage.
- Dependency verification, sandboxed installation and SBOMs.
- Two-actor RLS authorization testing, structural security checks and backup/restore drills.
- Refactoring and module-boundary enforcement.

## 3. Evidence quality rules

1. Prefer original peer-reviewed papers, standards bodies, official framework/database documentation, original incident reports and primary datasets.
2. Trace every important number to its original source. Capture publication date, sample size, task definition, population, methodology and limitations.
3. Distinguish vendor research from independent academic evidence and from practitioner opinion.
4. Do not use a study-specific rate as a universal production failure probability.
5. Mark inaccessible, unverified or future-dated claims as such. Do not fill gaps with plausible guesses.
6. Preserve counterevidence and disagreements.
7. Keep claims about model cognition separate from engineering controls that can be tested.

### Corrections already identified
- Transformer attention complexity alone does not establish a universal quadratic context-rot law.
- Long-context degradation is an empirical reliability concern; task, retrieval, position, context structure and model matter.
- Service workers do not automatically make writes safe offline; queues, idempotency, conflict resolution and acknowledgement are needed.
- A 250 KB compressed JS target is a hypothesis, not a universal law; derive budgets from actual route and device measurements.
- A reported 45% AI-generated-code vulnerability rate is bounded by the study's tasks and vulnerability classes; it is not JMT's breach probability.
- Automated accessibility/security checks do not prove conformance or safety for real users.
- “AI cannot originate taste” is philosophical; the engineering requirement is human-owned product vision, domain truth and evaluation.
- Code-generation percentage is not a quality metric. Verified outcomes are.

## 4. Missing domains to research

| ID | Domain | JMT-specific question |
|---|---|---|
| R-001 | Object/property/function authorization | Can a student access another student's records or invoke an operation outside their role/cohort? |
| R-002 | Business-logic abuse | Can users manipulate payment, course entitlements, offline eligibility, deadlines, submissions or repeated actions? |
| R-003 | Data integrity/concurrency | Can concurrent edits, retries or interrupted requests corrupt attendance, results, payments or submissions? |
| R-004 | Backup and disaster recovery | Can JMT restore the database, files and service to a known-good state within measured RPO/RTO? |
| R-005 | Monitoring and incident response | Would unauthorized access, data loss, provider outage or deployment failure be detected and handled? |
| R-006 | Privacy and data lifecycle | Are student/guardian data minimized, access-controlled, retained and deleted appropriately? |
| R-007 | AI educational correctness | Can AI Teacher / Question Predictor produce unsupported, wrong or curriculum-misaligned content without detection? |
| R-008 | Vendor and supply-chain resilience | Can JMT tolerate provider outage, dependency compromise, account loss or vendor lock-in? |
| R-009 | Accessibility and Bangla/math support | Can users with assistive technologies, Bangla content and mathematical notation complete core journeys? |
| R-010 | Human operations and admin safety | Are privileged actions attributable, reversible and protected from accidental or malicious misuse? |
| R-011 | Authentication/session lifecycle | Are recovery, session expiry, revocation, MFA/privileged access and account takeover controls adequate? |
| R-012 | File/media delivery | Are upload, playback, range requests, signed URLs, cache policy, size limits and interrupted transfers safe? |
| R-013 | Queue/retry semantics | Are background work, notifications, payment reconciliation and webhook retries idempotent and observable? |
| R-014 | SEO/public discoverability | Are intended public pages crawlable, canonicalized and correctly status-coded without exposing private content? |
| R-015 | Cost/abuse resilience | Can scraping, spam, AI usage, oversized uploads or request floods create uncontrolled cost or service degradation? |

## 5. Risk register schema

Every finding must include:
- ID, category and concise failure statement.
- Source(s), source class and evidence quality.
- Exact claim and original methodology/limitations.
- Failure mechanism.
- JMT exposure: confirmed / plausible / not observed / not inspected / not applicable.
- Evidence inspected (path, line, migration, policy, config, test, deployment or user journey).
- Existing control and its verification boundary.
- Countermeasure and rationale.
- Severity, likelihood, exposure and student/business impact.
- Acceptance criteria and reproducible test.
- Status: unverified / confirmed exposure / mitigation implemented / verified / continuously monitored.
- Residual risk, dependency and owner.

**Never equate “not observed” with “does not exist.” Never mark a control verified because code exists or a CI job passes outside its scope.**

## 6. Research-to-engineering pipeline

1. Decompose supplied report into atomic claims and risks.
2. Independently validate highest-impact claims from primary sources.
3. Research omitted domains R-001 through R-015.
4. Map evidence to actual JMT source, Supabase Test, Render, GitHub workflows and user journeys.
5. Prioritize by severity, likelihood, exposure, impact, and dependency.
6. Specify countermeasures and measurable acceptance tests.
7. Review design and implementation risk before coding.
8. Implement through explicit branches and PRs; use approved Test environment.
9. Verify with appropriate automated, integration, browser, device, accessibility, security and human tests.
10. Record residual risks and monitor regressions.

## 7. JMT-specific guardrails

- Preserve the existing project; no rebuild for fashion or novelty.
- No Production schema, data, secret, service configuration, deployment or release changes without explicit owner approval.
- Approved Test Supabase ref: `cullxqklmbdiosibgois`.
- Never touch cleaned-up Supabase ref: `jpoxrxjixkcgjqvyyznw`.
- Never bypass Auth/RLS, invent authenticated sessions or expose credentials.
- Keep owner-held migration provenance blocker separate; no migration reconstruction/replay.
- Explicitly specify the intended branch in every GitHub file write. Handoff lives on `governance/founder-continuity-v2-clean`.
- Keep research findings, hypotheses, implementation and verification clearly separated.

## 8. Initial research priorities

Start with:
1. Supabase/Postgres authorization and data integrity (R-001, R-002, R-003, R-011, R-012).
2. Recovery, monitoring and operations (R-004, R-005, R-010, R-013).
3. Low-end Android, weak network, performance and accessibility (report domain 1; R-009).
4. AI agent harness reliability, dependency and change safety (report domain 2; R-008).
5. AI educational correctness and product-specific evaluation (R-007).
6. Frontend craft, SEO and design system (report domain 3; R-014).

**Current status:** Research workstream opened. No JMT application changes made as part of this workstream. The next session must continue by verifying primary sources and constructing the evidence-backed risk register, then inspect the actual JMT system.