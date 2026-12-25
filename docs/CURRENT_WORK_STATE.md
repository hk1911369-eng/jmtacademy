# JMT Academy — Current Work State

**Task:** JMT-COMPLETE-PRODUCT-REDESIGN-002  
**Repository:** https://github.com/hk1911369-eng/jmtacademy  
**Canonical base:** `main` at `f92f28d0d80226690896a5b85710728564971865`  
**Execution branch:** `redesign/jmt-complete-product-experience-001`  
**Latest verified code checkpoint:** `b499da251152bdea94a7dc998f1af650fc4b774b`

## Current status

Product recovery, architecture and implementation remain in progress. PR #116 is an incomplete first pass and is not the acceptance baseline. PR #117 is an open draft against `main`; it has not been merged or deployed.

## Latest implementation checkpoint

- Latest code commit: `b499da251152bdea94a7dc998f1af650fc4b774b`.
- Three coded design directions remain available at the noindex owner-review route `/design-lab`, with matched six-screen explorations and demonstration-only fixtures. Direction C is provisional, not owner-approved.
- Student-only Predictor and JMT AI Teacher workflows remain separate noindex frontend prototypes; they do not fabricate forecasts, tutor answers, citations or live AI results.
- `/guardian`, `/community`, `/offline` and `/tools` are bilingual, noindex frontend prototypes. Guardian relationship verification/consent/grant, community persistence/moderation, encrypted offline storage/sync and advanced embedded math/code tools are not live.
- `/tools` includes local focus timer, searchable formula references, unit conversion and explicit external GeoGebra/Desmos hand-offs. No external service is embedded or connected.
- Expanded the existing student-only `/labs` Physics workspace with a second sub-experiment: projectile motion, alongside the original Ohm's-law circuit. The model uses bounded SI-unit RK4 integration, optional quadratic drag, ground-impact interpolation, explicit assumptions, an ideal no-drag comparison and a responsive SVG/text summary. Controls and core labels are English/Bangla.
- The projectile experiment remains under the existing `physics` subject and eligible Physics course. The existing server action/RPC, authentication, enrolment and paid-through eligibility checks were not changed. No new database template ID, schema, migration, dependency or `lib/**` code was added.
- Research and plan records: `docs/research/JMT_VIRTUAL_LABS_RESEARCH_2026-12-21.md` and `docs/superpowers/plans/2026-12-21-physics-projectile-lab.md`. The feature benchmark matrix has a new projectile-lab evidence row.
- Exact-head verification on code head `b499da251152bdea94a7dc998f1af650fc4b774b` passed:
  - CI run `50843082833`: 294 regression tests passed, 0 failed; TypeScript and ESLint passed.
  - LMS quality run `50843082675`: EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit passed.
  - Quality Checks run `50843082872`: guardrails, ESLint, TypeScript, production build and dependency audit passed.
- The code is source/build verified, not visually accepted. No browser screenshot/visual inspection, authenticated end-to-end lab session, Android device test, formal WCAG 2.2 AA audit or Physics teacher/scientific sign-off has been performed.

## Remaining high-priority work

- Current-main route/component/permission audit and production-visible synthetic QA cohort investigation remain incomplete.
- Feature inventory and benchmark still need exhaustive reconciliation against all PR #42/PR #64 specifications and current implementation.
- Three design directions are not yet owner-selected; all six directions require consistent visual QA and manual comparison.
- Identity providers (Google/Facebook OAuth and phone OTP), full onboarding/session management, AI backends and validated Predictor datasets remain incomplete or integration-pending.
- Student Today, full classroom/lesson continuity, assessments, teacher/admin operations, guardian backend, finance receiving/reconciliation, notification/search/support, community persistence/moderation, offline encryption/sync/entitlements and full lab coverage remain incomplete.
- The current lab suite still lacks the broader Physics, Chemistry, Biology, Higher Mathematics and ICT modules recovered from PR #42. Projectile motion is one additional Physics experiment, not a complete Virtual Lab Network.
- Full browser screenshots/visual inspection, authenticated role testing, real Android device checks, Bangla parity and WCAG 2.2 AA audit remain incomplete.

## Safety boundaries

- Keep work isolated on this branch. Preserve unrelated branches and open PRs.
- No Supabase schema/migration/RLS, production data, environment, credentials, payment-provider activation, paid-service purchase or production deployment changes without task-specific approval.
- Do not merge or deploy without fresh explicit approval.
- Do not manually edit `.jmt/evidence-ledger.json` or fabricate evidence.
- Prototype fixtures must be isolated and labelled. Payment, identity, attendance, grades and entitlements remain server-authoritative.

## Next concrete task

Continue the Virtual Lab Network using the PR #42 recovery matrix rather than rebuilding known work. Research and selectively adapt the ray-optics and wave-interference models/components into the existing Physics subject workflow, after verifying their equations, model assumptions, source/licence and current task-capsule path constraints. Preserve the same server-side Physics eligibility/completion contract; do not introduce new database template IDs or change Supabase. Then expand Chemistry and Biology with teacher-reviewed model assumptions. Run EIRS preflight and exact-head tests/build before reporting verification; visual/device/scientific review must remain explicitly pending until actually performed.

### 2026-12-20 follow-up — benchmark research baseline

- Added docs/superpowers/specs/JMT_FEATURE_BENCHMARK_MATRIX_V1.md.
- It records feature-family benchmarks across ACS, 10 Minute School, Shikho, Khan Academy, Duolingo, MyStudyLife, Moodle, Google Classroom, Canvas, Gradescope, PhET, GeoGebra, Replit, BigBlueButton, Ed Discussion, guardian tools and Bangladesh payment-provider APIs.
- It includes the selective open-source reuse register (BN Lab Simulations, myPhysicsLab, VChemLab, Virtual Microscope, virtual-lab protocol simulation, PhET, Moodle/Open edX, BigBlueButton and H5P), licence/architecture boundaries, matched-task measurement rubric and research gaps.
- Benchmark evidence is explicitly labelled first-party, independent, user-friction or hypothesis. The 1 Dec 2026 market audit is a starting snapshot; dynamic product, pricing, API and country claims must be rechecked before implementation.
- Next: reconcile roadmap/atomic acceptance criteria and PR #42 implementation/tests into the inventory; then finalize role journeys and sitemap before coded A/B/C explorations.


### 2026-12-20 follow-up — Student Today contract and role sitemap

- Recovered Student Today v1 and its gap audit from the open Student Today specification branch/PR #102. It sharply separates Student Today from global search, AI Teacher, Predictor, mastery semantics and entitlement policy.
- Added its strict data/UX contract to the feature inventory: one explainable next action; structured authorised calendar events only; immutable teacher deadlines; no fabricated physical timetable; true interval overlap; empty vs failed vs denied distinction; checkpoint is not completion; watch time is not mastery; server-side entitlement; stale/offline state and conflict-safe sync.
- Added docs/superpowers/specs/JMT_PRODUCT_SITEMAP_AND_ROLE_NAVIGATION_V1.md with public, student, teacher, guardian and admin navigation models plus 14 critical end-to-end journeys covering admissions, learning, absence, AI, Predictor, assessment, teacher operations, guardian linking, payment, offline entitlements, content publishing, community, offline continuity and admin exceptions.
- Route names remain proposed pending reconciliation against every source contract and actual app routes. No orphan routes or decorative feature cards.


### 2026-12-20 follow-up — architecture consolidation and licence correction

- Recovered docs/JMT_ACADEMY_PRODUCT_ARCHITECTURE_AND_BENCHMARK_V1.md from the active branch. It consolidates proposed routes, role navigation, journey contracts, current-main route/auth/payment audit, PR preservation map and benchmark references.
- Normalized the detailed sitemap route naming to the architecture baseline: /guardian, /intelligence/*, /tools/*, /classroom/*, /library/*, /offline/*, /community/* and shared /search, /notifications, /support, /status. Existing /admin routes remain compatibility entry points until redirects are tested.
- Recovered Student Today v1 contract and gap audit from PR #102; it is a focused v1 and explicitly does not own global search, AI Teacher, Predictor, mastery semantics or entitlement policy.
- Corrected open-source licence assumptions: PhET regular HTML simulations are CC BY-NC 4.0 and not approved for paid/commercial JMT embedding without a commercial licence; Moodle is GPL-3.0; Open edX has AGPLv3 core plus Apache components; H5P has per-library caveats; JupyterLite is BSD-3-Clause. GeoGebra/Desmos/Replit require exact licence/terms review before adoption.
- No UI direction has been selected and no product UI implementation is claimed. Benchmarking and architecture remain research baselines pending feature-by-feature hands-on matched-task validation.


### 2026-12-20 follow-up — PR #42 subsystem inventory

- Mapped the 424 changed files on open draft PR #42 into subsystems: 54 app files, 26 components, 13 lib modules, 133 Supabase migration/SQL files, 125 tests, 54 docs, 4 data/research files and 3 workflows plus deployment/security records.
- Recovered additional unmerged routes: /practice, /student/lab-notebook, /teacher/lab-notebooks, /teacher/lab-analytics, /teacher/practice, /teacher/practice/analytics, /admin/practice-review and /admin/virtual-labs.
- Feature inventory now distinguishes unmerged practice engine, teacher/admin analytics, written-exam autosave, assignment history, lab notebook/practical assessment, finance reconciliation, curriculum/book provenance, security/record-integrity and operations/export work.
- Reuse gate: inspect component + server action + tests + migration together; do not merge/cherry-pick PR #42 wholesale. This frontend task prohibits its migrations, lib modules, scripts and dependency/config changes. No backend changes were made.


### 2026-12-20 follow-up — PR #42 / PR #64 recovery matrix

- Added `docs/superpowers/specs/JMT_PR42_PR64_RECOVERY_MATRIX_V1.md` and committed it as `8b9733ec693d0d8d7f03c8cc99aae307443cf956`.
- Live GitHub changed-file inventories returned 424 paths for PR #42 and 19 paths for PR #64.
- PR #42 path families: 133 database/security migrations, 125 tests, 54 research/specification documents, 35 app routes/pages, 26 UI components, 16 server actions, 13 domain libraries, 3 API routes, 3 scripts/ops files, 3 CI workflows, 4 curriculum/benchmark data files, 1 deployment config and 8 other files.
- The matrix registers the 19 PR #64 documents, summarizes their product contracts, and records the safe reuse boundary. In particular, PR #42's backend/security work is not authorized by this redesign task's capsule and must not be merged wholesale.
- This is source-scope recovery, not a fresh PR status/check audit and not runtime verification of PR #42. Full review of the 54 research/spec docs, current-main permission/component audit, and synthetic QA cohort investigation remain open.
- No app code, database, RLS, production data, credentials, provider configuration, deployment or unrelated PR was changed.
- Next: reconcile PR #42's 54 research/spec files and 125 tests against the atomic backlog and current-main routes, then audit the current implementation contracts.


### 2026-12-20 follow-up — screen data/permission/recovery matrix

- Recovered the full JMT_SCREEN_DATA_PERMISSION_DESIGN_MATRIX_V1 from PR #64.
- Added its design-time contract to the feature inventory: server-authoritative identity/roles; least privilege; public-only published data; own application/learner records; assigned teacher scope; admin capability scope; verified guardian relationship; entitlement checks on every protected lesson/media/resource request; receipt IDs do not grant access; attendance unknown != absent; physical offline roster entitlements; privacy-scoped analytics/exports.
- Added distinct states for true empty, source failure/unavailable, permission denied, partial data, expired/revoked, offline/stale, success and destructive confirmation.
- Visual QA baseline: 360x800, 390x844, 768x1024, 1440x900; 44px targets; keyboard/screen-reader; WCAG AA; Bangla expansion; BDT and Asia/Dhaka time.
- This matrix is a design contract only. It has not been validated against every current server action, schema or RLS policy; that reconciliation remains part of the audit.


### 2026-12-20 follow-up — precise PR #42 / #64 recovery register

- Added docs/superpowers/specs/JMT_PR42_PR64_RECOVERY_MATRIX_V1.md.
- PR #42 exact changed-file families: 424 total; 133 database/Supabase, 125 tests, 54 research/specification/docs, 35 app pages/routes, 26 UI components, 16 server actions, 13 domain libraries, 3 API routes, 3 scripts/operations, 3 CI workflows, 4 curriculum/benchmark datasets, 1 deployment config and 8 other files.
- PR #64: 19 changed paths; 15 substantive design specifications individually inspected, plus the North Star and continuity/design-system/catalogue/benchmark material.
- The recovery register maps capabilities, constraints, reuse risks and uncompleted discovery gates. It explicitly distinguishes changed-file evidence from current CI, deployment or runtime evidence.
- Remaining gates: read all 54 PR #42 research/spec docs; map each atomic backlog item to current route/component/test/status; inspect full PR #42 UI patches; refresh PR head/base/check/review state; investigate production-visible synthetic cohort read-only; complete current-main server-action/permission audit.


### 2026-12-20 follow-up — atomic acceptance backlog recovered

- Read the full 136-line JMT_ATOMIC_ACCEPTANCE_BACKLOG_2026-11-11.md on the unmerged expanded-scope branch.
- Preserved its atomic ID families P0-01–13, P1-01–12, LAB-01–07, LI-01–06, AI-01–07, COM-01–03, PAR-01–02, INS-01 and OPS-01–07 in section 25 of the feature inventory, including their required proof and status vocabulary.
- Historical statuses distinguish static evidence, partial evidence, not evidenced, blocked and Passed only after reproducible current-candidate evidence. A source file or source-regex test is not a runtime pass.
- Historical 36% whole-project score is explicitly low-confidence/provisional; do not reuse it as current completion. Re-score only from weighted atomic evidence.
- Original execution priority: P0 trust/access/record integrity; P0 learner-record integrity; P1 core learner/teacher/assessment; P1 learning evidence; planner/AI/safe code gaps; P2 parent/community/notes/leaderboard/tenant scale; then browser/accessibility/offline/restore/monitoring/pilot.


### 2026-12-20 follow-up — North-Star product standard recovered

- Read JMT_NORTH_STAR_PRODUCT_STANDARD.md on the PR #42 branch and incorporated its full acceptance scope into feature inventory section 26.
- Added the academic knowledge graph; evidence-backed adaptive learner model; explainable next action; grounded bilingual AI tutor and teacher copilot; secure assessment/paper assembly/item analysis; teacher/guardian operating systems; reviewed virtual-lab safety; moderated social learning; three course delivery models; dynamic academy operations; future-only tenant isolation; security/privacy/reliability; and outcome-based product scorecard.
- These are acceptance requirements, not shipped-feature claims. Preserve the rule that a feature is not complete merely because its page renders; it must connect to data, permissions, notifications, analytics and end-to-end user journeys.


### 2026-12-20 follow-up — evidence-based Practice Studio

- Read JMT_PRACTICE_STUDIO_EVIDENCE_BASED_DESIGN_2026-11-14.md and added its pedagogical/content gates to inventory section 27.
- Practice must teach before testing, remain low-stakes, match syllabus formats (MCQ, short answer, worked numerical, diagram, code and written), space retrieval, interleave only after foundations, support optional concept-map recall, measure delayed retention and preserve full syllabus coverage.
- Questions require origin/source/year, rights classification, syllabus mapping, independent review, review note and versioned publication; editing approved questions returns them to review.
- Empty approved-question corpus means an honest empty state, never fake question sets. HSC 2028 ICT chapter headings alone do not justify invented subtopics or marks distribution.
- Published content, research effects and curriculum mappings remain subject to teacher review and Bangladesh-specific validation.


### 2026-12-20 follow-up — critical E2E test plan recovered

- Read JMT_CRITICAL_JOURNEY_E2E_TEST_PLAN.md; it is a specification only and explicitly NOT EXECUTED.
- Added the synthetic fixture model and seven critical journeys to inventory section 28: auth/roles, paid entitlement, payment review/reconciliation, exam integrity/autosave, practical evidence ownership, teacher authoring scope, practice/revision/analytics.
- No real learner data or wallet transactions; use disposable staging and synthetic fixtures, stub external providers, assert browser-visible and persisted state, directly test denied server actions, redact Playwright traces.
- P0 journeys and RLS/RPC/storage, migration, backup/restore, accessibility, privacy and monitoring evidence remain mandatory before production release review.


### 2026-12-20 follow-up — live synthetic QA exposure confirmed

- Fresh read-only TinyFish fetch of production homepage, /courses and /login completed without errors.
- JMT QA Synthetic Cohort is visibly listed on both public homepage and course catalogue as “[SYNTHETIC QA] Offline Recording Entitlement”, “Synthetic-only QA course. Not a real student offering”, with ৳0 monthly/admission fee and “Not a real schedule”.
- Homepage and course catalogue metadata are indexable (robots: index, follow). This is a public test-fixture exposure, not merely a local fixture.
- Added a P0 acceptance gate to the feature inventory: exclude synthetic/demo/QA records from public home, catalogue, search, structured data, SEO, admission/enrolment and direct detail paths using a trusted server-side flag/allowlist; preserve the production record and do not delete/mutate it.
- Homepage text is Bengali and includes updated tagline/programme/learning-mode copy; text extraction does not establish visual quality. Screenshot/browser visual inspection remains outstanding.
- /login extraction shows a generic student/staff sign-in, but source audit still found only email/password; Google/Facebook/phone OTP remain missing.


### 2026-12-20 follow-up — synthetic course query root cause

- Read-only main source inspection of app/page.tsx and app/courses/page.tsx confirms public catalogue queries filter is_published=true and archived_at IS NULL only; no synthetic/demo exclusion is applied.
- Inspected course-studio, public-access and archive migrations did not reveal an existing synthetic flag. The QA fixture is therefore treated as an ordinary published course by the public query.
- No code or production data was changed. Before safe exclusion, inspect the exact row/available metadata through an authorized read-only path and define a trusted fixture/publication contract. An exact verified-slug server-side denylist is only a documented temporary containment option, not a durable model.


### Active handoff status — 20 December 2026

- Draft PR #117: https://github.com/hk1911369-eng/jmtacademy/pull/117 — documentation/recovery only, 9 changed files, currently mergeable, not merged and not deployed.
- Separate founder governance PR #83 remains open; FL-015 was appended to its archive branch. It is not merged.
- Latest checked branch head before this checkpoint: b0e1a1e09b4a96169ceb0795f36cd2fcccd27e3f. EIRS preflight passed; evidence ledger valid (29 records); git diff --check passed. GitHub evidence API verification is BLOCKED by HTTP 403 and has not been treated as a pass.
- This task has not changed product UI, backend, database, RLS, production data, provider credentials or deployment. No build/UI regression suite was run for this documentation-only PR.
- Next gates before coded design exploration: finish review of the remaining PR #42 research/spec docs and full PR #64 screen specs; reconcile current-main server actions/permissions; investigate the production synthetic course row/metadata read-only; visually inspect the live screens; then finalize atomic inventory and begin the three coded directions on the six matched screens.


### 2026-12-20 follow-up — fresh canonical-main route and branch audit

- Re-read the complete feature inventory, benchmark matrix, role sitemap, task capsule and current handoff from the execution branch. The inventory itself explicitly states it is a recovery baseline, not a completed review of every historical conversation or all 424 PR #42 files.
- Re-read the PR #42 atomic acceptance backlog, Learning OS roadmap, product scope, North-Star standard, whole-project completion baseline/scorecard, critical E2E plan, virtual-lab open-source review, Predictor temporal-validation protocol and security audit checkpoint from the PR #42 head branch.
- Re-read the canonical `main` Git tree at `f92f28d0d80226690896a5b85710728564971865`: 349 entries and 31 page routes. Current public/auth/student/learning/teacher/admin routes are present, but dedicated route families for guardian relationship/overview, full AI Teacher, Predictor, planner, community, offline library, full teacher assessment/marking and broader institutional operations are not present in the route tree. This is a route inventory, not a claim that no partial underlying code exists.
- Inspected representative main-branch implementations: homepage, login, registration, student dashboard, course learning route, teacher/admin portal navigation, Learning OS dashboard, virtual-lab studio and public navigation. Confirmed email/password is the only visible login method in the inspected page; registration phone is a contact field. The student page reads a bounded 100 attendance rows; the learning route gates access on active enrolment and paid-through status. The Learning OS has evidence-aware concepts worth preserving, but is not the complete intended Student Today/Planner/Intelligence experience. The lab studio currently exposes five basic interactive examples, not the recovered full curriculum-mapped lab network.
- Live PR metadata: #42 is still open against main, head `audit/jmt-master-prompt-follow-through`, head SHA `5574013d5ee2e6f02a7a487ca30ecd4e7ca3927a`; #64 is still open against main, head `docs/jmt-academy-project-north-star`, head SHA `00bdb3476f057806e3a1ca3ec23c0751c7c25904`; both currently return no submitted reviews from the review-list endpoint. PR #116 is merged, with merge commit equal to the canonical recovery SHA.
- Compare endpoint reports the #42 and #64 head branches as diverged from current main (1426/18 and 380/9 ahead/behind respectively at time of check); this makes wholesale merge/cherry-pick especially unsafe. These counts are branch comparison metadata, not a claim about unique product work.
- Current CI/status endpoint reads did not yield a reliable status payload; do not claim fresh CI/check success or failure. GitHub evidence verification remains subject to the earlier permission/rate-limit limitation.
- No app code, tests, database, production data, credentials, provider configuration, deployment, merge or unrelated PR was changed.

### Current next gate

Before creating A/B/C coded explorations, complete the route-to-atomic-backlog reconciliation and current-main server-action/role-permission audit, inspect relevant PR #42 UI/test pairs without importing backend files, and run EIRS preflight in an environment with the repository checkout. The three directions must be coded, same-content/same-interaction comparisons—not generated images. No direction is selected yet.


### 2026-12-20 follow-up — current-main action authorization reconnaissance

- Reconfirmed canonical main remains at f92f28d0d80226690896a5b85710728564971865; execution branch before this documentation update was a0d6fa118617aaf433fa17cfe6cea99086876823.
- Rechecked PR #117 live: still open and unmerged; it remains a documentation/recovery PR, not product implementation.
- Reconciled the PR #42 changed-file inventory directly from GitHub: 424 paths, including 125 test files. The current inventory's precise family breakdown remains authoritative (133 database/Supabase, 125 tests, 54 docs, 35 app pages/routes, 26 components, 16 server actions, 13 domain libraries, 3 API routes, 3 scripts/operations, 3 CI workflows, 4 data files, 1 deployment config and 8 other). The PR #42 app directory contains 54 paths overall, not 54 page routes; that distinction is recorded in the inventory.
- Inspected current-main server-action modules for auth, academic, course application/studio, Exam War Room, finance, Learning OS, learning, payments, student management and virtual labs. Recorded the first-pass action/role/RPC patterns and unresolved proof requirements in section 30 of the feature inventory. This is source reconnaissance only: no complete per-export permission/RLS audit and no security-pass claim.
- No product UI, backend, database, RLS, production data, environment, credentials, provider configuration, deployment, merge or PR modification was performed.
- No repository checkout/shell is available in this chat, so EIRS preflight and local tests could not be run here. Existing historical preflight/evidence records are not being represented as fresh verification of the current head.

### Current next concrete task

Finish the per-export permission/ownership map for academic.ts and learning.ts, tracing each action to its RPC/table policy and corresponding PR #42 test. Then complete the remaining PR #64 spec-to-route acceptance reconciliation and refresh the current-main UI/component map before any coded A/B/C exploration.


### 2026-12-20 follow-up — export-level academic and learning action map

- Extended the feature inventory with an export-by-export source map for all 12 exports in app/actions/academic.ts and all 14 exports in app/actions/learning.ts at canonical main f92f28d0d80226690896a5b85710728564971865.
- Recorded explicit role checks, assigned-course checks, self-owned identifiers, RPC delegation, and where RLS/database proof remains mandatory. This clarifies the intended screen boundaries for lesson authoring, live classes, assignments, quizzes, written exams, grading, revision, bookmarks, discussions and resource delivery.
- Important unresolved proof remains: markLessonComplete and getLessonResourceUrl rely on database policy/entitlement boundaries beyond the visible application-layer checks; exam submission and revision completion delegate to RPCs. This is not a vulnerability finding. No RLS/RPC behavior has been independently verified in this pass.
- Inventory and handoff are documentation-only updates. No application code, tests, database, production data, provider or deployment state changed.
- Latest branch ref observed before this handoff update: 46c5f067fab34a350bcb62383e25b6924d0fd809. The two inventory additions and this handoff update have been read back from GitHub; no local preflight/test claim is made.

### Current next concrete task

Trace the relevant current-main Supabase policies/RPC definitions and matching PR #42 regression tests for the academic/learning actions, then reconcile the remaining PR #64 screen-spec acceptance rows against the 31-route main baseline. Keep this read-only until the authorization and product-route matrix is complete.


### 2026-12-20 follow-up — focused learning RPC and PR #42 test trace

- Rechecked live GitHub refs: canonical `main` remains `f92f28d0d80226690896a5b85710728564971865`; execution branch is `9936d4dc10b59ea9ca5b1fd703c43df8247624e8`. PR #117 remains open/draft and unmerged; PR #42 and #64 remain open/draft against main.
- Inspected three canonical-main migrations: secure revision completion, quiz schedule/answer-integrity enforcement, and audited/scoped teacher revision assignment. Recorded exact identity, role, ownership, enrolment, row-lock, answer-boundary, audit and EXECUTE grant/revoke checks in feature inventory section 32.
- Inspected two PR #42 branch test files (atomic lesson completion and revision due gating). Recorded their assertions and clearly separated PR-branch source from canonical-main evidence. Tests were not executed; no CI/test-environment authorization claim is made.
- This pass does not establish complete RLS/table-policy coverage or prove every path is secure. It is a bounded source-contract trace. No application code, tests, Supabase files, production data, provider configuration, deployment, merge or PR state was changed.
- EIRS preflight and local test commands remain unavailable because this chat has no repository checkout/shell runner. Do not treat historical EIRS records as fresh verification of the current branch head.

### Current next concrete task

Reconcile the 19 PR #64 design specifications against current-main routes/components and the complete feature inventory, marking each spec requirement as implemented, partial, missing or blocked with exact route evidence. Keep implementation blocked until that reconciliation and an executable preflight path are established.


### 2026-12-20 follow-up — PR #64 specification-to-route reconciliation

- Retrieved all 19 changed paths from live PR #64; it remains an open draft against main at head `00bdb3476f057806e3a1ca3ec23c0751c7c25904`.
- Rechecked the recursive tree for canonical main `f92f28d0d80226690896a5b85710728564971865`: 31 page routes, 102 app paths and 16 component paths in the filtered app/components tree snapshot. Inspected representative public, course, student, learning, teacher, admin, finance, exam-war-room, lab, login and registration page sources.
- Added section 33 to the feature inventory: all PR #64 product specifications mapped to current route evidence and classified as existing entry point, partial, missing dedicated route family or research/design artifact. Explicitly distinguishes a route existing from a complete workflow or permission proof.
- Confirmed route gaps in the current page tree for guardian, AI Teacher, standalone Predictor, planner/calendar, notification centre, community, private notes, offline library, assessment/results centre, live-class/recording centre, teacher marking centre and granular admin audit/role operations. Some may be embedded in components; route-tree evidence alone does not prove code absence.
- PR #64 specs were written against an earlier main SHA (`e6c7fb6c66323f1b4493be3bf0a20134026f0f53`); their implementation assertions must be rechecked against current main. No PR was merged, no application route was changed, and no code/backend/deployment action was taken.

### Current next concrete task

Finish current-main component and representative route-level workflow inspection for the identified gaps, then reconcile the full feature inventory against the six-screen A/B/C coded exploration requirement. Before any code edit, obtain an executable EIRS preflight/test path; no local repository runner is available in this chat.


### 2026-12-20 follow-up — current-main component spot audit and runner check

- Inspected eight representative current-main components: course catalogue, Learning OS dashboard, portal layout, public navigation, virtual-lab studio, payment-review form, locale switcher and written-exam builder. Exact findings and gaps are recorded in feature inventory section 34.
- Preservable foundations: data-backed bilingual Learning OS dashboard with evidence-aware next-step fallback; course catalogue filtering; route-preserving locale-switch mechanism; role-specific student/teacher/staff/admin navigation; basic five-subject lab examples; manual payment review; written-exam authoring.
- Material gaps remain: guardian first-class navigation; complete public IA; full lab network; full student planner/classroom/notification/continuity; provider-neutral payment and reconciliation lifecycle; full assessment marking/release; full bilingual and accessibility verification.
- Production synthetic/test-data investigation remains unknown: no authenticated production session or database inspection was performed. Do not claim production is clean or contaminated.
- Rechecked exact branch head `351a541728a3315429a58742276a5888443b2acb`: GitHub push workflow lookup and combined status returned no runs/statuses for this head. Existing main workflow definitions are outside capsule write scope. No workflow was dispatched; no preflight, tests, lint, typecheck, build or browser inspection was executed.
- No application code, tests, Supabase/backend files, workflows, production data, provider configuration, deployment, merge or PR state was changed.

### Current next concrete task

Complete the benchmark evidence register and the six-screen A/B/C coded exploration plan against the current stack, then establish a permitted remote CI/preflight run path. The implementation task remains blocked until EIRS preflight and exact-head verification can be performed; do not claim the coded directions exist.

---

### 2026-12-21 follow-up — live repository recovery and exact-head CI verification

- Re-read the canonical EIRS resume prompt, master execution prompt, North Star, benchmark standard, complete-product design prompt, redesign handoff, feature inventory, benchmark matrix, sitemap, task capsule and evidence ledger from the active redesign branch.
- Live repository metadata confirms default branch `main`; current main SHA is `f92f28d0d80226690896a5b85710728564971865`. The redesign branch is `redesign/jmt-complete-product-experience-001` at `6ab4fc96486a60d61aa4193448a4aac0e9962e9e`, exactly 72 commits ahead and 0 behind main. Its latest commit changes only `docs/CURRENT_WORK_STATE.md`; no product code has been added on this branch.
- Live PR #116 is merged (20 December 2026), 392 commits / 60 files. It is an incomplete first pass and is explicitly not accepted as the complete redesign. No review submissions or PR comments were returned by the current GitHub review/timeline reads.
- Live PR #117 is open, draft and unmerged; it targets main at `f92f28d0...` and its exact head is `6ab4fc96486a60d61aa4193448a4aac0e9962e9e`. It is a documentation/recovery PR, not product implementation. No reviews or comments were returned.
- Exact-head GitHub Actions for PR #117 all completed successfully on `6ab4fc96486a60d61aa4193448a4aac0e9962e9e`: CI run [50627563234](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50627563234), Quality checks [50627563216](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50627563216), LMS quality checks [50627563221](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50627563221). Readback of the LMS job confirms EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification each completed successfully, followed by ESLint, guardrail tests, TypeScript, production build and production dependency audit. This establishes a working remote CI/preflight path; it does not establish local execution or product journey acceptance.
- Branch comparison confirms the current PR #117 branch is based directly on current main, with 72 commits ahead / 0 behind. The latest open PR search also returned governance PR #83 and Student Today documentation PR #114; these remain separate workstreams and were not modified.
- The live task capsule is `JMT-COMPLETE-PRODUCT-REDESIGN-002`; it permits frontend/docs/tests/public work within its allowlist and prohibits Supabase, lib, scripts, environment, Render config, middleware, dependency manifests and evidence-ledger edits. No file outside the continuity record was changed in this session.
- Important status correction: earlier handoff text says no product UI implementation has started on this branch. That remains true. The complete feature inventory, benchmark matrix and sitemap are recovery baselines, not exhaustive evidence that every historical requirement has been mapped or independently benchmarked. The 19 PR #64 specifications and 424-file PR #42 subsystem register still require full requirement-level reconciliation. The three coded A/B/C directions on the same six screens have not been built.
- Production deployment state was not independently refreshed in this session. The handoff's 20 December Render deployment statement is historical until rechecked; no deployment or configuration change was made.
- No local tests, browser inspection, authenticated role tests, live Supabase Storage tests, production data reads/writes, merges or deployments were performed in this session. No new research claims or benchmark verdicts were added.

### Current next concrete task

Complete requirement-level reconciliation of all 19 PR #64 specifications and the 54 PR #42 research/specification files against current main routes, components, server actions, tests and permission contracts. Update the existing atomic feature inventory with exact source paths, role, truth status, backend dependency and acceptance evidence. Use the now-verified PR #117 LMS workflow as the remote EIRS preflight/test path before any implementation change. Do not begin the six-screen A/B/C coded exploration until this reconciliation and the current-main route/component/permission audit are complete.


---

### 2026-12-21 follow-up — first coded design-direction review workspace

- Added `/design-lab` as an owner-review route with `noindex,nofollow`; it is not part of public admissions or production navigation.
- Added three distinct coded direction variants: A Editorial Academic, B Contemporary Scientific and C Modern Global Institution.
- Each direction uses the same six matched experiences: homepage, course discovery, course detail, student dashboard, lesson/classroom and mobile homepage. The mobile composition has its own narrow-screen layout and the overall route has responsive breakpoints.
- Added local interactions for direction/screen selection, English/Bangla copy switching, subject search/filter, course shortlisting, lesson resource tabs and a local demonstration checkpoint. These are frontend-only preview states.
- Persistent prototype/disclosure copy states that sample records are demonstration fixtures and that no live identity, AI, academic, media or payment service is connected. The route is not indexed.
- Added `tests/design-direction-lab.test.mjs` source-contract checks for direction/screen coverage, prototype disclosure, responsive and reduced-motion rules. These tests have **not yet been run**.
- Commit containing the four new files: `7bc776b90a649a2bab1db5ef4fc2a016e4c4348c`. Updated PR #117 title/body to identify the first coded deliverable and retain the incomplete/unsafe-to-merge status.
- Exact-head CI for the previous docs checkpoint `51128da255a807a3ae5769ea5cd82c2e8fe27526` passed all three workflows, including EIRS preflight, evidence validation, GitHub evidence verification, lint, guardrails, TypeScript, production build and dependency audit. Those results do **not** verify the new code commit. No fresh workflow result for `7bc776b90a649a2bab1db5ef4fc2a016e4c4348c` was returned by the connected GitHub workflow read.
- The remote change set is within the task-capsule allowlist (`app/**`, `components/**`, `tests/**`). No prohibited backend, dependency, middleware, script, evidence-ledger or deployment path was changed.
- No local build, browser visual inspection, real-device check or authenticated role test was possible in this session. The design lab is a coded exploration, not evidence that the complete product is implemented or accepted.

### Next concrete tasks

1. Obtain fresh exact-head CI/EIRS results for `7bc776b90a649a2bab1db5ef4fc2a016e4c4348c`; repair any failures before expanding the UI.
2. Visually inspect `/design-lab` at 320, 390, 768 and 1440 px in English and Bangla; adjust typography and layout based on actual browser output.
3. Finish the requirement-level reconciliation of the 19 PR #64 specifications and 54 PR #42 research/specification files against current-main routes, components, server actions, tests and permission contracts.
4. After the discovery gates, extend the chosen direction into complete connected product journeys across all role and feature families. The owner has not yet selected a direction; no selection is implied by the default A preview.


---

### 2026-12-21 follow-up — design lab, lint repair and comparison recommendation

- The coded review route is `/design-lab`, noindex/nofollow and outside production navigation. It contains A Editorial Academic, B Contemporary Scientific and C Modern Global Institution across the same six screens.
- Interactive prototype scope: direction/screen switching, subject search/filter, course shortlisting, lesson notes/transcript/questions tabs, local demonstration checkpoint and English/Bangla switching. Sample data and all local state are explicitly disclosed as prototype/demo; no live identity, AI, academic, media or payment service is connected.
- Improved the lesson question interaction with local demonstration feedback, translated major classroom/course/student labels, changed internal route anchors to Next.js `Link`, added visible focus and 44px control targets, and kept reduced-motion support.
- Reassessed Direction C rather than copying the former jade/copper palette: the C variant now uses cool neutral surfaces, graphite-blue text and mineral-blue accents.
- Added `docs/JMT_DESIGN_DIRECTION_EXPLORATION_V1.md` with the matched-screen comparison, trade-offs, provisional C recommendation and remaining visual/accessibility/user-test gates. This is not a measured superiority claim and no owner approval is implied.
- Commit `e17d8e4f62feb95de174469230cacab4eb7afd32` passed all three exact-head workflows:
  - CI run `50822019955`: TypeScript, regression tests and ESLint passed.
  - Quality checks run `50822019808`: guardrail tests, ESLint, TypeScript, production build and production dependency audit passed.
  - LMS quality run `50822019788`: EIRS preflight, evidence-ledger validation (29 records), live GitHub evidence verification (10/10 active CI records), ESLint, guardrail tests, TypeScript, production build and dependency audit passed.
- The first run on an earlier design-lab commit failed ESLint on two internal anchors. Both were corrected to Next.js `Link`; the exact-head checks above passed on the corrected `e17d8e4` commit.
- After `e17d8e4`, Direction C palette refinement and the design-direction comparison document were committed. Current branch head is now `8551edefba8a768e5aac6b6312e832e14b524d3c`; fresh exact-head CI is required for these final documentation/palette changes. Do not extend the earlier pass claims to this new head until its workflows complete.
- No production deployment, merge, Supabase/backend, payment, environment, dependency, middleware, script or evidence-ledger changes were made. Browser visual inspection and real-device checks remain NOT RUN.

### Next concrete tasks

1. Verify all workflows on current head `8551edefba8a768e5aac6b6312e832e14b524d3c`.
2. Obtain actual browser/device inspection for the design lab before calling the visual exploration accepted.
3. Continue requirement-level reconciliation of all PR #64 specifications and the 54 PR #42 research/specification files against current-main routes, components, server actions, tests and permission contracts.
4. Then implement the recommended C system across the complete public and role-specific product journeys, preserving all verified existing Supabase behaviour and keeping every pending integration honestly labelled.


---

### 2026-12-21 follow-up — selected direction C applied to the existing design system

- Applied the provisional C — Modern Global Institution design direction to the shared `app/design-system.css` tokens used by existing product routes. The new palette is cool neutral surfaces, graphite-blue text and mineral-blue accents; old warm ivory/jade/copper values were removed from the active token set and key hard-coded fallbacks.
- Tightened the shared card/control radii and softened shadows while preserving existing route markup, server actions, Supabase access patterns, role checks and data contracts.
- The old platform-polish guardrail asserted the previous exact jade/copper hex values. Updated only those palette expectations to the new token values and preserved the complete 1,032-line regression suite. The guardrail suite now passes.
- Exact-head code checkpoint `663947b0e4f79de1b77eb33f61084f9dbfdecf8e`:
  - CI run `50823656034`: TypeScript, regression tests and ESLint passed.
  - LMS quality run `50823656027`: EIRS preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit passed.
  - Quality checks run `50823656073`: guardrail tests, ESLint and TypeScript passed; production build was still running at last check. The result is not yet a full three-workflow pass.
- The preceding commit `d2d20a84f9be12645864b515068c1de34a28fb7c` failed because the old guardrail asserted the prior palette. The test was corrected to match the explicitly reassessed C palette; no product security or permission guard was weakened.
- The current branch has not been deployed. No browser screenshots, authenticated user-session tests, real-device checks or WCAG 2.2 AA audit have been completed. The design lab and its records remain frontend-only demonstrations.
- No backend, database, RLS, production data, secrets, payments, dependency, middleware, scripts, evidence-ledger or deployment changes were made.

### Next concrete tasks

1. Confirm the production build and dependency audit on the current exact head; run the same checks again on the final handoff/documentation head.
2. Perform browser visual inspection at 320, 390, 768 and 1440 px and real Android/keyboard/zoom/screen-reader checks when a browser/device preview is available.
3. Continue source reconciliation of the PR #42/#64 specifications against current routes, components, server actions, permission boundaries and current tests.
4. Implement the distinct Predictor and AI Teacher workflows as labelled prototypes until real model/corpus services exist; then connect role navigation without weakening existing auth and RLS.
5. Continue complete product route implementation for guardian, offline continuity, community, toolkit and remaining role workflows. Do not describe this checkpoint as complete-product acceptance.


---

### 2026-12-21 follow-up — first authenticated Predictor workflow

- Added `/intelligence/predictor` as a student-only route using the existing Supabase server client and role check. Anonymous visitors are redirected to login; non-students are redirected to their authorised portal.
- Added a bilingual English/Bangla configuration flow for exam, board, year, subject, paper, chapter, topic, question type and marks, plus a local readiness review.
- The route is `noindex,nofollow`. It does not call an AI model, query historical questions, persist selections or create academic records.
- Evidence panel explicitly shows corpus coverage, source provenance, syllabus version, chronological sample size and calibration as unavailable. It generates no predictions, confidence percentages or topic rankings. A lawful rights-reviewed corpus, versioned syllabus map and chronological holdout evaluation remain prerequisites.
- Added student portal navigation with bilingual labels. Feature truth status: **Frontend prototype**; real prediction service: **Integration/backend pending**.
- TDD evidence: the initial navigation contract test failed on the missing student navigation entry (expected RED). A subsequent test-file syntax issue was corrected. Final exact-head CI passed 263/263 tests; ESLint and TypeScript passed. LMS quality passed EIRS preflight, evidence-ledger validation, live GitHub evidence verification, guardrails, production build and dependency audit.
- Exact code head before this documentation update: `c6c541b9de07e723fbfbefead26a4178136e179b`.
- Workflow runs: CI `50825661017`; Quality checks `50825661006`; LMS quality `50825660880`. All three completed successfully on that code head.
- No browser screenshots, visual inspection, authenticated browser test, Android device test or WCAG 2.2 AA audit has been performed. No deployment or merge.
- No Supabase schema/RLS/data, server actions, credentials, dependencies, payment setup or deployment configuration changed.

### Next concrete task

Recover and reconcile the dedicated Predictor/AI Teacher data blueprint and implement the separate JMT AI Teacher student workflow as an honest, bilingual, curriculum-grounding prototype. Do not reuse the Predictor interaction as a generic chat screen.


---

### 2026-12-21 follow-up — JMT AI Teacher prototype and source reconciliation

- Recovered PR #63, which is closed and explicitly superseded; its single-file Predictor/AI Teacher blueprint is supplementary research, not an active implementation baseline.
- Reconciled its AI Teacher requirements against PR #42's North Star, Learning OS roadmap and Predictor temporal-validation protocol. The durable requirements are approved-resource retrieval, subject/topic filters, source citations, separate verified answer keys, stepwise teaching, deterministic calculation checks, bilingual evaluation, uncertainty and teacher escalation. AI-generated academic material stays draft-only until educator approval.
- Added a separate student-only `/intelligence/teacher` route. The structured workflow captures subject, course, lesson, topic, language, teaching mode, level and text question; it is not a generic chat.
- Added local request review and a teacher-escalation draft preview. Neither action sends data, calls a model, creates a ticket or claims a teacher was contacted.
- The source library, citations, verified answer keys and confidence are explicitly unavailable. No tutor answer, hint, worked solution or quiz is fabricated.
- Feature truth status: **Frontend prototype**. Grounded tutor/model, approved knowledge library, answer verification and teacher queue: **Backend engineering / integration pending**.
- Exact code head: `911a05bcadd968f42dd6327758f5e0c946a96bcc`.
- Workflows: CI `50826893729` (266 tests passed, zero failures; TypeScript and ESLint passed); Quality `50826893700` (guardrails, lint, TypeScript, production build and dependency audit passed); LMS quality `50826894042` (EIRS preflight, evidence validation, live GitHub evidence verification, guardrails, lint, TypeScript, production build and dependency audit passed).
- No browser/device/visual/accessibility inspection or authenticated runtime test has been performed. No deployment, merge, DB/schema/RLS, production data, secrets, dependencies or payment setup changed.

### Next concrete task

Continue the source/route/permission gap audit, then implement the guardian relationship and scoped learner-overview prototype. Keep relationship verification, student consent/assent, academy approval, revocation and audit boundaries explicit; do not expose student-private notes or messages.


### 2026-12-21 follow-up — offline continuity workspace prototype

- Added a protected, noindex student route at `/offline`, linked from the student portal navigation in English and Bangla.
- Added bilingual resource search and selection, a local-only download-queue preview, explicit saved/queued/expired/available fixture states, sync-readiness feedback, privacy guidance and the production continuity requirements.
- No file is downloaded; no localStorage, IndexedDB, service worker, encryption key, offline entitlement, durable outbox or sync request is implemented. No payment, attendance, grade, exam or assignment state can be confirmed from this preview.
- Production offline remains backend/platform engineering pending: account-scoped encrypted storage, device binding, integrity/version/expiry/revocation, authorised batch entitlement, idempotent outbox, conflict resolution and server-authoritative records.
- Added `tests/offline-workspace.test.mjs` for route protection/noindex, navigation, bilingual queue states, truth boundaries and responsive/focus expectations.
- Code head: `db38c499ae807072fca120df2c238917c5ac23a6`.
- Exact-head LMS quality run `50839404938` passed: EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit.
- Exact-head CI run `50839404771` passed TypeScript, regression tests and ESLint.
- Exact-head Quality Checks run `50839404814` was still running its production build when this entry was prepared; it must be rechecked before reporting all workflows green.
- No browser screenshots, visual inspection, authenticated browser test, Android device test or WCAG 2.2 AA audit has been performed. No merge, deployment, schema/RLS, production data, secrets, dependency or provider changes.

### Next concrete task

Continue the complete product audit, then implement the productivity toolkit as a coherent student workflow (scientific calculator, formula reference, graphing and focus controls) using safe client-side calculations and clearly isolated demonstrations. Do not execute arbitrary learner code or SQL in the application server. Follow with the remaining teacher/admin, finance, notification/search/support and classroom workflows, then route-level visual and accessibility verification.


### 2026-12-21 follow-up — researched academic productivity toolkit

- Inspected the active task capsule before implementation. It permits app/components/docs/tests but prohibits package manifests/lockfiles and dependency changes. No new dependency was added.
- Read the current sitemap, feature inventory and feature benchmark matrix; the academic productivity pillar explicitly requires scientific calculator, formula library, graphing, unit conversion and focus tools.
- Added `docs/research/JMT_PRODUCTIVITY_TOOLKIT_RESEARCH_2026-12-21.md` and extended the feature benchmark matrix with current first-party references and licensing/technical decisions.
- Research decision: GeoGebra Calculator Suite and Desmos are mature specialist destinations for advanced calculation/graphing; do not create a weak home-grown CAS or assume embedding/commercial rights. JSXGraph (MIT/LGPL) and Math.js (Apache-2.0) remain future candidates only after dependency permission, security, maintenance and integration review. GeoGebra's official licensing page distinguishes free non-commercial use from commercial licensing.
- Added protected, noindex, student-only `/tools` route, bilingual student navigation, focus timer, searchable subject-filtered formula reference with Bengali labels, common unit converter (including temperature), and explicit external links to GeoGebra and Desmos.
- Code is a **frontend prototype** for the JMT workspace; timer and unit conversion are local-only. Formula entries are reference content. Advanced graphing/scientific calculation is an external hand-off, not an embedded JMT integration. Code/SQL/C execution is deliberately not offered without a separately isolated sandbox.
- Added `tests/productivity-workspace.test.mjs` for route protection/noindex, navigation, timer affordances, bilingual formula reference, unit categories/temperature conversion, external-tool truth boundaries, no eval/local persistence, safe execution boundary and responsive/focus/reduced-motion CSS.
- Productivity implementation commit: `115f85c934a6bba3e889b39ec3aa2a54c0af1907`. Subsequent benchmark and handoff documentation commits followed.
- The exact-head EIRS/CI workflows for the final documentation head must be checked before calling this slice verified. The prior code-head workflows are not evidence for later commits.
- No visual browser inspection, external-tool integration test, Android device test or WCAG 2.2 AA audit has been performed. No dependency, backend, Supabase schema/RLS/data, secrets, paid service, provider or deployment changes; no merge/deploy.

### Next concrete task

Continue the evidence-led route/feature inventory and benchmark reconciliation, then take the next coherent workflow slice from the remaining scope (full virtual-lab network or classroom/teacher workflows). Do not add dependencies until the task capsule permits it; prefer verified mature tools over improvised engines. Run EIRS preflight and all exact-head checks, then perform browser/mobile/Bangla/accessibility inspection before claiming acceptance.


### 2026-12-21 verification update — productivity code head

- Code head `0aecb6b594dea79b25021fdcbca7e5684216cd58` passed exact-head CI run `50840891773`: regression tests, TypeScript and ESLint all succeeded.
- Exact-head LMS quality run `50840891878` passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit.
- A prior CI attempt on the earlier test revision failed only because the new test expected different wording; the assertion was corrected and the latest exact-head CI passed.
- The separate Quality Checks run `50840891785` was still building when checked; the complete production build and dependency audit already passed in the LMS quality run.
- This verifies source-level and production-build gates only. It does not substitute for browser visual inspection, authenticated journey QA, mobile-device testing or WCAG 2.2 AA evaluation.


## Mandatory design quality governance — 21 Dec 2026

- Added `docs/JMT_PRODUCT_DESIGN_QUALITY_STANDARD_V1.md` and linked it from the master execution prompt, benchmark matrix and complete redesign handoff.
- This is now the required design/UX standard for every future UI task: research first; inspect actual workflows; record evidence/trade-offs/licences; build a coherent JMT design system; design complete task journeys; verify desktop/mobile and Bangla/English; test real interactions, recovery states, keyboard/screen-reader, reduced motion, contrast and performance; record evidence.
- Liquid Glass is not a blanket requirement. Apple HIG treats it as a functional layer for controls/navigation, says not to use it in the content layer and recommends sparing use. Blur alone is not Liquid Glass; web implementations must be labelled Liquid Glass-inspired. Fallbacks, contrast, reduced transparency/motion and performance must be tested.
- This governance document does not retroactively make existing screens compliant. The current coded directions remain unselected and visually unaccepted; no new screenshots, browser inspection, Android device QA, formal WCAG audit or user study is claimed.
- Standards references recorded in the design standard and benchmark matrix include Apple HIG, W3C WCAG 2.2, Material adaptive design and web.dev Core Web Vitals.
- Next design task: inspect the actual A/B/C `/design-lab` implementation and six matched screens against the new scorecard; document specific visual/interaction gaps and prioritize a design-system correction plan before extending visual implementation.


## Design direction source audit — 21 Dec 2026

- Static source audit recorded in `docs/research/JMT_DESIGN_DIRECTION_SOURCE_AUDIT_2026-12-21.md` for `app/design-lab/page.tsx`, `components/design-direction-lab.tsx` and `app/design-lab/design-lab.css`.
- Finding: A/B/C currently share one React screen composition and are differentiated mostly through CSS tokens, typography and a few background/sidebar treatments. This is a useful early skin comparison, but not yet three genuinely distinct design systems or sufficient evidence to select a winner.
- The mobile homepage is a simplified phone-frame composition, not yet proof that the same homepage content and conversion journey adapt responsively. Bangla parity is partial; theme switching is not present in the inspected design-lab component; classroom and Student Today are review slices with local demo state, not complete live workflows.
- The inspected design-lab CSS contains no blur/backdrop-filter or Liquid Glass implementation. Do not add blur merely to satisfy fashion; assess material hierarchy and selective glass-inspired navigation against opaque alternatives with legibility, fallback, accessibility and performance checks.
- Source-level strengths include noindex/prototype disclosure, matched content, local review interactions, responsive CSS, reduced-motion override and focus-visible styling.
- No browser screenshots, visual inspection, authenticated role testing, Android device QA, formal WCAG audit, performance measurement or usability study was performed. These remain unverified.
- Next: redesign the A/B/C explorations at the system/layout/interaction level while holding the six tasks and data constant; make the mobile homepage a true responsive counterpart; complete bilingual/theme/state coverage; then conduct browser/device/accessibility/performance review before recommending a direction.


## Exact-head verification refresh — 21 Dec 2026

- Live main remains `f92f28d0d80226690896a5b85710728564971865`; PR #117 remains open/draft against that main commit. Execution branch head at this verification: `9432bbd8048cd17d02243cc71c8f097f818688fa`.
- Exact-head LMS/EIRS workflow run `50845718854` succeeded. Its steps explicitly passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit.
- Exact-head Quality Checks run `50845718780` succeeded: guardrail tests, ESLint, TypeScript, production build and production dependency audit.
- Exact-head CI run `50845719006` succeeded: TypeScript, regression tests and ESLint.
- The combined commit status still includes a separate Vercel failure: “Deployment rate limited — retry in 24 hours.” Treat this as preview/deployment capacity failure, not a code-test failure. Do not retry deployment or alter hosting settings without authorization.
- No browser visual inspection, screenshot evidence, Android device QA, authenticated role E2E, formal WCAG 2.2 AA audit or performance measurement was performed. The connected browser context is unavailable in this chat and no paired desktop device is connected; visual/device checks remain unverified.
- The prior design-direction source audit remains the latest design inspection. Its findings still stand: A/B/C share one screen composition, mobile homepage is not a true responsive counterpart, Bangla parity is partial, no theme switch is present, and classroom/Student Today are review slices.
- Next single action: prepare a design-system and layout-level correction proposal for the three directions (not code changes yet), because owner selection must be based on inspectable, equivalent six-screen experiences. Resolve a supported preview/browser inspection path before claiming visual acceptance.

## A/B/C design correction specification — 21 Dec 2026

- Added `docs/research/JMT_DESIGN_DIRECTION_CORRECTION_SPEC_2026-12-21.md` at commit `7a2ee4c21bfdbd9aecf6e5311bc03cf6f84d6cfb`.
- The specification converts the source audit into an implementation contract: three distinct layout/navigation/component grammars; one shared canonical content and interaction fixture; the same six screens and equivalent tasks/data density; genuine responsive mobile homepage; complete English/Bangla parity; local Light/Dark/System theme preview; loading/empty/error/offline/denied/pending states; keyboard, contrast, zoom and reduced-motion/transparency gates.
- A = editorial/asymmetric typographic system; B = scientific modular workbench; C = calm global institutional grid. These are design hypotheses, not final winners. No direction is selected. Previous C palette is not privileged.
- Liquid Glass is optional and must be compared with opaque controls. No decorative blur; CSS blur must not be called native Liquid Glass.
- Evaluation scorecard requires rendered evidence across task clarity, hierarchy, trust, learning focus, navigation, data comprehension, Bangla, accessibility, mobile, extensibility, performance and distinctiveness.
- The owner must inspect all three coded directions before final selection. No screenshot/browser/device visual inspection has yet been performed.
- Latest PR #117 head before this documentation commit: `63dec08bc5380a16cffad7cc7bf89ac969005828`; open draft against `main`. The new documentation commit requires exact-head checks before any latest-head green claim.
- No app code, production service, Supabase, credentials, dependencies, payment provider, deployment configuration, merge or deployment was changed.
- The active task capsule allowlist remains `app/**`, `components/**`, `public/**`, `docs/**`, `tests/**`, `.jmt/task-capsule.json`; prohibited paths remain untouched.
- No local repository execution environment is available in this chat, so EIRS preflight could not be run here. Do not proceed to code changes or claim preflight until an approved repository execution environment is available.

### Next single action

Refactor the /design-lab architecture into truly distinct A/B/C layout and navigation systems over one shared six-screen fixture contract. First run EIRS preflight in an approved repository execution environment. If unavailable, continue source-level design planning only; do not claim code implementation or visual acceptance.

## EIRS continuity and project GO/NO-GO gate — 22 Dec 2026

- Confirmed live canonical repository `hk1911369-eng/jmtacademy`; current redesign remains PR #117, open, draft, unmerged, based on `main`. Production/main were not changed.
- Confirmed EIRS implementation PR #107 (continuity preflight MVP) and PR #108 (evidence ledger and claim verifier) are both closed and merged on 19 Dec 2026. They are completed infrastructure work; do not rebuild them. Their merge does not imply the Academy product is complete.
- Added `docs/JMT_ACADEMY_GO_NO_GO_PROMPT.md`: reusable full-project acceptance protocol with separate decisions for implementation, owner demo, merge and Production release; source reconciliation; original Top 10 pillars; critical journeys; EIRS/evidence requirements; security, privacy, academic correctness, bilingual, accessibility, responsive, performance, device and operational gates; mandatory output format.
- Linked the GO/NO-GO gate from `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md` and `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`. Future sessions must read and apply it before a substantial phase and before demo/merge/release decisions.
- Live PR #117 head before this handoff update was `f8fca24a42d67dbabc9abf35746efe16d9ccf149`, base `main` at `f92f28d0d80226690896a5b85710728564971865`; PR is open/draft, not merged. The three verified workflows on the immediately preceding code/docs head `b3c7f2149d7650f9a594369b6014c2b8cff64ff2` were CI `50847318588`, Quality checks `50847318644`, and LMS quality checks `50847318574`, all successful. These passes do not automatically certify the later GO/NO-GO documentation commits or any browser/device/accessibility behavior.
- This session did not have an approved local repository execution environment, so `npm run eirs:preflight`, ledger commands and local test/build commands were not run here. No evidence-ledger records were added or altered. Do not claim this session's new documentation head has passed exact-head CI until fresh workflow results are read.
- No app code, tests, Supabase schema/migrations/RLS/data, secrets, dependencies, payments, hosting settings, deployment, merge or production state were changed.
- **Current product status:** redesign and full product reconciliation remain incomplete. The existing A/B/C design-lab correction specification remains the active product-design track. Browser visual inspection, authenticated role end-to-end checks, Android/device QA, formal WCAG 2.2 AA review, performance measurement and complete source/spec reconciliation remain outstanding.

### Next single action

In an approved repository execution environment, refresh PR #117 and run `npm run eirs:preflight` plus evidence validation/GitHub verification on the exact current head. If the capsule is valid, continue the already-recorded next product task: refactor `/design-lab` into genuinely distinct A/B/C layout/navigation/component systems using the same six-screen fixture contract. If no approved execution environment is available, continue documentation/design planning only; do not claim implementation or visual acceptance.


## Continuation verification — 24 December 2026

- Recovered the active task capsule JMT-COMPLETE-PRODUCT-REDESIGN-002: branch redesign/jmt-complete-product-experience-001, starting commit f92f28d0d80226690896a5b85710728564971865; allowed paths include app/**, components/**, public/**, docs/**, tests/** and the capsule. Prohibited backend/security/deployment paths remain outside scope.
- Refreshed live PR #117: open, draft, unmerged; base main at f92f28d0d80226690896a5b85710728564971865; branch head at start of this continuation was 5008b8b25ec7eb43636587a54266b824d47a505c. PR #116 is closed/merged and remains an incomplete first pass, not acceptance.
- On exact head 5008b8b25ec7eb43636587a54266b824d47a505c, GitHub Actions CI run 51119485729, Quality run 51119485658 and LMS Quality run 51119485616 all completed successfully. LMS job steps explicitly show EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit all passed. These results apply to that exact head, not to later documentation commits.
- Re-read the complete-product prompt, capsule, resume instructions, current handoff, architecture/benchmark register, feature inventory, sitemap, A/B/C exploration, design-direction source audit and correction specification. The feature inventory itself still marks its historical source reconciliation as incomplete; do not call it exhaustive.
- The source audit and correction specification remain decisive: the current A/B/C lab still needs materially different layout/navigation/component grammars, the same six task fixtures, a true responsive mobile counterpart, full bilingual parity and meaningful states. No browser visual sign-off, Android QA, formal WCAG 2.2 AA audit or matched user study is established.
- Added a dated first-party payment-source update to the benchmark matrix: Google lists Bangladesh for participating online/in-app Google Pay use, but that does not establish JMT merchant receiving; Google Wallet's Bangladesh app/contactless availability is not a merchant checkout contract. bKash officially advertises merchant, online gateway/API and education-fee collection products, subject to onboarding. Both remain unintegrated; no provider activation or payment change was made.
- Attempted to inspect the owner-review preview through the available rendered-page fetch service, but its daily free allowance was exhausted and no wallet balance was available. Standard web opening of the preview was also inaccessible. Therefore no browser visual QA was performed in this continuation.
- No application code, tests, schema, RLS, production data, secrets, dependencies, payment activation, environment, hosting configuration, merge or deployment was changed. No evidence-ledger entry was fabricated or edited.
- The documentation update creates a new head and therefore requires fresh exact-head CI/EIRS checks before any green claim is made for that new commit.

### Next single action

In an approved repository/browser execution environment, inspect the current six-screen design lab at 320/390/768/1440 px in English and Bangla, then refactor the three directions into genuinely distinct layout/navigation/component systems while preserving identical tasks and fixture data; do not mark the direction comparison accepted until rendered evidence and accessibility checks exist.


## Continuation verification — 25 December 2026

- Refreshed canonical `main`: still exactly `f92f28d0d80226690896a5b85710728564971865`. Active PR #117 remains open, draft and unmerged against that main SHA. Live PR head before this documentation continuation was `a4bfdc395e6980350e1a7e74bbd84c6eff321ce1`; PR reports 183 commits, 56 changed files, 6,057 additions and 352 deletions. No PR review or inline review comments were returned.
- Exact-head workflows on `a4bfdc395e6980350e1a7e74bbd84c6eff321ce1`: CI run `51564789245`, Quality run `51564789236`, and LMS Quality run `51564789280` all completed successfully. LMS Quality's exact job steps explicitly passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit. CI passed TypeScript, regression tests and ESLint. Quality passed guardrails, ESLint, TypeScript, production build and production dependency audit.
- Combined status for that same head reported Vercel success at a sandbox-desktops preview URL. This is not the Render Production deployment and is not a production-release verification.
- PR #42 and PR #64 remain open drafts on older base SHAs, not current-main integration candidates. Their files are research/reuse references only; no stacked PR was merged or changed.
- Skills catalog discovery returned no available entries in this runtime. No skill usage is claimed.
- Recovered the active task capsule and confirmed its allowlist/prohibited paths. The existing handoff's active product next action is the A/B/C design-lab system refactor; this remains the next product implementation task. The separate Physics ray-optics/wave-interference research is recorded at `docs/research/JMT_VIRTUAL_LABS_OPTICS_WAVE_RESEARCH_2026-12-25.md` for later lab continuation, and does not replace the active design-lab priority.
- Added the research-only ray-optics and two-source wave-interference note. It records governing equations, sign conventions, model boundaries, accessible bilingual interactions, edge cases, OpenStax references and PhET commercial licensing restrictions. No experiment implementation is claimed.
- Current public payment-source refresh: Google's country page lists Bangladesh for online/in-app payments with participating websites/apps, but Google's Bangladesh Wallet country page separately confirms Wallet app/contactless availability and does not establish an Academy merchant checkout integration. Google Pay receiving therefore remains unverified for JMT. bKash officially advertises merchant, online gateway/API and education-fee collection products, subject to merchant onboarding; JMT has not activated or integrated them.
- This runtime has GitHub API access but no approved local repository shell. No local `npm run eirs:preflight`, ledger CLI, test, lint, typecheck or build command was run. The cited green workflows are CI evidence for the exact pre-update SHA, not evidence for the new documentation head. No evidence-ledger record was added or altered.
- No application code, tests, database, RLS, production data, secrets, dependencies, provider activation, payment configuration, deployment configuration, merge or Production change was made.

### Next single action

Continue the existing A/B/C design-lab correction task: inspect the complete current `components/design-direction-lab.tsx` and its CSS, then create genuinely distinct direction-specific layout/navigation/component systems for the same six experiences and same fixture data. Before code changes, obtain a fresh successful EIRS preflight on the exact branch/head; preserve the task capsule allowlist and do not claim visual acceptance without rendered English/Bangla screenshots, viewport checks and accessibility review.


### 2026-12-25 continuation — exact-head recovery and design-lab reinspection

- Refreshed PR #117 directly from GitHub: open, draft, unmerged; base `main` at `f92f28d0d80226690896a5b85710728564971865`; current head `71638fce512191aee4aed6c7c2e7434d32efbed8`. PR reports 186 commits, 57 changed files, 6,182 additions and 352 deletions. No review threads were returned. PR #116 remains merged but incomplete and is not the acceptance baseline.
- Exact-head Actions on `71638fce512191aee4aed6c7c2e7434d32efbed8`: CI run `51772066239`, Quality run `51772066205`, LMS Quality run `51772066247`; all completed successfully. LMS Quality job `160051549985` explicitly passed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrails, TypeScript, production build and production dependency audit. CI and Quality runs also completed successfully. These are hosted checks on this exact SHA; no local CLI execution is claimed.
- Combined status on the same exact head reports Vercel success at `https://vercel.com/mbk14/sandbox-desktops/4cMUz3zviMD1RonxhiepxHYTfTpy`. This is a preview, not Render Production or a release approval.
- Re-read the active capsule and the mandatory resume, master execution, complete-product, GO/NO-GO, design quality, feature inventory, sitemap, benchmark and direction-correction documents. Capsule still matches task `JMT-COMPLETE-PRODUCT-REDESIGN-002`, branch and recovery base; allowlist/prohibited paths are unchanged. No evidence-ledger record was edited.
- Re-inspected current design-lab source at exact PR head. Component blob `cfcc4c1ada1165ebcfe16e47a13096556c45ac79` still uses one shared React composition and common navigation for all A/B/C; CSS mostly changes typography, tokens and a few surfaces. Six selectors and local demo interactions exist, but the mobile view is a separate phone-frame composition rather than the same homepage responsively reflowed. Several navigation/fixture labels remain English in Bangla mode; theme switching and full workflow states are absent. This confirms the existing source audit remains valid; it is not a browser visual review.
- Refreshed official reference evidence: Moodle's mobile app documents course/resource offline access, assignment/quizzes/forums, progress and grades; Open edX documents reusable course authoring, assessments, peer/instructor-reviewed work, LTI and analytics; Canvas documents distinct Student/Teacher/Parent mobile apps and task-specific workflows. Google's country matrix lists Bangladesh only for participating websites/apps for online/in-app payments; that is not proof of JMT merchant receiving or a supported bKash-like local merchant integration. See the official links in the session report.
- No application code, tests, dependencies, Supabase/schema/RLS/data, credentials, payment-provider activation, deployment configuration, merge or Production state was changed. No browser screenshot inspection, authenticated E2E, Android-device QA, WCAG 2.2 AA audit, performance measurement or user study was performed.

### Next single action

In an approved repository execution environment, refactor `/design-lab` into genuinely separate A/B/C layout, navigation and component grammars over one shared six-screen fixture and interaction contract; first inspect the complete component/CSS/tests, preserve the capsule allowlist, then run test-first implementation and exact-head EIRS/CI checks. Do not select a final direction or claim visual acceptance until the same six screens and true responsive homepage are inspected in English/Bangla at the required viewports with accessibility evidence.


### 2026-12-25 handoff commit identity refresh

- The preceding verification note describes parent candidate `71638fce512191aee4aed6c7c2e7434d32efbed8`. Its exact-head CI/Quality/LMS Quality runs passed as recorded above.
- The handoff-only commit is `e6d9e2c64ddebf712f3b832c6476f5630308d5a8`; PR #117 now points to this commit. It changes only `docs/CURRENT_WORK_STATE.md`. The latest workflow lookup returned no CI runs yet for this new documentation-only head; its Vercel status was pending at lookup. Do not transfer the parent commit's checks to this new SHA.
- No application behavior changed in this handoff refresh. The next code task and all unresolved product/visual/accessibility gates remain exactly as stated above.
