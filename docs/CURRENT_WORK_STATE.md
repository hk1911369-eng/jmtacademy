# JMT Academy — CURRENT WORK STATE

**Last refreshed:** 20 December 2026 (Asia/Dhaka)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Active redesign branch:** `design/jmt-premium-institution-redesign`  
**Latest application and test head:** `eb56692d393ad1ef153a11d70bf441adbc65ebed` (latest source/test commit)  
**Starting main SHA / merge base:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Task:** `JMT-PREMIUM-REDESIGN-001`  
**Pull request:** https://github.com/hk1911369-eng/jmtacademy/pull/116 (open, draft, unmerged)

## Latest continuation verification — 20 December 2026

- Exact source/test head inspected and locally verified: `eb56692d393ad1ef153a11d70bf441adbc65ebed`.
- `npm run eirs:preflight`: passed on this exact head.
- `npm run eirs:evidence:validate`: passed; 29 evidence records valid.
- `npm run eirs:evidence:verify-github`: passed; 10/10 active CI evidence records verified, 19 archived records retained for audit. This verifier does not inspect test-log contents or authenticate non-CI evidence.
- `npm run build`: passed (exit 0). Its prebuild ran TypeScript, the full regression suite (256 passed, 0 failed) and ESLint; Next.js production compilation completed and generated all 39 page outputs.
- `npm audit --omit=dev`: 0 vulnerabilities. `git diff --check`: passed.
- Exact-head hosted GitHub workflows all passed on `eb56692...`: CI `50612609322` (TypeScript, regression tests, ESLint); Quality `50612609404` (guardrail tests, ESLint, TypeScript, production build and dependency audit); LMS Quality `50612609325` (EIRS preflight, evidence validation, live GitHub evidence verification, guardrail tests, ESLint, TypeScript, production build and dependency audit).
- Public browser smoke: 24/24 combinations passed for `/about`, `/login`, `/terms`, `/privacy`, `/help` and `/forgot-password`, across English/Bengali and desktop (1440px) / mobile (390px). All returned HTTP 200 with no horizontal overflow or browser page/console errors. About was visually inspected at desktop and mobile; this is not a complete route-by-route visual sign-off.
- Virtual-lab component QA used a temporary local-only preview route with fixture course data, then removed that route before the final build. English and Bengali were exercised at desktop and mobile; subject switching changed the active simulation, adjusting a control enabled the completion action, and no overflow or browser errors were observed. The production `/labs` route itself remains blocked from authenticated runtime testing without Supabase configuration.
- Privacy, Terms, Virtual Labs and Student Payment Receipt now render Bengali and English interface copy. A source scan found `/portal` is the only page component without locale copy because it is a role-based redirect with no rendered content. Full product-wide translation and editorial parity still needs human route-by-route review. Privacy and Terms wording remains draft and requires owner/legal review before launch.
- A 31-route local HTTP smoke was attempted. 9 routes returned 200 without backend configuration; 22 routes that invoke Supabase returned 500 because this isolated cloud checkout has no `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY`. These failures establish a missing local runtime configuration, not a production outage. No fake credentials or private student data were used.
- Read-only Render metadata confirms the production service `jmtacademy-web` is configured to deploy `main`; its latest live deploy is still commit `22955a5e1e21336780f7b6ef0472a490e853eec9`. Browser requests to the public URL displayed Render's wake-up / Cloudflare verification page, so the actual live application could not be visually inspected. The existing free QA service `jmtacademy-qa-20261116` is on unrelated branch `feat/student-academic-calendar`, with auto-deploy and PR previews disabled; it was not repointed or deployed to, to avoid altering another workstream.
- Authenticated student, teacher and administrator journeys remain untested: no authorized test accounts/session were available in this isolated checkout. Do not claim role workflows are manually verified.
- The three-direction six-screen comparison remains incomplete; Direction C remains the owner's selected direction.
- No database/schema/RLS, authentication, payment, environment, dependency, production, merge or deployment changes were made.

## Repository and scope verification

- The task capsule was re-read on the active branch. It authorizes edits only under `app/**`, `components/**`, `docs/superpowers/specs/**`, `docs/CURRENT_WORK_STATE.md`, `.jmt/task-capsule.json` and `tests/**`.
- The latest compare before this documentation update showed 135 commits ahead and 0 behind `main`. It listed 41 changed paths. No prohibited paths were changed: no `supabase/**`, `lib/**`, `scripts/**`, environment files, dependency manifests, middleware, Render configuration or evidence ledger.
- PR #116 remains draft, open and unmerged. No production deployment or payment, schema, RLS, auth, environment or dependency changes were made. No unrelated PR or branch was modified.
- Direction C — Modern Global Institution — remains the owner's selected direction. Palette and type foundation: navy `#10263C`, ivory `#F5F1E8`, jade `#147A68`, copper `#98612D`; DM Sans, Playfair Display and Noto Sans Bengali.
- Three Figma concept pages exist, but only the Direction A homepage screenshot was inspected. The six-screen A/B/C comparison was not completed. Do not claim all three directions received equivalent visual review.

## Implemented source changes

### Design foundation and shared navigation
- `app/design-system.css`: institutional tokens, typography, surfaces, forms, tables, focus states, reduced-motion, Bengali line-height safeguards and responsive rules; route-specific styles for public reading/catalogue/detail, academic, student, teacher, teacher analytics, admin, finance, course studio, admissions, settings, student records and auth recovery.
- `app/layout.tsx`: DM Sans, Playfair Display and Noto Sans Bengali.
- `components/public-navigation.tsx`: shared responsive public navigation with native mobile disclosure menu.
- `components/portal-layout.tsx`: shared role-aware workspace shell, consistent icons, student bottom navigation and staff mobile drawer.
- `components/jmt-hero-graphic.tsx` and `app/page.tsx`: original academic SVG identity and data-backed homepage; existing Supabase course/settings queries and course media retained.

### Public website and account access
- Shared public navigation is used by homepage, About, Contact, Help, Privacy, Terms, Course Catalogue and Course Detail. Public pages now expose the existing locale switcher and preserve the current route (including dynamic course-detail slug) on language change.
- About includes an evidence-grounded explanation of the existing lessons → practice → feedback → progress journey.
- Public reading, contact, catalogue and course-detail layouts have route-family styling. Course pages continue to use live published course data and public teacher data.
- Application form retains the existing server action, authenticated access, course publication/enrolment checks and format eligibility. Login, registration, recovery, reset and account-status pages have refined auth layouts and accessible feedback states.
- `components/locale-document-language.tsx` now correctly parses the `jmt_locale` cookie when it follows other cookies. This repairs document-language selection, not page translation.
- This is not proof of complete bilingual content parity or live form journey verification.

### Student learning experience
- `/student`: evidence-backed next action derived from existing revision tasks, exams, assignments and lesson recommendations; direct links to the selected quiz/written exam; course access states; responsive course catalogue; profile, attendance, announcements and payment section hierarchy. Existing data, payment forms and profile action preserved.
- `/student/exam-war-room`: plan builder and revision history hierarchy, status summaries, dated priority tasks and responsive/empty/access states. Existing role guard, paid-course eligibility and plan actions retained.
- `/student/receipt/[id]`: printable approved-payment receipt with transaction reference, payment/course breakdown and configured academy details. Existing ownership/admin checks and real payment queries retained.
- `/learn/[courseId]`: course-scoped progress, accessible progress display, outline linked to actual lesson anchors, and improved player/resource/discussion hierarchy. The classroom's interface copy, search, progress/empty states, resource labels, bookmarks, completion states, discussion/reaction/pin labels, dates and numeric formatting now use the selected English/Bengali locale. Existing lesson playback, resource access, completion, bookmark and discussion actions retained.
- `/academic`: responsive hierarchy for notifications, live classes, assignments, grading, question bank, written exams, quizzes and results. Existing server actions, course filtering and role checks retained.
- `/labs`: dedicated responsive experiment catalogue, control/result panels, keyboard focus styling and accessible success/error feedback. Existing active paid-enrolment gate, subject matching, simulation calculations and completion action retained.

### Teacher and administration
- `/teacher`: course, chapter and lesson authoring hierarchy with existing save actions and resource upload retained.
- `/teacher/learning`: evidence summary, topic mastery and learner intervention hierarchy; existing assigned-course data boundaries and targeted revision action retained.
- `/admin`: operational dashboard styling for audit log, payment review, payment settings, teacher assignment, announcements and course configuration. Existing privileged actions and payment verification guidance retained.
- `/admin/applications`: application review cards and status/notes form layout; existing admin guard and review action retained.
- `/admin/courses`: course studio feedback states refined; course creation/edit/archive/restore, media, pricing, formats and teacher assignment retained.
- `/admin/finance`: report, ledger and table hierarchy; existing admin guard, ledger action and export links retained.
- `/admin/learning`: accessible feedback states and responsive curriculum graph foundation; subject, concept, prerequisite and lesson-mapping actions retained.
- `/admin/settings`: responsive academy profile form; existing admin guard and save action retained.
- `/students/manage`: student record, payment-calendar, attendance, learning signal and follow-up presentation refined; existing role/RLS assumptions and actions retained.

### Regression coverage
- `tests/platform-polish.test.mjs` includes source-level regression assertions for public routes, academic centre, student dashboard, course access, course-scoped progress, lesson outline/classroom, exam planning, receipt access, teacher authoring/insights, admin workflows, finance, application review, academy settings, student management, auth recovery and status feedback.
- Source-level assertions and hosted CI are not substitutes for authenticated live-user journeys or visual inspection.

## Exact-head automated verification

All three workflows completed successfully on code/test head `c77291b199695a20f0024fbd67695445718b90c0`:

- CI run `50605680754`: **success** — dependency installation, TypeScript, regression tests and ESLint.
- Quality run `50605680796`: **success** — guardrail tests, ESLint, TypeScript, production build and production dependency audit.
- LMS quality run `50605680770`: **success** — EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit.

These results apply to exact code/test head `c77291b...`. The documentation-only handoff update below creates a newer commit and is not represented as having these exact-head checks.

## Route-by-route completion status

**Status meanings:** Implemented = scoped source changes exist. Functional test = relevant automated source/regression tests passed; it does not mean a live authenticated user journey was manually exercised. Visual verification = actual rendered browser/device inspection. No route is marked visually verified unless that inspection occurred.

| Route(s) | Implementation | Functional evidence | Visual verification |
|---|---|---|---|
| `/` | Shared identity, hero and live-data content implemented | CI regression suite passed | Partial concept screenshot only; browser QA blocked |
| `/about` | Shared navigation and editorial reading layout; approach section | CI regression assertions; 4/4 English/Bengali desktop/mobile browser combinations passed | Desktop and mobile visually inspected; full page-by-page sign-off pending |
| `/contact`, `/help` | Shared navigation and editorial reading layouts | Route/navigation regression assertions; `/help` included in 4/4 locale/viewport smoke combinations | Render smoke passed; full visual inspection pending |
| `/privacy`, `/terms` | Shared navigation, dedicated legal editorial typography and Bengali/English copy | Legal-route regression assertions; 4/4 locale/viewport browser combinations passed | Render smoke passed; full visual inspection and legal copy approval pending |
| `/courses`, `/courses/[slug]` | Shared navigation, catalogue/detail styling and real data | Route/data structure regression assertions passed | Blocked |
| `/apply` | Application presentation refined; existing guarded action preserved | Application action/access assertions passed | Blocked |
| `/login`, `/register`, `/forgot-password`, `/reset-password`, `/account-disabled`, `/account-pending` | Shared auth foundation and recovery/status styling; bilingual public login copy | Auth action and feedback assertions; `/login` and `/forgot-password` included in 8/8 locale/viewport smoke combinations | Render smoke passed for `/login` and `/forgot-password`; protected/recovery journeys not manually tested |
| `/academic` | Bilingual classes, assignments, question bank, written exams, quizzes, grading, notifications and localized dates/numbers | Academic UI, role/access, action and data-query regression assertions passed in CI | Blocked |
| `/labs` | Responsive experiment catalogue, bilingual controls and workspace hierarchy; existing simulation workflow preserved | Route/access/experiment regression assertions; temporary local fixture QA exercised both languages, desktop/mobile, subject switching, controls and completion state | Component-level visual/interaction QA completed in temporary fixture; authenticated production route remains blocked by missing Supabase runtime credentials |
| `/student` | Next action, assessment links, course access, profile/operations hierarchy | Regression assertions passed | Blocked |
| `/student/exam-war-room` | Plan builder/history and responsive status hierarchy | Regression assertions passed | Blocked |
| `/student/receipt/[id]` | Printable receipt, bilingual labels/formatting and access-preserving layout | Regression assertions cover auth, approved-payment restriction, localized amounts, print action and bilingual copy | Authenticated receipt rendering and print layout not visually inspected |
| `/learn/[courseId]` | Course progress, bilingual interface, outline, player/resources/discussion hierarchy | Classroom localization and action/access regression assertions passed in CI/LMS quality | Blocked |
| `/portal` | Existing role router unchanged | Not separately tested in this redesign | Blocked |
| `/teacher` | Bilingual course/chapter/lesson authoring, lesson resources and chapter publication states | Teacher authoring, assignment boundaries and upload security regression assertions passed in CI | Blocked |
| `/teacher/learning` | Bilingual mastery insights, learner support signals, study goals and revision interventions | Localization and assigned-student access regression assertions passed in CI/LMS quality | Blocked |
| `/admin` | Bilingual operational dashboard, payment-review queue and confirmation UI; payment settings, teacher assignments, announcements, audit log and course publication controls | Admin role, query scope, signed private-proof link, existing actions and bilingual-copy regression assertions passed in CI/LMS Quality/Quality | Blocked |
| `/admin/applications` | Bilingual application review, localized statuses, delivery modes, feedback and Bangladesh-time dates | Role/action/data-query regression assertions passed in CI and LMS quality | Blocked |
| `/admin/courses` | Bilingual course studio for programme, subjects, formats, pricing, teacher assignments, publication, archive and restore | Admin role/action/data, archive and price-history regression assertions passed in CI/LMS quality | Blocked |
| `/admin/finance` | Bilingual financial reporting, append-only cash/bank/expense/refund entry form, course collections and verified wallet ledger | Admin role, approved-payment query, ledger calculation, save action, export URLs and bilingual-copy regression assertions passed in CI/LMS Quality/Quality | Blocked |
| `/admin/learning` | Bilingual subject and concept graph management, prerequisite and lesson mapping feedback | Admin-only/action/curriculum safeguard assertions passed in LMS quality | Blocked |
| `/admin/settings` | Bilingual academy public-profile form, contact details, location and support hours | Admin role, all existing profile fields, save action and validation-copy regression assertions passed in CI/LMS Quality/Quality | Blocked |
| `/students/manage` | Bilingual student search/profile, locale-aware dates and gender labels, responsive search, attendance, learning signals, follow-ups and admin-only payment calendar | Role, assigned-course RPC, admin-only payment visibility, server actions, date/localization and responsive-search regression assertions passed in CI/LMS Quality/Quality | Blocked |

The route inventory contains 31 page routes. Shared styling is not counted as completion of unrelated backend or product capabilities.

## Unresolved acceptance gaps and next work

1. Browser visual QA at realistic desktop, tablet and mobile sizes is not available in this execution context. No visual acceptance claim is made.
2. English/Bengali font and line-height safeguards exist, and public locale switching preserves route context. Complete translated content and equal Bengali hierarchy are still not verified.
3. Direction A/B/C six-screen visual comparison was not completed; only an A homepage concept screenshot was inspected. Direction C remains the owner's selected implementation direction.
4. Authenticated student, teacher and admin end-to-end journeys, live Supabase data states, keyboard navigation, console errors and real-device checks remain unverified.
5. Route-specific refinement is still needed on legal pages and some student calendar/notification/settings and teacher/admin operational details. Virtual labs now have a dedicated responsive presentation. The route matrix above intentionally separates implemented foundations from unstarted or unverified work.
6. Continue on `design/jmt-premium-institution-redesign`; preserve all unrelated PRs and branches. Do not merge PR #116, deploy, or change prohibited backend/security paths without explicit task-specific approval.


## Continuation update — public locale access and virtual labs

The following work was added after the earlier route matrix was written:

- Public locale switch control is now visible in desktop and mobile public navigation. Each public route passes its own safe relative `returnTo` value, including `/courses/[slug]`.
- Fixed locale cookie matching so a `jmt_locale` cookie can be found after other browser cookies. The regression test was first observed failing on the old double-escaped regex, then passed after the regex correction.
- Virtual labs now have a responsive, subject-filtered experiment catalogue, clearer experiment workspace, keyboard focus treatment, responsive controls and result surfaces, and explicit accessible status/error feedback.
- The virtual-lab paid active-enrolment check, student-only role check, subject mapping, simulation calculations and recording action were not changed.
- The route-preserving public locale control does **not** mean all public content is translated. Most route copy remains English; Bengali parity remains an open acceptance gap.

Exact-head checks for `7a27f69ad34954b688ef80407ab35abfc3a4c1c3` all passed: CI `50589214781`, Quality `50589214767`, and LMS quality `50589214718`. The next documentation-only commit will require its own checks.


## Continuation update — legal information routes

- `/privacy` and `/terms` now use the shared public editorial layout with dedicated title, paragraph, link and narrow-screen typography rules.
- Existing policy wording and the explicit owner-review caveats were preserved. This is a presentation refinement, not legal approval.
- Regression coverage first failed because the pages did not use the editorial wrapper; the route wrapper and dedicated title/paragraph styles were then implemented. The exact code/test head `7a27f69ad34954b688ef80407ab35abfc3a4c1c3` passed CI `50589214781`, Quality `50589214767` and LMS quality `50589214718`.


## Continuation update — canonical metadata and catalogue completeness

- Render service inspection confirmed that `jmtacademy-web` is connected to the canonical repository and the `main` branch, with the service URL `https://jmtacademy-web.onrender.com`. The root metadata fallback previously pointed to a different chemistry LMS host; `app/layout.tsx` now uses the verified JMT Academy Render host when the configured public-site environment URL is absent. Configured `NEXT_PUBLIC_SITE_URL` and `RENDER_EXTERNAL_URL` still take precedence.
- Added a regression assertion to prevent the unrelated host from returning.
- Course discovery previously derived visible programme groups only from non-empty programme labels, which meant published courses with a null or blank `programme_group` could be omitted from the catalogue. The catalogue now groups those real course records under “Other courses” and supports filtering that group without altering source data.
- Added a regression assertion for the fallback grouping. Changes are limited to `app/layout.tsx`, `components/course-catalogue.tsx` and `tests/platform-polish.test.mjs`; no backend, authentication, payment, schema, RLS, environment or dependency files were changed.
- Latest code/test head: `622004c24f9ffa704990157e0bdead4e58839984`. Automated checks for this exact head have not yet reported a result; do not describe this latest batch as CI-passed until GitHub Actions completes.
- Production remains unchanged: the Render service auto-deploys from `main`, while this work remains on the redesign branch and PR #116 remains unmerged.


## Continuation update — bilingual authentication and application surfaces (20 December 2026)

- Added shared English/Bengali authentication and application copy in `components/public-copy.ts` and applied it to `/login`, `/register`, `/forgot-password`, `/reset-password`, `/account-pending`, `/account-disabled` and `/apply`.
- Added regression assertions requiring all seven routes to consume the shared bilingual copy while retaining their existing server actions, authentication guards, course-publication checks, delivery-mode eligibility and validation paths.
- This is a scoped bilingual improvement, not proof of full Bengali parity: authenticated student, teacher, staff and administrator workspaces still require translation and verification. Dynamic database-owned course content is not translated by this change.
- Exact code/test head `6d5b2f77c3ee96655222e40e41db71ef8f08ae1d` passed all three workflows: CI `50594176999` (TypeScript, regression tests, lint and production build); Quality `50594176960` (TypeScript, tests and lint); LMS quality `50594176941` (continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and dependency audit).
- The branch remains `design/jmt-premium-institution-redesign`; PR #116 remains open, draft and unmerged. Main and production remain unchanged.
- Browser/device visual verification remains blocked because no connected browser or remote desktop device is available. Automated source assertions do not count as visual verification or live authenticated journey testing.
- Current verified route inventory remains 31 app page routes. Preserve the route matrix above; continue marking visual verification as blocked until actual desktop/mobile inspection is available.

## Continuation update — authenticated workspace localization and dashboard regression (20 December 2026)

- `components/portal-layout.tsx` now consumes the shared locale and renders bilingual role labels, navigation groups, workspace headings, student quick navigation, sign-out labels, footer tagline and accessible navigation names. Existing role-aware route groups and navigation destinations remain in place.
- `app/student/page.tsx` passes the selected locale to `components/learning-os-dashboard.tsx`. The student Learning OS now has a Bengali copy dictionary covering its key priorities, goals, revision queue, exams, assignments, mistake review, topic mastery, next-step labels and several date/time/assessment terms. Existing revision-completion and study-goal server actions, academic assignment anchor and lesson routes remain wired.
- A dashboard translation-key uniqueness regression assertion was corrected after the test itself used an over-escaped regular expression. The latest exact code/test head is `a8ccbe7f68b988e0f7f06af735547068894ecc40`.
- All three workflows passed on that exact head:
  - CI run `50598686050`: TypeScript, regression tests and ESLint — success.
  - Quality run `50598686053`: guardrail tests, ESLint, TypeScript, production build and production dependency audit — success.
  - LMS quality run `50598686069`: EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and production dependency audit — success.
- PR #116 remains open, draft and unmerged, targeting `main`. Its current head is `a8ccbe7f...`; the current `main` SHA remains `22955a5e1e21336780f7b6ef0472a490e853eec9`. No production deployment, merge, payment change, schema/RLS change, environment change or dependency change was made.
- The live branch tree still contains 31 app page routes. The route matrix above remains the implementation/automated-regression record; its functional evidence is source-level and automated, not proof of live authenticated user journeys.
- Bengali student dashboard copy is materially broader but not yet complete: some dynamic database-owned labels/content and time/date formatting may remain English. Teacher/admin content parity is also incomplete. Do not claim complete bilingual parity.
- Browser/device visual QA remains blocked because no connected browser or remote desktop device is available. No route is marked visually verified. The A/B/C six-screen comparative design exercise also remains incomplete; Direction C is the owner's selected implementation foundation.
- Next implementation priority: audit the remaining student workspace routes for untranslated interface copy and responsive/accessibility gaps, then continue teacher/admin bilingual parity. Before each scoped implementation change, follow the capsule's EIRS preflight/evidence requirements and TDD; keep browser QA explicitly blocked until an actual browser session is available.


## Continuation update — Exam War Room bilingual implementation and exact-head verification (20 December 2026)

- `app/student/exam-war-room/page.tsx` now consumes the shared locale copy returned by `getPublicCopy()`. The page localizes the plan builder, course-access feedback, exam tracks, plan statuses, saved-plan summaries, task labels, empty states, success/error feedback, and date/number formatting for Bengali and English.
- The existing login redirect, student-only role guard, active paid-course eligibility, Supabase reads, plan-generation action, cancellation action and saved revision-task queries remain in the route. The regression test was adjusted to assert the translated access message in shared copy rather than relying on an English literal in the page.
- Exact current PR head: `918fba885c091f82149d75aff053792f0fb47320`.
- All three workflows on this exact head completed successfully:
  - CI run `50599365287`: **success**.
  - Quality checks run `50599365300`: **success**.
  - LMS quality checks run `50599365292`: **success**, including EIRS continuity preflight, evidence validation, live GitHub evidence verification, lint, guardrail tests, TypeScript, production build and dependency audit.
- PR #116 remains open, draft and unmerged. The base branch remains `main`; no merge or production deployment occurred.
- This verifies automated checks and source-level regression assertions only. It does not establish a live authenticated student journey or browser/device visual verification.
- The route matrix above should now be read with the following refinement: `/student/exam-war-room` has bilingual page copy and locale-aware number/date formatting implemented; full route QA remains blocked.
- Remaining acceptance gaps are unchanged: complete Bengali parity across the product, six-screen A/B/C comparative visual review, actual desktop/tablet/mobile browser inspection, and authenticated end-to-end verification across student, teacher and admin roles.

## Continuation update — bilingual course learning classroom

- Inspected the actual `/learn/[courseId]` implementation and confirmed it already uses live course-scoped Supabase queries, published lesson filtering, progress, video playback, resource access, bookmarks, completion actions, discussions, reactions and staff pinning.
- Added shared English and Bengali `learning` copy in `components/public-copy.ts` and wired the classroom to `getPublicCopy()`.
- Localized the classroom kicker, progress feedback and accessible labels, progress summary, course outline, search, empty states, resource heading, player fallback, bookmarks, completion states, discussion prompts, author-role badges, moderation actions, reactions, replies and empty discussion state.
- Discussion timestamps now follow the selected locale in Bangladesh time. Counts, progress percentage, lesson positions, reaction counts and file-size values use locale-aware number formatting.
- Preserved the existing login redirect, staff role recognition, active-enrolment and paid-through gates, course/lesson/resource/discussion/reaction/bookmark/progress queries, `LessonResourceAccess`, video element and all existing learning server actions. No database, RLS, authentication, payment or enrolment rules were changed.
- Added test-first regression coverage; the initial test failed because the learning page had no locale copy. Updated existing assertions to verify the localized labels while retaining the database/role privilege assertions. The final exact-head CI and LMS regression suites passed.
- This is source implementation plus automated regression evidence, not a live authenticated journey or visual sign-off. `/learn/[courseId]` remains **visually unverified**. Browser/device QA remains blocked.
- Latest code/test head: `5c7a0e2bc7ec4ef610b04f3eacb5d4e3ff50495d`. CI `50601132872`, Quality `50601132874` and LMS Quality `50601132876` all passed on this exact head.
- Next action: continue bilingual parity in the remaining authenticated academic and teacher/admin routes, starting with the next highest-traffic student-facing workflow. Do not merge or deploy.

## Continuation update — academic centre and teacher studio localization

- `/academic` now consumes `getPublicCopy()` and the shared `academic` English/Bengali dictionary. Localized the workspace title and introduction, notification inbox and states, live classes and schedule form, assignment creation/submission/grading, question bank, difficulty/concept labels, written-exam flow, quiz/model-test flow, results and validation feedback.
- Dates use the selected locale in Asia/Dhaka time; counts, marks, progress-related values and durations use locale-aware number formatting. Empty states are present for missing classes, assignments, questions, written exams and quizzes.
- The existing `WrittenExamBuilder` receives the shared academic copy and locale. Its MCQ, short-answer and long-answer editing, dynamic question list, JSON submission and `createWrittenExam` action remain intact.
- `/teacher` was already using shared bilingual teacher copy. The chapter list now uses the chapter-specific publication label, while course assignment boundaries, lesson authoring and `LessonResourceUpload` remain unchanged.
- Existing login and role checks, course assignment/enrolment selection, Supabase reads, student submission ownership, teacher grading, question bank visibility, exam/quiz actions and storage upload validation were not relaxed or replaced. No schema, RLS, payment, environment or dependency changes were made.
- Updated regression assertions for localized copy and retained route/action/data-access invariants. Initial failures exposed untranslated assertions and a stale type-format assertion; these were corrected without weakening the underlying checks. Exact code/test head `8d4d9fecd94856cce2b7b797d95a93b4b814a11b` passed CI run `50602807181` (TypeScript, regression tests, ESLint) and Quality run `50602807186` (guardrails, ESLint, TypeScript, production build and production dependency audit). LMS quality run `50602807185` was **cancelled**, not passed; its exact-head EIRS preflight/evidence verification therefore remains unconfirmed on this head.
- These are automated source-level regression results, not proof of a live authenticated classroom journey. `/academic` and `/teacher` remain visually unverified; no desktop/mobile browser inspection is claimed.
- Next implementation target: `/teacher/learning`, then the remaining admin operational routes. Continue to preserve their actual role/data boundaries and mark browser QA as blocked.

## Continuation update — admin application review

- `/admin/applications` now uses the shared `admin.applications` English/Bengali copy. Localized the admissions heading, explanatory note, admin navigation, success/error/empty states, status labels, delivery modes, applicant details, notes, review form and Bangladesh-time submission dates.
- Preserved the admin-only role gate, existing application/profile/course reads, application ordering and limit, `reviewCourseApplication` action, status values and admin-note validation. No payment, admission activation, schema or RLS behavior was changed.
- The admin curriculum graph `/admin/learning` is also using the shared `adminLearning` dictionary; its subject/concept/prerequisite/lesson mapping workflows and admin-only guard are covered by regression tests.
- Regression tests now assert localized copy while preserving role, action and data-access checks. Exact code/test head `ed654faf4f41814980148554ee6bf1f939c15ae5` passed CI `50603722643`, Quality `50603722625` and LMS Quality `50603722619`. All three completed successfully, including TypeScript, ESLint, regression/guardrail tests, production builds, dependency audits, EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification.
- Admin application review and curriculum routes remain visually unverified; no browser/device sign-off or authenticated admin journey is claimed.
- Next implementation target: `/admin/courses`, followed by `/admin/finance` and `/admin/settings`. Preserve price-history, course archive, assignment and financial-record semantics.

## Continuation update — bilingual admin course studio

- `/admin/courses` now consumes shared `admin.courses` English/Bengali copy. Localized course creation/editing, programme groups, subjects, seat capacity, cover images, teaching method and schedule, delivery formats, monthly prices, admission fee, publication/enrolment controls, teacher team selection, existing courses, archive and restore states, and explanatory history-preservation notes.
- Counts, BDT amounts and archived dates use locale-aware formatting. The selected language controls all page-owned labels while database-owned course names, programme values, subjects and teacher names remain unchanged.
- Preserved the admin role gate, `saveAcademyCourse` and `setCourseArchived` actions, existing course/profile/assignment queries, cover-image storage URL, multi-teacher assignment fields, public course URLs, archived course records and historical payment semantics. No course prices were rewritten and no payment or enrolment logic was altered.
- Updated the course lifecycle and programme-group regression assertions to check shared bilingual copy rather than hardcoded English. The tests continue to assert that archive/restore uses the existing safe RPC and does not delete records.
- Exact code/test head `b323c855d9bdaf3a80190a95cb872e9005be76a6` passed CI `50604276101`, Quality `50604276086` and LMS Quality `50604276110`. All three succeeded, including regression/guardrail tests, ESLint, TypeScript, production build, dependency audit and EIRS continuity/evidence checks.
- `/admin/courses` remains visually unverified; this is automated implementation and regression evidence, not an authenticated admin browser journey.
- Next implementation targets: `/admin/finance` and `/admin/settings`, then full responsive and bilingual verification across all role workspaces. Do not merge or deploy.

## Continuation update — teacher analytics and admin course studio

- `/teacher/learning` now consumes the shared nested `teacher.learning` English/Bengali copy. Localized mastery analytics, course-level topic heatmap, active learner counts, revision tasks, low-mastery signals, learner study goals, weak concepts, repeated mistake patterns, priority labels, review date and privacy note. Counts and percentages follow the selected locale.
- Preserved teacher/staff/admin role gates, login redirect, assigned-course and active-enrolment scope, `get_assigned_student_enrollments` RPC, paginated evidence reads, concept/evidence thresholds and `assignTeacherRevisionTask` action. No student scope or academic intervention rule was broadened.
- `/admin/courses` now uses shared `admin.courses` English/Bengali copy for course authoring, programme/cohort, subjects, delivery formats, prices, schedule, teacher team, publication/enrolment states, course listing, archive/restore feedback and Bangladesh-time archive dates. Numeric prices/counts use locale-aware formatting.
- Preserved the admin-only guard, course/profile/assignment reads, `saveAcademyCourse`, `setCourseArchived`, existing price fields, public course URLs, teacher assignment selection and archive semantics. Existing financial history remains unchanged; no payment logic, database, schema, RLS, auth or dependency changes were made.
- The lesson-resource uploader uses a narrow `ResourceUploadCopy` type so nested analytics copy does not widen its props. Upload file-type restrictions, 100 MB limit, storage bucket and resource insertion behavior remain unchanged.
- Existing `/admin/applications` and `/admin/learning` bilingual work remains covered by the same regression run. Admin admissions review still only changes the application review action; it does not activate payment or enrollment.
- Exact code/test head `b323c855...` passed CI `50604276101`, Quality `50604276086` and LMS Quality `50604276110`. All three passed, including regression/guardrail tests, ESLint, TypeScript, production builds and dependency audits; LMS also passed EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification.
- These are automated source-level checks, not live authenticated workflows or visual sign-off. `/teacher/learning`, `/admin/courses`, `/admin/applications` and `/admin/learning` remain visually unverified. Desktop/tablet/mobile browser QA remains blocked.
- Next implementation target: `/students/manage` student records, attendance and follow-up presentation, preserving its strict assigned-course visibility and leaving financial/payment operations unchanged. The main admin dashboard's payment review/settings area remains outside the current UI-only scope.

## Continuation update — bilingual student management workspace

- `/students/manage` now uses the shared top-level `studentManagement` English/Bengali dictionary. Localized search, profile labels and fallbacks, account status, enrolled-course summary, attendance history and entry forms, learning-intelligence signals, mastery evidence, repeated mistakes, teacher/staff follow-up history, status/priority controls, account-access messaging and role management.
- The admin-only payment calendar's headings, billing months, paid-through labels, admission-fee state, monthly tuition due, payment request status/type, amounts and submission dates now follow the selected locale. Bengali and English date/number formatting is used for display.
- Preserved the `admin`/`teacher`/`staff` route guard, `get_assigned_student_enrollments` RPC, `get_student_payment_calendar` RPC, admin-only payment-calendar visibility, assigned-course student visibility, student-avatar signed URL flow, attendance/follow-up/account-role/account-active server actions, existing billing period and `dueMonths * 700` calculation. No payment processing, historical payment records, database/schema/RLS, authentication or enrollment rules were changed.
- Updated payment-visibility regression assertions to test the localized admin-only payment calendar and non-admin enrolled-course section rather than hard-coded English labels. Updated related lifecycle and learning-insights tests to assert the shared copy without weakening role/access assertions.
- Exact code/test head `c77291b...` passed CI `50605680754`, Quality `50605680796` and LMS Quality `50605680770`. All three passed: regression/guardrail tests, ESLint, TypeScript, production build and dependency audit. LMS also passed EIRS continuity preflight, evidence-ledger validation and live GitHub evidence verification.
- The route is source-implemented and automated-test verified, not visually verified. No authenticated live-role journey, browser console inspection or real desktop/mobile inspection has been completed. The payment-review/settings dashboard remains unchanged.
- Next work: continue remaining student, teacher and admin route parity, then perform visual QA when an authorized browser/device session is available. Do not merge or deploy.

## Continuation update — student records, finance, academy settings and admin dashboard

- `/students/manage`: added locale-aware formatting for admission date, date of birth, attendance date and paid-through date; translated gender labels; and a dedicated accessible search form layout that places query and action side-by-side on desktop and stacks them on small screens. Existing profile fields, attendance, follow-up, account-role and account-active actions remain unchanged.
- Student records access boundaries remain intact: the admin/teacher/staff guard, `get_assigned_student_enrollments` RPC, database RLS-based assigned-course scope, admin-only `get_student_payment_calendar`, admin-only finance details, signed student avatar URLs and all existing Supabase reads are preserved. The existing due-month estimate and fee arithmetic were not changed.
- `/admin/finance`: added `admin.finance` English/Bengali copy for the reporting period, financial summaries, append-only entry form, course-wise collections, cash/bank/expense/refund ledger and verified wallet payment ledger. Currency, counts, months and dates use locale-aware formatting.
- Finance semantics are unchanged: the admin-only guard, approved wallet payment query, pending count, active-enrolment due estimate, total-income/cash-income/refund/expense/net-cashflow calculations, `saveFinanceEntry` action, append-only correction guidance and both CSV export URLs remain intact. No payment processor, payment record, schema, RLS, environment or financial action was modified.
- `/admin/settings`: added shared English/Bengali copy for academy name, tagline, phone/WhatsApp, email, Facebook, physical address, Maps link, support hours, success/error feedback and publishing note. Preserved every existing input name, default value, validation boundary and `saveAcademyProfile` action. No settings schema or public-contact behavior changed.
- `/admin`: added bilingual copy across the operational dashboard, metrics, audit log, pending payment queue, payment receiving settings, teacher assignments, announcements and course publication controls. The `PaymentReviewForm` now receives translated field labels, button labels and confirmation prompts; its existing `reviewManualPayment` action and confirmation behavior remain intact.
- Admin payment and operations boundaries remain intact: admin-only guard; existing Supabase table queries and approved/pending filters; signed private payment-proof URLs; payment review, receiving settings, teacher assignment, announcement and course-publication actions; and atomic-approval warning. No payment approval logic, payment settings behavior, authentication, database/schema/RLS or environment changes were made.
- Regression coverage now asserts bilingual copy while preserving route guards, existing form fields, action names, payment query scope, ledger calculations, export links, private-proof link behavior, assigned-course scope and admin-only financial visibility.
- Exact code/test head `dee961e...` passed all three workflows: CI run `50607277106` (**success**, TypeScript/regression tests/ESLint); Quality Checks run `50607277120` (**success**, guardrail tests, ESLint, TypeScript, production build and dependency audit); LMS Quality Checks run `50607277111` (**success**, EIRS continuity preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests, TypeScript, production build and dependency audit).
- These are automated source-level checks. They do not constitute live authenticated user journeys or visual browser/device verification. `/admin`, `/admin/finance`, `/admin/settings` and `/students/manage` remain visually unverified.
- The PR remains open, draft and unmerged. `main` and the Render production service remain untouched; no deployment was initiated.

## Next execution target

Continue with a fresh route audit of any remaining student, teacher and administrative screens that still contain untranslated interface copy. Then complete the missing six-screen A/B/C concept comparison if the available design workspace supports it, and perform desktop/tablet/mobile visual QA when an authorized browser/device session is available. Do not merge or deploy.


## 2026-12-20 — Owner correction: complete product redesign recovery (authoritative current checkpoint)

### Mission correction
The owner explicitly rejects PR #116 as completion. It is merged and deployed, but only an incomplete first pass. It refreshed existing routes and styling without exposing the complete intended JMT Academy product. Do not describe the redesign as accepted or complete. The new mission is a genuinely new, end-to-end premium Learning Experience OS and complete learning ecosystem. The frontend must expose the intended product even where backend engineering is pending, using honest, clearly labelled prototype states. No fake transactions, AI outputs, student records, grades or integrations.

### New task and repository state
- Canonical repo: hk1911369-eng/jmtacademy; main at recovery: f92f28d0d80226690896a5b85710728564971865.
- New isolated branch: redesign/jmt-complete-product-experience-001, starting at that exact main SHA.
- Task capsule: JMT-COMPLETE-PRODUCT-REDESIGN-002 in .jmt/task-capsule.json.
- New durable handoff: docs/JMT_ACADEMY_COMPLETE_PRODUCT_REDESIGN_HANDOFF.md.
- EIRS preflight passed on the new branch at the starting commit. Before branch creation, previous-task preflight passed; evidence ledger validation passed (29 records) and GitHub API verification passed (10/10 active CI records; 19 archived records retained, not reverified).
- No product UI implementation has started on the new branch. No production DB/schema/RLS, environment, payment credentials, payment activation or deployment changes.

### Live production state
Render service jmtacademy-web is configured for main; latest observed deploy dep-dcjr88vf3r2c738v0oog is Live on commit f92f28d0. URL: https://jmtacademy-web.onrender.com. A live deployment is not proof that the owner's full redesign acceptance criteria are met.

### Recovered authoritative product charter
The original North Star on open draft PR #64 establishes three priorities: (1) JMT Learning Experience OS, (2) JMT Intelligence Engine, (3) Complete Learning Ecosystem. Its Top 10 pillars are: Exam Question Predictor AI; JMT AI Teacher; Personal Academic Command Centre; Virtual Lab Network; JMT Learning Community; Smart Examination and Assessment System; Academic Productivity Toolkit; Live Classes and Complete Learning Archive; Unified Teacher/Parent/Admin Workspace; Advanced Payment and Financial Management.

Additional recovered requirements include adaptive annual/daily planning and missed-class catch-up; student notes/community and note comparison; HTML/CSS/JS, SQL and C labs; matrix/vector labs and advanced calculator; focus/Pomodoro and user-controlled routines; intelligent notifications; video library; concept graph/mastery/mistake memory/spaced revision; AI doubt solver and teacher-reviewed AI authoring; verified parent/guardian relationships and scoped access; encrypted offline library and conflict-aware sync; authorised offline-batch roll-number entitlements; permission-aware search and low-bandwidth support. See the new complete handoff for scope and safety detail.

### Verified current-main gaps
- Main has 31 page routes; several intended product areas have no dedicated routes yet, including parent workspace, community, planner, AI Teacher, Predictor, doubt solver, offline library, video library and full productivity toolkit.
- Inspected login page supports email/password only. Registration includes an optional phone contact field, not phone authentication. Inspected auth actions use Supabase email/password; Google/Facebook OAuth and phone OTP were not found in those files.
- Inspected payment action accepts manual bKash/Nagad/Rocket claims with transaction reference, sender phone and proof upload for staff review. Bank appears as a finance-entry method, not a student receiving gateway. Google Pay receiving is absent from the inspected flow.
- Student page contains partial courses/enrolments, payment claims, notices, follow-ups, bounded attendance, goals, revision tasks, concept mastery and mistake memory; it is not the complete Student OS.
- A prior production scrape surfaced JMT QA Synthetic Cohort; investigate visibility, but do not delete production data without authorization.

### Existing unmerged work to preserve
- PR #64: open draft, 19 design/specification docs including North Star, Top 10, screen catalogue, design system, cross-role audit and detailed student/teacher/guardian/admin/payment/attendance/planner/learning screen specs. Based on older main; reconcile requirements, do not blindly merge.
- PR #42: open draft, 424 files covering Learning OS, practice, virtual labs/notebooks, security and academic research; broad and based on older main.
- PRs #44–45: expanded AI/offline/video scope and architecture, stacked on #42/#44.
- PRs #49/#51/#52/#58/#59: offline registry, integrity, download jobs, encrypted library and PWA shell, with stacked dependencies.
- PRs #60–62: catalogue/accessibility/SEO, fee snapshots, HSC 2027 Chemistry blueprint.
- PR #65: Learning Experience OS public identity; #66–68 Student Today and calendar; #73 offline recording entitlements.
- PRs #81/#83/#96/#102/#114–115: market intelligence, continuity/governance, curriculum atlas, Student Today specification/handoff and mobile evaluation. Preserve branches; inspect ancestry/checks before reuse.

### Next action
Complete the deduplicated, source-linked atomic feature inventory and feature-to-screen/workflow matrix from the North Star, roadmap, atomic backlog, PR #64 specifications, PR #42 research/code and relevant open PRs. Then complete the sitemap and A/B/C six-screen design exploration before full UI implementation. Do not stop at homepage or cosmetic changes. Keep this checkpoint and the complete handoff updated after meaningful work.


## 2026-12-20 — Complete design execution prompt added

- Added `docs/JMT_ACADEMY_COMPLETE_PRODUCT_DESIGN_PROMPT.md` as the detailed product-wide design and implementation contract.
- Added `docs/JMT_ACADEMY_COMPLETE_PRODUCT_REDESIGN_HANDOFF.md` as the recovery and scope handoff.
- Updated `.jmt/task-capsule.json` to task `JMT-COMPLETE-PRODUCT-REDESIGN-002`, branch `redesign/jmt-complete-product-experience-001`, starting from current main commit `f92f28d0d80226690896a5b85710728564971865`; docs paths are now in scope.
- These documents are committed on the isolated redesign branch. No product UI, backend, payment-provider, production data, schema/RLS, environment or deployment changes were made.
- This is a documentation/recovery checkpoint, not a completed feature inventory, design exploration or product redesign. Next implementation task remains the source-linked atomic feature-to-screen matrix and complete sitemap, then three coded design directions.


### 2026-12-20 follow-up — inventory v0.1 and handoff PR

- Documentation handoff is preserved in draft PR #117: https://github.com/hk1911369-eng/jmtacademy/pull/117. It is documentation/task-governance only; it is not merged and has not deployed.
- New inventory: docs/superpowers/specs/JMT_COMPLETE_PRODUCT_FEATURE_INVENTORY_V1.md. It maps recovered product domains, features, route families, current status, backend/integration dependencies and policy blockers.
- Inventory v0.1 captures the original Top 3, Top 10, Learning OS roadmap, atomic acceptance categories, role-specific screen specs, payment/auth owner requirements, offline and social-learning features, open-source reuse register and interaction patterns (Liquid Copy, Hold to Delete, Slide to Pay, Voice Note, Elastic Volume, Share Bloom, Live Search, Cart Stepper, Theme Switch).
- The inventory is a recovery baseline, not yet the final exhaustive atomic list. Remaining work: reconcile the entire PR #42 file set and atomic backlog, all PR #64 screen specs, remaining stacked PRs and accessible project conversation records; then finalize the feature-to-screen acceptance matrix and role-based sitemap.
- No product UI code or backend changes have been made on this task branch. No production data, database, RLS, environment, payment provider or deployment changes.


### 2026-12-20 follow-up — founder continuity restored

- Recovered the Founder Project Constitution and Founder Lecture Archive from governance PR #83, branch governance/founder-continuity-v2-clean.
- Appended FL-015 to the append-only archive, preserving the owner's exact correction that JMT must expose the complete future product rather than cosmetically revise the old website. Related archive commit: df254e92aef689653af5cc58b67ee7fab4dde0d7.
- Added the founder-governance rules to the complete redesign handoff and canonical execution prompt: feature-by-feature benchmark-before-build; strategic priority order; JMT founder identity/equal dignity; multi-subject purpose; HSC cohort definitions; physical offline-batch entitlement; honest payment status; production/test separation; evidence honesty; one live handoff and owner continuity.
- The canonical prompt now includes the original Top 3 and Top 10, full product scope, benchmark-before-build, three coded directions on six matched screens, truth-state model, security boundaries, seven execution phases and acceptance criteria.
- Current handoff and prompt are in draft PR #117. The separate founder archive update remains on its original governance branch/PR; neither PR is merged or deployed.
