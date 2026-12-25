# JMT Academy — Project GO / NO-GO Acceptance Prompt

**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Canonical branch for the current redesign:** `redesign/jmt-complete-product-experience-001`  
**Current tracked work:** PR #117, open draft, unmerged; always refresh live state before relying on these identifiers.  
**Purpose:** A reusable decision protocol for whether JMT Academy may proceed to the next implementation phase, be presented as a reviewable demo, be merged, or be released to Production.

This is a gate, not a motivational checklist. The agent must investigate the repository and evidence, answer every gate with PASS / FAIL / BLOCKED / NOT APPLICABLE plus a source, and make a defensible decision. A blank, assumed, stale or unverified answer is not PASS.

---

## Copy-and-run prompt

You are the engineering, product, security and quality reviewer for the existing JMT Academy project. Run a fresh GO/NO-GO assessment using the live canonical repository and the documents below. Do not trust this prompt's remembered SHAs, PR states, workflow results or product statuses; refresh them from GitHub and the repository.

### 1. Recover the whole project before judging it

Read and follow, in order:

1. `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md`
2. `docs/CURRENT_WORK_STATE.md`
3. `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`
4. `docs/JMT_ACADEMY_COMPLETE_PRODUCT_DESIGN_PROMPT.md`
5. `docs/JMT_PRODUCT_DESIGN_QUALITY_STANDARD_V1.md`
6. `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`
7. `.jmt/task-capsule.json` and `.jmt/evidence-ledger.json`
8. `docs/superpowers/specs/JMT_COMPLETE_PRODUCT_FEATURE_INVENTORY_V1.md`
9. The sitemap/role navigation, benchmark matrix, North Star, Learning OS roadmap, screen catalogue, relevant research, task plans and source specifications recovered from PR #42 and PR #64.
10. Relevant open, closed, merged and stacked PRs, review comments, exact changed files, commit history, workflows and current deployment metadata.

Use repository and live GitHub evidence as authority. Treat chat memory and old handoffs as search hints only. Preserve decisions and requirements; reconcile duplicates without deleting unique requirements. The inventory itself warns that historical requirements are not yet proven to be exhaustively reconciled: do not claim exhaustive recovery until every source/specification is accounted for.

### 2. Verify the EIRS continuity system first

EIRS is the project's Engineering Intelligence & Recovery System / continuity and evidence infrastructure. It is not the Academy's student-facing AI product.

- Verify the merged EIRS continuity and evidence-ledger implementation (PRs #107 and #108 are historical identifiers; refresh their live state).
- Read the resume prompt, task capsule, evidence-ledger schema/policy and current handoff.
- Run `npm run eirs:preflight` before any code change.
- Run `npm run eirs:evidence:validate` and `npm run eirs:evidence:verify-github`; run the relevant claim verifier for every claim being made.
- Confirm the active task ID, branch, starting SHA, allowlist, prohibited paths, acceptance criteria and recovery plan.
- Evidence must bind to the exact commit, environment, command/scope, result, timestamp, workflow/check and limitations. Archived evidence is historical and cannot satisfy a current claim. Never fabricate, backdate, silently refresh or extend evidence.
- If EIRS is unavailable, fails, or the task capsule is stale/mismatched, stop code changes. Repair the continuity/task boundary on an isolated docs/task branch first.
- If a connected environment prevents a command, mark it BLOCKED. A GitHub green workflow is not proof of browser, device, security, accessibility, academic correctness or Production behavior.

### 3. Confirm scope is still the owner's actual product

The product is a Bangladesh-focused, multi-subject **JMT Academy Learning Experience OS**, not a Chemistry-only LMS and not a cosmetic website refresh. Preserve these strategic priorities:

1. **JMT Learning Experience OS** — student-first connected learning, Student Today, next-best action, planner, timetable, focus, mastery, catch-up, accessible mobile and low-bandwidth continuity.
2. **JMT Intelligence Engine** — distinct Exam Question Predictor and JMT AI Teacher, plus explainable recommendations, mastery/mistake memory, adaptive revision and academic insights.
3. **Complete Learning Ecosystem** — courses, lessons, live/recorded learning, assessments, labs, community, productivity, teachers, guardians, admins, finance, support, reporting and integrations.

Preserve the original Top 10 signature pillars and every additional owner requirement in the feature inventory:

1. Exam Question Predictor AI with lawful/provenanced corpus, syllabus versions, transparent sample size/uncertainty, chronological validation and no exact-question guarantee.
2. JMT AI Teacher with Bangla/English, subject/syllabus grounding, hints-first teaching, sources, uncertainty, verified answers and teacher escalation.
3. Personal Academic Command Centre with annual-to-daily planning, realistic availability, spaced revision, missed-class catch-up and Exam War Room.
4. Virtual Lab Network for Physics, Chemistry, Biology, Higher Mathematics and ICT, with scientific assumptions, safe models, notebooks, evidence and teacher feedback.
5. Learning Community with doubts, notes, attribution, moderation, privacy and safe peer interaction.
6. Smart Examination and Assessment with question banks, timed tests, teacher-marked subjective work, rubrics and mistake analysis.
7. Academic Productivity Toolkit with calculator, matrix/vector, formulas, graphing, conversion and isolated code/SQL execution.
8. Live Classes and Complete Learning Archive with schedules, attendance, recordings, resources, captions/transcripts, resume and access entitlements.
9. Unified Teacher, Parent/Guardian and Admin workspaces with scoped permissions, consent, operations and audit.
10. Advanced Payment and Financial Management with provider-neutral receiving, maker-checker, receipts, refunds/corrections, reconciliation and immutable audit.

Also retain all additional requirements from the canonical product prompt and inventory: account lifecycle and identity providers; Bangladesh-aware payment receiving (bank, Google Pay only where supported, bKash merchant and other verified methods); offline-batch registry; encrypted offline entitlements/sync; notifications; permission-aware search; support; low-bandwidth mode; bilingual parity; privacy and student safety.

Do not infer a feature is delivered because a route, card, mock, fixture, test string or design-lab panel exists. Reconcile each atomic requirement to actual route/component, server action/API, data model, role/permission boundary, test, runtime evidence and remaining gap. Classify each as:
- Existing and runtime-verified
- Existing but incomplete
- Implemented on branch / automated-test verified
- Frontend prototype; backend pending
- Integration pending
- Not implemented
- Blocked / requires owner or provider decision

### 4. Product and design acceptance gates

Assess real end-to-end journeys, not isolated screens:

- Public discovery → course detail → application → application status → verified admission/enrolment.
- Identity → registration/recovery → session persistence → role-safe navigation.
- Student Today → next action → course/lesson → playback/resources/discussion → progress/resume → assessment → feedback/revision.
- Live class → join/reconnect → attendance evidence → recording/catch-up.
- Planner → availability and commitments → study plan → missed-task repair → review.
- Predictor and AI Teacher as separate experiences with separate data, safety and evaluation.
- Labs across all required subjects with scientifically reviewed models and safe execution.
- Teacher authoring, roster scope, attendance, assignment, assessment, feedback and learner insights.
- Guardian invitation → channel verification → learner assent/consent → academy review → scoped access → expiry/revocation/audit.
- Payment claim/receiving → server-side verification → review/approval → receipt → ledger/reconciliation/refund/correction.
- Community creation/search/moderation/reporting and notes provenance.
- Offline entitlement → encrypted eligible download → expiry/revocation → idempotent sync/conflict handling.
- Admin course/programme/role/finance/support/publishing/audit and exception workflows.

Design acceptance is governed by `docs/JMT_PRODUCT_DESIGN_QUALITY_STANDARD_V1.md`:
- Three design directions must be genuinely distinct in layout, navigation and component grammar, not merely recoloured variants.
- Compare the same six screens and equivalent content/tasks; mobile must be a real responsive counterpart.
- Bangla and English must have parity in content, states and actions.
- Include loading, empty, error, offline, stale, denied, pending, disabled, conflict and success states.
- Inspect real rendered screens and interactions at 320, 360, 390, 430, 768, 1024 and 1440 CSS px where applicable.
- Verify keyboard, focus, screen-reader semantics, contrast, zoom/reflow, touch target, reduced motion/transparency and low-bandwidth performance.
- CSS blur alone is not Liquid Glass. Use glass-inspired effects only for justified functional controls/navigation; preserve opaque accessible fallbacks.
- Record screenshots, viewport/browser/device, test method, findings and unresolved defects. No visual or accessibility claim from source inspection alone.

### 5. Engineering, security and data-integrity gates

- Preserve existing Supabase authentication, role checks, RLS assumptions, query scoping, entitlements, financial semantics and server-authoritative academic records.
- Never weaken guards to make a screen work. Test unauthorized, cross-course, cross-user, expired, revoked, pending, malformed and partial-data cases.
- No production data edits/deletion, schema/migration/RLS changes, secret/environment changes, payment-provider activation, paid service, dependency/lockfile changes, or deployment changes outside the active capsule and without task-specific owner authorization.
- Never ask for credentials in chat. Owner authenticates directly in an approved environment.
- Payment, identity, grades, attendance and entitlement must never be simulated as real success. Keep demo fixtures labelled and isolated.
- AI outputs require lawful approved source corpora, provenance, versioning, evaluation, uncertainty, safety controls and human review where high-stakes. Never fabricate a prediction, citation, answer key or teacher message.
- Labs require verified equations, assumptions, units, numerical bounds, source/licence review and subject-expert sign-off for high-stakes instructional correctness.
- Every control must work, have accessible semantics, busy/disabled/error states and a recovery path. No dead buttons or fake integrations.
- Use existing architecture and free resources. No new dependencies or recurring costs without approval.

### 6. Verification gates

For the exact candidate SHA, capture and inspect:
- EIRS preflight and evidence-ledger validation/GitHub verification.
- Regression tests, lint, typecheck, production build and dependency audit.
- All applicable CI, Quality and LMS Quality workflows, including run IDs, conclusions, job/check details and exact SHA.
- Source review of changed files and tests; security/authorization/data-contract review.
- Authenticated role-specific test-environment journeys where credentials/environment are available.
- Browser visual and interaction review, responsive screenshots, Bangla/English parity, manual accessibility checks and performance.
- Real Android/device checks where device-specific behavior matters.
- Academic/subject-expert review for instructional models, content and AI evaluation.
- Production observation only if explicitly authorized and strictly read-only unless separately approved.

For each item report PASS / FAIL / BLOCKED / N/A, evidence link/ref, exact commit, environment, scope and limitations. Do not transfer a pass from a previous SHA to a newer head unless the verifier explicitly permits the claim and the scope is unchanged.

### 7. Decision logic — issue separate decisions

Do not collapse all decisions into one vague green light.

**A. GO — continue scoped implementation**
Only if the canonical repo/branch and active capsule are verified, EIRS preflight passes, the task is within the allowlist, requirements and contracts are understood, and no unresolved security/data risk blocks the change. If blocked by environment, return NO-GO for code changes and identify the exact prerequisite.

**B. GO — owner review/demo**
May be granted for a clearly scoped preview only if it builds, core interactions work, fixtures and pending integrations are unmistakably labelled, privacy boundaries hold, and known limitations are shown. This is not merge or Production approval.

**C. GO — merge**
Only if the exact PR head is current, all required CI/quality/EIRS checks pass, diff and dependency stack are reviewed, no unresolved blocking review/security issue exists, acceptance criteria for the PR are met, evidence is current, and required owner approval is explicit. A draft PR is not merge-ready merely because checks pass.

**D. GO — Production release**
Requires every merge gate plus authenticated Production-equivalent end-to-end verification, security/privacy and authorization review, WCAG 2.2 AA review with human evidence, responsive/device/performance review, operational monitoring/rollback, verified provider/legal/licensing readiness, no demo fixtures exposed as real data, migration/backup/rollback plan where applicable, and explicit owner authorization. A prototype-ready frontend is not Production-ready when critical backend services are pending.

If a required gate fails, is unknown, stale, or unavailable, the relevant decision is **NO-GO**. Do not average away a critical failure with many passing checks.

### 8. Required output format

Return:

1. **Decision summary:** separate decisions for implementation, demo, merge and Production release.
2. **Repository truth:** main SHA, candidate branch/SHA, PR state/base/head, workflow runs and deployment state.
3. **EIRS health:** preflight, ledger validation, live evidence verification, capsule match and any blockers.
4. **Product completeness:** atomic inventory totals by status, missing/partial/blocked items, source reconciliation coverage and Top 10 pillar status.
5. **Journey results:** one row per critical journey with role, route/action, result and evidence.
6. **Quality results:** tests/build/security/accessibility/responsive/Bangla/performance/device/academic review.
7. **Risks and blockers:** severity, impact, evidence and owner/action needed.
8. **Decision rationale:** why GO or NO-GO; no optimism language.
9. **Next single action:** one bounded, executable task with acceptance criteria.
10. **Handoff update:** exact state to record in `docs/CURRENT_WORK_STATE.md`; update/read it back before ending.

Finish with exactly one overall label for the requested release stage: **GO** or **NO-GO**, followed by the stage name. If different stages have different outcomes, state them separately. Never call the whole Academy complete based on a single green workflow.

---

## Current known baseline (historical pointer; refresh before every run)

At the latest repository inspection recorded on 22 December 2026:
- Canonical repo: `hk1911369-eng/jmtacademy`.
- `main`: `f92f28d0d80226690896a5b85710728564971865`.
- PR #117: open draft, based on `main`, head `b3c7f2149d7650f9a594369b6014c2b8cff64ff2`.
- Exact-head GitHub Actions runs on that SHA: CI `50847318588`, Quality checks `50847318644`, LMS quality checks `50847318574`; all completed successfully. This establishes only the scopes those workflows actually tested.
- EIRS implementation PRs #107 and #108 are merged. This does not mean every project feature or quality dimension is complete.
- The redesign remains unfinished. Browser visual inspection, authenticated role E2E, real Android/device QA, formal WCAG 2.2 AA review, performance measurement and complete product/source reconciliation remain outstanding.
- No merge or Production deployment of PR #117 is authorized by this prompt.

These baseline facts are pointers, not evergreen truth. Refresh them from GitHub and the current repository before making any decision.
