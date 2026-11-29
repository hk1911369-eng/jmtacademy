# JMT Academy — Cross-Role Visual System Audit & Design Direction V1

**Status:** Source-grounded audit and prototype-ready design direction; not owner-approved and not implemented  
**Date:** 29 November 2026 (Asia/Dhaka)  
**Code baseline:** `main` at `0547adbe718271d0f0b15349d6617662e0e49413` (confirmed from current open PR base refs; see repository-state note)  
**Documentation branch:** `docs/jmt-academy-project-north-star`  
**Scope:** One coherent visual system and responsive shell across Student, Teacher, Admin/Academy Operations and Parent/Guardian workspaces  
**Design tool limitation:** Existing Figma file is referenced by the design docs, but this session is standard Chat rather than Product Design Work mode. No Figma file was opened, edited or visually verified. This is therefore a design direction and screen/prototype contract, not a completed interactive prototype.

---

## 1. Executive decision

JMT should adopt **one shared design language with four distinct workspaces**. Do not force every role into the same dashboard template, navigation count or information density.

- **Student:** calm, learning-first, one next action, continuity and low cognitive load.
- **Teacher:** class/day-first, preparation and review queues, scoped course/batch context.
- **Admin/Operations:** exception-first, dense but scannable work queues, approvals and auditability.
- **Parent/Guardian:** summary-first, read-only, privacy-transparent and supportive.

The current palette and typography are a usable starting point. The larger problem is not that JMT needs a fashionable new colour palette. It needs a disciplined token/component/state system, consistent responsive shell behavior, role-specific information architecture, stronger page hierarchy, and a single source of truth for navigation and component behavior.

**Recommendation:** retain the navy/blue JMT identity, refine semantic tokens and component rules, standardise the application shell, and build the four role workspaces from a shared component library. Do not replace the current brand palette with a trendy unrelated theme.

## 2. Evidence boundary and repository state

### 2.1 Branch and deployment facts

- Repository default branch is `main`.
- The current main SHA is evidenced by the base SHA on current open PRs: `0547adbe718271d0f0b15349d6617662e0e49413`; commit message: `fix: preserve calendar page and remove unused helper import`.
- The previous handoff described `e6c7fb6c66323f1b4493be3bf0a20134026f0f53` as latest main. That is stale. Comparing `e6c7fb6` to `0547adb` reports **105 commits ahead and 2 behind**, with a diverged history. Treat the newer PR base as current main evidence, not the previous handoff.
- Render service `jmtacademy-web` is configured to deploy `main`, but its latest verified live deployment is still `e6c7fb6` (deploy `dep-dc5gns0473hc73ann4ug`). It is therefore not current with the observed main base SHA.
- Legacy service `jmtacademy` (onrender URL `sanjay-kumar-chemistry-lms.onrender.com`) is also live at `e6c7fb6`; it is not evidence of the current main UI.
- QA service `jmtacademy-qa-20261116` is live at `88daa1381712b0b0e4fc228e17aed9979c0fe5b5`, branch `feat/student-academic-calendar`, with auto-deploy off. It is stale relative to current main and active PR heads.
- No deployment, Render setting or production resource was changed in this task.

### 2.2 GitHub PR state

- PR #64 is the documentation branch PR. It is open, draft, unmerged and currently not mergeable; head `f6fefaa54543f1906f12a3aa0e72624b53b68f6f`, base `141d49343d80452c0871cec77fbc02367346e847`. It has 18 changed files. No review submissions or inline review threads were returned. It remains substantially behind/diverged from current main.
- Other relevant open draft PRs include #65–#68, #73 and #78. No PR was modified or merged.
- GitHub combined status and PR-triggered workflow-run queries returned no checks/runs for the inspected current-main and docs commits. This is “no results returned”, not a passing CI result.

### 2.3 Code paths inspected on current main

- `app/layout.tsx`
- `app/globals.css`
- `app/responsive.css`
- `app/page.tsx`
- `app/student/page.tsx`
- `app/teacher/page.tsx`
- `app/admin/page.tsx`
- `components/portal-layout.tsx`
- `components/learning-os-dashboard.tsx`

Design contracts reviewed from the documentation branch:

- `docs/JMT_APPLICATION_DESIGN_SYSTEM_V1.md`
- `docs/JMT_APPLICATION_SCREEN_CATALOG_V1.md`
- `docs/JMT_STUDENT_TODAY_COURSE_LIBRARY_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_COURSE_HOME_LESSON_PLAYER_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_LIVE_CLASS_RECORDING_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_RESOURCES_NOTES_DOUBTS_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_ASSIGNMENTS_ASSESSMENTS_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_ATTENDANCE_PROGRESS_RESULTS_REPORT_CARD_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_PLANNER_CALENDAR_NOTIFICATIONS_DESIGN_SPEC_V1.md`
- `docs/JMT_STUDENT_PROFILE_ENROLMENT_PAYMENT_BILLING_DESIGN_SPEC_V1.md`
- `docs/JMT_TEACHER_WORKSPACE_DESIGN_SPEC_V1.md`
- `docs/JMT_ADMIN_ACADEMY_OPERATIONS_WORKSPACE_DESIGN_SPEC_V1.md`
- `docs/JMT_PARENT_GUARDIAN_WORKSPACE_DESIGN_SPEC_V1.md`

**Important:** source inspection and design-contract review are not a live browser audit. No authenticated role session or device viewport was visually inspected in this pass.

## 3. Current experience audit — observed facts

### 3.1 Shared shell

The shared `PortalLayout` already gives Student, Teacher, Staff and Admin a common foundation:

- role-specific navigation groups;
- JMT brand block and role label;
- dark sidebar and white sticky top bar;
- locale switcher and sign-out;
- student-specific bottom navigation;
- a `details/summary` mobile drawer for non-student roles.

The desktop CSS uses a **258 px sidebar** and a top bar around **74 px** high. The previous Figma design-system spec describes a 248 px sidebar and 72 px top bar. This 10 px difference is small but proves the design file and source shell are not yet governed by one measured layout contract.

### 3.2 Navigation inconsistencies

- Student desktop sidebar currently includes Today/dashboard, Learning room, Virtual labs, Exam War Room, Explore courses, Announcements, Teacher feedback, Classes & exams, Notifications, Profile, Fees and Help.
- Student mobile bottom bar is Home, Courses, Learn, Fees and Profile. It does not match the design-system baseline of Today, Courses, Planner and Profile.
- The Student Today design contract expects the planner to be a first-class destination; current persistent mobile navigation gives Fees a permanent slot while Planner is less prominent.
- Teacher and Staff share nearly identical navigation and the same `/teacher` landing route despite different operational scopes.
- Teacher desktop navigation is long; mobile hides the desktop nav and exposes a flat drawer. Group headings and contextual grouping are lost in that mobile drawer.
- Admin navigation has many management links and deep anchors. It is not yet a coherent operational IA with explicit queue/status/task hierarchy.
- Guardian workspace is a design contract only; there is no current guardian route or guardian navigation in the audited source.
- The teacher route can render an “Admin teaching view”, while the admin role also has a separate admin shell. This dual entry needs a clear role switch/context label if retained.

**Design conclusion:** one navigation component, but different role navigation models. Do not merely flatten every role's links into a mobile menu.

### 3.3 Page hierarchy and density

- `/student` is a large server-rendered page that combines greeting, summary stats, profile editing, courses/enrolment, payment forms, attendance, notices, feedback and payment history. The design contract correctly calls for a learning-first Student Today and distinct course/player contexts. The current page structure risks making the learner scan a long operational/profile page before reaching the most useful learning action.
- `/teacher` combines assigned courses, chapter creation, lesson creation, lesson library and resource upload in a long form-heavy view. The design contract proposes a day-first workspace, queue and focused studios.
- `/admin` combines entry-point links, overview metrics, audit log, payment review cards, payment settings, teacher assignments, announcements and course configuration. It is functionally broad but visually and operationally closer to a long management page than a triaged operations workspace.
- The current `portal-card`, `portal-grid`, `portal-stats`, `auth-form` and button styles create a basic shared visual vocabulary, but the inspected source does not establish a fully governed semantic component/state library.
- Guardian Today must not copy Student Today metrics or staff tables. It is a read-only family summary with visible relationship scope.

### 3.4 Visual foundations

- `app/layout.tsx` loads Inter and Noto Sans Bengali. Keep these as the initial bilingual typefaces.
- `app/globals.css` begins with six root variables: navy, blue, ink, muted, line and background. The existing design-system document describes nine semantic colours in Figma. Code and design token inventories are therefore not yet aligned.
- Numerous additional colours and status colors are hard-coded in component CSS instead of being consistently represented as semantic tokens.
- The stylesheet contains public marketing styles, portal styles, form styles, receipts and specialist components in one large global stylesheet. This increases the risk of unrelated selectors changing another role's UI.
- `app/responsive.css` contains many appended responsive overrides and repeated media-query ranges. It has rules at 960, 800, 760, 700, 600 and 380 px plus repeated 760 px blocks. This is a maintenance and regression risk.
- A visible `:focus-visible` outline already exists: 3 px solid action blue with 3 px offset. Preserve it. The earlier owner dislike of an unexplained blue focus square must not be interpreted as permission to remove keyboard focus. Improve shape/offset/contrast and test actual keyboard focus.
- The public landing page has its own visual treatment; it should share brand tokens and type but does not need the authenticated portal shell.

## 4. Benchmark synthesis

### 4.1 Adaptive navigation and shared shell

- Android's official responsive-navigation guidance says navigation should adapt to window size and use bottom app bar, drawer or rail according to available space; it explicitly warns against one bottom bar at every size. This supports role- and breakpoint-specific navigation rather than shrinking the desktop sidebar. Source: https://developer.android.com/guide/navigation/responsive/config-changes
- Atlassian's navigation layout provides a responsive, collapsible side navigation, overlay behavior below 1024 px and a content area that expands independently. Its exact widths are not a JMT prescription, but the separation of shell and content is useful. Source: https://atlassian.design/components/navigation-system/layout
- Atlassian's unified navigation rationale highlights consistency across products as a way to reduce context switching. Treat this as the vendor's design rationale, not independent proof of outcomes. Source: https://support.atlassian.com/navigation/docs/navigation-reference-guide/

**JMT decision:** a single shell contract with role-specific nav groups, active context and responsive transformations. Student uses a four-destination bottom bar; Teacher/Admin use a compact top bar plus accessible overlay drawer on small screens; tablet uses a rail or collapsible side nav where it fits.

### 4.2 Design tokens and visual hierarchy

- Material Design 3 groups colour into semantic roles, uses type roles and a shape scale, and recommends semantic tokens instead of scattered raw values. Source: https://developer.android.com/codelabs/m3-design-theming
- JMT should borrow the discipline (semantic roles, type scale, component states), not copy Material's branding or exact components.

**JMT decision:** preserve the current navy/blue identity, define complete semantic tokens, map every component to them, and validate contrast for actual foreground/background combinations.

### 4.3 Forms, errors and operational feedback

- GOV.UK recommends a page-level error summary linked to each invalid field, with the same clear message beside the field and preservation of user-entered values. Source: https://design-system.service.gov.uk/components/error-summary/
- GOV.UK distinguishes user-correctable validation errors from permission/capacity/service failures. Source: https://design-system.service.gov.uk/components/error-message/

**JMT decision:** all role workflows use a common form/error contract: preserve values, field-level message, focusable error summary, clear next step, and separate unavailable/permission/system states.

### 4.4 Accessibility

- WCAG 2.2 AA requires 4.5:1 contrast for normal text, 3:1 for large text and 3:1 for relevant UI component boundaries/non-text graphics; color must not be the only status signal. Source: https://www.w3.org/TR/WCAG22/
- WCAG 2.2 AA includes a 24×24 CSS-pixel minimum target-size criterion with defined exceptions. Source: https://www.w3.org/TR/WCAG22/#target-size-minimum
- Android adaptive-layout guidance reinforces changing navigation with window size rather than scaling one desktop arrangement down. Source: https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns

**JMT decision:** target WCAG 2.2 AA; use 44×44 px preferred touch targets for primary mobile controls, never below AA minimum without a documented exception. Maintain clear keyboard focus and semantic labels.

### 4.5 User-reported pain signals — not representative research

- A May 2026 Canvas discussion reports too many clicks, poor dashboard actionability and inconsistent course layouts. This is anecdotal community evidence, not a representative survey. Source: https://www.reddit.com/r/canvas/comments/1tquc1w/what_slows_students_down_most_when_using_canvas/
- A 2025 Canvas thread describes inconsistent instructor-created course navigation and lack of uniformity; replies note course templates can reduce the problem. Source: https://www.reddit.com/r/canvas/comments/1o60oza
- A 2025 Moodle discussion describes cluttered navigation and complex routine authoring, while another user values bulk file handling and pacing control. This is a useful trade-off: configuration power helps experienced educators but can overwhelm learners and casual staff. Source: https://www.reddit.com/r/Professors/comments/1l2220c/moodle_is_utterly_annoying/

**JMT decision:** consistent academy-wide templates and navigation, with progressive disclosure for advanced operations. Do not remove powerful workflows; move infrequent complexity into focused studios and advanced panels.

## 5. Proposed JMT visual language

### 5.1 Brand posture

**Character:** credible academic institution, precise and modern, warm enough for teenagers and families, operationally serious without looking like a bank or government portal.

- Primary identity: deep navy and clear blue.
- White surfaces and very light blue-gray canvas.
- Warm gold used sparingly as an attention accent, never as body text on white.
- Status colors are semantic, paired with explicit words/icons.
- Avoid gradients on ordinary data cards, neon glows, excessive glassmorphism, decorative charts and arbitrary colourful card grids.
- Use restrained radii and shadows; hierarchy should come from spacing, typography and grouping, not stacks of floating cards.

### 5.2 Proposed semantic token contract

Retain current values as a starting point, with these refinements:

| Semantic token | Starting value | Rule |
|---|---|---|
| `brand.navy` | `#071B3B` | Brand anchor, dark navigation |
| `action.primary` | `#1769D2` | Primary CTA, links, active states |
| `text.primary` | `#14233B` | Main text |
| `text.secondary` | `#5B687C` (refine existing muted) | Body/supporting text on canvas |
| `border.subtle` | `#DCE5F1` | Decorative separators only; not the sole boundary for interactive controls |
| `surface.canvas` | `#F6F9FD` | Application background |
| `surface.default` | `#FFFFFF` | Cards, menus, forms |
| `accent.warm` | `#D89A35` | Small icon/marker accents only; never small text on white |
| `status.success` | `#16744D` | Success text/icon with label |
| `status.warning` | `#8A5A00` | Warning text/icon with label |
| `status.danger` | `#B42318` | Error/destructive state |
| `status.info` | `#245B91` | Informational state |

Contrast spot-check from the current palette (computed from the supplied hex values):
- `#1769D2` on white: approximately **5.27:1**.
- `#66758B` on white: approximately **4.69:1**, but on `#F6F9FD`: approximately **4.44:1**, below 4.5:1 for normal text.
- `#D89A35` on white: approximately **2.44:1**, unsuitable for normal text or a required control boundary.
- `#DCE5F1` on white: approximately **1.27:1**, unsuitable as the only visible boundary for a control.
- `#071B3B` on white: approximately **17.09:1**.

These are pairwise colour calculations, not a full WCAG audit. Verify actual component states, opacity, hover, disabled, chart and focus combinations before approval.

### 5.3 Typography

- English: Inter.
- Bangla: Noto Sans Bengali.
- Use semantic type roles rather than arbitrary per-screen sizes:
  - Display: 32–40 px, marketing/rare hero use only.
  - Page title: 26–32 px desktop; 22–26 px mobile.
  - Section title: 18–22 px.
  - Card title: 16–18 px.
  - Body: 14–16 px.
  - Supporting text: 12–14 px; never use 9–10 px for meaningful information.
  - Compact metadata: 11–12 px only when nonessential and still readable.
- Body line-height 1.5–1.65; Bangla line-height may need a little more vertical room.
- Sentence case for labels; uppercase only for short overline metadata, not navigation or important field labels.
- Test long Bangla strings, mixed numerals, ৳ currency, date formats and English acronyms at 200% zoom.

### 5.4 Spacing, shape and elevation

- Base spacing: 4 px; preferred sequence 4, 8, 12, 16, 24, 32, 40, 48.
- Main content max width: 1280–1360 px; forms use a narrower reading width.
- Desktop page inset: 28–32 px; tablet 20–24 px; mobile 16 px (12 px only for very narrow devices).
- Card radius: 12–16 px; large hero/panel 18–20 px; controls 8–10 px.
- One subtle elevation level for menus/drawers; most cards use border and surface contrast without shadow.
- Avoid nesting cards inside cards unless there is a real grouping or interaction reason.

## 6. Shared component system

Every component must have a documented semantic role, variants, state matrix and responsive behavior.

| Component | Required variants/states |
|---|---|
| App shell | desktop expanded/collapsed; tablet rail; mobile overlay; keyboard open/close; role context |
| Brand header | compact/full; role label; bilingual name fit |
| Page header | title, context/breadcrumb, supporting description, one primary action |
| Navigation item | default, hover, active, focus, disabled, badge count, current-page semantics |
| Button | primary, secondary, quiet, destructive; default, hover, focus, pressed, disabled, loading |
| Form field | default, hint, error, disabled, read-only, success; label and description |
| Error summary | focus target, linked fields, preserved values, concise language |
| Status badge | pending, approved, rejected, overdue, unavailable; icon/text plus colour |
| Metric card | value, unit, period, source, coverage, timestamp; unavailable state |
| Work queue row/card | priority, age, owner, next action, status, bulk selection where safe |
| Data table | sort, filter, pagination, sticky header, responsive row-card transformation, empty/error |
| Timeline | event, actor, timestamp, source, audit detail |
| Empty state | explain why empty, useful next action, no false success |
| Skeleton/loading | stable geometry, bounded display, reduced motion |
| Toast/inline feedback | success, recoverable warning, failure; accessible announcement |
| Drawer/dialog | focus trap, Escape close, return focus, scroll lock, safe confirmation |
| Tabs/segmented control | keyboard operation, selected semantics, overflow behavior |
| Chart | labelled axes, text summary/table alternative, missing-data behavior |

**Rule:** no feature-specific hand-drawn button, status badge, form error or card variant without a reusable component contract or a documented exception.

## 7. Four role workspace visual and interaction models

### 7.1 Student — learning cockpit

**Primary question:** “What should I do next to keep learning?”

- Today page begins with a compact greeting/cohort context and one dominant Continue Learning card.
- Next action appears only when backed by a known source; show why it is recommended.
- Planner/next class and assignment due items follow.
- Course library and learning history are secondary.
- Attendance, fees, profile and help remain discoverable but do not compete with the learning action.
- Bottom navigation: **Today · Courses · Planner · Profile**. Use contextual actions inside the relevant course or Today page; do not give Fees a permanent bottom-bar slot.
- Course home and lesson player are focused contexts with a consistent course header, outline, player and resources.

Avoid: dashboard walls of metrics, fabricated streaks, unexplained mastery percentages, public ranks, urgency red for ordinary due work, and repeated fee panels above the learning action.

### 7.2 Teacher — teaching workbench

**Primary question:** “What class or learner needs my attention now?”

- Today: next class, assigned batches, due review queue, unresolved doubts and recent operational changes.
- A class/session card exposes class time, course/batch, delivery mode and clear start/manage action.
- Review queues are separate for assignments, written exams, quizzes and learner doubts; do not blend incompatible work into one unexplained count.
- Authoring occurs in focused Lesson Studio / Assessment Builder rather than a single endless page.
- Attendance uses a roster/session context with visible save state and correction history.
- Course/batch scope is always visible; no cross-course global actions unless explicitly authorised.
- Sensitive student profile details are absent from ordinary teacher views.

Navigation groups: Today; Teaching (Courses & Batches, Lesson Studio, Resource Library); Review (Assignments, Assessments, Doubts); Learners (Progress, Attendance); Account.

### 7.3 Admin & Academy Operations — control room

**Primary question:** “What requires a decision, is at risk, or is blocked?”

- Today / Operations overview: queue counts with freshness and source, urgent exceptions, next operational deadlines and system/service alerts.
- Work queues are the centre of the experience: admissions, manual MFS payment claims, fee exceptions, batch/roll approvals, recording-entitlement requests, staff/course assignment and support escalations.
- Each queue supports saved filters, search, status, owner, age, next action and audit detail.
- Detail view separates evidence, decision, confirmation and irreversible actions.
- High-risk actions require reason, preview and explicit confirmation.
- Finance and identity data use narrower permissions than general admin overview.
- No vanity charts or academy-wide metrics without source, definition, time window and refresh timestamp.

Navigation groups: Overview; Admissions; Students & Enrolments; Courses & Batches; Payments & Finance; Recording Entitlements; Staff & Permissions; Notices; Reports & Audit; Academy Settings.

### 7.4 Parent/Guardian — family progress companion

**Primary question:** “How can I support the learner, and what is actually shared with me?”

- Guardian Today is a concise, read-only summary.
- Student selector appears only if multiple active verified relationships exist.
- Relationship status, approved categories and last-updated time are always visible.
- Attendance, published work and released results appear only when separately authorised.
- Finance remains a separate opt-in category.
- No access to private notes, AI chats, staff notes, health/safeguarding records, answer keys or other students.
- No parent-to-parent messaging in V1.
- No alarming score, class ranking or surveillance-style activity timeline.

Navigation groups: Overview; Learning Summary; Attendance; Notices & Messages; Shared Settings & Relationships. Hide unavailable categories with an explanation, not a misleading zero.

## 8. Responsive shell contract

Use content-first breakpoints; the exact CSS values may be tuned after device testing.

| Viewport | Shell behavior |
|---|---|
| 320–479 px | Single column; 16 px page inset; Student bottom nav; Teacher/Admin mobile drawer; no horizontal overflow |
| 480–767 px | Compact mobile shell; drawer overlays content; tables become row cards or use deliberate contained horizontal scroll |
| 768–1023 px | Tablet shell; compact/collapsible rail where practical; forms and work queues use two-column layouts only when readable |
| 1024–1439 px | Expanded role navigation; main content fluid; dense admin tables may use full width |
| 1440 px+ | Content max width; optional two-pane review layouts; preserve reading width |

Rules:
- Student bottom bar has four destinations and respects safe-area insets.
- Teacher/Admin mobile drawer preserves nav groups, active page, role context and clear close behavior.
- Do not rely on `details/summary` alone without testing keyboard, screen-reader announcement, focus return and overlay dismissal behavior.
- No hover-only interactions.
- Tables must not shrink text into unreadable columns; use row-card transformation or explicit horizontal scroll with visible affordance.
- Sticky headers must not cover anchors, focused fields or screen-reader landmarks.
- Support 200% zoom and long Bangla labels without truncation.
- Reduced-motion preference is respected.

## 9. State and content design contract

Every data-backed screen has a consistent set of states:

1. **Loading:** stable skeleton or concise loading label; no spinner-only blank page.
2. **Empty:** explain why there is no data and what can happen next.
3. **Unavailable:** source failed or partial; preserve other healthy sections and say what could not be loaded.
4. **Permission denied:** explain the user's next route/contact without revealing protected data.
5. **Pending:** distinguish submitted, received, under review and decision pending.
6. **Success:** state what changed and the next consequence.
7. **Error:** preserve entered values, identify recoverable cause and next step.
8. **Offline/stale:** show last successful update; never imply current authorization or payment state.
9. **Disabled:** explain why an action is unavailable.
10. **Destructive confirmation:** state the exact target, effect and reversibility.

Language rules:
- Bengali and English are first-class UI languages, not translated screenshots.
- Use Asia/Dhaka for academic dates/times and clear Bangladesh-local formatting.
- Use consistent status vocabulary across roles.
- Never use colour alone to express status.
- Do not claim AI capabilities, guardian permissions, paid status or recording access from presentation state alone.

## 10. Accessibility and visual quality gates

Target WCAG 2.2 AA for all primary workflows.

- Normal text contrast ≥4.5:1; large text ≥3:1.
- Relevant non-text UI boundaries and graphical indicators ≥3:1.
- Keyboard focus always visible; focus ring is not removed or replaced by an unannounced blue square.
- Preferred touch target 44×44 px; WCAG minimum 24×24 px subject to documented exceptions.
- Semantic landmarks, one page H1, ordered heading hierarchy and labelled controls.
- Error summary receives focus and links to fields; inline error text is associated programmatically.
- Drawer/dialog traps and restores focus correctly.
- Screen-reader names include action and target; icon-only buttons are labelled.
- Charts have a text summary and accessible data alternative.
- Text remains usable at 200% zoom and with text-spacing overrides.
- Status and selection remain understandable without colour.
- Bangla glyph clipping, line-height and mixed English/numerals are tested on Android.

## 11. Measurable cross-role acceptance criteria

These are proposed design gates, not achieved results.

1. 100% of role routes use the shared token and component contracts; exceptions are documented.
2. A user can identify their current role/workspace and active page within 3 seconds in moderated testing.
3. Student can find Continue Learning, Planner and next class within 10 seconds without opening more than one navigation layer.
4. Teacher can reach the next class or highest-priority review queue within 10 seconds.
5. Admin can locate pending admission, payment or batch-approval work within 10 seconds.
6. Guardian can identify the linked student, relationship status and shared categories within 10 seconds.
7. No role has more than one visually dominant primary action per screen section.
8. 320, 360, 390, 430, 768, 1024 and 1440 px widths have no accidental horizontal page overflow.
9. All primary controls meet target-size and keyboard requirements; no critical/serious accessibility blockers remain.
10. All text/status combinations meet WCAG contrast requirements; no gold-on-white or low-contrast border is the sole status/control cue.
11. Every data-backed screen includes loading, empty, unavailable/error, permission and success states as relevant.
12. No screen uses fabricated metrics or unlabelled sample data in production.
13. Bangla and English versions preserve all content and interaction at 200% zoom.
14. Routine role-specific tasks achieve ≥90% completion in moderated usability testing without facilitator hints; report sample size and task time.
15. Cross-role shared navigation and component consistency score ≥90% in a defined design QA checklist before implementation.
16. Student first meaningful content appears before nonessential imagery; test on a constrained mobile network.
17. Role access and data categories are enforced server-side; design acceptance never substitutes for security tests.

## 12. Prototype contract for the next design-tool session

When Product Design Work mode is available, create/edit the existing JMT Figma workspace:

`https://www.figma.com/design/ecJJeJe5sfGYRLuCcC5zaz`

Create a new page named **Cross-role system V1**. Do not overwrite the existing Student Today foundations.

Required frames:
1. Foundations / semantic token sheet.
2. Shared desktop shell at 1440 px.
3. Shared mobile shell at 390 px.
4. Student Today desktop and mobile.
5. Teacher Today desktop and mobile.
6. Admin Operations desktop and mobile.
7. Guardian Today desktop and mobile.
8. Shared component states: buttons, fields, badges, cards, table/queue rows, empty/error/loading, drawer and dialog.
9. One high-value flow per role:
   - Student: resume lesson → lesson resources.
   - Teacher: review submission → return feedback.
   - Admin: verify manual MFS claim → show decision receipt/audit state (prototype only; no real payment action).
   - Guardian: inspect linked student → view attendance summary and shared-data scope.

Prototype behavior:
- role switcher is design-preview-only and clearly labelled;
- all sample identities, course names, results and payments are synthetic;
- no live backend, real student data, real payment action or external message sending;
- show keyboard focus, loading, empty, error and permission states;
- use the shared token/component system, not per-frame ad hoc styling.

Before the Figma write workflow starts, follow the installed Product Design Work-mode requirements. This chat did not create or modify these frames.

## 13. Implementation gate after owner review

Do not begin UI implementation until the owner accepts:
- visual direction and brand token refinements;
- four role navigation structures;
- responsive shell transformations;
- component variants/state contracts;
- Bangla/English typography and accessibility gates;
- prototype task flows.

After acceptance, implementation must occur on a dedicated reviewable PR branch, not directly on main. First implement tokens and shared shell; then one role at a time, starting with Student Learning Experience OS. Keep data/permission contracts separate from presentation. Run TypeScript, ESLint, production build, automated UI tests, accessibility scans, authenticated role tests and real Android/browser QA. No production release without explicit approval.

## 14. Owner decisions — only where required

The following are design choices to confirm during visual review, not blockers to producing the first prototype:
1. Retain the existing navy/blue palette as recommended, or approve a formal brand-system change.
2. Confirm Student bottom navigation as Today, Courses, Planner, Profile.
3. Confirm teacher/admin desktop side navigation and mobile overlay drawer as the common operational shell.
4. Confirm whether the Guardian workspace should visually share the family-facing shell or have a more distinct family theme while retaining the same tokens.
5. Confirm if a dark theme is a later requirement. The existing Figma token collection has Light mode only; do not claim dark mode is complete.

## 15. Source register

### JMT
- `components/portal-layout.tsx`
- `app/globals.css`
- `app/responsive.css`
- `app/layout.tsx`
- `app/student/page.tsx`
- `app/teacher/page.tsx`
- `app/admin/page.tsx`
- `components/learning-os-dashboard.tsx`
- `docs/JMT_APPLICATION_DESIGN_SYSTEM_V1.md`
- `docs/JMT_APPLICATION_SCREEN_CATALOG_V1.md`
- Student, Teacher, Admin/Operations and Parent/Guardian design specifications listed in Section 2.3.

### External
- Android responsive navigation: https://developer.android.com/guide/navigation/responsive/config-changes
- Android layout/navigation patterns: https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns
- Atlassian navigation layout: https://atlassian.design/components/navigation-system/layout
- Atlassian navigation rationale: https://support.atlassian.com/navigation/docs/navigation-reference-guide/
- Material Design 3 theming: https://developer.android.com/codelabs/m3-design-theming
- GOV.UK error summary: https://design-system.service.gov.uk/components/error-summary/
- GOV.UK error message: https://design-system.service.gov.uk/components/error-message/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Canvas student navigation complaints (anecdotal): https://www.reddit.com/r/canvas/comments/1tquc1w/what_slows_students_down_most_when_using_canvas/
- Canvas course consistency complaints (anecdotal): https://www.reddit.com/r/canvas/comments/1o60oza
- Moodle usability trade-off discussion (anecdotal): https://www.reddit.com/r/Professors/comments/1l2220c/moodle_is_utterly_annoying/

---

## Completion boundary

This document completes the **source-grounded cross-role visual-system audit and design direction**. It does not constitute owner acceptance, a Figma prototype, browser QA, accessibility certification or application implementation. No source code, database, RLS, role, student record, payment setting, deployment or production resource was changed.

**Next task:** move this design direction into Product Design Work mode and create the cross-role Figma prototype in the existing JMT file. Then present it for owner review. Do not resume application programming until the owner explicitly accepts the visual direction.
