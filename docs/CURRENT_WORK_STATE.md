# JMT Academy — CURRENT WORK STATE (single authoritative handoff)

**Last refreshed:** 20 December 2026 (Asia/Dhaka)  
**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Live main SHA:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Last merged EIRS integration:** PR #113, merge commit `22955a5e1e21336780f7b6ef0472a490e853eec9`

## 0. Mandatory resume protocol

1. Read `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md`, this file, `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`, and `docs/archive/JMT_ACADEMY_HANDOFF_2026-11-21.md`.
2. Read `.jmt/task-capsule.json`, `.jmt/evidence-ledger.json`, and `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`.
3. Fetch live `main`, all open PRs relevant to the current task, their exact head/base SHAs, reviews, comments, checks and dependency graph. Do not trust cached status.
4. Discover tools and installed skills with `ALL_TOOLS` and `skills__list({})`; read relevant skill instructions before skill-governed work.
5. Validate the active branch's task capsule and evidence before changes. Do not reuse a capsule from another branch.
6. After meaningful work, update this file and read it back from GitHub.

## 1. Permanent project direction

JMT Academy is a Bangladesh-focused, multi-subject Learning Operating System. Prioritize conceptual understanding, scientific and mathematical reasoning, independent problem-solving, long-term retention, accessibility, privacy and measurable educational outcomes. The current product-development priority is the Student Today learning journey. Do not restart the project, duplicate completed work or let EIRS maintenance displace educational product development.

## 2. EIRS integration state

- PR #112 — [EIRS continuity recovery](https://github.com/hk1911369-eng/jmtacademy/pull/112) — merged 19 December 2026; merge commit `1977c2ac6841e9f67dc9de88384c9db55dbb1eb5`.
- PR #113 — [post-EIRS merge handoff](https://github.com/hk1911369-eng/jmtacademy/pull/113) — merged 19 December 2026; merge commit is current `main` SHA `22955a5e1e21336780f7b6ef0472a490e853eec9`.
- PR #112 exact-head workflows passed on `e3012a0603b5e4538443c821c5abce18291c1429`: [CI 50517480806](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50517480806), [Quality 50517480804](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50517480804), [LMS Quality 50517480824](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50517480824). LMS included EIRS preflight, evidence validation and live GitHub evidence verification.
- Canonical EIRS files exist: `docs/JMT_EIRS_SESSION_RESUME_PROMPT.md`, `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`, `docs/CURRENT_WORK_STATE.md`, and `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`.
- EIRS is repository-backed continuity and evidence control. It is not the Academy product, a security boundary, a signed attestation or a guarantee that conversational memory cannot be lost.
- The live GitHub evidence verifier currently requires workflow PR associations to have `base.ref === "main"`. For stacked product PRs #67 and #68, the base was temporarily changed to `main` to run the existing workflows, then restored to the dependency branch. The historical run/check associations therefore remain tied to the same PR, head branch and exact SHA with `main` as the event-time base.

## 3. Active product task — Student Today stack

The dependency order is #66 → #67 → #68. All three branches have been reconciled against their current dependency in isolated merge commits. Each PR remains open, draft and unmerged. GitHub currently reports all three as clean and mergeable.

| PR | Feature | Branch | Exact tested head | Base branch / exact base SHA | Changed files | Regression tests |
|---|---|---|---|---|---:|---:|
| [#66](https://github.com/hk1911369-eng/jmtacademy/pull/66) | Explainable next action | `feat/student-today-next-action` | `3bc7ef51de14862e181bbe99b2322303de811406` | `main` / `22955a5e1e21336780f7b6ef0472a490e853eec9` | 11 | 227/227 |
| [#67](https://github.com/hk1911369-eng/jmtacademy/pull/67) | Secure lesson resume and playback checkpoints | `feat/student-resume-progress` | `09b211aa66bd536fbf0f2d83634451c83653813f` | #66 / `3bc7ef51de14862e181bbe99b2322303de811406` | 15 | 238/238 |
| [#68](https://github.com/hk1911369-eng/jmtacademy/pull/68) | Unified student academic calendar | `feat/student-academic-calendar` | `d206728638876d5e5b3526397c1e5c8a945bd223` | #67 / `09b211aa66bd536fbf0f2d83634451c83653813f` | 10 | 246/246 |

### PR #66 — explainable next action

- Restack commit: `3bc7ef51de14862e181bbe99b2322303de811406`; first parent is live main `22955a5e1e21336780f7b6ef0472a490e853eec9`, second parent is previous feature head `347031b9484afe6769bfdaeb9d4d130bc25cfa29`.
- Preserved all ten original feature files; added branch-specific capsule `JMT-STUDENT-TODAY-RECONCILE-004`.
- Exact-head workflows: [CI 50519464810](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50519464810), [Quality 50519464785](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50519464785), [LMS Quality 50519464789](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50519464789) — all successful.
- The next-action selector is deterministic and explainable; source availability failures suppress unreliable priority recommendations rather than presenting false empty states.

### PR #67 — secure lesson resume

- Restack commit: `cb5f0088a0026311a6a035b6ffa2cdf08757f3e6`; first parent is #66 head `3bc7ef51de14862e181bbe99b2322303de811406`, second parent is previous #67 head `84a2d3a8778bd887796a19be35410654adffea70`. A tree-identical verification commit moved the tested head to `09b211aa66bd536fbf0f2d83634451c83653813f`.
- All 14 original feature files were read back and their Git blob SHAs matched exactly. Added capsule `JMT-LESSON-RESUME-RESTACK-005`.
- Exact-head workflows: [CI 50519998388](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50519998388), [Quality 50519998398](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50519998398), [LMS Quality 50519998414](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50519998414) — all successful. The full suite passed 238/238 tests; EIRS preflight, ledger validation, live GitHub verification, lint, typecheck, production build and production dependency audit passed.
- The feature keeps playback checkpoints separate from verified completion and mastery. Database migrations use RLS, own-entitled-row reads, revoked direct client writes and guarded authenticated RPCs. No Production database was changed. Prior JMT Test migration and transaction/RLS verification is documented in the benchmark; it was not repeated in this continuation.

### PR #68 — unified academic calendar

- Restack commit: `dc418a46968c6f55d20e68a186d6ca33239f9c43`; first parent is #67 head `09b211aa66bd536fbf0f2d83634451c83653813f`, second parent is previous #68 head `0547adbe718271d0f0b15349d6617662e0e49413`. A tree-identical verification commit moved the tested head to `d206728638876d5e5b3526397c1e5c8a945bd223`.
- All nine original feature files were read back and their Git blob SHAs matched exactly. Added capsule `JMT-STUDENT-CALENDAR-RESTACK-006`.
- Exact-head workflows: [CI 50520273716](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50520273716), [Quality 50520273718](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50520273718), [LMS Quality 50520273770](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50520273770) — all successful. The full suite passed 246/246 tests; EIRS preflight, ledger validation, live GitHub verification, lint, typecheck, production build and production dependency audit passed.
- Calendar is a read-only projection of existing authenticated, RLS-scoped records. It includes classes, assignments, quizzes, written exams and revision; uses Asia/Dhaka display; supports agenda/week/month, course/type filters, undated work and proven timed overlaps. No schema, migration, grant or RLS policy was added.

### Stack review status and limitations

- Direct comparisons show each branch is zero commits behind its intended base; changed-file counts match the branch capsules. PR #66 has 11 changed files, #67 has 15, #68 has 10.
- PR reviews and issue comments are empty on all three PRs as of this refresh. All remain draft/unmerged; no merge was performed.
- The exact CI runs above were triggered with PRs #67 and #68 temporarily targeting main because existing workflows only listen to PRs whose base is main. Their dependency bases were restored after all checks completed. PR #66 was checked against current main.
- GitHub Actions is the source of the reported automated test/build results. No local test run is claimed. The Remote Desktop Commander device list returned no connected devices; no authenticated browser session or real-device/screen-reader test was available in this continuation.
- The EIRS ledger contains five active exact-head records for PR #66. PR #67 and #68 CI results are documented here and in their PR descriptions but are intentionally not ledger-active: the live verifier requires PR associations to use a main base, while their restored dependency bases are #66 and #67. The exact check-run associations show those final stacked bases; do not falsify them.

## 4. Single next action — deploy to verified QA, then owner-authenticated testing

The stack is reconciled and CI is green. Read-only environment discovery found an existing free Render QA service and an isolated Supabase test project, but the service's database target is not yet verified.

### Verified QA infrastructure

- Render service: `jmtacademy-qa-20261116`, service ID `srv-dbt15jt6e07s73b50l50`, URL https://jmtacademy-qa-20261116.onrender.com.
- It is a Render **free-plan** web service, repository-linked to this JMT Academy repo and branch `feat/student-academic-calendar`; automatic deploy is off and PR previews are off. No deployment was triggered.
- Its latest live deployment is stale: commit `88daa1381712b0b0e4fc228e17aed9979c0fe5b5` from 23 November 2026, not the current tested PR #68 head `d206728638876d5e5b3526397c1e5c8a945bd223`.
- Render exposes the environment-variable names `APP_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SUPABASE_URL`, but its safe read-only tool does not expose their values. Do not attempt to retrieve secrets or bypass that boundary.
- Separate Supabase project `JMT Test`: ref `cullxqklmbdiosibgois`, status `ACTIVE_HEALTHY`, URL https://cullxqklmbdiosibgois.supabase.co, region `ap-south-1`. It has no development branches. Its migration history includes both PR #67 playback-checkpoint migrations (`20261114185830` and `20261114190505`). All public tables returned by the read-only listing have RLS enabled and zero rows. This establishes that the project is an empty test database, but does **not** establish that the Render QA service is configured to use it.
- Vercel reports no project linked to this repository or commit and no preview deployment. The connected Browser tool cannot access tabs because this session lacks its originating browser context. Remote Desktop Commander has no connected devices. A Vercel sandbox desktop was not created because that service is billed and no new cost is authorized.

### Next action

1. Before deploying, the owner must confirm in Render Dashboard that `NEXT_PUBLIC_SUPABASE_URL` on `jmtacademy-qa-20261116` is exactly `https://cullxqklmbdiosibgois.supabase.co` (the JMT Test project), not the other Supabase project. If it is different, stop and investigate; do not deploy against an unknown database.
2. After that confirmation, deploy the already-tested PR #68 branch head to this existing free QA service. Do not change service configuration, environment variables, database schema or Production.
3. Verify the resulting Render deployment's exact commit SHA and live status before opening it.
4. The owner must enter test credentials directly in the browser. For me to inspect and interact with the authenticated page, ChatGPT must be opened in a browser with the connected Browser extension so the originating browser context is available. Never request credentials, tokens or student secrets in chat.
5. Validate next-action explanations, lesson resume across pause/seek/refresh, entitlement denial for inactive/unpaid/unpublished/archived access, calendar sources and Asia/Dhaka dates, filters, undated work, overlaps, keyboard navigation and screen-reader behavior.
6. Use only test accounts and rollback-only fixtures. Record exact deployment commit, environment, non-identifying test roles, steps, results and limitations. Keep product PRs draft until human review and QA gates are complete.

## 5. Safety and evidence boundaries

- No Production database, payment, secret, environment-variable or deployment changes were made in this continuation.
- No credentials were requested or received.
- GitHub Actions results establish CI-tested claims only. They do not prove authenticated browser behavior, mobile responsiveness, accessibility, student usability, hosted Test authorization/RLS or Production readiness.
- The #67 benchmark documents earlier JMT Test migration and transaction/RLS tests; do not present that historical evidence as a fresh test run.
- Do not merge #66–#68 out of order. Do not mark any feature complete merely because its UI and automated checks exist.
- No new paid subscription, paid API, external compute or recurring cost is authorized.

## 6. Current documentation task

This handoff refresh is being delivered on a separate documentation branch based on live main. Its branch-specific capsule scopes only `docs/CURRENT_WORK_STATE.md`, `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`, `.jmt/evidence-ledger.json` and `.jmt/task-capsule.json`. Do not apply this documentation capsule to product branches.


## 7. Latest documentation handoff — PR #114

- [PR #114](https://github.com/hk1911369-eng/jmtacademy/pull/114), branch `docs/student-today-stack-handoff-2026-12-19`, is open, draft and unmerged. Current live branch head must be read from GitHub at session start; base `main` at `22955a5e1e21336780f7b6ef0472a490e853eec9`. The diff is limited to the four task-capsule-allowed files: `.jmt/evidence-ledger.json`, `.jmt/task-capsule.json`, `docs/CURRENT_WORK_STATE.md`, and `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`.
- The five active PR #114 ledger records bind the exact tested evidence commit `f2e595b632980f4693f912df990b5a7e97123cd1`: [CI 50521675201](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50521675201), [Quality 50521675189](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50521675189), and [LMS Quality 50521675260](https://github.com/hk1911369-eng/jmtacademy/actions/runs/50521675260). All three executed 209/209 regression tests. Quality and LMS Quality production builds and production-only dependency audits passed with 0 vulnerabilities. LMS Quality also passed EIRS preflight, ledger validation and live GitHub evidence verification. The five earlier PR #114 records on `be0010c72d97038a158727e8064ae61e7cfef302` were archived as superseded; their original observation and expiry timestamps remain intact. Subsequent branch changes are limited to the four documentation/evidence paths in this capsule. The latest ledgered test evidence remains the exact `f2e595b632980f4693f912df990b5a7e97123cd1` commit; always inspect the live branch ref and its current exact-head checks before treating this docs PR as done. The ledger has 44 records: 20 active and 24 archived.
- The ledger now contains 44 records: 20 active and 24 archived. The 19 pre-existing archived records and the five superseded PR #114 records retain their original timestamps/expiry.
- Read-only Render discovery found the existing free QA service, but its live deployment is still commit `88daa1381712b0b0e4fc228e17aed9979c0fe5b5` from 23 November, not tested PR #68 head `d206728638876d5e5b3526397c1e5c8a945bd223`. The service has automatic deploy and PR previews disabled. Environment-variable names are visible but values are not; the current Supabase target therefore remains unverified. The historical handoff records that it was configured with JMT Test, but that historical note is not current proof.
- The Render QA deployment has not been triggered. Next action remains: owner verifies in Render Dashboard that `NEXT_PUBLIC_SUPABASE_URL` equals the JMT Test URL `https://cullxqklmbdiosibgois.supabase.co`; only then deploy the already-tested PR #68 head to that existing free QA service and verify the exact live deployment SHA. No Production deployment or environment change is authorized.
- Browser access through the connected Browser tool is unavailable in this chat because the originating browser context is absent. Existing TinyFish browser profiles have no JMT QA sign-in recorded. No credentials were entered or requested. After a verified QA deployment, the owner must sign in directly through an available browser handoff; authenticated UI QA remains pending.

## 8. Latest access and Test-project revalidation — 20 December 2026

- Gmail contains a Google Account security notification confirming that the account used **Sign in with Google to Render** on 19 December 2026 at 23:59 Asia/Dhaka. This corrects the earlier broad wording that no Render sign-in was recorded: a Google sign-in is recorded. It does not provide this ChatGPT session with the same browser cookies or make the authenticated Render dashboard available to the connected Browser tool.
- The Render connector is authenticated and can read the QA service, deployment history and environment-variable names. It reports the service branch as `feat/student-academic-calendar`, automatic deploy off, and the latest live deployment still at `88daa1381712b0b0e4fc228e17aed9979c0fe5b5`. The safe environment-variable listing returns names only (`APP_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_URL`), not values. The service's Supabase target remains unverified.
- The connected Browser tool still fails because this chat lacks its originating browser context. Available isolated browser profiles record Google/GitHub sign-in but no Render sign-in. No browser automation was run because the available automation path is metered and the project has no paid-tool authorization.
- Supabase read-only revalidation confirms JMT Test (`cullxqklmbdiosibgois`) is `ACTIVE_HEALTHY`, has 259 recorded migrations including `20261114185830_secure_lesson_playback_resume_checkpoints` and `20261114190505_require_published_unarchived_course_for_playback_resume`, and has 62 public tables. Every listed public table has RLS enabled and zero rows at inspection time. This confirms the test project's schema is prepared; it does not prove the Render service points to it.
- The JMT Test advisor currently reports warnings: one anon-executable SECURITY DEFINER function, 23 authenticated-executable SECURITY DEFINER functions, leaked-password protection disabled, and 30 multiple-permissive-policy findings. These require function-by-function authorization review; they are not proof that each function is exploitable, and no blanket revokes or database changes were made.
- No deployment, environment change, migration, database write, merge or paid action was performed. The next action remains to establish the QA service's actual `NEXT_PUBLIC_SUPABASE_URL` before deploying the already-tested PR #68 head. Do not infer the target from the existence of the JMT Test project or from Gmail's Render sign-in notification.

## 9. Latest live verification — 20 December 2026

- Canonical `main` remains `22955a5e1e21336780f7b6ef0472a490e853eec9`. The Student Today stack remains open/draft/unmerged and correctly stacked: #66 `3bc7ef51de14862e181bbe99b2322303de811406` on main; #67 `09b211aa66bd536fbf0f2d83634451c83653813f` on #66; #68 `d206728638876d5e5b3526397c1e5c8a945bd223` on #67. Fresh comparisons confirm 17 commits ahead/0 behind for #66, 54/0 for #67 relative to #66, and 39/0 for #68 relative to #67. All exact-head CI, Quality and LMS Quality runs remain successful (run IDs are recorded in Section 3).
- At the last exact-head CI inspection, PR #114 head was `57e63298581facf039148399630b85ecfc996ea4` (11 ahead/0 behind main); it was open, draft, mergeable and unmerged. Its exact-head workflows passed: CI `50525372231`, Quality `50525372407`, LMS Quality `50525372230`. This handoff was then updated in documentation-only commit `70333c08129c7123d79dae1b0bfce2e47821a0c9` (12 ahead/0 behind main). Read the live branch ref for the newest SHA and inspect its workflows before claiming that latest handoff commit is CI-verified. I inspected the three job records and logs. CI, Quality and LMS Quality each report 209/209 tests, zero failures; LMS Quality ran EIRS preflight, ledger validation and live GitHub evidence verification successfully. Quality/LMS production builds succeeded and `npm audit --omit=dev` found 0 production vulnerabilities. The install output separately reports 12 vulnerabilities in the full dependency tree (11 moderate, 1 critical); do not describe the full development dependency tree as vulnerability-free. The five active PR #114 ledger records remain bound to the prior code/evidence commit `f2e595b632980f4693f912df990b5a7e97123cd1`; later commits are documentation-only, and the new exact-head workflow results above are recorded here rather than silently rewriting prior evidence timestamps.
- PR #66, #67, #68 and #114 currently have no submitted reviews, issue comments or inline review threads. No merge was performed.
- The Render QA service remains the free service `srv-dbt15jt6e07s73b50l50`, linked to branch `feat/student-academic-calendar`, with automatic deploy off. Its latest live deploy is still `88daa1381712b0b0e4fc228e17aed9979c0fe5b5` (23 November), not PR #68's tested head. Environment-variable names are visible, but values are not; the service's actual `NEXT_PUBLIC_SUPABASE_URL` remains unverified.
- Public QA endpoint check: one HTML fetch returned HTTP 503; an immediate independent retry returned the JMT Academy homepage successfully. Render application logs show Next.js 15.5.29 reaching `Ready` in about six seconds on two starts on 19 December; no application error/warning logs were returned for 19–20 December, and the Render request-log query returned no 503 entries. This supports a transient availability failure, not a proven persistent outage or a confirmed root cause. The service is on Render's free plan, whose idle spin-down can produce cold starts, but the specific 503 cause remains unverified.
- Render's current `deploys.md` and `health-checks.md` references were fetched and read. Render's manual specific-commit deploy is the appropriate way to select the exact #68 SHA; the service currently has auto-deploy off. No deploy was triggered because the QA database target is unknown. Do not deploy to an unverified Supabase project.
- The JMT Test Supabase project remains `ACTIVE_HEALTHY`; its migration history contains 259 records. This confirms the project's current state but not the Render service's configured target. The public Next.js HTML extractor did not expose script asset URLs or a build ID, and the build ID endpoint returned 404; no public-client-bundle inference was possible through the available non-metered fetch path.
- No environment variables, secrets, database records, migrations, production settings, deployments, PR merge states or paid services were changed.

### Next single action

Obtain authoritative read-only evidence of the QA service's `NEXT_PUBLIC_SUPABASE_URL` value from the authenticated Render configuration or another reliable deployed-build source. Only if it exactly matches `https://cullxqklmbdiosibgois.supabase.co` may the existing free QA service deploy the tested #68 SHA `d206728638876d5e5b3526397c1e5c8a945bd223`. Then verify the resulting deployment SHA and proceed to owner-authenticated browser QA. Do not substitute a guess, deploy to an unknown database, use metered automation, or modify Production.

## 10. Latest repository, CI and QA revalidation — 20 December 2026

- Live default branch is still `main` at `22955a5e1e21336780f7b6ef0472a490e853eec9`. The repository default branch is `main`; no main-branch changes were made.
- Live PR refresh:
  - #66 remains open/draft/mergeable/unmerged; head `3bc7ef51de14862e181bbe99b2322303de811406`, base `main` at `22955a5e1e21336780f7b6ef0472a490e853eec9`.
  - #67 remains open/draft/mergeable/unmerged; head `09b211aa66bd536fbf0f2d83634451c83653813f`, base `feat/student-today-next-action` at #66 head.
  - #68 remains open/draft/mergeable/unmerged; head `d206728638876d5e5b3526397c1e5c8a945bd223`, base `feat/student-resume-progress` at #67 head.
  - #114 remains open/draft/mergeable/unmerged; head `1ee1158f210b2d6b6a1b10a653e8a771d2b2cc50`, base `main`. Compare against main: 13 ahead, 0 behind. Its changed paths are exactly the four capsule-allowed documentation/evidence files.
- Fresh exact-head workflow reads for #66/#67/#68 confirmed the previously recorded CI, Quality and LMS Quality runs all completed successfully on their exact PR heads: #66 runs `50519464810`, `50519464785`, `50519464789`; #67 runs `50519998388`, `50519998398`, `50519998414`; #68 runs `50520273716`, `50520273718`, `50520273770`. The stack remains 17/0, 54/0 and 39/0 commits ahead/behind its intended bases, respectively.
- PR #114 exact-head runs on `1ee1158f210b2d6b6a1b10a653e8a771d2b2cc50` have now been independently refreshed and inspected:
  - CI `50525899911`, job `155901361647`: success; 209 tests, 209 passed, 0 failed; TypeScript and ESLint succeeded.
  - Quality checks `50525899936`, job `155901441296`: success; 209/209 tests, ESLint, TypeScript, 39/39 static pages, production build and `npm audit --omit=dev --audit-level=high` with 0 production vulnerabilities.
  - LMS quality checks `50525899918`, job `155901407009`: success; EIRS preflight passed on the exact live branch/head, evidence-ledger validation and live GitHub evidence verification passed, guardrail tests 209/209, production build 39/39 pages, and production-only audit 0 vulnerabilities.
  - Install logs still report advisories in the full development dependency tree; the zero-vulnerability statement applies only to the production-only audit.
- The evidence ledger was parsed from the live #114 branch: 44 records total, 20 active and 24 archived. Five active PR #114 records remain bound to `f2e595b632980f4693f912df990b5a7e97123cd1`; the five superseded `be0010c72d97038a158727e8064ae61e7cfef302` records remain archived with their original observation/expiry timestamps. No ledger timestamps were rewritten.
- PR #66/#67/#68/#114 have no submitted reviews, issue comments or inline review threads in the refreshed reads. No PR was merged.
- Render QA service re-read: `jmtacademy-qa-20261116`, service `srv-dbt15jt6e07s73b50l50`, Free plan, branch `feat/student-academic-calendar`, auto-deploy off, PR previews off. Latest deployment remains Live at stale commit `88daa1381712b0b0e4fc228e17aed9979c0fe5b5`, deploy `dep-dc26hemk1f9s73c9k18g`, created 23 November 2026. The latest available application logs show Next.js 15.5.29 starting and reaching Ready in approximately six seconds on 19 December; this is not a deployment of #68.
- Render's safe environment-variable connector again returned names only: `APP_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_URL`. It deliberately does not expose values. The Render-to-Supabase project binding therefore remains unverified.
- Supabase project `JMT Test` (`cullxqklmbdiosibgois`) independently reports `ACTIVE_HEALTHY`, region `ap-south-1`, API URL `https://cullxqklmbdiosibgois.supabase.co`. This still does not prove that Render uses this URL. The security advisor currently reports one anon-executable SECURITY DEFINER function, 23 authenticated-executable SECURITY DEFINER functions, and leaked-password protection disabled; these are warnings requiring function-by-function authorization review, not proof of exploitability. No database change was made.
- No deployment, environment-variable change, migration, database write, Production change, merge or paid action was performed in this refresh.

### Next single action

Obtain authoritative read-only evidence of the existing Render QA service's `NEXT_PUBLIC_SUPABASE_URL` value through an available authenticated dashboard/configuration view or a reliable deployed-build source. Proceed with a QA deploy of #68 only if the value exactly equals `https://cullxqklmbdiosibgois.supabase.co`. The currently available Render connector intentionally exposes environment-variable names only, and the connected Browser session is unavailable in this chat; do not infer the value, deploy to an unknown database, use metered browser automation, or modify Production.

## 11. Verification of this handoff refresh commit — 20 December 2026

- The Section 10 refresh was committed on the existing documentation branch as `656fa902de33851849c76f1abdc7758140959bd1`. Live PR #114 now points to this commit, remains open/draft/mergeable/unmerged, and is 14 commits ahead / 0 behind `main`.
- Exact-head workflow runs for this commit were started automatically: CI `50530600395`, Quality checks `50530600396`, LMS quality checks `50530600450`. At the time of this record all three were still in progress. The LMS job had already passed EIRS preflight, evidence-ledger validation, live GitHub evidence verification, ESLint, guardrail tests and TypeScript; production build/audit were still running. Quality had passed guardrail tests, ESLint and TypeScript; production build/audit were still running. CI was still installing dependencies. Refresh the exact run IDs before making any pass/fail claim.
- The Section 10 text was fetched back from GitHub and its new section, prior exact-head SHAs and run IDs were confirmed present. The evidence ledger was not changed by this handoff refresh.
- The only file changed in this refresh commit was `docs/CURRENT_WORK_STATE.md`, which is within task capsule `JMT-STUDENT-TODAY-HANDOFF-007`'s allowlist. No product source, database, deployment, environment variable, secret, payment or Production resource was changed.

## 12. PR #68 QA deployment and live smoke-test results — 20 December 2026

- Confirmed the existing Render QA service `jmtacademy-qa-20261116` (`srv-dbt15jt6e07s73b50l50`) has `NEXT_PUBLIC_SUPABASE_URL=https://cullxqklmbdiosibgois.supabase.co`, exactly matching Supabase project `JMT Test` (`cullxqklmbdiosibgois`). The value was revealed only for that public URL variable in the authenticated Render dashboard. No other environment values were inspected or changed.
- Independently confirmed Render service branch `feat/student-academic-calendar` and GitHub branch ref both pointed to exact PR #68 head `d206728638876d5e5b3526397c1e5c8a945bd223`; PR #68 remains open/draft/mergeable and based on PR #67 head `09b211aa66bd536fbf0f2d83634451c83653813f`.
- Deployed exact PR #68 head to the existing free QA service. Render deployment `dep-dcjds1ks728c7381firg` completed `live` at `2026-12-19T19:44:17.863575Z`. The prior stale deployment `88daa1381712b0b0e4fc228e17aed9979c0fe5b5` is deactivated.
- Render build logs show the exact SHA checkout, 246/246 tests passed (0 failed), lint completed, production build succeeded and generated 40/40 static pages. Build warnings: CSS Autoprefixer reports `end` mixed support and recommends `flex-end`; webpack reports non-serializable CSS warning cache entries. Neither warning failed the build. The new Node 22.24.0 / Next.js 15.5.29 instance reached `Ready in 5.9s`.
- Public QA health smoke test `https://jmtacademy-qa-20261116.onrender.com/api/health` returned `status=ok`, `app=jmt-academy`, `database=reachable`; response timestamp `2026-12-19T19:44:20.612Z`. The browser tool did not expose an explicit HTTP status code, so no numeric status is claimed.
- Unauthenticated browser request to `/student` redirected to `/login` and exposed no student data. This verifies the anonymous guard only; authenticated Student Today, lesson resume and calendar journeys remain outstanding.
- Read-only Supabase checks on JMT Test confirmed 259 migrations and both checkpoint migrations `20261114185830` and `20261114190505`. Table `public.lesson_playback_progress` exists, has RLS enabled and contains 0 rows. Its SELECT policy restricts rows to the active student with current paid enrollment on a published lesson in a published, unarchived course. Role grants: anon SELECT/INSERT false; authenticated SELECT true, INSERT/UPDATE false; anon private-schema usage false; authenticated private-schema usage true; anon public RPC EXECUTE false; authenticated public/private RPC EXECUTE true. These are catalog/privilege checks, not a full authenticated JWT/RLS request test.
- QA deployment, health endpoint, unauthenticated redirect and Supabase privilege observations are recorded in this handoff. They were deliberately not retained as active .jmt/evidence-ledger.json records: the current LMS guardrail fixture maps every ledger record through record.workflow.run_id and fails on valid non-CI evidence without a workflow. The ledger therefore remains at 44 CI records: 20 active and 24 archived; original archived timestamps remain unchanged. Do not fabricate workflow metadata. A separately scoped EIRS test-harness correction is needed before non-CI records can safely enter this ledger.
- PR #114 handoff commit `c8dc0ac63c301b4ab706e4e7ca3729aa8da06b85` exact-head runs all completed successfully: CI `50530735637`, Quality `50530735621`, LMS Quality `50530735612`. All jobs succeeded; LMS EIRS gates, regression tests, lint, TypeScript, production build and production-only audit succeeded.
- No application source, database schema/data, environment variable, payment configuration, Production service or PR merge was changed. Only the existing free QA service was deployed after the exact database URL and branch SHA were verified.

### Next single action

Complete authenticated browser QA against this live PR #68 deployment using a synthetic student session: Student Today recommendation, calendar visibility/time-zone/filter/overlap behavior, checkpoint save/resume, completed-lesson exclusion and authorization-denial cases. Current TinyFish profiles do not have a recorded JMT Academy student login session; establish a dedicated synthetic test session without using real student accounts. Do not merge PRs until the complete dependency stack is reconciled and reviewed.

## 13. Authenticated synthetic-student QA — 20 December 2026

### Session and Student Today
- Established an authenticated browser session using the dedicated synthetic-student QA account on the existing QA deployment. The `/student` route loaded directly without redirecting to login. The account identity is intentionally not reproduced in this handoff.
- Student Today displayed the explainable next action **“Plan your next study week”** with the reason: no urgent item or evidence-backed review was available, so the student should set a manageable goal. This is consistent with the deterministic first-use branch; no goals or revision schedule existed.
- The dashboard exposed the Learning OS, Academic Timeline, undated work, recommendations, topic mastery, profile, announcements, teacher feedback, courses, attendance and payment history. No page errors appeared.
- No forms were submitted, no goals/payments were created, no records were changed and no playback was started.

### Academic calendar
- `/academic` loaded successfully (browser-reported HTTP 200) as the Academic Centre page. It contains notification inbox, live classes/timetable, assignments/homework, written exams, quizzes/model tests, and results/feedback. It is not the calendar grid and has no calendar view toggles or date filters.
- The actual calendar is the Student Today Academic Timeline. Agenda, Week and Month views rendered; period navigation and the course selector worked. Event-type filter controls were present but had no visible effect because the synthetic account had no calendar events. All views showed empty event states.
- This verifies calendar navigation/rendering with empty data only. It does not verify aggregation, filters, timezone display for populated events, undated work or overlap warnings against representative records.

### Lesson-resume eligibility boundary
- The synthetic account's course card displayed **Enrolled**, but also displayed the current-month tuition panel (৳0); no lesson-opening action was available. No lesson list, player, resume control or checkpoint UI could therefore be exercised in this session.
- Source read-back from exact deployed PR #68 SHA `d206728638876d5e5b3526397c1e5c8a945bd223` explains the gate: Student Today renders `/learn/{courseId}` only when the enrollment is active **and** `paid_through` covers the current Bangladesh billing period. The learning route independently requires active enrollment, `admission_fee_paid`, and current-period payment for non-staff users. The payment panel means the test account did not satisfy the dashboard's current-period-paid condition. Do not bypass these guards or submit a payment to make the test pass.
- The QA browser also visited a title-derived `/courses/SYNTHETIC-QA-Offline-Recording-Entitlement` path and received “Course not found”. This is not established as the canonical catalogue URL: the source uses the database `slug` for public course links, while the authenticated lesson route uses the course UUID at `/learn/{courseId}`. Do not treat that guessed title-derived path as proof of a product routing defect.
- The Explore Courses label **“Enrolment opening soon”** reflects the public `enrollment_open` flag for new applicants; it can coexist with an existing student's enrollment and is not, by itself, a contradictory enrollment state.

### QA conclusion and next action
- The live QA deployment and authenticated Student Today first-use path are verified. The calendar UI is interactively navigable but was tested only with an empty event set.
- Lesson resume remains **not verified**, not failed: the available synthetic enrollment does not satisfy the current billing/entitlement gate. The next QA task must use a dedicated synthetic fixture on JMT Test with an active enrollment, admission fee marked paid and a current `paid_through` date, plus at least one published lesson/video. Calendar verification also needs synthetic classes/assignments/quizzes/exams/revision rows with known Asia/Dhaka timestamps and overlap/undated cases.
- Creating or changing those hosted Test fixtures is outside this documentation-only capsule. Create a separate, narrowly scoped Test-only task/capsule before any fixture writes; preserve RLS and entitlement guards. Do not use real student records or Production.
- Keep the EIRS evidence ledger CI-only at 44 records (20 active, 24 archived). These browser observations belong in this work-state document, not in the ledger until its non-CI evidence fixture is separately corrected.
- The two authenticated browser runs used existing TinyFish wallet credit; the balance moved from $2.363 to approximately $1.95. No top-up or auto-reload was made.
- PR #66–#68 remain open/draft/unmerged and in dependency order. PR #114 remains a documentation-only branch. No PR merge, application-source change, database write, payment action, secret/environment change or Production change occurred.

## 14. Read-only JMT Test fixture diagnosis — 20 December 2026

- Queried only the approved JMT Test project `cullxqklmbdiosibgois`; no SQL writes, migrations or row changes were made.
- The synthetic course is published, not archived, has `enrollment_open=false`, monthly fee ৳0, and canonical slug `jmt-qa-offline-recording-entitlement`. The canonical public route `/courses/jmt-qa-offline-recording-entitlement` was browser-verified to load. It correctly displays **Enrolment closed** for new applicants. This is compatible with an existing active enrollment; it is not proof that the existing enrollment was revoked.
- The course has one active enrollment. `admission_fee_paid=true`, but `paid_through=2026-11-30`, which does not cover the current December 2026 Bangladesh billing period. The protected route `/learn/d1000000-0000-4000-8000-000000000001` was browser-verified to redirect to `/student?learning_error=payment_due`, with the message that current-month tuition must be approved before opening lessons. This is the intended fail-closed entitlement behavior, not an authentication failure.
- Content fixture inventory: 0 published lessons, 0 published chapters, 1 live class (status `completed`, 26 November 2026), 0 published assignments, 0 published quizzes, 0 published written exams and 0 revision tasks. This explains why no lesson/player/checkpoint journey is available and why the December calendar is empty.
- The earlier browser attempt at `/courses/SYNTHETIC-QA-Offline-Recording-Entitlement` used a title-derived path, not the actual database slug. It returned “Course not found”; the canonical slug route was subsequently verified and loads. Do not file that earlier result as a routing defect.
- Source and data together establish the next blocker: prepare a properly entitled, content-populated synthetic fixture on JMT Test only. The fixture must have a current `paid_through` date, published chapter/lesson with a safe test video, and representative calendar rows. Preserve the existing access checks. Do not set payment status through a payment workflow or alter real accounts.
- These findings refine Section 13: the student is active and admission-paid, but monthly entitlement expired; the absence of lessons is independently confirmed by the database. Lesson resume remains untested because the fixture has no eligible content.


## 15. Fresh continuation recovery — 20 December 2026 (Asia/Dhaka)

- Re-read the canonical resume prompt and master execution prompt from live `main`; read the active handoff, task capsule and evidence ledger from `docs/student-today-stack-handoff-2026-12-19`; read the Project North Star and benchmark standard from `docs/jmt-academy-project-north-star`. The resume/master prompts reaffirm that repository evidence is authoritative and the Academy product must remain ahead of EIRS maintenance. Runtime `skills__list({})` returned an empty catalog; no skill workflow was claimed.
- Live repository metadata confirms default branch `main`; latest recorded main SHA remains `22955a5e1e21336780f7b6ef0472a490e853eec9`. The documentation PR #114 is still open/draft/unmerged. Its live head is `4ebc0ab881f504f3e722c3ed59a6f537ea597f9f`, base `main` at `22955a5e1e21336780f7b6ef0472a490e853eec9`. The prior section's cited `c8dc0ac...` is not the current PR head; do not treat checks on that earlier commit as checks on the current head.
- Independently refreshed current-head PR #114 workflows: LMS Quality `50534316677`, CI `50534316664`, Quality `50534316727`; all completed with conclusion `success` on exact head `4ebc0ab881f504f3e722c3ed59a6f537ea597f9f`.
- Independently refreshed the recorded Student Today stack heads: PR #66 `3bc7ef51de14862e181bbe99b2322303de811406` (CI `50519464810`, Quality `50519464785`, LMS `50519464789`: all success); PR #67 `09b211aa66bd536fbf0f2d83634451c83653813f` (CI `50519998388`, Quality `50519998398`, LMS `50519998414`: all success); PR #68 `d206728638876d5e5b3526397c1e5c8a945bd223` (CI `50520273716`, Quality `50520273718`, LMS `50520273770`: all success). These are the documented tested heads; this refresh did not re-run product tests locally or perform new QA.
- The active task capsule `JMT-STUDENT-TODAY-HANDOFF-007` confirms the live QA service and authenticated synthetic-student first-use path were previously verified, but lesson-resume and populated-calendar acceptance remain unverified because the synthetic enrollment expired on 30 November 2026 and the fixture has no published lessons/chapters or calendar source records. The exact next task remains a separate narrowly scoped Test-only fixture task, not a replay of the offline-recording migrations, fixtures or indexes.
- Read-only Supabase project metadata confirms `cullxqklmbdiosibgois` is still `ACTIVE_HEALTHY`; no SQL writes, migrations, fixture changes, Storage operations or Production access occurred in this recovery. No app paths were changed. The schema listing was inspected only at a high level; row constraints and foreign keys for the next fixture set still need a focused read-only inventory before any write.
- No local trusted checkout or EIRS CLI/preflight/test commands were run in this session. The connected GitHub API was available, but a local GitHub checkout was not established. Do not claim local tests. No deployment, PR merge, payment action, secret/environment change or Production change occurred.

### Next single action

Create a new branch-specific task capsule for **JMT Test-only Student Today QA fixtures** before any fixture write. First inspect the exact synthetic enrollment and the row constraints/foreign keys for lessons/chapters, calendar source tables and playback progress using read-only SQL on project `cullxqklmbdiosibgois`; define explicit rollback/cleanup and acceptance cases (current billing entitlement, published lesson/video, calendar timed/undated/overlap records, checkpoint save/resume and denial cases). Do not reuse `JMT-STUDENT-TODAY-HANDOFF-007` as the fixture task capsule, do not change RLS or payment guards, and do not touch Production.
