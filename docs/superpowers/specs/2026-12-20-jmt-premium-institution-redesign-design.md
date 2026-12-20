# JMT Academy — Premium redesign design specification

**Date:** 20 December 2026  
**Status:** Approved direction; implementation not yet started  
**Selected direction:** C — Modern Global Institution  
**Repository baseline:** `22955a5e1e21336780f7b6ef0472a490e853eec9`  
**Working branch:** `design/jmt-premium-institution-redesign`

## Intent

Create one coherent, premium educational institution experience across the existing JMT public website and authenticated student, teacher and administration workspaces. The public surface should communicate academic credibility and clear pathways. Authenticated workspaces should reduce cognitive load and make real academic tasks easier to complete. A shared visual identity does not mean forcing every role into the same dashboard layout.

## Approaches considered

1. **Editorial Academic (A):** Source Serif 4 + Inter + Noto Sans Bengali; ivory, forest, terracotta and sage. Strong reading character, but risks making dense operational screens feel editorial rather than efficient.
2. **Contemporary Scientific (B):** IBM Plex Sans/Serif + Noto Sans Bengali; cool white, ink, teal and blue. Precise and technical, but risks feeling too clinical and generic for a broad institution serving families and learners.
3. **Modern Global Institution (C) — selected:** Playfair Display + DM Sans + Noto Sans Bengali; midnight navy, warm ivory, jade and restrained copper. Best balance of institutional confidence, warmth, bilingual legibility and digital product clarity. Use the Figma concept file as a directional reference, not a source of truth for functional behavior.

## Visual system

- Brand foundations: midnight navy `#10263C`, warm ivory `#F5F1E8`, jade `#147A68`, copper `#C28A52`.
- Supporting neutrals: deep ink `#1B2836`, muted slate `#65717D`, white surface `#FFFFFF`, quiet border `#E2DED5`, pale jade surface `#EAF2EE`.
- Display: Playfair Display for short editorial headlines only; DM Sans for UI and body; Noto Sans Bengali for Bangla, with generous line-height. Avoid loading multiple weights unnecessarily.
- Use a restrained 4px spacing base, content max-width around 1200px, fluid gutters and breakpoints aligned with existing responsive conventions. Do not create a second competing breakpoint system if the repo already has one.
- Components: semantic buttons and links, quiet outlined/filled variants, compact data cards, clear form labels and inline errors, accessible dialogs/drawers, table overflow treatment, skeleton/loading, empty/error/success states.
- Interaction: visible 2px focus ring, minimum 44px touch targets, no color-only status, reduced-motion support, WCAG AA contrast target. Animation is optional and never required to understand state.
- Imagery: authentic JMT course/learning imagery already in storage; no fabricated teacher portraits, learner testimonials, credentials or institutional claims. If source imagery is absent, use restrained typographic/diagrammatic treatment.

## Product and route inventory

The current repository contains these 31 verified page routes:

- Public: `/`, `/about`, `/academic`, `/courses`, `/courses/[slug]`, `/apply`, `/contact`, `/help`, `/labs`, `/privacy`, `/terms`.
- Authentication/account: `/login`, `/register`, `/forgot-password`, `/reset-password`, `/account-disabled`, `/account-pending`.
- Student: `/student`, `/student/exam-war-room`, `/student/receipt/[id]`, `/learn/[courseId]`, `/portal`.
- Teacher: `/teacher`, `/teacher/learning`.
- Administration/operations: `/admin`, `/admin/applications`, `/admin/courses`, `/admin/finance`, `/admin/learning`, `/admin/settings`, `/students/manage`.

Route names are inventory only; each route's actual data, role guard, form behavior and state must be inspected before edits. Do not invent a separate feature for a route based only on its name.

## Existing contracts to preserve

- Next.js 15, React 19, TypeScript and current Supabase clients; no new dependencies.
- Public homepage reads published, non-archived courses and academy settings from Supabase and uses current course media storage.
- Keep all existing auth/session handling, role guards, RLS assumptions, enrollment/payment eligibility, lesson playback/resume, progress tracking, assessment/grading, validation and error recovery.
- Learning Journey design brief: guided-but-flexible course progression; explicit eligibility; no fabricated mastery or resume state; clear playback/network recovery; distinguish physical offline missed-class recording entitlement from internet offline access; manual mobile payments must not be represented as instant gateway confirmation.
- Preserve URLs and query/context behavior. Bilingual route preservation only where current locale mechanism supports it; do not invent a new locale persistence contract.
- No schema, RLS, migration, auth, middleware, environment, payment, dependency, production or deployment changes.

## Implementation sequence

1. Complete EIRS preflight/evidence checks in the isolated branch and inspect all route layouts, shared components, locale handling and current styles.
2. Implement tokens, typography, global shell and accessible primitives. Verify representative routes before scaling.
3. Public route family; then student and lesson experience; then teacher and admin routes.
4. Bengali/English parity and responsive refinement across every route.
5. Route-by-route regression, automated checks, visual browser review and honest completion ledger.

## Acceptance and evidence

A route is complete only when implementation, behavior, responsive behavior, bilingual behavior (where applicable), keyboard/focus, loading/empty/error/success states, role access, forms/links, console and desktop/mobile visual review are all accounted for. Record unavailable checks as blocked, not passed. Build success alone is not visual verification.
