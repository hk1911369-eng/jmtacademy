# JMT Academy — CURRENT WORK STATE

**Last refreshed:** 20 December 2026 (Asia/Dhaka; workspace and mobile navigation refinement implemented)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Active redesign branch:** `design/jmt-premium-institution-redesign`  
**Starting main SHA:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Task:** `JMT-PREMIUM-REDESIGN-001`

## Current verified position

- Owner selected Direction C — Modern Global Institution.
- Live main was confirmed at `22955a5e1e21336780f7b6ef0472a490e853eec9` before branch creation.
- A separate branch `design/jmt-premium-institution-redesign` was created from that exact main SHA. No existing feature branch or PR was modified.
- The owner does not have a PC. Execution now uses the connected GitHub repository tools and GitHub Actions hosted runners; no Desktop Commander device is required for source edits or CI checks.
- The actual route tree contains 31 page routes. See the redesign design specification for the verified route inventory and product constraints.
- Existing homepage is server-rendered and reads published courses and academy settings from Supabase. The redesign must preserve that query and course-media behavior.
- Existing root layout loads Inter and Noto Sans Bengali; global styles use an older navy/blue visual system.
- Open PRs #66 → #67 → #68 remain a dependent student-feature chain. PRs #114 and #115 are separate documentation branches. None were changed or merged.
- Figma concept file: https://www.figma.com/design/JIy1HAMcmi8Cgy0bk2Tv9T. Three concept directions exist. Known issue: literal newline escapes in screenshot text; only Direction A homepage was screenshot-inspected before Starter plan tool limit blocked further inspection. Use as inspiration, not verified implementation source.

## Current implementation and verification

- Branch head: `04809e71f22f7b9b138e06cf25cfcd420bc47467` (16 commits ahead of main; zero commits behind at last comparison).
- Initial foundation commit `bd2dd14d160072992aaf9524ccd026f7a375353d` passed GitHub Actions CI, Quality checks and LMS quality checks. The LMS quality job explicitly passed EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification.
- First application design-system pass is implemented on the branch: `app/design-system.css` adds the Modern Global Institution tokens and cross-product styling; `app/layout.tsx` loads DM Sans, Playfair Display and Noto Sans Bengali; homepage messaging now reflects JMT's multi-subject academic identity; the hero illustration is subject-neutral; the workspace brand icon is no longer chemistry-specific.
- All changed files were fetched back from GitHub and their contents verified after writing.
- Latest completed exact-head checks on `0154d702e03953f2a60c1ec1710ae246db4fcec7`: CI, LMS quality checks and Quality checks all passed. LMS quality included EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification. The latest workspace and public-navigation commits are on `04809e71f22f7b9b138e06cf25cfcd420bc47467`. Exact-head Actions runs have not yet appeared in the API; prior exact-head checks passed on `0154d702e03953f2a60c1ec1710ae246db4fcec7`.

## Blockers and limits

No PC is available, but this is not a blocker for repository edits or hosted CI. Full local browser/device QA is still unavailable in the current session. No production deployment or preview environment has been started. Browser visual verification remains blocked; do not equate hosted build success with visual acceptance.

## Next single action

Read exact-head GitHub Actions results for `6888378e4b512d9aff12ac906de28e6ee5c95e9b`; repair any failures. Continue with route-specific public page refinements, then student, teacher and admin route audits on this branch. Keep visual/browser/device checks explicitly blocked until a safe preview and browser session are available.

## Status

- Product and route audit: source-inspected; visual inspection partial.
- Three concepts: created; further screenshot QA blocked by Figma Starter MCP limit.
- Direction selection: complete (C).
- Design specification and task capsule: prepared on isolated branch.
- Design-system implementation: implemented (tokens, font system, public identity, workspace and responsive refinements); visual QA pending.
- Public/student/teacher/admin implementation: partial shared styling implemented; route-by-route implementation and functional QA not complete.
- Hosted CI/EIRS: passed on `0154d702e03953f2a60c1ec1710ae246db4fcec7`; newer commit CI pending. Responsive and bilingual browser QA: blocked; not run.
- Production/database/payment/security configuration: untouched.
- PR merge/deployment: none.
