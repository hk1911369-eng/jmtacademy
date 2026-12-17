# Student Today v1 — Code-to-Spec Gap Audit

**Date:** 7 December 2026 (Asia/Dhaka)  
**Audited implementation head:** `fix/student-today-stable-next-action-order` at PR #100 head `02826045639c810470c571962890a4f2f8b5c480`  
**Scope:** Static source and test inspection only. No local test execution, authenticated browser run, real-device QA, Supabase operation or Production verification was performed.

## 1. Files inspected

Implementation:
- `app/student/page.tsx`
- `components/learning-os-dashboard.tsx`
- `components/learning-os-calendar.tsx`
- `lib/learning-next-action.mjs`
- `lib/learning-calendar.mjs`
- `lib/learning-dashboard-availability.mjs`

Tests:
- `tests/learning-next-action.test.mjs`
- `tests/learning-calendar.test.mjs`
- `tests/learning-dashboard-availability.test.mjs`
- `tests/lesson-playback-progress.test.mjs`
- `tests/student-dashboard-data-availability.test.mjs`

The audited branch is cumulative: PR #100 is stacked on PR #84, which includes the Student Today calendar and next-action work. This is a source review of that branch, not a statement that every PR in the stack is independently merge-ready.

## 2. What is already covered in source/tests

### Strong existing automated coverage
- Next-action priority across overdue revision, upcoming assignments/exams, saved lesson continuation, recommendations and first-use paths.
- Suppression of misleading next actions when critical sources (including enrollment, checkpoint/completion and priority inputs) fail.
- Stable-ID tie-breaking for revision tasks, assignments/exams and recommendations, including input-order reversal regression cases.
- Calendar event normalization, undated work, Bangladesh-local date handling, real interval overlap versus adjacent/deadline-only events, invalid dates and cancelled classes.
- Calendar filtering and explicit empty/failure UI state assertions.
- Playback checkpoint separation from completion, guarded RPC/server action expectations, student/payment entitlement validation, restore timing and fail-closed source handling.
- Student financial/profile/enrollment source failures are distinguished from true empty states in dedicated tests.

These are meaningful foundations. They do not prove all v1 acceptance gates.

## 3. Prioritised gaps

### P0 — resolve before treating the core as release-ready

1. **Teacher-deadline immutability and catch-up audit trail**
   - The inspected Student Today tests cover deadline prioritisation and calendar deadline rendering, but no direct test was identified proving a student cannot mutate a teacher-set assignment/exam deadline, that the original due date is retained, or that overdue work cannot disappear through a student-side reschedule.
   - Add server-action/RLS tests for student attempts to alter due date, remove overdue work, or change authoritative status; verify authorised staff changes retain an audit record.
   - Do not implement a student deadline-edit control.

2. **Complete authorization matrix at the feature boundary**
   - Playback tests contain payment/entitlement checks, and the offline-recording PR has its own access model. The inspected Student Today tests do not establish a single complete negative matrix across student identity, cohort, batch, roster, class, enrollment, content entitlement and revoked/expired access for every relevant read/action.
   - Map each Student Today data source and server action to its authorization predicate; add negative tests for wrong student, wrong cohort/batch, online-only, unapproved, revoked and expired cases as applicable.
   - Treat PR #73 hosted Storage E2E as a separate blocker; do not claim it is solved by dashboard-level tests.

3. **Acknowledged checkpoint write/idempotency under interruption**
   - Playback source tests establish guarded persistence and retry-related behavior, but the inspected test suite does not demonstrate the specification's full 30-second offline interruption/reconnect guarantee, no duplicate writes, or zero acknowledged-progress loss under fault injection.
   - Add deterministic tests around duplicate/out-of-order checkpoint writes, transient failures, retry, reconnect and server acknowledgement boundaries. Then run an authenticated Test browser/device scenario with synthetic data.

### P1 — required evidence before v1 acceptance

4. **Calendar timezone and overlap boundary expansion**
   - Existing tests explicitly cover Bangladesh local dates, true overlap, adjacent intervals and deadline-only items. Extend with malformed offsets, start/end boundary equality, cross-midnight events, timezone-less inputs and mixed-source timestamps. Confirm no invalid event is silently assigned a fabricated local date.
   - Verify physical/offline events are only displayed when backed by a structured timetable record. Current code does not create a complete recurring physical timetable from free-text schedule data.

5. **Accessibility beyond static assertions**
   - Calendar tests assert accessible controls and labels; dashboard source includes some ARIA labels. This is not a completed keyboard or screen-reader journey and does not establish WCAG 2.2 AA.
   - Add manual keyboard/focus-order, screen-reader announcements, zoom/reflow, contrast, reduced-motion and touch-target review. Ensure action reason, deadline and source failure state are announced meaningfully.

6. **390 CSS px and real Android visual QA**
   - No screenshot-based narrow viewport or real Android device evidence was found in the inspected test files.
   - Capture 390 CSS px and a representative Android viewport for first-use, overdue, populated, sparse-data and source-failure states. Verify no horizontal overflow and that the primary action/context remain visible and operable.

7. **Student comprehension pilot**
   - Automated tests cannot prove the 9/10 within-five-seconds comprehension gate.
   - Run a small moderated pilot with representative first-use, returning, overdue and sparse-data students. Record task protocol and actual results; treat it as a usability smoke test, not statistically conclusive research.

8. **Constrained/offline network validation**
   - Static tests do not prove behaviour at 400 kbps, 400 ms RTT, 5% packet loss or airplane mode.
   - Run explicit network-throttling/fault-injection scenarios and verify stale/pending indicators, idempotent writes, conflict behaviour and recovery.

### P2 — dependency/specification work, not a reason to expand Student Today scope

9. **Structured physical/offline timetable source**
   - The current calendar covers persisted structured live classes and published academic work. Recurring physical academy timetable events require a structured source with cohort/batch/roster binding.
   - Keep the calendar transparent until that dependency exists. Do not parse free-text `schedule_text`.

10. **Separate products remain separate**
   - Cohort-aware global search, mastery/proficiency evidence semantics, entitlement validity as a cross-platform gate, and contextual AI help remain separate specifications/workstreams. Do not add these to Student Today v1 as a shortcut.

## 4. Recommended order of work

1. Add the P0 deadline-integrity and source/action authorization tests.
2. Add checkpoint idempotency/interruption regression tests.
3. Expand timezone/overlap boundary tests.
4. Establish owner-controlled authenticated Test QA using synthetic student/teacher accounts.
5. Complete real Android/mobile, keyboard and screen-reader review.
6. Run the student comprehension pilot and constrained-network protocol.
7. Keep all feature PRs draft until their exact dependencies and evidence are reviewed.

## 5. Evidence boundary

- This audit is based on reading the files listed above on the cumulative PR #100 branch.
- It does not claim local tests were run or passed in this session.
- It does not claim authenticated Test integration, Storage lifecycle, browser, screen-reader, real-device, student-pilot or Production verification.
- Existing green GitHub workflows remain automated repository checks only.
- No code, schema, migration, entitlement, payment, deployment or Production configuration was changed for this audit.

**Next action:** implement the P0 test gaps in small reviewable changes, beginning with server-side teacher-deadline immutability and the authorization matrix.