# JMT Student Today — Product and Acceptance Specification v1

**Status:** Owner-approved scope; proposed product specification, not implementation approval  
**Decision basis:** Owner's 7 December 2026 acceptance of the recommended scope split for PR #81 Sections 14.5–14.6  
**Primary product:** JMT Learning Experience OS  
**Implementation status:** Existing draft PR stack only; this document does not authorize merges, deployments, Production changes or migrations.

## 1. Product intent

Student Today is the student's academic command centre: a calm, trustworthy starting point that answers four questions quickly:

1. What is the most useful next learning action?
2. Why is that the next action?
3. What academic commitments are approaching or overdue?
4. Where can I safely continue the lesson or recovery plan I was already doing?

It is not a generic task list, a full catalogue/search product, an AI tutor, or a gamified engagement feed. It should reduce uncertainty and help the student make progress without hiding academic obligations or manufacturing certainty from missing data.

**Primary outcome:** A student can identify and launch a justified next action, understand relevant upcoming commitments, and resume prior lesson activity without losing acknowledged progress.

**Quality principle:** Be useful when data is complete and honest when it is incomplete. A failed or unavailable source must never be presented as an empty list, zero progress, completed work, or a confident recommendation.

## 2. Owner-approved scope boundary

The owner accepted the recommended split recorded in the project handoff.

### In Student Today v1

- One explainable next learning action.
- A unified academic calendar/agenda using structured, authorised academic events.
- Safe catch-up planning that never silently changes teacher-set deadlines.
- Reliable lesson continuation and truthful playback/completion states.
- Accessibility, Bengali/English support, mobile/device coverage and resilient behaviour as release-quality requirements.

### Separate specifications and gates

- **Cohort-aware global search:** separate catalogue/search product specification. Student Today may link to existing course/catalogue entry points but does not own global search ranking or its 95% top-five target.
- **Mastery/proficiency semantics:** separate academic evidence model, reviewed by subject teachers. Student Today may display verified source metrics with definitions; it must not invent mastery.
- **Entitlement validity:** separate cross-platform security gate, including PR #73. Student Today consumes server-authorised access outcomes; it does not redefine or bypass access policy.
- **Contextual AI assistance:** separate AI Teacher product. No AI-generated tutoring or prediction is required for Student Today v1.
- **Offline resilience:** cross-cutting capability requirements are specified here, but implementation and verification must be defined per feature (metadata, checkpoint writes, media access and downloads).

## 3. Users and critical contexts

### Primary user
An enrolled student using a phone, often on a constrained or intermittent network, studying one or more subjects and courses.

### Relevant contexts
- First use with little or no activity history.
- Returning student with an active lesson checkpoint.
- Student with several competing assignments, exams and live sessions.
- Student who has overdue teacher-assigned work.
- Student whose data sources partially fail or are temporarily unavailable.
- Student with offline academy attendance, where physical-class and missed-class recording entitlements must be represented accurately.
- Student using Bengali, English or mixed-language course content.

Do not assume every student has the same timetable, delivery mode, subjects, connectivity or entitlement.

## 4. Core experience and interaction model

### 4.1 Next learning action

Show exactly one primary recommended action at a time. It must include, when the underlying source provides them:

- A clear action verb and task/lesson title.
- Subject and course/batch context.
- Deadline or scheduled time, with timezone-aware display.
- Estimated duration only when a defensible estimate exists.
- A short, human-readable reason explaining why this action is prioritised.
- A source/evidence reference that can be inspected or traced internally.
- A direct launch/continue action.

The explanation must describe the actual priority rule, not generic encouragement. Examples of valid reasons include an imminent teacher-set deadline, a scheduled live class, an unfinished required lesson, or a deliberately scheduled revision task.

Do not invent a deadline, duration, course, teacher instruction or progress value. Do not recommend an action whose required priority source failed. If the source is unavailable, show a clear unavailable state and provide safe navigation to the relevant academic area without pretending the recommendation is verified.

Priority ordering must be deterministic. When semantic priority and due-time comparisons tie, use a locale-independent stable identifier tie-break. Do not let device locale or input array order change the selected action.

### 4.2 Academic agenda and calendar

Provide a coherent agenda view of structured academic commitments that the current account is authorised to see. Support the existing agenda/week/month navigation and useful filters where already implemented.

Potential event categories:
- Live classes and other structured teaching sessions.
- Published assignments, quizzes and written exams.
- Revision tasks and student-created study blocks, when their data source exists.
- Physical/offline academy classes only when represented by an explicit structured timetable record with cohort/batch/roster context.

Every event must carry enough provenance to explain what it is, its source, applicable course/cohort, timing and access context. Use Asia/Dhaka for the current Bangladesh-facing product experience while retaining timezone-aware timestamps in storage and conversions.

Rules:
- Do not parse free-text `schedule_text` into assumed events.
- Do not fabricate recurring physical classes.
- Do not infer that an event is cancelled, completed or accessible from a missing source.
- Detect true timed overlap using start/end intervals; same-day events are not automatically conflicts.
- Keep undated academic work visible in an appropriately labelled section rather than assigning a fabricated date.
- Preserve teacher-set deadlines as authoritative.
- If a source fails, distinguish “could not load” from “no events”.

**Known dependency:** current academic-calendar work aggregates persisted live classes and published academic work but does not yet provide a structured recurring physical/offline timetable source. Until such a source exists, the calendar must not claim to show a complete offline timetable.

### 4.3 Safe catch-up planning

The product may help students organise their own revision and study blocks around academic obligations.

- Teacher-set assignment/exam deadlines remain immutable to the student.
- An overdue item remains visible until completed or explicitly removed by authorised staff.
- Students may reschedule their own personal study/revision blocks.
- Show the original teacher deadline separately from any revised personal plan.
- Never silently downgrade, hide or move a teacher-set obligation to make the dashboard look clear.
- Preserve auditability for any authorised staff change to academic deadlines.

If a safe plan cannot be produced because required schedule or task data is unavailable, explain the limitation instead of generating a misleading plan.

### 4.4 Lesson continuation

Playback position, lesson completion, assessment performance and mastery are separate concepts.

- Restore the last acknowledged playback position for the correct student and lesson.
- Do not mark a lesson complete merely because a checkpoint exists or the video reached a particular position.
- Do not infer mastery from attendance, watch time or completion.
- A failed checkpoint/completion read must produce an honest unavailable state.
- Failed writes must be retryable and idempotent; duplicate requests must not corrupt progress.
- Completion cleanup must not erase the evidence needed to distinguish a completed lesson from a lost checkpoint.
- Access to lesson media must still be authorised server-side for the current student and entitlement.

### 4.5 First-use and partial-data states

Design first-use states for a student who has no eligible task, no checkpoint, or no upcoming event. These are different from source failures.

Required distinctions:
- Verified empty state.
- Not yet configured / no source record exists.
- Loading state.
- Temporarily unavailable / request failed.
- Access denied / not entitled.
- Stale cached information, where offline mode is supported.

Never convert a failed read into an empty array or a numeric zero. Never expose another student's data as fallback content.

## 5. Information architecture and responsive behaviour

Student Today should be a single coherent entry point, not a dense analytics dashboard.

Suggested hierarchy:
1. Primary next-action card.
2. Today/next-up agenda with clear time and course context.
3. Continue learning / recent lesson context when a valid checkpoint exists.
4. Overdue and catch-up items, without hiding original deadlines.
5. Clearly labelled links to deeper course, assessment and resource areas.

This is a hierarchy, not permission to duplicate the same task in multiple competing cards. If an item appears in more than one section, its state and title must remain consistent.

Mobile is the primary acceptance target. At 390 CSS px wide, the primary action, reason, subject/context and launch control must remain readable without horizontal scrolling. Larger layouts may use additional columns, but must preserve the same priority and information hierarchy. Do not use hover as the only way to reveal essential information.

## 6. Accessibility, language and device requirements

Release-quality requirements:
- Target WCAG 2.2 AA for implemented Student Today surfaces.
- Full keyboard operation, visible focus, logical focus order and semantic headings/landmarks.
- Screen-reader labels for action controls, filters, calendar navigation and status changes.
- Do not communicate priority, deadline state or access state by colour alone.
- Respect reduced-motion preferences.
- Maintain readable contrast and touch targets suitable for mobile use.
- Bengali and English content must render correctly, including mixed-script titles and numerals; avoid locale-dependent sorting for deterministic IDs.
- Dates and times must be unambiguous and use the user's configured/product timezone consistently.
- Verify on a real Android viewport/device in addition to desktop browser testing. Pixel-level visual QA is not satisfied by DOM inspection alone.

## 7. Data integrity, authorization and privacy

The browser is not an authority for student identity, cohort, batch, roster, class, payment status, recording entitlement or content access.

- Derive the authenticated identity on the server.
- Apply RLS and server-side authorization to every source query and action.
- Verify cohort, batch, enrollment, roster and entitlement before exposing restricted class or recording data.
- For free missed-class recordings, require approved offline-student roll number and the relevant identity/cohort/batch/class/entitlement-period binding.
- Do not rely on client-side visibility, hidden buttons or client-supplied student IDs.
- Never use Production secrets or real student records in synthetic Test verification.
- Do not reveal payment proof, guardian details or other sensitive profile information on the Student Today surface unless a clearly justified, authorised use case exists.

The product may display a source's access outcome, but must not create a weaker parallel entitlement decision.

## 8. Offline and unreliable-network behaviour

Offline support is capability-specific, not a blanket promise.

- After a successful sync, eligible cached calendar/task metadata and saved notes may remain readable offline if the implementation explicitly supports them.
- Playback/download access remains entitlement-bound and follows the relevant expiry and revocation rules.
- Checkpoint and task writes must be idempotent.
- A 30-second offline interruption followed by reconnect must not lose or duplicate acknowledged writes.
- Conflicts must be surfaced or resolved by an explicit deterministic policy; never silently overwrite newer server state.
- Show when displayed information is cached/stale and when a write is still pending.
- Never imply that an offline cache grants new media access or extends an entitlement.
- Test constrained conditions (400 kbps, 400 ms RTT, 5% packet loss) and airplane mode.

## 9. Measurable acceptance criteria

These are proposed release gates. They are not claims of current performance. Record protocol, sample, build and observed results before declaring a gate passed.

| Area | Acceptance gate | Required evidence |
|---|---|---|
| Next-action comprehension | At least 9/10 representative pilot students identify the recommended action and explain why it is next within 5 seconds | Moderated task protocol; stratify first-use, returning, overdue and sparse-data states |
| Next-action launch | Primary action launches the intended destination in one tap, with no ambiguous competing primary CTA | Automated navigation test plus observed student task |
| Determinism | Same semantic inputs always produce the same action regardless of input order or device locale | Unit/property regression tests including reversed arrays and locale variants |
| Calendar integrity | All displayed events have valid structured provenance and correct authorised scope; no invented recurring events | Source-to-render fixture audit and role-based tests |
| Calendar conflicts | True overlapping intervals are detected; same-day non-overlapping events are not flagged | Boundary tests for adjacency, overlap, timezone conversion and daylight/time-offset cases |
| Deadline integrity | Student cannot change teacher-set deadlines; overdue work remains visible until an authorised state change | Server-action and RLS negative tests; audit-history verification |
| Lesson resume | At least 29/30 scripted pause/seek/reload/app-switch/network-interruption cases restore within ±5 seconds | Reproducible browser/device script and persisted checkpoint inspection |
| Critical progress safety | Zero acknowledged-progress loss and zero false completion in critical interruption cases | Fault-injection tests; inspect server state after reconnect |
| Partial-data truthfulness | Failed sources never render as empty/zero/completed or as a confident recommendation | Injected failure tests for each required source |
| Authorization | All unauthorized access cases deny; no unauthorized reads across the full enumerated negative matrix | Anonymous, wrong-student, wrong-batch, online-only, unapproved, revoked and expired-entitlement tests |
| Offline integrity | No acknowledged write lost or duplicated after 30-second interruption/reconnect | Idempotency/reconnect tests at stated constrained network profile and airplane mode |
| Mobile usability | No horizontal page overflow at 390 CSS px; primary action and critical context remain visible and operable | Real viewport screenshots plus interaction audit |
| Accessibility | WCAG 2.2 AA target; keyboard and screen-reader journeys complete without blocking defects | Automated accessibility scan plus manual keyboard and screen-reader review |
| Language | Bengali, English and mixed-script titles remain legible and correctly ordered; semantic priority remains locale-independent | Representative content fixtures and locale regression suite |

The 9/10 pilot threshold is a usability smoke gate, not a statistically powered claim. The 29/30 resume threshold is a regression target, not permission to lose acknowledged progress in the remaining case. The authorization gate requires complete negative-path coverage; a fixed count of 30 cases alone is not proof of complete security.

## 10. Required test matrix

At minimum, cover:
- First-use, returning, overdue, sparse-data and fully populated accounts.
- Student with one course and multiple subjects/courses.
- Student with multiple overlapping and adjacent scheduled events.
- Student in a physical/offline batch versus online-only student.
- Eligible, unapproved, revoked and expired recording entitlements.
- Empty source versus failed source versus permission-denied source.
- Checkpoint absent, stale, delayed, duplicate, failed-write and completion states.
- Bengali-only, English-only and mixed-language content.
- Narrow Android viewport, keyboard-only and screen-reader flows.
- Online, slow network, offline interruption and reconnect.

Use synthetic, non-real fixtures in Test. Production verification is a separate activity and is not implied by passing automated tests.

## 11. Existing implementation alignment

This specification is designed to guide, not duplicate, the current draft implementation stack:

- PR #66 — next-action card and recommendation logic.
- PR #67 — lesson playback checkpoints and resume behaviour.
- PR #68 — unified academic calendar.
- PR #84 — fail-closed source availability handling.
- PR #100 — deterministic stable-ID tie-breaking.
- PR #97 — student account/enrollment/payment-data fail-closed handling.
- PR #99 — lesson-resource preview/download request recovery.
- PR #65 — public multi-subject identity and eligibility-copy corrections.

These PRs remain draft/unmerged unless their live GitHub state changes. Their existence and passing CI do not establish product acceptance, authenticated user QA, accessibility conformance or Production readiness.

## 12. Explicit exclusions for v1

- Global cohort-aware search ranking and catalogue discovery.
- AI Teacher chat, contextual tutoring or AI-generated study advice.
- Exam Question Predictor functionality.
- Universal mastery/proficiency scoring or an invented progress percentage.
- Automatically inferred physical/offline timetable events from free text.
- Client-side entitlement enforcement or any relaxation of existing access rules.
- Gamification designed to maximise time-on-platform rather than learning outcomes.
- Production rollout, payment activation or database changes authorised solely by this specification.

## 13. Evidence and unresolved dependencies

Primary project evidence:
- PR #81, `docs/JMT_MARKET_INTELLIGENCE_BENCHMARK_AUDIT_2026-12-01.md`, especially Sections 14.5–14.6.
- PR #66–#68, #84 and #100 implementation/test diffs.
- `docs/JMT_BEST_IN_CLASS_FEATURE_BENCHMARK_STANDARD_2026-11-14.md`.

Known evidence gaps remain:
- No authorised private competitor demo was used to verify private dashboard/playback workflows.
- No JMT student usability pilot has yet validated the proposed comprehension threshold.
- No screenshot-based 390 px mobile visual audit has been completed.
- No current authenticated browser journey, full manual screen-reader test or Production verification is established by this document.
- Structured recurring physical/offline timetable data is a separate dependency.
- PR #73 hosted Storage lifecycle verification remains blocked by the absence of an owner-authorised Test Auth session/protected JWT E2E route and connector limitations.

## 14. Next engineering sequence

1. Reconcile the current Student Today draft stack against this specification; identify mismatches and missing acceptance tests without changing scope.
2. Add or refine automated tests for the highest-risk gaps first: source failure versus empty, teacher-deadline immutability, event overlap/timezone boundaries, checkpoint acknowledgement/idempotency and authorization denials.
3. Prepare an owner-controlled authenticated Test browser/device QA path using synthetic accounts and data. Do not invent credentials or bypass Auth/RLS.
4. Complete real Android 390 px visual, keyboard and screen-reader review.
5. Keep feature PRs draft until evidence is complete. No merge or Production deployment is authorised by this spec.

**Immediate next task:** perform a code-to-spec gap audit of PRs #66–#68/#84/#100, starting with the current combined Student Today source and its tests; produce a small, prioritised test-gap list before implementation changes.
