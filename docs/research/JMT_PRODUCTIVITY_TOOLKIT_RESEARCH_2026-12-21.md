# JMT Productivity Toolkit — Reference Review (21 December 2026)

## Decision context
The current task capsule allows changes only under `app/**`, `components/**`, `public/**`, `docs/**`, `tests/**`, and the task capsule. It explicitly prohibits package manifests/lockfiles and dependency changes. Therefore this slice must not add math libraries or alter the dependency graph.

## Primary references reviewed

| Reference | Verified capability / technical facts | Relevance | Decision and limitation |
|---|---|---|---|
| GeoGebra Calculator Suite — https://help.geogebra.org/hc/en-us/articles/8379325433629-Calculator-Suite | Unified algebra, graphing, geometry, CAS, probability and table/graphics views; linked views update together. | Strong end-user reference for an integrated mathematics workspace. | Link out to the official tool in this first slice. Do not embed or redistribute until the exact JMT use case and current licence/terms are cleared. GeoGebra's official download page says free for non-commercial use; commercial use requires separate licensing: https://www.geogebra.org/download?lang=en. |
| Desmos Graphing Calculator — https://help.desmos.com/hc/en-us/articles/202529279-Desmos-Graphing-Calculator-User-Guide | Expression list plus graph paper; expressions, points, tables, keyboard shortcuts and graph interactions. | Strong graph-first interaction reference and accessible math exploration. | Link out to the official graphing app rather than inventing a partial graphing engine or relying on an unverified embed/API licence. |
| Desmos Accessibility — https://help.desmos.com/hc/en-us/articles/4404860698253-Introduction-to-Accessibility-Features | Keyboard access to nearly all calculator operations; explicit keyboard shortcut support. | Interaction acceptance reference. | JMT should make its own controls keyboard-first and preserve an accessible external hand-off. |
| JSXGraph — https://jsxgraph.org/ and https://github.com/jsxgraph/jsxgraph | Browser-side interactive geometry/plotting, SVG/canvas, multi-touch, ARIA authoring support; dual LGPL/MIT licensing. | Candidate for future first-party interactive graphs and math labs. | Do not add it now: dependency changes are prohibited by the active task capsule. Before adoption, inspect release cadence, current package security, bundle size, Next.js client-only integration, keyboard support and choose MIT-compatible distribution. |
| Math.js — https://mathjs.org/download.html | Broad mathematical expression library; Apache 2.0; browser support. | Candidate numerical/expression engine for future calculator and unit-aware computations. | No dependency change permitted now. Evaluate parser configuration, function allowlist, precision, complexity limits, bundle cost and test coverage before adoption. |
| FocusTimer — https://github.com/focustimerhq/FocusTimer | Pomodoro workflow intentionally low-interaction; keyboard shortcuts and focus/break cycle. | Useful focus-mode behaviour reference. | JMT implements a simple client-only timer, not a clone of desktop-specific system integrations or statistics. |

## Implementation decision for this slice
1. Build a student productivity entry point and connected workspace.
2. Implement only low-risk first-party primitives that do not pretend to be a mature CAS: focus timer, searchable formula reference and transparent unit conversion.
3. Route advanced scientific calculation and graphing to the mature official GeoGebra/Desmos tools through explicit external links. These links do not imply embedding, JMT integration, data exchange or endorsement.
4. Do not implement arbitrary expression evaluation with `eval`, `Function`, dynamic code execution or a home-grown symbolic algebra engine.
5. No code/SQL execution in this slice. A safe sandbox requires a separately authorised, isolated execution service; the Next.js app server is not a sandbox.

## Acceptance checks
- Student-only server-gated route and noindex metadata.
- EN/BN interface and student navigation labels.
- Timer starts, pauses, resumes, resets and reports local completion without claiming a saved study record.
- Formula search/filter and copy feedback.
- Unit conversions use explicit supported units and reject invalid/non-finite input.
- External math tool links are clearly labelled as external.
- Keyboard focus, responsive layout, reduced-motion handling and prototype truth labels.
- No dependency, backend, schema, persistence, analytics or external service integration added.
