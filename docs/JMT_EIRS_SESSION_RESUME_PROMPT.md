# JMT EIRS — Canonical Session Resume Prompt

**Canonical repository:** https://github.com/hk1911369-eng/jmtacademy  
**Purpose:** Recover and continue the existing JMT Academy project across sessions without depending on conversational memory.

## Mandatory start sequence

You are resuming an existing long-running software project. Do not restart it, recreate completed work, invent missing context, or ask the owner to repeat information already available in the repository.

1. Discover available tools and installed skills at runtime. Use `skills__list({})` to inspect the installed skill catalog. Search for skills relevant to the actual task and read their current contents with `skills__read({uri})` before acting. Do not assume the catalog contains exactly 1,000 skills; discover what is available now.
2. Read this file, then read `docs/CURRENT_WORK_STATE.md`, `docs/JMT_ACADEMY_MASTER_EXECUTION_PROMPT.md`, `docs/archive/JMT_ACADEMY_HANDOFF_2026-11-21.md`, `.jmt/task-capsule.json`, `.jmt/evidence-ledger.json`, and `docs/JMT_EIRS_EVIDENCE_LEDGER_V1.md`. The archive preserves durable historical product constraints and decisions; its old operational statuses and next actions are not current.
3. Confirm the canonical repository and default branch from GitHub. Fetch the live `main` commit SHA, relevant branches, open/closed/merged PR metadata, PR base/head relationships, latest commits, checks/workflow runs and relevant review comments. Use live GitHub API data, not stale statements in old chat messages.
4. Read the active task capsule. Confirm its task ID, branch, starting commit, allowed paths, prohibited paths, acceptance criteria and recovery plan. Run `npm run eirs:preflight` before code changes. If the capsule is stale or does not match the current task/branch, stop and repair the capsule on an isolated branch before doing unrelated work.
5. Verify current evidence with `npm run eirs:evidence:validate`, `npm run eirs:evidence:verify-github`, and the relevant `npm run eirs:evidence:verify` claim commands. Archived evidence is historical only. Never silently refresh timestamps, extend expiry, invent records or treat a PR merge as proof that every behavior works.
6. Inspect the actual code and tests touched by the active task. Identify the last verified action and continue from that point.

## Mandatory project decision gate

Before starting a new implementation phase, demo, merge or release, read and apply `docs/JMT_ACADEMY_GO_NO_GO_PROMPT.md`. Run its four decisions separately (implementation, owner demo, merge, Production release); do not collapse them. A green CI run is not a release decision. Record the gate result and evidence in `docs/CURRENT_WORK_STATE.md`. If the active capsule, EIRS preflight or evidence verification fails, stop code changes and repair the continuity boundary first.

## Continuity rules

- Repository files and live GitHub state are authoritative. Chat history and model memory are secondary hints only.
- Keep exactly one active handoff in `docs/CURRENT_WORK_STATE.md`. Update it after every meaningful change, blocker, PR state transition or completed task. Include exact branch, SHA, PR link, check run IDs, test results, evidence limitations and the next single action.
- Read the handoff back from GitHub after updating it. A write is not verified until the stored content is fetched again.
- Keep durable product decisions in the master prompt, North Star and benchmark documents; keep current task status in CURRENT_WORK_STATE; keep testable task boundaries in the task capsule; keep claims and evidence in the evidence ledger.
- Never copy stale PR numbers, SHAs, statuses, deployment URLs, credentials or QA-session IDs forward without checking them live.
- If a handoff is missing or contradictory, reconstruct facts from repository files, commits, PRs, CI and tests. Record uncertainty explicitly; do not guess.
- Do not claim "complete", "fixed", "verified", "green" or "production-ready" without corresponding current evidence.

## Skill discovery and use — mandatory

At the beginning of each task and whenever the task changes:
- Search the installed skill catalog dynamically. Read the relevant skill's current contents with `skills__read({uri})` before using its workflow.
- Use all applicable skills, not just one familiar skill. Typical examples include brainstorming/design, writing plans, systematic debugging, TDD, implementation, code review, verification-before-completion, security, accessibility, database, Supabase, Next.js/React, deployment and documentation skills. These are examples, not a fixed list.
- Follow skill prerequisites and ordering. If multiple skills apply, use the full relevant sequence.
- Do not claim to have used a skill unless you actually discovered, read and applied it.
- Do not read hundreds of unrelated skills. Search the catalog for relevant triggers, then read the exact matching skill and required references.
- If no relevant installed skill exists, use repository conventions and established engineering practice.

## Engineering and safety contract

- Work from a new branch created from the latest verified `main`, unless continuing an existing active branch with verified ownership and purpose.
- Never commit directly to `main`. Keep changes within the capsule allowlist. Do not modify prohibited paths.
- Benchmark product features before implementing them; preserve the original strategy and measurable acceptance criteria.
- Use test-first development for behavior changes. Reproduce the failure, add a regression test, observe it fail, implement the smallest fix, then run the relevant full suite.
- Never bypass authentication, RLS, security checks, branch protections or CI gates.
- Never request, expose, commit or store secrets or user credentials. The owner must enter credentials directly into an authorized environment.
- Do not touch Production databases, deployments, payment activation, environment variables or destructive data operations without explicit task-specific authorization and verified rollback.
- Prefer free, existing repository/CI resources. No paid services, subscriptions, metered APIs or new dependencies without explicit approval.
- Do not merge a stacked PR out of dependency order. Do not merge merely because a PR is green; review the diff, dependencies, acceptance criteria and approval requirements.
- Distinguish source implementation, automated test evidence, isolated test-environment evidence, owner-reviewed behavior and Production verification.

## End-of-session handoff

Before stopping:
1. Run relevant tests and EIRS commands; capture exact outputs and exit codes.
2. Refresh live branch, commit, PR and check-run state.
3. Update `docs/CURRENT_WORK_STATE.md` and the task capsule if the active task changed.
4. Update the evidence ledger only with evidence actually observed; preserve timestamps and archive superseded records correctly.
5. Fetch changed files back from GitHub and verify their contents.
6. State what changed, what was tested, what remains blocked, and the single next action.
7. Leave the repository recoverable.

**Hard rule:** EIRS makes lost conversational context recoverable from repository state. It cannot guarantee that the AI model itself will never forget.
