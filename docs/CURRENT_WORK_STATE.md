# JMT Academy — CURRENT WORK STATE

**Last refreshed:** 20 December 2026 (Asia/Dhaka; student dashboard next-action implementation submitted for exact-head CI)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Active redesign branch:** `design/jmt-premium-institution-redesign`  
**Latest application-code head:** `a85687e719c59fde8d4d50292212fa24f7aa0da0`  
**Latest handoff update:** student dashboard direct assessment deep links; this record refresh follows  
**Starting main SHA:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Task:** `JMT-PREMIUM-REDESIGN-001`  
**Pull request:** https://github.com/hk1911369-eng/jmtacademy/pull/116 (open, draft, unmerged)

## Verified repository position

- Live PR #116 implementation head is `a85687e719c59fde8d4d50292212fa24f7aa0da0`; base is `main`.
- The branch remains isolated from `main`; refresh the exact ahead/behind comparison after handoff bookkeeping. Merge base remains `22955a5e1e21336780f7b6ef0472a490e853eec9`.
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
- `components/learning-os-dashboard.tsx` now derives a single next action from pending revision tasks, upcoming exams, upcoming assignments and evidence-backed lesson recommendations. Overdue revision work is prioritised, with higher-priority tasks first; otherwise the earliest scheduled item is surfaced. Existing server actions and links are reused; no synthetic learning data or new backend capability is introduced.
- `app/design-system.css` adds a responsive, accessible visual priority panel for the student dashboard.
- Public page queries, course catalogue/detail behavior, course media, role guards, auth, and existing action handlers have not intentionally been changed.

## Latest exact-head verification

Implementation head `a85687e719c59fde8d4d50292212fa24f7aa0da0`:
- CI run `50540852882`: **passed**. Dependency install, TypeScript, all regression tests (including selected-assessment deep links), and ESLint all completed successfully.
- LMS quality run `50540852890`: EIRS preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests and TypeScript all passed; the production build was cancelled when a newer handoff commit superseded it. This is not a build failure or a build pass for this head.
- Quality run `50540852910`: cancelled after dependency installation; no additional results.
- Prior application head `067b0f37fb235007fb4756f307a7886154e21dcb` passed CI and the complete LMS quality workflow, including production build and production dependency audit. That is prior-head evidence only.
- Handoff commit `0ca6ecaaf726970ef8732fc016277208464bddbf` is now the PR head. Its fresh CI run `50540940474` was in progress at dependency installation; LMS `50540940328` and Quality `50540940398` were queued at last inspection.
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
| `/student` | Shared workspace foundation plus evidence-backed next-action priority panel implemented | Next-action panel and assessment links implemented; assessment deep-link test pending exact-head CI | Blocked |
| `/student/exam-war-room`, `/student/receipt/[id]`, `/learn/[courseId]` | Shared workspace/learning styling foundation only | Not run | Blocked |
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

Poll current PR-head runs `50540940474`, `50540940328` and `50540940398`; confirm CI, EIRS evidence checks, production build and dependency audit for the handoff head, then continue route-specific student learning-journey refinement. Keep functional and visual verification statuses distinct.
