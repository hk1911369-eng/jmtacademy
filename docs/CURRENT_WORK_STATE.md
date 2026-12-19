# JMT Academy — CURRENT WORK STATE

**Last refreshed:** 20 December 2026 (Asia/Dhaka; student dashboard next-action implementation submitted for exact-head CI)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Active redesign branch:** `design/jmt-premium-institution-redesign`  
**Latest application-code head:** `aabe2eff24a5d25e79c66f230e6f0382d60b5b22`  
**Latest handoff update:** pending this commit; fetch back after write  
**Starting main SHA:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Task:** `JMT-PREMIUM-REDESIGN-001`  
**Pull request:** https://github.com/hk1911369-eng/jmtacademy/pull/116 (open, draft, unmerged)

## Verified repository position

- Live PR #116 head is `aabe2eff24a5d25e79c66f230e6f0382d60b5b22`; base is `main`.
- Live compare: 36 commits ahead, 0 behind; merge base remains `22955a5e1e21336780f7b6ef0472a490e853eec9`.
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

For current application head `aabe2eff24a5d25e79c66f230e6f0382d60b5b22`, GitHub Actions PR workflows:
- CI: run `50540458758`, in progress; dependency installation was running at last inspection.
- LMS quality checks: run `50540458702`, in progress; dependency installation was running at last inspection. EIRS preflight, evidence-ledger validation and live GitHub evidence verification have not yet run on this head.
- Quality checks: run `50540458730`, pending.
- Previous head `f2f6b362cabf6862034cd5ef602f97c2a6073432`: TypeScript passed; regression suite ran 211 tests with 210 passing and one expected failure in the new next-action test because the dashboard lacked `Your next step`. EIRS preflight, evidence validation, live GitHub evidence verification and ESLint passed on that previous head. The current implementation has not yet been verified by CI.
- Do not mark current-head tests, build or evidence checks as passed until the runs finish. No browser visual QA is represented by these checks.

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
| `/student` | Shared workspace foundation plus evidence-backed next-action priority panel implemented | Current-head CI pending | Blocked |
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

Read the three exact-head workflow results for `aabe2eff24a5d25e79c66f230e6f0382d60b5b22`; repair any failures, then continue route-specific student learning-journey refinement. Keep functional and visual verification statuses distinct.
