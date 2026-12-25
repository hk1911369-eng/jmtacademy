# JMT Academy — Complete Product Redesign Handoff

**Repository:** https://github.com/hk1911369-eng/jmtacademy  
**Main at recovery:** `f92f28d0d80226690896a5b85710728564971865`  
**Task:** `JMT-COMPLETE-PRODUCT-REDESIGN-002`  
**Branch:** `redesign/jmt-complete-product-experience-001`  
**Previous redesign:** PR #116 merged and deployed, but not accepted as completion.  
**Production:** https://jmtacademy-web.onrender.com — Render deploy `dep-dcjr88vf3r2c738v0oog`, commit `f92f28d0`, status Live.

## 1. Mission

PR #116 is an incomplete first pass. It refreshed existing routes and styling but did not deliver the complete future product. Do not repeat that mistake with another layer of CSS, filters, cards or superficial polish.

Build a genuinely new, premium, internationally credible, multi-subject Learning Operating System. The complete intended frontend must be visible, navigable and demonstrable even where backend engineering is incomplete. Pending integrations need honest, clearly labelled prototype states. Never imply a simulated action is a real transaction, AI result, login or academic record. Website first; native apps later. The owner has no PC, so progress review must not require one.

## 2. Three strategic priorities

1. **JMT Learning Experience OS:** foundation of every screen—student-first navigation, personalised academic home, next best action, connected learning journey, planner, focus, mastery feedback, ethical engagement, mobile/low-bandwidth excellence, accessibility and continuity.
2. **JMT Intelligence Engine:** Exam Question Predictor AI, AI Teacher, personalised learning, adaptive revision, mastery/mistake memory, recommendations and explainable academic analytics. Predictor and AI Teacher are separate systems with distinct data and evaluation.
3. **Complete Learning Ecosystem:** courses, lessons, live/recorded classes, assessments, virtual labs, academic tools, community, teacher/guardian/admin workspaces, offline-batch entitlements, finance/payments, reporting, support, integrations and automation.

## 3. Original Top 10 signature pillars

Recovered from `docs/JMT_ACADEMY_PROJECT_NORTH_STAR.md` on open draft PR #64. Preserve them; do not silently narrow or reorder.

1. **Exam Question Predictor AI:** authentic lawful historical board/admission question corpus; provenance; exam/year/board/subject/paper/chapter/topic/type/marks/cognitive-level mapping; syllabus-version awareness; transparent revision priorities, sample size and uncertainty; chronological holdout/back-testing; no exact-question guarantees.
2. **JMT AI Teacher:** multi-subject Bangla/English syllabus/textbook-grounded tutor; step-by-step explanations, formulas, derivations, examples, hints-first/Socratic teaching, quizzes, misconception correction, sources, uncertainty and teacher escalation; reviewed content separate from generated drafts.
3. **Personal Academic Command Centre:** annual planner, timetable, availability, weekday/weekend hours, sleep/wake preferences, realistic study allocation, goals, syllabus progress, exam countdowns, revision, missed-class archive, catch-up/plan repair, spaced revision, mistake memory and Exam War Room.
4. **Virtual Lab Network:** curriculum-mapped Physics, Chemistry, Biology, Higher Mathematics and ICT labs; projectile motion/graphs, double pendulum, optics, waves, gas laws, electrochemistry, kinetics, equilibrium, photosynthesis, inheritance, microscope, cell division, matrix/vector, lab notebooks, evidence, reports, teacher feedback and isolated code/SQL execution.
5. **JMT Learning Community:** subject/chapter discussions, doubts, peer help, teacher participation, notes library, preview/download/attribution, side-by-side comparison, quality rankings, bookmarks, study groups, moderation, reporting and minor-safe privacy.
6. **Smart Examination and Assessment System:** question bank, source/syllabus mapping, chapter/topic tests, timed model tests, objective auto-grading, teacher marking for subjective work, rubrics, explanations, mistake analysis, results and privacy-conscious cohort analytics.
7. **Academic Productivity Toolkit:** advanced scientific calculator, matrix/vector tools, formula library, graph plotting, unit conversions, HTML/CSS/JavaScript live preview, SQL run/view sandbox, C programming output and learning-oriented explanations.
8. **Live Classes and Complete Learning Archive:** schedules, live teaching, attendance/participation, recordings, class archive, notes/attachments, captions/transcripts where available, bookmarks, resume playback, catch-up paths and explicit access entitlements.
9. **Unified Teacher, Parent and Admin Workspace:** teacher planning/attendance/homework/feedback/assessments/insights; consent-aware guardian visibility; admin operations, roles, batches, roster authorisation, publishing, notices, support, audit and reporting.
10. **Advanced Payment and Financial Management:** provider-neutral adapters, configurable gateways/methods, merchant/settlement configuration, protected bank destinations, finance roles, maker-checker approvals, fees/discounts/scholarships, references, receipts, refunds/chargebacks, signed webhooks, idempotency, reconciliation, immutable audit history and manual/offline proof review.

## 4. Additional recovered requirements

- Adaptive annual-to-daily planner: availability, recurring commitments, missed-class catch-up, plan versions, archive/restore, check-ins, weekly review and realistic workload warnings.
- Community notes: compare, annotate, version, quality rubric, attribution, download, report/block/mute and teacher moderation.
- Secure HTML/CSS/JS preview, SQL sandbox and C programming output; isolated execution, resource/time limits, no arbitrary network or production access.
- Matrix/vector labs; advanced scientific calculator with equation/history; formula library, graphs and unit conversion.
- Focus/Pomodoro/deep-work, distraction-light study, user-controlled themes, reduced motion, font sizing, optional routine/faith preferences and quiet hours. Never infer religion or force a mode.
- Category notifications; notes workspace, formula sheets, bookmarks, video library/playlists, transcripts/captions and continue-watching.
- Learning intelligence: concept graph, prerequisites, evidence-backed mastery/confidence/recency, mistake memory, spaced repetition, retesting, plan drift, weak-topic heatmaps, explainable next action and calibrated exam readiness.
- AI doubt solver: text first; image/OCR/voice only after privacy and quality checks; classify topic, request missing context, hints-first solution, link to practice and escalate uncertainty.
- Teacher AI authoring for draft questions/explanations/notes/plans with review/approve/publish; no AI-generated high-stakes grade is final without teacher approval.
- Parent/guardian accounts: relationship invitation, channel verification, student assent/consent where required, academy review, scoped data, expiry, dispute, revocation and audit. No student impersonation or automatic role inheritance.
- Offline-first PWA/library: eligible downloads, checksum/version verification, encrypted account-scoped storage, durable outbox, idempotent sync, conflict resolution, expiry/revocation and clear sync states. Never claim payment, grades or exam submission succeeded offline.
- Physical offline-batch registry: authorised roll number is the entitlement source; duplicate detection, cohort/batch binding, transfer, revocation and audited free recorded-class access. Online students cannot self-grant offline benefits.
- Permission-aware search across syllabus, lessons, notes, questions, labs and community; low-bandwidth mode, Android touch UI, accessibility, support and operational health.

## 5. Authentication and payments

Authentication must cover email/password, Google sign-in, Facebook sign-in, phone-number login, OTP, registration, recovery, onboarding, profile completion, session persistence/automatic return and role-aware navigation. Provider buttons may be labelled prototypes until integration is verified; never simulate successful identity verification.

Payment receiving must explicitly include **bank payment, Google Pay receiving, bKash merchant receiving and other supported methods**. Show method-specific instructions, amount/fee breakdown, reference entry, pending/reviewed/confirmed/rejected/failed states, receipts, payment history, finance reconciliation, refunds/corrections where supported and audit history. Real collection requires merchant/bank onboarding, country availability, credentials, signed callbacks and verification. Never fabricate successful payment. Verify Google Pay availability and supported merchant flows in Bangladesh before claiming live capability.

## 6. Current-main audit

- Main at recovery: `f92f28d0d80226690896a5b85710728564971865`; PR #116 merged; Render production deploy Live on that commit.
- Main has 31 page routes. Several intended areas lack dedicated routes, including parent workspace, community, planner, AI Teacher, Predictor, doubt solver, offline library, video library and full productivity toolkit.
- Inspected login page exposes email/password only. Registration has an optional phone contact field, not phone login. Inspected auth actions use Supabase email/password; Google/Facebook OAuth and phone OTP were not found.
- Inspected payment action accepts manual bKash/Nagad/Rocket claims with transaction ID, sender phone and proof upload for staff review. Bank appears as a finance-entry method, not a student receiving gateway. Google Pay receiving is absent from the inspected flow.
- Student page has partial courses/enrolments, payment claims, notices, follow-ups, bounded attendance, goals, revision tasks, concept mastery and mistake memory; it is not the complete Student OS.
- A previous production scrape surfaced `JMT QA Synthetic Cohort`; investigate visibility, but do not delete production data without authorization.

## 7. Existing unmerged work — preserve and inspect

- **PR #64** (open draft, 19 docs): North Star, Top 10, screen catalogue, design system, cross-role audit and detailed student/teacher/guardian/admin/payment/attendance/planner/learning screen specs. Based on older main; reconcile requirements, do not blindly merge.
- **PR #42** (open draft, 424 files): Learning OS, practice, virtual labs/notebooks, security and academic research; broad and based on old main.
- **PRs #44–45:** expanded AI/offline/video scope and architecture, stacked on #42/#44.
- **PRs #49/#51/#52/#58/#59:** offline registry, integrity, download jobs, encrypted library/reader and PWA shell, with stacked dependencies.
- **PRs #60–62:** catalogue/accessibility/SEO, fee snapshots, HSC 2027 Chemistry blueprint.
- **PR #65:** Learning Experience OS public identity; **#66–68:** Student Today next action, lesson resume and calendar; **#73:** offline recording entitlements.
- **PRs #81/#83/#96/#102/#114–115:** market intelligence, continuity/governance, curriculum atlas, Student Today specification/handoff and mobile evaluation. Preserve branches; inspect ancestry/checks before reuse.

## 8. Design standard

Create one original, coherent global-institution identity. Give the public website and every authenticated portal equal design quality. Avoid recolouring the old UI, generic dashboards, decorative gradients, gratuitous glassmorphism, clutter, fake metrics, empty feature cards and arbitrary animation. Support Bangla/English, Android-first touch use, tablet/laptop/desktop, 320–430px, 768px and 1440px, WCAG 2.2 AA, keyboard/screen reader, reduced motion and low-bandwidth recovery.

Explore three distinct directions—A Editorial Academic, B Contemporary Scientific, C Modern Global Institution—on the same six actual screens: homepage, course discovery, course detail, student dashboard, lesson/classroom and mobile homepage. Compare, recommend and implement one system. Previous Direction C palette is a historical reference, not an instruction to reuse its layouts. No AI-generated website mockups; use inspectable coded screens and lawful assets.

## 9. Architecture, safety and execution

Required route families: public/institution/admissions; identity/onboarding; Student Today/profile; planner/calendar; course library/course home/lesson player; live/recorded archive; AI Teacher; Predictor/Exam War Room; doubt solver; community/notes; assessment/question bank/results; virtual labs/notebooks; academic toolkit; offline library/sync; teacher today/classes/attendance/content studio/marking/insights; guardian relationship/learner overview; admin operations/admissions/rosters/finance/providers/reconciliation/roles/audit/settings; notifications/search/support.

Preserve auth, roles, authorization, RLS assumptions, existing data, enrolment, lesson progress, assessments, payments and privacy. This task is frontend-only: no schema/migration/RLS, lib, scripts, dependency manifests, middleware, environment, payment credentials, production data or deployment changes. Keep provider secrets server-side. Never trust client payment status. Generated academic content stays draft until teacher approval; Predictor outputs show evidence and uncertainty.

Prefer proven free/open-source components/assets; verify licences and preserve notices in source/technical docs. No paid purchases without approval. Do not copy ACS/competitor UI, assets or branding.

Execution: (1) recover/deduplicate source-linked feature inventory; (2) complete sitemap and feature-to-screen/workflow matrix; (3) benchmark credible references for each feature; (4) compare three directions on six screens; (5) implement complete journeys across public/auth/student/AI/academic/teacher/guardian/admin/community/labs/toolkit/offline/finance; (6) finish bilingual/responsive/accessibility/error/offline states; (7) verify route by route with real authorised sessions or labelled prototype fixtures; (8) update handoff and CURRENT_WORK_STATE with exact commit, tests, visual evidence, blockers and next action.

## 10. Source documents and status

Read the EIRS resume prompt, master execution prompt, North Star and benchmark standard, Learning OS roadmap, atomic acceptance backlog, expanded scope, screen catalogue, detailed role/screen specs and relevant PR #42/#44/#45/#64/#65–#73/#81/#96/#102/#114–#115. Some key specifications are on open, old-base PRs; preserve and reconcile, do not blindly merge.

Recovery established the Top 3, Top 10, additional feature families, current route/auth/payment gaps, production deploy state and relevant unmerged work. The atomic inventory and full route-by-route audit are not yet complete. No product UI implementation has started on this branch. EIRS preflight, evidence-ledger validation and GitHub evidence verification passed at the starting commit. Next: complete the atomic feature-to-screen matrix before UI implementation.


## 11. Recovered feature inventory checkpoint

The first consolidated inventory and proposed route matrix now lives at:
`docs/superpowers/specs/JMT_COMPLETE_PRODUCT_FEATURE_INVENTORY_V1.md`.

It covers the Top 3 strategic systems, Top 10 pillars, public and identity journeys, Student OS, AI, academic/practice, labs/toolkit, community, teacher, guardian, admin, finance, offline/resilience, communication and interaction patterns. It records current-main gaps, status vocabulary, route families, open-source reuse constraints and unresolved policy/integration decisions.

Version 0.1 is a recovery baseline, not the final exhaustive atomic backlog. Continue reconciling the complete PR #42 424-file scope, all PR #64 screen specifications, other stacked branches and available project conversation records before declaring the inventory complete.


## 12. Canonical execution prompt

The detailed, owner-approved execution contract is also preserved at:
`docs/JMT_ACADEMY_COMPLETE_PRODUCT_DESIGN_PROMPT.md`.

That prompt is the controlling product-design and implementation instruction. It requires full product recovery, feature-by-feature benchmark research, three genuinely distinct coded directions on the same six screens, an implementation truth model, complete role-based journeys, responsive Bangla/English coverage and route-by-route verification. Read it together with this recovery handoff and the feature inventory; do not substitute this summary for the full prompt.


## 13. Permanent founder governance and continuity

The project also has a Founder Project Constitution and append-only Founder Lecture Archive on governance PR #83 (branch `governance/founder-continuity-v2-clean`). Read them at the start of each session and preserve their history. FL-015 was appended on 20 December 2026 to record the owner's correction that the full future product—not a cosmetic revision—must be made visible and demonstrable. Do not overwrite or silently rewrite archive entries.

Permanent rules to carry forward:
- Benchmark every feature against the strongest relevant products and credible open-source/research alternatives; inspect real workflows, define matched-task criteria, build an original JMT solution and report measured wins/ties/losses honestly. “100x better” is ambition, not a claim without evidence.
- Strategic order remains Learning Experience OS, Intelligence Engine (separate AI Teacher and Predictor), then Complete Learning Ecosystem.
- JMT means Jayed, Mohammad and Talha; preserve equal visual dignity for all three in identity symbolism. JMT is multi-subject, not Chemistry-only.
- HSC 2027 = 2025–26 XI intake; HSC 2028 = 2026–27 XI intake. Keep cohort, syllabus version, batch, cycle, duration and access validity explicit.
- “Offline academy” means physical classroom attendance. Free missed-class recordings are limited to approved physical students with authorized roll numbers and server-enforced cohort/batch/period entitlements.
- Manual bKash/Nagad/Rocket claims are not automatic gateway integration. A claim is not a verified payment. No real-money activation without explicit approval and verified prerequisites.
- Keep Production/Test projects separate. Never touch the legacy Supabase project or perform risky migrations/production changes without explicit approval.
- Evidence vocabulary is PASS, FAIL, BLOCKED, NOT RUN and NOT VERIFIED. A mergeable PR, successful build or live deployment is not proof of an accepted user journey.
- Take initiative and do the work; do not make the owner repeat known requirements or execute avoidable chores. Keep CURRENT_WORK_STATE as the live checkpoint and read it back after updates.
- Preserve low-bandwidth, mobile, bilingual, accessible, secure and resilient quality. Proportionate safeguards remain mandatory even when moving quickly.


## 14. Benchmark matrix checkpoint

Feature-by-feature benchmark and open-source reuse register: `docs/superpowers/specs/JMT_FEATURE_BENCHMARK_MATRIX_V1.md`. It maps Bangladesh market references, international specialist products, selective open-source adoption, measurement criteria and research gaps. Its 1 December 2026 market audit is a starting evidence snapshot; recheck dynamic product/provider claims before implementation or live-integration decisions.


## 15. Product architecture and benchmark checkpoint

The current target sitemap, role-navigation model, end-to-end journey contracts, current-main route inventory, PR preservation map, initial sourced benchmark matrix, licence cautions and remaining discovery gates are recorded in [`docs/JMT_ACADEMY_PRODUCT_ARCHITECTURE_AND_BENCHMARK_V1.md`](JMT_ACADEMY_PRODUCT_ARCHITECTURE_AND_BENCHMARK_V1.md). This is a recovery checkpoint, not a claim that Phase 1/2 research or the complete benchmark is finished. Continue reconciling PR #64's 19 specifications and PR #42's 424 changed files before locking architecture or selecting a visual direction.


## 16. Product sitemap and journey architecture

The proposed sitemap, role-specific navigation and 14 end-to-end critical journeys are documented in `docs/superpowers/specs/JMT_PRODUCT_SITEMAP_AND_ROLE_NAVIGATION_V1.md`. It includes the Student Today scope boundary, teacher/admin/guardian navigation, public admissions, AI, learning, assessment, labs, finance, offline and moderation flows. Route names remain proposed until reconciled with the full feature inventory and source contracts.


## 17. Consolidated architecture and benchmark register

The branch also contains `docs/JMT_ACADEMY_PRODUCT_ARCHITECTURE_AND_BENCHMARK_V1.md`, a concise architecture register with target route table, role navigation, end-to-end journey contracts, current-main audit, PR preservation map, benchmark matrix and remaining discovery gates. Treat it as the architecture overview; the detailed sitemap/14 journeys, feature inventory and benchmark matrix provide the expanded records.

Student Today has a separate focused v1 specification and gap audit on PR #102. It must not absorb global search ranking, AI Teacher, Predictor, mastery semantics or entitlement policy. Its critical rules—structured events only, immutable teacher deadlines, honest source-failure states, checkpoint != completion and watch time != mastery—are recorded in the feature inventory.

Important licence correction: PhET's regular HTML simulations are recorded as CC BY-NC 4.0 in the architecture research. Do not embed/adapt them in a paid/commercial JMT product without the required commercial licence. Moodle (GPL-3.0), Open edX (AGPLv3 core plus Apache components), H5P (per-library caveats) and JupyterLite (BSD-3-Clause) are candidates requiring exact integration/licence review, not automatic adoption.


## 18. PR #42 subsystem audit

The 424-file PR #42 inventory is now grouped in the feature inventory. It contains 54 app files, 26 components, 13 library modules, 133 migrations/SQL files, 125 tests, 54 docs, 4 data/research files and 3 workflows plus deployment/security records. Its subsystems include Student Today/Learning OS, adaptive practice, teacher/admin practice analytics, written exams/autosave, assignments/version history, virtual labs, lab notebooks/practical assessment, finance reconciliation, curriculum/book provenance, role/payment/security integrity and operational exports/recovery.

Representative PR #42-only routes include /practice, /student/lab-notebook, /teacher/lab-notebooks, /teacher/lab-analytics, /teacher/practice, /teacher/practice/analytics, /admin/practice-review and /admin/virtual-labs. They are not on current main. Inspect component + action + tests + migration together before any reuse. This frontend task does not permit cherry-picking its migrations, lib modules, scripts or dependency/config changes.


## 19. Screen data/permission/recovery contract

PR #64 also contains `docs/JMT_SCREEN_DATA_PERMISSION_DESIGN_MATRIX_V1.md`. Its design-time contract is now summarised in the feature inventory: trusted server-side role resolution; least-privilege student/teacher/admin/guardian scope; published-only public data; applicant-owned application data; entitlement checks on every protected lesson/media/resource request; receipt ID is not authorization; unknown attendance differs from absent; offline entitlement is physical-roster bound; guardian access requires an active verified relationship; analytics/exports require definitions, freshness and privacy thresholds.

Every data-backed screen must distinguish true empty, unavailable/source failure, permission denied, partial data, expired/revoked, offline/stale, success and destructive-action confirmation. Design QA includes 360×800, 390×844, 768×1024 and 1440×900, 44px touch targets, keyboard/screen-reader, WCAG AA, Bangla expansion, BDT and Asia/Dhaka dates. The source matrix itself is not proof that current server actions/RLS have all been audited.


## 20. PR #42 / #64 recovery register

The precise changed-file and specification map is `docs/superpowers/specs/JMT_PR42_PR64_RECOVERY_MATRIX_V1.md`. PR #42's 424 paths include 133 database/Supabase files, 125 tests, 54 research/spec docs, 35 app pages/routes, 26 UI components, 16 server actions, 13 domain libraries, 3 API routes, 3 operations scripts, 3 CI workflows, 4 curriculum/benchmark datasets, 1 deployment config and 8 other files. PR #64 has 19 changed paths: 15 substantive design specs plus North Star and continuity/design-system/catalogue/benchmark material.

This register distinguishes changed-file evidence from current branch freshness, CI, deployment or runtime evidence. Use it as the authoritative reuse-risk map; the earlier 54 “app files” count was a top-level directory count, not 54 page routes.


## 21. Atomic acceptance baseline

The original atomic acceptance backlog is `docs/JMT_ATOMIC_ACCEPTANCE_BACKLOG_2026-11-11.md` on the unmerged expanded-scope branch. Its P0/P1/LAB/LI/AI/COM/PAR/INS/OPS acceptance IDs and required proofs are summarized in section 25 of the feature inventory. Preserve the original evidence vocabulary: static evidence is not runtime proof; partially evidenced, not evidenced and blocked are not passes; Passed requires reproducible evidence on the current release candidate.

The backlog's historical 36% whole-project estimate was explicitly low-confidence and provisional. Do not repeat it as current progress or a completion percentage. Re-score only after weighted atomic criteria are mapped to current evidence.


## 22. North-Star product and engineering standard

The full North-Star standard from PR #42 is incorporated into section 26 of the feature inventory: configurable academic knowledge graph; evidence-backed learner model; explainable recommendations; grounded bilingual AI tutor and teacher copilot; secure assessment/paper assembly/item analysis; teacher and guardian operating systems; reviewed virtual-lab safety; moderated social learning; three explicit online/offline course models; dynamic academy operations; future-only multi-tenant architecture; security/privacy/reliability; and measurable learning/trust/performance quality gates. These are acceptance requirements, not shipped-feature claims.


## 23. Practice Studio evidence and publication rules

PR #42's evidence-based Practice Studio specification is summarized in inventory section 27. Practice must teach before testing, remain low-stakes, match syllabus question formats, use spaced retrieval and delayed-retention evidence, interleave only after foundations, and preserve full syllabus coverage. Questions require source/rights provenance and independent review; edits to approved questions return to review. An empty approved-question corpus must produce an honest empty state, not invented sample sets. HSC 2028 ICT chapter headings are not sufficient evidence to invent subtopics or marks distributions.


## 24. Critical E2E release gate

PR #42's `docs/JMT_CRITICAL_JOURNEY_E2E_TEST_PLAN.md` is a specification only and explicitly **NOT EXECUTED**. Inventory section 28 preserves its synthetic fixture matrix and seven critical journeys: auth/roles; paid entitlement/expiry; payment submission/reconciliation/approval; exam integrity/autosave/recovery; practical assignment/private evidence; teacher authoring/review scope; practice/revision/analytics. Use disposable staging, synthetic data, direct authorization attacks, visible plus persisted-state assertions, Playwright traces with redaction and exact-commit evidence. P0 journeys, RLS/RPC/storage tests, migration reconciliation, backup/restore, accessibility, privacy and monitoring must pass before any production release review.


## 25. Fresh production content audit — synthetic QA course is publicly visible

A fresh read-only live fetch on 20 December 2026 checked the homepage, /courses and /login.

- The homepage and /courses both publicly display **JMT QA Synthetic Cohort**, labelled “[SYNTHETIC QA] Offline Recording Entitlement” and “Synthetic-only QA course. Not a real student offering.”
- The course catalogue reports 1 total course and shows an offline monthly price of ৳0, admission fee ৳0 and “Synthetic QA fixture · Not a real schedule.”
- Both public pages currently advertise indexable robots metadata (“index, follow”). This exposes a test fixture to real visitors/search crawlers even though it is labelled synthetic.
- The homepage copy is currently Bengali and includes the updated tagline/programme/learning-mode content. Text extraction alone does not establish visual redesign quality; screenshot/browser visual inspection remains outstanding.
- /login text presents a generic student/staff sign-in and role-access explanation; the inspected source still showed email/password only, without Google/Facebook/phone OTP login.

**Required action:** exclude synthetic/QA fixtures from all public catalogue, homepage, search, SEO metadata and public enrolment paths using an explicit trusted fixture/publication flag or server-side allowlist. Do not delete or mutate the production record. Preserve the fixture in QA only. Investigate the exact query/data flag before coding; do not rely on a fragile title substring if a safe data contract exists.


## 26. Synthetic-course query root-cause findings

Read-only source inspection of main's `app/page.tsx`, `app/courses/page.tsx` and course query shows public pages currently filter only `is_published = true` and `archived_at IS NULL`; they do not apply a synthetic/demo/test-fixture exclusion. Inspected course-studio/public-access/archive migrations did not reveal an existing explicit synthetic flag. The public catalogue therefore treats the QA fixture as a normal published course.

Do not invent a schema column or mutate the production record in this frontend task. Before implementing the safe exclusion, inspect the exact course row/available metadata through an authorized read-only path and agree the trusted publication/fixture contract. An exact-slug server-side denylist may be a temporary containment option only if its slug is verified and documented; it is not a substitute for a durable content-publication model. No filter has been implemented yet.


---

## 27. 2026-12-21 execution continuation — coded direction exploration and C system foundation

### Completed in this checkpoint

- Added noindex owner-review route `/design-lab` with three distinct coded directions:
  - A — Editorial Academic
  - B — Contemporary Scientific
  - C — Modern Global Institution
- Each direction presents the same six experiences: homepage, course discovery, course detail, student dashboard, lesson/classroom and mobile homepage.
- Added local interactions for direction/screen switching, search/filter, course shortlisting, lesson tabs, demonstration checkpoint, answer feedback and English/Bangla switching.
- Added persistent prototype/demo disclosure, responsive layouts, keyboard focus styles, touch-target refinements and reduced-motion rules. No live auth, AI, academic, media or payment service is claimed.
- Added source-contract tests and `docs/JMT_DESIGN_DIRECTION_EXPLORATION_V1.md` with the comparison, trade-offs and provisional C recommendation.
- Reassessed the prior C palette. The coded C direction uses cool neutral surfaces, graphite-blue text and mineral-blue accents; it does not carry forward the former jade/copper palette.
- Applied the provisional C token system to shared `app/design-system.css` used by existing routes. Existing server actions, Supabase query paths, role guards and data contracts were preserved.
- Updated the existing palette guardrail assertions to match the new C token values; the complete test file was preserved and the guardrail suite passed.

### Verification evidence

- Code checkpoint: `663947b0e4f79de1b77eb33f61084f9dbfdecf8e`.
- CI run `50823656034`: passed TypeScript, regression tests and ESLint.
- LMS quality run `50823656027`: passed EIRS preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit.
- Quality checks run `50823656073`: guardrail tests, ESLint and TypeScript passed; production build was still running at last check. Do not claim all three workflows passed on that code checkpoint until the run concludes.
- Current-work-state update commit: `c11d9fdcee636628b620c38ac3f1fa6a4a255635`.

### Not completed / not verified

- No browser visual inspection, screenshot evidence, real Android device check, zoom/keyboard/screen-reader audit or WCAG 2.2 AA verification.
- No authenticated end-to-end role testing on the new direction.
- No full source-level reconciliation of every PR #42/#64 specification against current-main routes and permission boundaries.
- Predictor, AI Teacher, guardian, offline, community, toolkit and remaining admin/teacher journeys are not yet implemented to the full brief.
- No deployment or merge. This checkpoint is not complete-product acceptance.

### Next execution sequence

1. Verify exact-head workflows after this handoff commit.
2. Finish source/route/permission reconciliation and update the feature-to-route matrix with evidence and explicit gaps.
3. Implement the distinct Predictor and AI Teacher workflows as honest prototypes pending model/corpus services.
4. Continue guardian, offline, community, productivity toolkit and role-specific journeys, preserving current security boundaries.
5. Complete route-by-route browser/device/accessibility testing and publish a truthful final handoff only after all acceptance criteria are met.


---

## 28. 21 December 2026 — authenticated Predictor prototype checkpoint

### Delivered

- Added student-only route `/intelligence/predictor`, protected with the existing server-side Supabase identity and role check.
- Added bilingual configuration for exam, board, year, subject, paper, chapter, topic, question type and marks.
- Added a local readiness review and explicit evidence contract for corpus coverage, provenance, syllabus version, chronological sample size and calibration.
- Added student navigation and Bengali/English labels.
- Added `tests/predictor-navigation.test.mjs` for navigation, role protection, noindex metadata, named controls and anti-fabrication boundary.
- The route is a **Frontend prototype** only. It does not call an AI service, query an historical corpus, generate a prediction, assign confidence, persist data or alter academic records.

### Verification on code head

- Code head: `c6c541b9de07e723fbfbefead26a4178136e179b`.
- CI `50825661017`: passed; 263 tests passed, 0 failed; TypeScript and ESLint passed.
- Quality checks `50825661006`: passed guardrail tests, ESLint, TypeScript, production build and production dependency audit.
- LMS quality `50825660880`: passed EIRS preflight, evidence-ledger validation (29 records), live GitHub evidence verification (10/10 active CI evidence records), ESLint, guardrails, TypeScript, production build and dependency audit.
- These are automated code/build checks, not browser/device or real-user verification.

### Remaining gaps

- No verified historical corpus, rights register, syllabus version registry, model service or chronological back-test/calibration pipeline.
- No browser screenshot inspection, 320/390/768/1440 viewport review, Android check, keyboard/zoom/screen-reader audit or authenticated runtime test.
- The full product remains incomplete: AI Teacher, guardian, offline, community, productivity toolkit, expanded labs, finance receiving integrations, notifications/search and multiple teacher/admin journeys remain to be implemented or reconciled.
- No merge, deployment, production-data change, database/RLS change, payment activation or new dependency.

### Next action

Inspect and reconcile the existing `docs/ai-exam-predictor-teacher-data-blueprint` branch/PR material against the new route and the North Star. Then implement JMT AI Teacher as a separate curriculum-grounded, hints-first prototype with source/confidence limitations and teacher-escalation states.


---

## 29. 21 December 2026 — JMT AI Teacher prototype checkpoint

### Source decisions

- PR #63 is closed and explicitly superseded; its single-file AI Predictor/AI Teacher data blueprint is supplementary research only.
- Reconciled it with PR #42's broader North Star, Learning OS roadmap and Predictor temporal-validation protocol.
- The AI Teacher must retrieve only approved JMT resources, filter by subject/topic, cite real lesson/source records, keep verified answer keys separate from generated explanations, show calculation steps/checks, communicate uncertainty and escalate unresolved answers to teachers. AI-generated content remains a draft until authorised educator approval.
- No approved JMT knowledge library, AI model, verified answer key store or teacher escalation queue is connected.

### Delivered

- Added student-only, noindex route `/intelligence/teacher`.
- Added structured bilingual tutoring request with subject, course, lesson, topic, language, teaching approach, level and text-first question.
- Added local review summary and local teacher-escalation draft preview.
- The workflow is deliberately not a generic chat. It does not call an AI provider, retrieve textbook content, generate a hint/answer/quiz, send a teacher message or create a support ticket.
- Source references, answer keys and confidence are explicitly unavailable.

### Verification

- Code head: `911a05bcadd968f42dd6327758f5e0c946a96bcc`.
- CI `50826893729`: 266 tests passed, 0 failed; TypeScript and ESLint passed.
- Quality `50826893700`: guardrails, ESLint, TypeScript, production build and dependency audit passed.
- LMS quality `50826894042`: EIRS preflight, evidence ledger validation, live GitHub evidence verification, guardrails, lint, TypeScript, production build and dependency audit passed.
- Automated checks are not browser/device/user validation. No screenshots, Android testing, authenticated runtime test, keyboard/zoom/screen-reader review or WCAG 2.2 AA audit has been performed.
- No merge, deployment, database/RLS/data, secret, payment or dependency change.

### Remaining gaps

- Real approved-resource retrieval, source citations, verified answer keys, deterministic calculation verification, AI evaluation, quotas/privacy controls and teacher escalation.
- Full bilingual/viewport/accessibility visual inspection.
- Guardian relationship workflow, offline continuity, community, toolkit, finance provider integrations and remaining role-specific journeys.

## 2026-12-21 continuation — guardian relationship prototype

- Added `/guardian` as a noindex, bilingual frontend prototype linked from the Help Centre.
- The local workflow covers request preparation, invitation prepared/not sent, channel verification pending, learner consent/assent, academy review, scoped-access preview and revocation preview.
- The interface explicitly warns users not to enter real personal information. It uses example-only values and no real learner records; it sends no invitation, performs no identity verification, captures no real consent, grants no access and stores no relationship.
- The scope boundary distinguishes potentially shareable attendance/progress/calendar/fee/notices summaries from private messages, notes, other learners' records, credentials and unreleased grades/internal notes.
- Guardians are not represented as an existing authenticated profile role. The page is a design-review prototype only; no guardian identity, relationship table, consent service, academy approval, scoped RLS policy, session revocation or audit integration was added.
- Added `tests/guardian-workspace-prototype.test.mjs` for route/noindex, bilingual copy, journey stages, truth labels, privacy boundaries and responsive/accessibility CSS expectations.
- Latest guardian implementation head before handoff update: `1f0399c2163db5ef5788cea6375d23f63415fe8b`. The prior code checkpoint `abf8ef29af67cd331bd2cab65880a10c5da8993e` passed CI, Quality Checks and LMS Quality Checks. No GitHub Actions runs were returned for the guardian head at the time of inspection; combined status exposed only a pending Vercel check. Guardian code is therefore unverified by CI/build/EIRS until fresh checks complete.
- No database, RLS, auth role, production data, provider, dependency, environment or deployment changes. No merge or deployment.
- Exact-head checks passed on `a0457433b35838bffc101167ce31c53880a33dc3`: CI run `50835802440`; LMS Quality run `50835802234` (EIRS preflight, evidence validation, live GitHub evidence, lint, guardrails, TypeScript, production build and dependency audit); Quality run `50835802227` (guardrails, lint, TypeScript and production build); Vercel preview check succeeded. These checks cover the guardian implementation and tests, but not subsequent documentation-only commits.


## 2026-12-21 continuation — offline learning continuity prototype

### Implemented
- Added student-only, noindex route `/offline` and student navigation entry with English/Bangla labels.
- Added a bilingual resource library with search, selectable resources, local queue-preview state, and clear resource statuses.
- Added sync-readiness feedback, production safety requirements, and device/privacy guidance.
- Added `tests/offline-workspace.test.mjs` for route/role/noindex, navigation, local-only state, safety boundaries, and responsive/focus expectations.

### Truth and security boundary
- Status: **Frontend prototype**. Resource rows are synthetic demonstration fixtures, not enrolled-course content or learner records.
- Queue preparation changes only React component state. It does not download or persist files.
- No localStorage, IndexedDB, service worker, encryption, device binding, integrity check, entitlement, durable outbox, sync endpoint or conflict resolver is implemented.
- Sync is explicitly unavailable. A queued preview cannot confirm attendance, grades, fees, exams or assignment submissions.
- Production offline requires account-scoped encrypted storage, authorised offline entitlements, integrity/version/expiry/revocation, idempotent outbox, conflict review and server-authoritative academic/financial records.

### Verification
- Code head: `db38c499ae807072fca120df2c238917c5ac23a6`.
- LMS quality run `50839404938`: passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit.
- CI run `50839404771`: passed TypeScript, regression tests and ESLint.
- Quality Checks run `50839404814`: production build was still running at the time of this handoff entry; recheck exact-head status.
- No browser/device/visual inspection, authenticated browser QA or WCAG 2.2 AA audit has been performed.
- No merge, deployment, Supabase schema/RLS/data, secrets, dependency, payment-provider or deployment configuration changes.

## 2026-12-21 continuation — researched productivity toolkit

### Research and architecture decision
- Inspected the live task capsule; only app/components/public/docs/tests paths are allowed, while package manifests/lockfiles and dependency changes are prohibited.
- Reviewed the current product sitemap, feature inventory and benchmark matrix before implementation.
- Added a focused research record at `docs/research/JMT_PRODUCTIVITY_TOOLKIT_RESEARCH_2026-12-21.md` and extended the benchmark matrix.
- GeoGebra Calculator Suite is a mature integrated mathematics destination; Desmos is a strong expression-list/graph-canvas reference with documented keyboard accessibility. JSXGraph (dual MIT/LGPL) and Math.js (Apache-2.0) are future candidates only; neither was added because dependencies are prohibited by the task capsule. GeoGebra's official download/licensing information distinguishes non-commercial free use from commercial licensing, so JMT must not assume commercial embedding rights.
- The implementation deliberately avoids a homemade CAS, arbitrary `eval`/Function execution, and unisolated code/SQL execution.

### Implemented — `/tools`
- Student-only server-gated and noindex academic toolkit route; added English/Bangla navigation.
- Local focus timer with 25/45/60-minute presets, start/pause/reset and no academic-record claim.
- Searchable subject-filtered formula reference with Bengali labels and copy feedback.
- Common length, mass, time, speed and temperature conversions with finite-number validation.
- Explicit external hand-offs to GeoGebra Calculator Suite and Desmos Graphing Calculator; no embed, data exchange or JMT save claim.
- Code, SQL and C execution remain unavailable pending a separately isolated, resource-limited sandbox.
- Status: **Frontend prototype** for the JMT workspace; local tools are browser-only and not persisted. Advanced math tools are external services.

### Tests and limits
- Added `tests/productivity-workspace.test.mjs` covering route protection/noindex, navigation, timer controls, formula filtering/copy, bilingual labels, unit categories, temperature conversion, external-tool boundaries, unsafe execution restrictions and responsive/focus/reduced-motion CSS.
- Productivity implementation commit: `115f85c934a6bba3e889b39ec3aa2a54c0af1907`; benchmark and handoff documentation commits follow it.
- Exact-head EIRS preflight, regression, lint, typecheck, build and dependency audit must be checked on the final PR head before reporting green.
- No browser visual inspection, external integration test, authenticated journey test, Android device QA or WCAG 2.2 AA audit has been performed.
- No dependencies, backend, database/schema/RLS, secrets, provider, paid service, deployment configuration, merge or production deployment changed.


### Verification addendum — 21 December 2026

For productivity code head `0aecb6b594dea79b25021fdcbca7e5684216cd58`:
- CI run `50840891773`: passed regression tests, TypeScript and ESLint.
- LMS quality run `50840891878`: passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit.
- An earlier regression test failed on an overly strict expected-copy string; the test assertion was corrected and exact-head CI subsequently passed.
- Separate Quality Checks run `50840891785` remained in production build when last checked; production build and dependency audit had already passed in the LMS quality workflow.
- No browser visual, authenticated role, Android device or WCAG 2.2 AA verification is claimed.


## 2026-12-21 continuation — researched Physics projectile experiment

### Recovery and decision
- Re-read the active task capsule and EIRS session-resume instructions; current frontend task scope permits `app/**`, `components/**`, `docs/**`, `tests/**` and `public/**`, while prohibiting `lib/**`, `supabase/**`, scripts, package manifests/lockfiles, dependency changes, middleware, environment and deployment configuration.
- Audited the current `/labs` route, `VirtualLabStudio`, the existing completion server action and PR #42's recovered model/components/tests.
- PR #42 contains a broader unmerged lab suite. It is not safe to copy wholesale: its student studio depends on database catalogue migrations and `lib/**` models, both prohibited by the active task capsule. The existing completion action only accepts existing subject IDs and checks authenticated user, active enrolment and paid-through eligibility.
- Added `docs/research/JMT_VIRTUAL_LABS_RESEARCH_2026-12-21.md` and the projectile implementation plan. Updated the feature benchmark matrix with OpenStax, PhET licensing, JSXGraph and Molecular Workbench research.
- OpenStax projectile-motion chapters establish the ideal same-height/no-drag equations and their assumptions. PhET regular HTML sims are CC BY-NC 4.0, so no PhET assets or embed are reused. No new graphing dependency was necessary.

### Implemented
- Added `components/projectile-motion-model.mjs` and its ESM type declaration. The model uses SI units, fourth-order Runge–Kutta integration, bounded parameters and simulation duration, optional quadratic drag, constant-density/fixed-area assumptions, finite-state checks and interpolated ground impact.
- Added `components/projectile-motion-lab.tsx`: bilingual launch speed, angle, gravity, drag and mass controls; range/height/time readouts; accessible SVG trajectory with a textual alternative; ideal no-drag comparison; assumptions; reset.
- Extended `components/virtual-lab-studio.tsx` with a Physics sub-experiment selector. The original Ohm's-law circuit remains available. Projectile interaction enables the existing parent completion form; it still submits the existing Physics subject ID and eligible Physics course ID.
- Added model and integration regression tests. Test-first red runs recorded missing-model and missing-component failures before implementation.

### Exact-head verification
Code head: `b499da251152bdea94a7dc998f1af650fc4b774b`.
- CI run `50843082833`: 294 regression tests passed, 0 failed; TypeScript and ESLint passed.
- LMS quality run `50843082675`: EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit passed.
- Quality Checks run `50843082872`: guardrails, ESLint, TypeScript, production build and dependency audit passed.
- The later documentation commits update the benchmark matrix, implementation plan, current state and this handoff. Their exact-head checks must be inspected separately before claiming the latest PR head is green.

### Truth and limits
- Status: **Frontend implementation using the existing live server-authoritative Physics completion contract**. The numerical model and UI run client-side; the server action remains the authority for recording completion.
- No database template, schema/migration/RLS, RPC, `lib/**`, dependency, credential, provider or deployment change was made.
- The model is an educational approximation, not a ballistics, sports-performance or safety tool. Wind, spin, lift, shape effects, changing air density and different landing elevations are omitted.
- No visual browser inspection, authenticated lab end-to-end session, Android device QA, WCAG 2.2 AA audit or Physics teacher scientific sign-off has been performed.
- No merge or production deployment. PR #117 remains an open draft.

### Next concrete task
Research and selectively adapt the recovered ray-optics and wave-interference models into the same existing Physics subject workflow, preserving eligibility and completion contracts. Then continue Chemistry/Biology/Higher Mathematics/ICT coverage. Do not add new database IDs or change prohibited paths unless the task capsule is explicitly revised.


## Mandatory product design quality standard — 21 Dec 2026

- Established `docs/JMT_PRODUCT_DESIGN_QUALITY_STANDARD_V1.md` as the durable, mandatory design/UX execution contract for every future UI task.
- It requires research-before-design, evidence-labelled benchmark decisions, a JMT-specific design system, genuine task-based workflows, three-direction matched-screen comparison, responsive English/Bangla design, functional controls, meaningful motion, WCAG 2.2 AA verification, performance/low-bandwidth checks and recorded visual evidence.
- Liquid Glass is treated as a selective functional-layer reference, not a universal style. Apple HIG explicitly says not to use it in the content layer and to apply it sparingly. CSS blur alone must never be described as Liquid Glass; any web treatment is only Liquid Glass-inspired and needs legibility, fallback, accessibility and performance testing.
- No claim is made that existing screens now meet this standard. The design audit and rendered visual inspection remain open.
- Primary references: Apple HIG Materials (https://developer.apple.com/design/human-interface-guidelines/materials), Apple Adopting Liquid Glass (https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass), W3C WCAG 2.2 (https://www.w3.org/TR/WCAG22/) and web.dev Core Web Vitals (https://web.dev/articles/vitals).


## Design direction source audit — 21 Dec 2026

- Static source audit recorded in `docs/research/JMT_DESIGN_DIRECTION_SOURCE_AUDIT_2026-12-21.md` for `app/design-lab/page.tsx`, `components/design-direction-lab.tsx` and `app/design-lab/design-lab.css`.
- Finding: A/B/C currently share one React screen composition and are differentiated mostly through CSS tokens, typography and a few background/sidebar treatments. This is a useful early skin comparison, but not yet three genuinely distinct design systems or sufficient evidence to select a winner.
- The mobile homepage is a simplified phone-frame composition, not yet proof that the same homepage content and conversion journey adapt responsively. Bangla parity is partial; theme switching is not present in the inspected design-lab component; classroom and Student Today are review slices with local demo state, not complete live workflows.
- The inspected design-lab CSS contains no blur/backdrop-filter or Liquid Glass implementation. Do not add blur merely to satisfy fashion; assess material hierarchy and selective glass-inspired navigation against opaque alternatives with legibility, fallback, accessibility and performance checks.
- Source-level strengths include noindex/prototype disclosure, matched content, local review interactions, responsive CSS, reduced-motion override and focus-visible styling.
- No browser screenshots, visual inspection, authenticated role testing, Android device QA, formal WCAG audit, performance measurement or usability study was performed. These remain unverified.
- Next: redesign the A/B/C explorations at the system/layout/interaction level while holding the six tasks and data constant; make the mobile homepage a true responsive counterpart; complete bilingual/theme/state coverage; then conduct browser/device/accessibility/performance review before recommending a direction.


## 2026-12-21 exact-head verification and design continuation

- Current PR #117 remains open/draft against main at `f92f28d0d80226690896a5b85710728564971865`; branch head at this checkpoint: `9432bbd8048cd17d02243cc71c8f097f818688fa`.
- Exact-head EIRS/LMS run `50845718854` passed continuity preflight, evidence-ledger validation, live GitHub evidence verification, lint, guardrails, TypeScript, production build and production dependency audit. Exact-head Quality run `50845718780` passed guardrails, lint, TypeScript, build and production audit. Exact-head CI run `50845719006` passed TypeScript, regression tests and lint.
- Vercel combined status is a separate failure: deployment rate-limited, retry after 24 hours. No deployment retry or hosting change is authorised.
- The A/B/C source audit is documented in `docs/research/JMT_DESIGN_DIRECTION_SOURCE_AUDIT_2026-12-21.md`. The three directions are currently visual skins over a shared component composition, not sufficiently distinct design systems. The mobile homepage, Bangla parity, theme switch and classroom depth also need work.
- Browser visual/device QA remains unverified: no connected browser context or paired desktop device was available for this checkpoint. No Android, authenticated E2E, formal WCAG 2.2 AA or performance pass is claimed.
- Next: produce a concrete system/layout-level A/B/C correction proposal and establish a reliable owner-inspectable preview path before further visual acceptance. Do not pick a final direction on the owner's behalf.


## 25 December 2026 — live continuation refresh

- Canonical main remains `f92f28d0d80226690896a5b85710728564971865`. PR #117 is still open/draft/unmerged against main. Its prior exact head `a4bfdc395e6980350e1a7e74bbd84c6eff321ce1` had successful CI `51564789245`, Quality `51564789236` and LMS Quality `51564789280`. LMS Quality explicitly passed EIRS preflight, evidence-ledger validation and live GitHub evidence verification. The Vercel success was a sandbox preview, not Render Production verification.
- Added `docs/research/JMT_VIRTUAL_LABS_OPTICS_WAVE_RESEARCH_2026-12-25.md` as research only. It documents thin-lens sign conventions and edge cases, two-source interference/path-difference equations, bilingual accessible interaction requirements, OpenStax references and PhET's CC BY-NC commercial-use boundary. No lab implementation or scientific approval is claimed.
- Rechecked payment sources: Google lists Bangladesh for participating online/in-app payments, but this is not proof of JMT merchant checkout availability or receiving eligibility. bKash advertises merchant, gateway/API and education-fee products, subject to onboarding. Both JMT integrations remain pending.
- PR #42 and #64 remain open drafts based on older main SHAs. No cherry-pick or merge was performed.
- Skills discovery returned no available entries. This runtime had GitHub API but no approved local repository shell; no local npm/EIRS/test/build commands were executed. The latest exact-head workflows cited above predate this documentation update. No evidence-ledger mutation, app code, database, RLS, provider activation, deployment or Production change was made.
- The active product next action remains the A/B/C design-lab refactor, not the Physics lab research. Before code changes, obtain a fresh EIRS preflight on the exact active head; then make the six matched experiences genuinely distinct in layout/navigation/component grammar and verify rendered English/Bangla responsive screens and accessibility.
