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

## 9. Independent primary-source research — first pass (8 December 2026)

This is a research checkpoint, not a JMT security audit. The findings below establish standards and mechanisms; they do not establish whether JMT currently violates them.

### Finding RS-001 — Supabase RLS is mandatory on exposed-schema tables
- **Primary source:** Supabase official RLS documentation: https://supabase.com/docs/guides/database/postgres/row-level-security
- **Evidence:** Supabase states that RLS must always be enabled on tables in exposed schemas (by default, `public`); raw-SQL-created tables require explicit enablement and appropriate grants. It also documents that `service_role`/secret-key access can bypass RLS, and that `SECURITY DEFINER` runs with its owner's privileges.
- **Assessment:** Established platform security requirement. A publishable/anon key is not itself an authorization policy. Correctness depends on grants, RLS policies, function ownership/privileges and the actual JWT used for each request.
- **JMT exposure:** Not re-audited in this research pass. Prior project work has inspected selected tables/functions, but that is not a complete current-schema security assessment.
- **Countermeasure candidate:** Inventory every exposed table, view, RPC and Storage bucket; record grants, RLS enabled/forced state, policy expressions, function owner, SECURITY DEFINER, search_path and EXECUTE ACL. Build an actor matrix (anonymous, student A/B, teacher, staff, admin) with allow and deny assertions for SELECT/INSERT/UPDATE/DELETE and RPCs.
- **Acceptance criteria candidate:** Every sensitive object has an explicit documented access contract; anonymous and wrong-owner/wrong-cohort actors are denied; field-level privilege changes cannot be client-forged; all privileged functions have reviewed owner/search_path/EXECUTE ACL; test suite proves both expected allows and expected denials.
- **Status:** Research established; JMT-wide exposure unverified.

### Finding RS-002 — PostgreSQL permissive RLS policies combine with OR
- **Primary source:** PostgreSQL 18 CREATE POLICY documentation: https://www.postgresql.org/docs/18/sql-createpolicy.html
- **Evidence:** Permissive policies are the default and applicable permissive policies are OR-combined. Restrictive policies are AND-combined, but at least one permissive policy must grant access. UPDATE uses `USING` to determine rows that may be targeted and `WITH CHECK` to validate the resulting row; when omitted, the USING expression is reused. UPDATE can also require a SELECT policy.
- **Assessment:** Established database behavior and a high-value audit trap. Adding a narrow-looking policy does not necessarily narrow access if another permissive policy still grants broader access.
- **JMT exposure:** Prior assignment-policy review found an older broad `FOR ALL` policy and noted creator-attribution/delete nuances; exact current hosted provenance remains a separate blocker. This makes policy-composition review especially important, but no new vulnerability is asserted here.
- **Countermeasure candidate:** For each table and operation, compute the complete effective policy expression across all policies, roles and grants. Explicitly inspect UPDATE old-row/new-row constraints, SELECT prerequisites, views and RPC paths. Add negative tests that would fail if any broad policy ORs in unintended access.
- **Acceptance criteria candidate:** Effective authorization is demonstrably least-privilege for every actor/action pair; adding a new policy cannot silently widen access without a failing regression test and review.
- **Status:** Mechanism established; JMT-wide exposure unverified.

### Finding RS-003 — API authorization must be object-, property- and function-specific
- **Primary sources:** OWASP API Security Top 10 2023: https://owasp.org/www-project-api-security/ and https://api-security.owasp.org/editions/2023/en/0x11-t10/
- **Evidence:** OWASP explicitly identifies Broken Object Level Authorization (BOLA), Broken Object Property Level Authorization (BOPLA), Broken Function Level Authorization (BFLA), unrestricted resource consumption and unrestricted access to sensitive business flows. It says object-level checks are needed in every function that accesses a data source using a user-provided ID.
- **Assessment:** Established security taxonomy. Authentication (who the caller is) does not prove authorization (which record, field or operation they may access).
- **JMT exposure:** Not fully mapped yet. JMT's sensitive objects include profiles, guardian data, enrollment/cohort membership, payment/dues, assignments/submissions, results, recordings and staff/admin operations.
- **Countermeasure candidate:** Create an endpoint/action × role × object-owner × cohort × field × state matrix. Test ID substitution, hidden-field writes (e.g. role, paid, entitlement, owner IDs), direct invocation of privileged server actions and cross-cohort access.
- **Acceptance criteria candidate:** Student A cannot read or mutate Student B's private records by changing IDs; a student cannot set privileged fields; teacher/staff/admin operations require explicit server-side permission; every denial is tested at the actual API/database boundary.
- **Status:** Standard established; JMT exposure not yet inspected comprehensively.

### Finding RS-004 — The 45% Veracode statistic is real but bounded
- **Primary source:** Veracode 2025 GenAI Code Security Report: https://view.ceros.com/veracode/genai-code-security-report2025 and Veracode's report summary https://www.veracode.com/blog/genai-code-security-report/
- **Evidence:** Veracode reports testing 100+ models across 80 coding tasks and says 45% of generation tasks introduced a detectable known security flaw / failed security tests. The headline is a task-level benchmark result, not a field study of all deployed AI-built products.
- **Assessment:** Supported within the report's task design. It justifies independent review and security testing of generated code; it does not quantify JMT's probability of compromise or imply that 45% of JMT code is vulnerable.
- **Countermeasure candidate:** Treat AI-generated code as untrusted until reviewed and tested; apply threat modeling, ASVS requirements, SAST/dependency checks, authorization tests and human review to security-sensitive changes.
- **Status:** Study result recorded with scope caveat.

### Finding RS-005 — Context degradation is observed; its mechanism is not settled
- **Primary source:** Chroma Technical Report, “Context Rot: How Increasing Input Tokens Impacts LLM Performance” (14 July 2025): https://www.trychroma.com/research/context-rot
- **Evidence:** The report evaluates 18 models and finds non-uniform performance as context length increases. In its LongMemEval experiment it compares 306 cleaned questions, full prompts averaging about 113k tokens, and focused prompts averaging about 300 tokens; focused prompts perform better across the tested model families. The report explicitly says it does not explain the mechanism, calls the evaluation non-exhaustive, and notes that input length and task difficulty are often conflated in prior work.
- **Assessment:** Supported empirical result for these tasks/models. It does not prove a universal n²-attention explanation, nor does it establish a universal 35-minute agent-session failure threshold.
- **JMT implication:** Short, authoritative handoffs; explicit current-state evidence; task-scoped context; source citations; and fresh verification are rational controls. A handoff reduces context retrieval burden but cannot guarantee perfect continuity.
- **Countermeasure candidate:** Maintain one concise authoritative handoff plus linked detailed evidence; ask agents to retrieve only task-relevant files; require a pre-change evidence checklist and post-change verification; isolate research from implementation.
- **Acceptance criteria candidate:** On a standard set of continuation tasks, an agent must correctly identify current branch/head, constraints, blockers and next action from the handoff, and must not invent stale state. Measure errors and omissions rather than assuming a prompt format solves them.
- **Status:** Supported, with mechanism and generalization caveats.

### Finding RS-006 — Offline/background sync support is not universal
- **Primary source:** MDN Background Synchronization API: https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API
- **Evidence:** MDN labels Background Sync as limited availability / not Baseline because it does not work in some widely used browsers. It lets a service worker defer work until connectivity returns, in supported browsers and secure contexts.
- **Assessment:** Established compatibility limitation. A PWA cannot assume background sync exists or will always execute promptly.
- **JMT implication:** Learning continuity and assignment submission cannot depend solely on Background Sync. Users need clear local pending/sent/confirmed states and a foreground retry path.
- **Countermeasure candidate:** Use durable local outbox where justified, unique operation/idempotency keys, server-side deduplication, retry/backoff, conflict handling, explicit acknowledgement and manual retry. Feature-detect background sync and treat it only as an enhancement.
- **Acceptance criteria candidate:** Disconnect before submit, during submit, after server commit but before response, and during retry; verify exactly one logical submission, no false “submitted” state, and recoverable user feedback on supported and unsupported browsers.
- **Status:** Browser limitation established; JMT behavior not inspected in this pass.

### Finding RS-007 — Disaster recovery requires a tested plan, not merely a backup toggle
- **Primary source:** NIST SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- **Evidence:** NIST frames contingency planning as evaluating system/operational requirements and priorities, with recovery strategies, plans, testing/training/exercises and maintenance. Its guidance is older (2010) but remains a primary reference for the planning process.
- **Assessment:** Established planning guidance; not a JMT-specific technical control checklist. Current provider backup capabilities and contractual terms must be checked separately.
- **JMT implication:** JMT must plan recovery of both database and user-uploaded learning assets, plus secrets/configuration, source code and identity/access. A database restore alone may not restore a usable academy.
- **Countermeasure candidate:** Define business impact, RPO/RTO, independent backup/export strategy, recovery order, credential escrow/rotation, restore runbook and scheduled restore drills in an isolated environment.
- **Acceptance criteria candidate:** Demonstrate restoration of database and representative Storage assets into an isolated Test environment; verify referential integrity and login/critical learning flows; record achieved RPO/RTO and missing data.
- **Status:** Planning principle established; JMT recovery capability not inspected.

### Finding RS-008 — WCAG 2.2 supplies testable accessibility requirements
- **Primary source:** W3C Recommendation WCAG 2.2 (5 October 2023): https://www.w3.org/TR/WCAG22/
- **Evidence:** WCAG 2.2 defines testable, technology-neutral success criteria. Level AA includes keyboard operability, no keyboard traps, and reflow without loss of content/functionality at a 320 CSS-pixel viewport (with defined exceptions). W3C advises using the most current WCAG version.
- **Assessment:** Normative standard, not proof that an automated checker can establish full conformance.
- **JMT implication:** Test the student and teacher critical journeys, not just the landing page. Bangla text, equations, forms, media controls, dialogs, navigation and validation messages need keyboard, screen-reader and small-viewport checks.
- **Countermeasure candidate:** Adopt WCAG 2.2 AA as a baseline; combine automated checks with keyboard-only, screen-reader and real-user testing; document exceptions.
- **Acceptance criteria candidate:** Critical journeys can be completed by keyboard; no focus traps; visible focus; content reflows at 320 CSS px without loss; manual screen-reader review passes agreed tasks.
- **Status:** Standard established; JMT conformance unverified.

### Finding RS-009 — Core Web Vitals thresholds are field-based percentile targets
- **Primary sources:** web.dev INP guidance https://web.dev/articles/optimize-inp and threshold rationale https://web.dev/articles/defining-core-web-vitals-thresholds
- **Evidence:** Google's guidance defines good INP as ≤200 ms, poor as >500 ms, and recommends evaluating the 75th percentile separately for mobile and desktop. The current Core Web Vitals thresholds are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 at the 75th percentile.
- **Assessment:** Established web performance guidance. It does not validate the report's specific 8–15 second JavaScript parsing estimate or CoreDash device-memory numbers; those require their original dataset and reproducible methodology.
- **JMT implication:** Measure real JMT pages and key actions on mobile. Lab throttling is useful for diagnosis, but field data is needed to understand actual users.
- **Countermeasure candidate:** Establish route-level payload budgets after measuring baseline; collect privacy-conscious real-user metrics; test representative low-end Android devices and constrained network profiles; fix largest contributors before arbitrary bundle-size targets.
- **Acceptance criteria candidate:** Each key route meets CWV good thresholds at p75 for mobile and desktop when field volume permits; lab test cases cover cold load, low CPU, slow network and interaction-heavy workflows.
- **Status:** Thresholds established; JMT measurements not yet collected.

### Finding RS-010 — Security verification needs an explicit, inspectable standard
- **Primary sources:** OWASP ASVS 5.0.0 https://asvs.owasp.org/ and OWASP ASVS V16 logging requirements https://github.com/OWASP/ASVS/blob/master/5.0/en/0x25-V16-Security-Logging-and-Error-Handling.md
- **Evidence:** ASVS 5.0.0 is a framework of security requirements for designing, developing and testing web applications/services. Its logging requirements call for structured metadata, authentication and failed-authorization events, safe handling of sensitive data, and protected logs.
- **Assessment:** A useful verification catalogue, not an automatic certification and not a substitute for threat modeling or penetration testing.
- **JMT implication:** Use a selected, justified ASVS level as a checklist baseline; include logging/incident response and avoid logging passwords, tokens or payment secrets.
- **Countermeasure candidate:** Build a JMT security verification profile by selecting applicable ASVS controls and recording evidence/exceptions. Do not claim “ASVS certified”; OWASP does not certify vendors or products.
- **Status:** Standard identified; JMT control mapping pending.

## 10. Immediate conclusions from this first pass

1. The highest-leverage risk is authorization correctness across objects, fields, operations and cohorts—not simply whether login works.
2. Supabase RLS policy composition must be evaluated as a whole. A broad permissive policy can continue to grant access even after a narrow policy is added.
3. Offline support must be designed around idempotent server operations and explicit acknowledgement; Background Sync is only an optional browser capability.
4. Recovery must be demonstrated by restoring a usable system, not inferred from the existence of backups.
5. Accessibility and performance should use recognized measurable standards, then be validated on real JMT journeys/devices.
6. AI agent continuity should be treated as a controlled evidence-retrieval process, not a promise that a longer prompt or larger context window will solve drift.

**Next research step:** verify remaining primary-source claims on code dependency/supply-chain security, Next.js progressive rendering and data-fetching guidance, security logging/incident response, privacy/data lifecycle, webhook/idempotency patterns, and AI educational evaluation. Then map these findings to the actual JMT repository and approved Test environment. No application code or hosted state has been changed in this workstream.
