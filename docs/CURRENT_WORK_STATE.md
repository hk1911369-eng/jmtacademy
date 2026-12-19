# JMT Academy — CURRENT WORK STATE

**Last refreshed:** 20 December 2026 (Asia/Dhaka; classroom test selector corrected after exact-head failure)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Active redesign branch:** `design/jmt-premium-institution-redesign`  
**Latest application-code head:** `9045d82a5ce37bac493e46127314963399d17b05`  
**Latest handoff update:** Lesson classroom/player/discussion presentation; regression selector correction at `425fa10d43d2a8cffcec46a3ec40801da2251dfd`; new CI queued  
**Starting main SHA:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Task:** `JMT-PREMIUM-REDESIGN-001`  
**Pull request:** https://github.com/hk1911369-eng/jmtacademy/pull/116 (open, draft, unmerged)

## Verified repository position

- Latest checked PR #116 handoff head before this state-record commit is `7898433a4ae2e34aa8d48acc819da30edaf72a27`; latest application/style head is `9045d82a5ce37bac493e46127314963399d17b05`; corrected regression-test head is `425fa10d43d2a8cffcec46a3ec40801da2251dfd`. The branch is 75 commits ahead and 0 behind `main` at this comparison. PR remains open, draft and unmerged. Merge base remains `22955a5e1e21336780f7b6ef0472a490e853eec9`.
- The task capsule branch and starting commit match the active PR. The latest compare lists only the capsule, application, component, design specification, handoff and test paths; no prohibited path appears.
- Direction C — Modern Global Institution — remains the owner's selected direction. The Figma file has three concept pages; only the A homepage screenshot was visually inspected due to the Figma Starter MCP limit. Do not claim full concept visual QA.
- The owner does not have a PC. Repository edits and hosted CI use GitHub tools/Actions; local browser/device QA remains blocked, not required for source changes.
- Existing PRs #66 → #67 → #68 and documentation PRs #114/#115 remain outside this task and untouched.

## Implemented on this branch

- `app/design-system.css`: institutional design tokens, typography hierarchy, public identity, shared workspace surfaces, forms, tables, lesson surfaces, reduced-motion and responsive refinements.
- `app/layout.tsx`: DM Sans, Playfair Display and Noto Sans Bengali font setup.
- `app/page.tsx` and `components/jmt-hero-graphic.tsx`: multi-subject academy identity, data-backed featured course content and original subject-neutral academic artwork. Existing Supabase homepage queries/media behavior retained.
- `components/portal-layout.tsx`: shared workspace identity and role navigation styling; student bottom navigation and staff mobile drawer retained.
- `components/public-navigation.tsx`: accessible touch-friendly public navigation with desktop links and native details-based mobile menu.
- Public navigation is now shared by `/`, `/about`, `/contact`, `/help`, `/privacy`, `/terms`, `/courses` and `/courses/[slug]`. The latest CSS adds route-family styling for this shared header.
- `tests/platform-polish.test.mjs`: regression assertion that all seven public information/catalogue routes use the shared navigation.
- Public navigation no longer points to `/academic`, which is an authenticated student/staff academic hub rather than a public approach page. Both desktop and mobile links now lead to `/about#approach`; that section explains the existing lessons → practice → feedback → progress experience without claiming unsupported capabilities.
- The student dashboard course catalogue now has a dedicated academic-path heading, course count, explicit per-course access state (enrolled, payment review, accepted, application status or open for application), and responsive course cards. Existing Supabase course/enrolment/application/payment queries and form actions are preserved.
- The lesson-learning route now scopes completed-lesson counts to the current course's published lesson IDs. The previous implementation used all completed lesson IDs returned for the learner, which could overstate progress on an individual course. The progress display is now a single accessible progress bar with course-scoped completion and study-file context instead of four competing statistic tiles.
- Regression tests cover the course access section's semantic/responsive structure and course-scoped lesson progress. The lesson-progress regression passed on application head `0d8573e3885202a8f196bc98ecab126a6c1e3adf`; the newer lesson-outline regression is awaiting exact-head CI.
- `/student/exam-war-room` now separates target-plan creation from saved-plan history, presents revision summaries and dated priority tasks with explicit status labels, and includes mobile-specific layout and empty/access states. Existing student-only role guard, active paid-enrolment query, plan creation/cancellation actions, task query and status calculations are retained. Added a regression assertion for semantic sections, revision task accessibility, role/access contracts and responsive styles.
- `/student/receipt/[id]` now presents an official, printable payment receipt with transaction reference, approved-payment status, course/payment breakdown and configured academy contact details. Existing authentication, approved-payment condition, student ownership/admin access check, real Supabase queries and legacy-query fallback are preserved. No payment processing or backend changes were made. Added regression coverage for the access checks, semantic structure, print action and responsive/print styles.
- `/learn/[courseId]` now includes a compact accessible course outline linking to the actual lesson section anchors, showing each lesson's existing completion state and chapter/position. It uses the current filtered lesson set and existing progress data; mobile layout becomes a single column. A regression assertion covers outline semantics, real lesson links, completion labels and responsive CSS. The first test expectation used the wrong whitespace form for the media-query selector; the failing assertion was corrected to match the CSS.
- The lesson classroom presentation is refined without changing its server actions or data contracts: the native video player has a restrained branded frame; lesson resources have clearer file metadata/action hierarchy; completion/bookmark actions are separated; discussions, role badges, replies, reactions and reply forms have a clearer responsive reading order. Touch targets, text wrapping, textarea focus and narrow-screen stacking are styled. Existing video URLs, resource access component, progress/bookmark actions, discussion post/reply, reaction and staff pin actions remain the source of truth. Added regression coverage for the existing classroom feature hooks and responsive CSS. The first exact-head LMS run caught an overly strict test string that did not account for the video player's composite class attribute (`lesson-video jmt-video-player`); corrected the assertion to match the actual class. This is a test correction, not a runtime code change.
- `components/learning-os-dashboard.tsx` now derives a single next action from pending revision tasks, upcoming exams, upcoming assignments and evidence-backed lesson recommendations. Overdue revision work is prioritised, with higher-priority tasks first; otherwise the earliest scheduled item is surfaced. Existing server actions and links are reused; no synthetic learning data or new backend capability is introduced.
- `app/design-system.css` adds a responsive, accessible visual priority panel for the student dashboard.
- Public page queries, course catalogue/detail behavior, course media, role guards, auth, and existing action handlers have not intentionally been changed.

## Latest exact-head verification

Verification history on earlier application heads:
- CI run `50540852882`: **passed** on application head `a85687e719c59fde8d4d50292212fa24f7aa0da0`. Dependency install, TypeScript, regression tests (including selected-assessment deep links), and ESLint all completed successfully.
- CI run `50541136996`: **passed** on course-access head `fdfaa94bd65f4118061e4216137d703ed4c1226a`. Dependency install, TypeScript, regression tests (including the new course-section structure assertion), and ESLint all completed successfully. This is not yet evidence for the newer lesson-progress commit.
- Head `55c5c751682758412490897ae92750f30902fe3b`: CI `50541323747` passed. LMS quality `50541323542` passed EIRS preflight, evidence validation, GitHub evidence verification, lint, guardrails, TypeScript, production build and dependency audit. The parallel Quality workflow remained in progress and is redundant to the LMS pass.
- LMS quality run `50540852890`: EIRS preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests and TypeScript all passed; the production build was cancelled when a newer handoff commit superseded it. This is not a build failure or a build pass for this head.
- Quality run `50540852910`: cancelled after dependency installation; no additional results.
- Prior application head `067b0f37fb235007fb4756f307a7886154e21dcb` passed CI and the complete LMS quality workflow, including production build and production dependency audit. That is prior-head evidence only.
- LMS quality run `50541136920` for head `fdfaa94bd65f4118061e4216137d703ed4c1226a` completed EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests and TypeScript successfully; the production build was cancelled when a newer commit superseded it, and dependency audit was skipped. Do not count this as an exact-latest-head build pass.
- Application head `0d8573e3885202a8f196bc98ecab126a6c1e3adf`: CI run `50541548244` **passed**, including dependency install, TypeScript, regression tests and ESLint. LMS run `50541548263` was ultimately marked **cancelled** after a newer handoff commit arrived, but every substantive step including EIRS preflight, evidence validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit individually completed with **success**. Quality run `50541548254` was cancelled after dependency installation, guardrail tests and ESLint passed; TypeScript was cancelled and build/audit were skipped. Do not describe the Quality workflow as passed.
- Receipt application commit `a4d2822331030e1dbd7640bb2c7e0d09f1f6bb7d`: CI run `50541944069` **passed**; Quality run `50541944119` **passed**; LMS quality run `50541944068` **passed**. LMS success includes EIRS preflight/evidence checks, lint, guardrails, TypeScript, production build and production dependency audit. This evidence is exact to the receipt commit, not the newer lesson-outline head `3a63caed833cc9538a39a8540499793e99dbc7e4`.
- Lesson-outline test commit `948cf55ba333fe98acdd90c7d39cafb0828e081c` and implementation/style head `3a63caed833cc9538a39a8540499793e99dbc7e`: GitHub workflow runs were not yet returned when checked. Do not infer a pass from the receipt commit's results.
- No browser visual QA is represented by these checks. Keep exact-head build status distinct from prior-head build evidence.

## Route-by-route status

Legend: **Implemented** = scoped visual source changes exist; **Functional test** and **visual verification** are separate evidence and are not inferred from source edits.

| Route(s) | Implementation status | Functional test | Visual verification |
|---|---|---|---|
| `/` | Shared design foundation implemented | Automated checks pending current head | Partial concept screenshot only; browser QA blocked |
| `/about`, `/contact`, `/help`, `/privacy`, `/terms` | Shared navigation + global public styling implemented; About now includes a public learning-approach section; remaining route-specific redesign incomplete | Pending | Blocked |
| `/courses`, `/courses/[slug]` | Shared navigation + catalogue/detail styling foundation implemented; route-specific redesign incomplete | Pending | Blocked |
| `/academic`, `/apply` | Not yet redesigned route-by-route; existing workflows preserved by source scope | Not run | Blocked |
| `/labs` | Shared workspace styling only | Not run | Blocked |
| `/login`, `/register`, `/forgot-password`, `/reset-password`, `/account-disabled`, `/account-pending` | Shared auth styling foundation implemented; route-specific refinement incomplete | Not run | Blocked |
| `/student` | Shared workspace, evidence-backed next-action panel, direct assessment links, and course-access catalogue hierarchy implemented | Previous-head CI passed for next-action/assessment links and course catalogue structure; latest-head CI pending | Blocked |
| `/student/exam-war-room` | Plan builder and revision history hierarchy, status summaries, task dates and responsive presentation implemented; existing guards/actions retained | Latest-head checks pending | Blocked |
| `/student/receipt/[id]` | Route-specific printable receipt layout implemented; access and payment data behavior retained | Receipt regression test included in CI run `50541944069` (passed on exact receipt commit) | Blocked |
| `/learn/[courseId]` | Course-scoped progress, responsive course outline, and lesson player/resources/discussion presentation implemented; deeper player interaction and full bilingual refinement remain | Earlier course-progress regression passed; corrected outline test passed in CI on `03642e2`; classroom regression had a false-negative selector assertion corrected in `425fa10d`; new CI pending | Blocked |
| `/portal` | Existing role router unchanged | Not run | Blocked |
| `/teacher`, `/teacher/learning` | Shared workspace styling foundation only | Not run | Blocked |
| `/admin`, `/admin/applications`, `/admin/courses`, `/admin/finance`, `/admin/learning`, `/admin/settings`, `/students/manage` | Shared operational styling foundation only | Not run | Blocked |

The route inventory contains 31 page routes. The table intentionally does not equate shared CSS with a completed route redesign.

## Constraints and blockers

- No production deployment, database/schema/RLS, auth, payment, environment, dependency or security-configuration changes.
- No PR merges.
- Browser visual verification, real-device checks, authenticated role journeys and live bilingual QA remain blocked because no browser/preview session is available in this execution context. This is separate from the owner's lack of a PC; GitHub-hosted source/CI work continues.
- The design system currently has English-first content on many existing routes. Bengali font support and line-height safeguards exist, but complete bilingual parity and language-switch route/context behavior have not been verified.

## Next single action

Poll GitHub Actions for corrected head `425fa10d43d2a8cffcec46a3ec40801da2251dfd`; verify regression tests, lint and TypeScript. Then continue remaining student routes, beginning with the existing academic workflow route, without changing its authorization or data contracts.
