# JMT Academy — Resilience, Reliability, Security & Harness Engineering Research Register

**Created:** 8 December 2026  
**Owner-supplied source:** “What Breaks AI Software Projects—and Whether Fixing Everything Could Yield a World-Class Website” (full research text supplied in the 8 December 2026 ChatGPT conversation).  
**Status:** Research intake preserved; independent source verification and JMT exposure assessment have not yet been completed.  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy

## 1. Purpose and governing rule

This is a durable research register for the owner's supplied research and the follow-on independent research. It is not an implementation authorization.

The objective is to make JMT Academy difficult to break, compromise, disable or corrupt, and straightforward to detect, contain and recover when failures occur. Literal elimination of every possible failure is not a credible engineering promise.

**No critical failure mode is considered fixed until all four exist:**
1. A defined countermeasure.
2. A reproducible test relevant to the actual JMT architecture and users.
3. Evidence that the test passed in the appropriate environment.
4. A documented residual risk and monitoring/revalidation method.

Never infer JMT exposure from industry statistics. Never mark a risk fixed because a checklist, code change, static scan or local build exists. Distinguish source-level evidence, automated tests, hosted Test verification, real-device/user validation and Production verification.

## 2. Owner-supplied research — preserved thesis and failure catalogue

The owner's report argues that AI-built software fails through compounding real-world delivery constraints and AI/agent engineering weaknesses. It separates execution quality from product vision: harness engineering can make AI a powerful implementation engine, but business rules, educational correctness, human taste and user judgment still need explicit direction and validation.

### A. Real-world delivery: weak networks and devices
- Blank or delayed screens from client-heavy SPAs and large JavaScript bundles.
- Sequential client-side data waterfalls and fragile useEffect fetching.
- Oversized, unoptimized images and excessive font weights.
- Hydration/main-thread blocking, CPU throttling and mobile tap lag.
- Silent loss of user actions during unstable cellular connections.
- Missing service-worker/offline behavior, native HTML fallbacks, retry and synchronization design.
- Layout shifts from incorrectly sized skeletons, charts and images.

The report cites mobile-vs-desktop Core Web Vitals differences, low-memory Android INP degradation, slow-device parse/execute delays and CPU-throttling examples. These figures remain owner-reported claims pending verification against original datasets and methodology; they are not JMT measurements.

### B. AI cognition and agent reliability
- Context rot and long-context retrieval degradation.
- Lost-in-the-middle effects and instruction dilution.
- Persona/specification drift across long sessions and after compaction.
- Blind UI generation that stops at compilation instead of inspecting a live browser.
- Destructive tool use and insufficient production boundaries.
- Accumulating tool logs, failed attempts and irrelevant context.
- Copy/paste bloat, reduced refactoring, error masking and architectural entropy.
- Fabricated package/dependency names and unsafe autonomous installation.

The report references Chroma Research, Liu et al. (Lost in the Middle), CONTEXTECHO, GitClear, developer surveys and slopsquatting studies. Reported percentages and causal explanations must be checked against the original papers/datasets, not repeated as universal truths.

### C. Frontend, UX, accessibility and SEO
- Bundle bloat, unused dependencies, redundant rendering and duplicate requests.
- Layout instability and poor Core Web Vitals.
- Generic statistical design convergence (“AI slop”), repeated templates and ungrounded testimonials.
- Missing empty/loading/error/overflow states.
- Keyboard, focus-order, ARIA and screen-reader failures.
- Client-rendered public pages, invalid routes returning 200, missing canonicals/structured data and overwritten metadata.
- Lack of genuine user testing and assistive-technology validation.

The report uses WCAG failure prevalence and AI accessibility benchmarks as supporting evidence; methodology, dates, sample selection and standard version need verification.

### D. Backend, database, security and supply chain
- N+1 query cascades, unbounded queries, missing indexes and O(n²) application logic.
- Synchronous external work on request paths.
- Missing staging separation, rate limiting, CI/CD and tested backups.
- Broken or permissive RLS, exposed tables/views/functions/storage objects.
- Browser-exposed service-role or provider secrets.
- Client control of privileged fields such as is_admin or paid.
- Missing JWT, ownership and function-level authorization.
- Webhook signature/idempotency failures.
- Slopsquatting, hallucinated package dependencies and unreviewed installs.
- Production access by agents and destructive commands.

The report includes claims about AI-generated OWASP flaws, exposed Supabase projects, exposed tokens/data and hallucinated packages. Treat all numerical prevalence figures and incident descriptions as unverified until primary sources, scope and definitions are checked. Do not extrapolate prevalence directly to JMT.

### E. World-class execution vs category leadership
The report studies Stripe, Linear and Apple for:
- Perceived speed, optimistic interactions and dimensionally stable loading states.
- Interruptible motion and spatial continuity.
- Editorial restraint, whitespace and varied information rhythm.
- Complexity absorption through coherent APIs, pagination, idempotency and documentation.
- Deliberate product/business rules and differentiated educational identity.

It argues that technical execution can be systematized, while category-defining product judgment and domain truth require explicit human direction. Treat the stronger claim that AI cannot originate taste as a philosophical hypothesis, not a settled empirical result.

### F. Proposed harness engineering controls in the report
- Short, authoritative repository maps and task-specific context.
- Sub-agent/context isolation with concise evidence summaries.
- Browser automation and visual/accessibility-tree inspection.
- Design tokens and deliberate reference research.
- Progressive server rendering, HTML fallbacks and constrained JavaScript budgets.
- CPU/network throttling and real-device testing.
- Dependency verification, installation sandboxes and SBOMs.
- Structural security linters and multi-actor RLS penetration tests.
- Module boundaries, fast CI and ongoing refactoring/cleanup agents.

These are candidate controls, not automatic prescriptions. Select based on JMT's actual stack, threat model, costs and measurable results.

## 3. Additional risk domains identified during initial review

The first review identified these important omissions from the supplied report:

1. **Object/property/function-level authorization:** IDOR/BOLA, unauthorized field reads/writes, cross-student access and privilege escalation.
2. **Business-logic abuse:** manipulated entitlements, deadlines, eligibility, attendance, repeated submissions, replay and race conditions.
3. **Data integrity/concurrency:** lost updates, duplicate actions, conflicting submissions/payments, transaction boundaries and auditability.
4. **Backup and disaster recovery:** independent backup, restore drills, RPO/RTO, corruption detection and recovery ownership.
5. **Observability and incident response:** structured logs, metrics, traces, alerts, security events, incident runbooks and log protection.
6. **Privacy and data lifecycle:** minimization, classification, retention, access, export/deletion and guardian/student data handling.
7. **Educational/AI correctness:** curriculum alignment, source grounding, hallucination handling, uncertainty, subject-expert evaluation and predictor calibration.
8. **Human/operational failure:** admin mistakes, credential recovery, least privilege, approvals, reversible actions and handoffs.
9. **Third-party/provider failure:** Supabase, Render, email, video, AI and payment dependencies; quotas, outages, portability and exit plans.
10. **Language/accessibility realities:** Bangla typography and input, mathematical notation, keyboard/screen-reader behavior, low-end Android and real student comprehension.

Additional independent research may expand or merge these domains. Do not assume this list is complete.

## 4. Important corrections and caveats already identified

- Transformer attention complexity does not by itself explain every form of context rot; task design, retrieval, position, interference and reasoning also matter.
- A service worker alone does not provide safe offline operation. Queued writes need idempotency, conflict handling, authentication/authorization revalidation and transparent sync state.
- A universal compressed-JavaScript budget such as 250 KB is a candidate budget, not a law. Establish route-specific budgets from actual JMT telemetry and device testing.
- “AI can write 100% of code” is not a quality metric. Verified behavior, safety, maintainability and outcomes matter.
- “AI cannot originate taste” is not established engineering fact. JMT must define and test its own product philosophy rather than delegate it to generic model defaults.
- Automated scans and CI do not prove complete security, accessibility, usability or Production readiness.
- Vendor blogs and summaries are leads, not substitutes for original studies, standards, incident reports or official technical documentation.

## 5. Research bibliography supplied by owner

The owner supplied the following source list. URLs are preserved as research leads; source quality and claim-to-source mapping remain to be audited.

1. https://www.codesprintconsulting.com/blog/fix-vibe-coded-app-performance
2. https://www.stingrai.io/blog/ai-built-app-security-checklist-2026
3. https://www.morphllm.com/context-rot
4. https://www.corewebvitals.io/pagespeed/optimize-core-web-vitals-for-low-end-devices
5. https://superdesign.dev/blog/why-ai-design-looks-generic
6. https://vibecodingengineer.com/core-web-vitals-ai-built-sites/
7. https://medium.com/@aitha.jayanth23/give-your-ai-coding-agent-eyes-with-playwright-mcp-with-claude-copilot-and-codex-672a8bba869f
8. https://refcat.app/en/blog/why-ai-generated-ui-looks-generic-and-how-to-fix-it
9. https://openai.com/index/harness-engineering/
10. https://opsera.ai/blog/what-is-ai-harness-engineering
11. https://pulore.com/blog/vibe-coding-security-risks
12. https://contextqa.com/blog/playwright-ai/
13. https://www.plynos.dev/blogs/what-stripe-linear-and-apple-taught-us-about-websites
14. https://uiarchives.com/blog/why-ai-generated-websites-look-the-same
15. https://resources.devweekends.com/resources/interview-questions/think-like-an-engineer/frontend-engineering
16. https://searchatlas.com/blog/core-web-vitals-inp-guide/
17. https://www.pagespeedmatters.com/resources/guides/complete-core-web-vitals-guide
18. https://www.techinterview.net/questions/remix-react-router-interview-questions
19. https://www.greatfrontend.com/blog/web-performance-interview-questions
20. https://searchenginezine.com/technical/mobile/mobile-inp-optimization/
21. https://cloud.google.com/blog/products/networking/how-protective-reroute-improves-network-resilience
22. https://www.quattr.com/core-web-vitals-optimization-guide
23. https://www.mindstudio.ai/blog/what-is-context-rot-ai-coding
24. https://github.com/rodrigorjsf/agent-engineering-toolkit/blob/development/docs/general-llm/research-context-rot-and-management.md
25. https://www.ovaledge.com/blog/what-is-context-rot-and-why-it-breaks-production-ai-systems
26. https://cobusgreyling.medium.com/llm-context-rot-28a6d0399655
27. https://www.tinyfish.ai/blog/context-rot
28. https://www.bespokeprompting.com/guides/why-ai-agents-drift
29. https://openreview.net/pdf?id=geTr6F4o1U
30. https://www.developersdigest.tech/blog/web-dev-arena-how-to-test-ai-coding-models-on-real-frontend
31. https://redblink.com/vibe-coding-app-seo
32. https://pentest.ae/blog/lovable-bolt-replit-v0-ai-app-security-review-2026/
33. https://medium.com/@sanket.jivtode/vibe-coding-ui-design-architecture-that-actually-feels-right-e271433167a7
34. https://medium.com/@anshulgupta48/core-web-vitals-explained-lcp-vs-inp-vs-cls-add2ec12c7de
35. https://rottoways.com/blog/ai-generated-website-looks-same
36. https://siriussoftware.bg/blog/why-does-ai-pick-7-and-why-do-ai-built-websites-look-alike
37. https://www.researchgate.net/publication/394162838_Evaluating_AI-Generated_Web_Code_for_Accessibility_Compliance_A_Metric-Driven_Approach
38. https://arxiv.org/html/2608.00749v1
39. https://www.researchgate.net/publication/394079903_AccessGuru_Leveraging_LLMs_to_Detect_and_Correct_Web_Accessibility_Violations_in_HTML_Code
40. https://www.researchgate.net/publication/394172700_Can_generative_AI_create_accessible_web_code_A_benchmark_analysis_of_AI-generated_HTML_against_accessibility_standards
41. https://eprints.soton.ac.uk/id/eprint/504030/1/ASSETS_2025.pdf
42. https://arxiv.org/html/2506.06251v3
43. https://www.fourmeta.com/vibe-coded-app-audit
44. https://www.appcorp.org/specialized/rescue-vibe-coded-app
45. https://www.controlshift.ae/vibe-coded-app-audit
46. https://www.fyware.com/vibe-coding-security-audit
47. https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/04/CSA_research_note_slopsquatting-ai-supply-chain_20260419-csa-styled-1.pdf
48. https://www.endorlabs.com/learn/slopsquatting-when-ai-agents-hallucinate-malicious-packages
49. https://documents.trendmicro.com/assets/white_papers/techbrief-slopsquatting.pdf
50. https://aetherlab.co/blog/when-ai-invents-a-software-package
51. https://assets-eu.researchsquare.com/files/rs-8007192/v1/fcef2509d289b2383148b0a6.pdf
52. https://sixtenet.com/blog/inside-great-systems/inside-stripe-architecture
53. https://www.shadow-coding.com/articles/crafting-million-dollar-ux-lessons-from-stripe-apple-linear
54. https://dev.to/yukioikeda/why-stripe-api-is-gold-standard-design-patterns-every-api-builder-should-steal
55. https://arena.ai/leaderboard/code/webdev
56. https://arena.ai/leaderboard/code/webdev/frontend
57. https://www.lyzr.ai/blog/harness-engineering-for-ai-agents
58. https://palatemcp.com/why-ai-sites-look-generic
59. https://handsonarchitects.com/blog/2026/the-harness-model-ai-engineering-maturity-matrix

## 6. Research method and evidence grading

For every claim, record:
- Claim and exact wording.
- Original source, publication date and source type.
- Population/sample, method, definitions and limitations.
- Whether the source directly supports the claim or is merely cited by a secondary article.
- Reproducibility and independent corroboration.
- Applicability to JMT.
- Confidence: **High / Moderate / Low / Unsupported**.
- Decision: accept, narrow, reject, or investigate further.

Source hierarchy:
1. Original peer-reviewed paper, benchmark dataset or primary incident report.
2. Official standards/specifications and official vendor/platform documentation.
3. Reproducible independent technical research.
4. Credible industry analysis with disclosed methods.
5. Vendor/consultancy blogs and opinion pieces (discovery leads only unless corroborated).

Separate empirical findings, engineering recommendations and philosophical/product judgments. Never turn a correlation into a causal claim without evidence.

## 7. JMT-specific risk assessment boundaries

- First inspect the actual current repository, architecture, CI, Test configuration and existing tests. Do not infer JMT exposure from the report.
- Canonical repository: https://github.com/hk1911369-eng/jmtacademy
- Test Supabase project only: `cullxqklmbdiosibgois`. The old cleaned project `jpoxrxjixkcgjqvyyznw` must remain untouched.
- No Production DB, secrets, payment activation, access-control bypass, migration replay, deployment or rollback as part of this research phase.
- Existing Test migration provenance blocker remains separate: ledger `20261107152209 / jmt_academy_remaining_0009_0020`; candidate bundle is not proven applied. Do not alter migration history.
- Existing offline recording PR #73 remains draft pending authenticated hosted Storage lifecycle evidence.
- Keep PR-based workflow. Documentation updates must explicitly target `governance/founder-continuity-v2-clean`; never omit branch.
- Preserve the current Student Today work and all previously recorded handoff constraints. Research does not authorize feature implementation or Production change.

## 8. First independent research workstream

Start with **primary-source verification of AI coding security and authorization failures**, because a compromised student/payment/recording boundary is more consequential than cosmetic quality.

Initial questions:
1. What exactly did the Stanford ACM CCS AI coding-assistant security experiment test and find?
2. What is the precise scope and denominator behind Veracode's reported 45% AI-generated insecure-code result?
3. Which OWASP ASVS/API Security requirements map to JMT's student, teacher, staff, admin, payment, assignment and recording operations?
4. Which Supabase/Postgres behaviors matter for RLS, views, SECURITY DEFINER functions, grants, service-role access and Storage?
5. What attack paths are not captured by static scans—especially BOLA/IDOR, mass assignment, privilege escalation, business-logic abuse, replay and concurrency?
6. What minimum authorized Test-only actor matrix and negative tests would demonstrate JMT protections without touching Production?

Deliverable for this first pass: a cited claim-verification memo and a JMT-specific threat/verification matrix. No code or database mutation until the evidence and exposure assessment are complete.

## 9. Next action

Conduct the first independent primary-source research pass on security/authorization claims, then inspect the relevant JMT source paths and tests read-only. Report only verified facts, uncertainties and proposed tests. Do not implement fixes yet.


## 10. First independent research pass — security and authorization (8 December 2026)

Detailed evidence, JMT Test observations, positive controls, privacy findings, primary-source links and the first actor matrix are preserved in [JMT_SECURITY_AUTHORIZATION_RESEARCH_PASS_1_2026-12-08.md](https://github.com/hk1911369-eng/jmtacademy/blob/governance/founder-continuity-v2-clean/docs/JMT_SECURITY_AUTHORIZATION_RESEARCH_PASS_1_2026-12-08.md).

Key corrections:
- Stanford/ACM CCS 2023 recruited 54 participants and analyzed 47 after exclusions (33 AI-assisted, 14 control); it studied five constrained tasks, not production apps.
- Veracode's 45% result comes from 80 single-function completion tasks, four languages and four CWEs across 100+ models. It is not a 45% production-app vulnerability rate and does not measure RLS/BOLA.
- OWASP API Top 10 and ASVS, PostgreSQL policy/function docs and Supabase RLS/views/column grants/Storage docs are the primary control references.

First JMT finding:
- The Test project's profile SELECT policy lets assigned Teachers/Staff read a student's full profile if any enrollment row exists in their assigned course or the student has a pending payment there. It does not filter enrollment status. The profile includes guardian contact, DOB, blood group and emergency contact; authenticated can SELECT these columns; the student-management page queries and displays them to Teacher/Staff. This is a confirmed broad-access path, but whether it violates the intended academy privacy policy requires an explicit owner-approved field-by-role decision.
- A public SECURITY DEFINER RPC exposes active Teacher/Staff IDs and full names for published, non-archived courses. Likely intentional; confirm public disclosure.
- Supabase Security Advisor on Test showed zero critical findings, but warnings for one anon-executable SECURITY DEFINER RPC, 23 authenticated-executable SECURITY DEFINER RPCs, and disabled leaked-password protection. These are review items, not automatically confirmed exploits. No authenticated actor tests were available.
- Positive control: profile role and `is_active` are not updateable by authenticated users because UPDATE grants are column-limited; the RLS self-update check also preserves role. The 23 RPCs must still be reviewed individually.

**Next research action:** finish per-function review and agree the staff/student-profile privacy contract, then design a Test-only authorization suite. No code/SQL/config changes or Test data reads occurred.
