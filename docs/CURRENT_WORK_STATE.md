# JMT Academy — CURRENT WORK STATE

**Last refreshed:** 20 December 2026 (Asia/Dhaka)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Active redesign branch:** `design/jmt-premium-institution-redesign`  
**Starting main SHA:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Task:** `JMT-PREMIUM-REDESIGN-001`

## Current verified position

- Owner selected Direction C — Modern Global Institution.
- Live main was confirmed at `22955a5e1e21336780f7b6ef0472a490e853eec9` before branch creation.
- A separate branch `design/jmt-premium-institution-redesign` was created from that exact main SHA. No existing feature branch or PR was modified.
- The actual route tree contains 31 page routes. See the redesign design specification for the verified route inventory and product constraints.
- Existing homepage is server-rendered and reads published courses and academy settings from Supabase. The redesign must preserve that query and course-media behavior.
- Existing root layout loads Inter and Noto Sans Bengali; global styles use an older navy/blue visual system.
- Open PRs #66 → #67 → #68 remain a dependent student-feature chain. PRs #114 and #115 are separate documentation branches. None were changed or merged.
- Figma concept file: https://www.figma.com/design/JIy1HAMcmi8Cgy0bk2Tv9T. Three concept directions exist. Known issue: literal newline escapes in screenshot text; only Direction A homepage was screenshot-inspected before Starter plan tool limit blocked further inspection. Use as inspiration, not verified implementation source.

## Blocker

No Desktop Commander device is connected. GitHub source inspection and isolated branch creation are available, but there is no authorized local repository/terminal/browser in this session. EIRS preflight and test commands therefore have not run. Do not begin product-code changes until the branch-specific capsule passes `npm run eirs:preflight` and evidence checks can be run in a real checkout.

## Next single action

Connect the development computer at https://mcp.desktopcommander.app/ and keep the Remote terminal running. Then fetch this branch, run EIRS preflight/evidence checks, inspect the full route/component/auth/locale map and begin implementation on this branch only.

## Status

- Product and route audit: source-inspected; visual inspection partial.
- Three concepts: created; further screenshot QA blocked by Figma Starter MCP limit.
- Direction selection: complete (C).
- Design specification and task capsule: prepared on isolated branch.
- Design-system implementation: not started.
- Public/student/teacher/admin implementation: not started.
- Functional tests, build, responsive and bilingual browser QA: blocked; not run.
- Production/database/payment/security configuration: untouched.
- PR merge/deployment: none.
