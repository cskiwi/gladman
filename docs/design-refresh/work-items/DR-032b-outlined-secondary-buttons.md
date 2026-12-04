---
title: 'DR-032b: Outlined secondary Button contrast'
description: 'Verify native outlined secondary Button text, boundaries and focus on mounted forms and assembly.'
---

## Identity

- ID: DR-032b; parent DR-032 remains open.
- Status: authoritative in the [backlog](../backlog.md).
- Dependencies: approved shared theme, DR-031 and DR-032a; no open prerequisite.
- Design rules: [rollout](../README.md).

## Scope

- Clean existing `main`, 2026-12-04; no new branch or worktree.
- [Root routes](../../../apps/app/config/app.routes.ts) mount tournament and competition.
  [Tournament routes](../../../libs/frontend/pages/tournament/src/lib.routes.ts) mount `/tournament/create`;
  its real [Cancel button](../../../libs/frontend/pages/tournament/src/pages/create/page-create.component.html)
  uses native `severity="secondary" variant="outlined"`.
  [Assembly page](../../../libs/frontend/pages/competition/src/pages/assembly/page-assembly.component.html)
  mounts Download and permission-gated save-menu/cancel actions with native `[outlined]="true"`.
  The supplied live assembly URL confirms rendered Download and save-menu consumers.
- Scope enabled outlined secondary default, hover, pressed and keyboard-focus text/boundaries.
  Measure text at 4.5:1 and boundaries/focus at 3:1 against actual composite backgrounds.
- Preserve native dimensions, transitions, responsive layout, labels, localization, disabled semantics,
  permissions, routes, forms and action handlers.
- Affected projects: `app` (shared preset), `app-e2e` (existing native-control contrast spec).
- Exclude filled/text secondary Buttons, other severities, primary palette, Checkbox states, page markup/styles/logic,
  dependencies, operational writes and exhaustive permission/browser matrices.

## Baseline and proposed approach

- Installed Aura supports native outlined-secondary color, border and state-background tokens.
  Existing dark preset already overrides this variant; fresh measurements determine which states still fail.
- Confirmed PrimeNG documentation's outlined example uses `variant="outlined" severity="secondary"`.
- Reuse the existing canvas sRGB/composited-background measurement in the Checkbox contrast spec.
  Do not add a one-to-one smart/dumb wrapper: native Buttons already share their styling through the preset.
- Utility/style baseline: zero template changes planned; no new CSS/SCSS, inline styles or pt/dt bindings.
- Safe synthetic club/team reads only in browser tests. Do not submit, download, save or run assembly operations.

## Implementation checklist

- [x] Confirm mounted consumers and select one bounded child.
- [x] Reproduce failed states before changing the preset.
- [x] Correct only failed outlined-secondary mappings with existing semantic tokens.
- [x] Check both mounted consumers and preserve native interaction/appearance outside scope.
- [x] Record exact validation, evidence and next action.

## Acceptance and verification

- [x] Tested enabled outlined-secondary text meets 4.5:1 in default/hover/pressed/focused states.
- [x] Tested boundaries meet 3:1 against both inner and outer surfaces; keyboard outline meets 3:1.
- [x] Mounted Cancel and Download remain named, focusable and within bounds at 320px/1440px in both themes.
- [x] Only outlined-secondary tokens change; checked Checkbox primary-color regression remains green.
- [x] No new authored CSS, non-semantic colors, page markup/logic or wrapper abstraction.
- [x] Focused existing Nx browser/lint/build checks pass.
- [ ] Full runtime matrix of other Button variants and severities.
- [ ] Full shared-consumer, permission, disabled/loading, localization, screen-reader and SSR/hydration matrices.
- [x] User approves completion with the disclosed verification limits (2026-12-04).

## Evidence and handoff

- Changed scope: [preset](../../../apps/app/config/theme.preset.ts),
  [existing contrast spec](../../../apps/app-e2e/src/checkbox-contrast.spec.ts), this brief and backlog.
  Production changes only light outlined-secondary color to `{text.color}` and both themes' outlined-secondary
  border to `{text.muted.color}`. Existing dark text, all state backgrounds, dimensions and focus rings stay unchanged.
  No application markup, handlers, styles, translations, dependencies or permissions are changed.
- Reused the existing composited-background/canvas-sRGB contrast helper, adding text measurement;
  retained all Checkbox assertions. The same six tests now include outlined-secondary checks on both real pages.
  No test file rename or second measurement implementation is necessary.
- Before: all six uncached Chromium cases fail the new Button checks (Checkbox checks pass).
  Light default/hover/pressed inner boundaries are **1.23/1.18/1.13:1**; outer boundary **1.23:1**.
  Light pressed label is **4.46:1** (default **4.87:1**, hover **4.66:1**).
  Dark default/hover boundaries pass **3.75/3.15:1**, but pressed inner boundary fails **2.43:1**.
  Historical dark focus failure is not reproduced: native rings already pass and are preserved.
- After: all six uncached Chromium cases pass (25.8 seconds; Nx 29.6 seconds).
  Four creation cases and two assembly cases exercise eight theme/width/consumer combinations, each in four states.
  Light text is **19.87/19.03/18.20:1** default/hover/pressed; boundaries **4.87/4.66/4.46:1** inside,
  **4.87:1** outside. Dark text remains **14.52/12.18/9.40:1**; boundaries **7.82/6.56/5.06:1** inside,
  **7.82:1** outside. Focused text/boundaries match default; unchanged keyboard rings **8.46:1 light / 9.04:1 dark**.
- Tests wait for native transitions, check actual `:active`, explicit accessible names, viewport bounds,
  enabled state, native keyboard focus, outline style/width and unchanged URL.
  Pointer-down measures pressed appearance; pointer release happens outside the button to avoid activating its action.
  Intercepted synthetic club/team GraphQL reads reject unknown operations, and assembly validation is intercepted.
  No submission, download, save, generation or operational mutation is performed.
  This does not claim that Cancel navigation or Download execution has been functionally validated.
- All original Checkbox checks remain green: unchecked/default/hover/focus contrast, primary checked colors,
  Space/label toggles, accessible names, creation submit disabled and desktop-only assembly branch.
- Inspected actual live assembly filter-Card screenshots with outlined Download and authenticated save-menu
  controls in light/dark at 320px/1440px, including native keyboard focus.
  Labels, outlines, spacing and responsive bounds remain usable; no new overflow in the scoped controls.
  In both themes at 1440px, save-menu keyboard Enter open, Escape close and trigger-focus return pass.
  No menu item or operation is selected. Original dark preference restored; supplied route remains open.
  Creation's computed state/bounds matrix passes; creation screenshots were not separately inspected this time.
  Screenshots and personal page data are not committed.
- Exact final commands:

  ```powershell
  npx prettier --write apps\app\config\theme.preset.ts apps\app-e2e\src\checkbox-contrast.spec.ts docs\design-refresh\work-items\DR-032b-outlined-secondary-buttons.md docs\design-refresh\backlog.md
  $env:BASE_URL='http://localhost:3000'
  npx nx run app-e2e:e2e --args="--project=chromium --grep=outlined.secondary.Button --workers=1" --skipNxCache --output-style=static
  npx nx run-many --targets=lint --projects=app,app-e2e --output-style=static
  npx nx run app:build:production --output-style=static
  git --no-pager diff --check
  ```

- Both affected lint tasks execute and pass with zero warnings/errors (3.1 seconds).
  Production app build passes with 29 cached dependency tasks (25.7 seconds);
  existing 1.60MB initial-bundle, CommonJS and cached dependency dynamic-import warnings remain.
  Whitespace checks pass; Git emits existing LF-to-CRLF conversion warnings.
  No dependencies installed or server/browser processes launched.
- Not run: other browsers, screen reader, mounted English/French, complete permission/shared-consumer matrix,
  disabled/loading controls, all other Button variants/severities, legacy suites, operational workflows and exhaustive
  SSR/hydration. Existing aborted navigation/transition errors recur in the shared browser; no clean-console claim.
- Unrelated source finding: creation Cancel targets `/club/:clubId`, whereas root routes mount `/clubs/:clubId`.
  Record as DR-087 for separate mounted navigation reproduction; do not repair routes in this contrast slice.
- Exceptions: none. Native semantic preset configuration remains the single styling mechanism.
- Approval, 2026-12-04: user selected `Approve DR-032b with documented limits and commit`, and `Nothing else`.
  This closes the child with the disclosed other-browser, screen-reader, localization, shared-consumer,
  other-variant, disabled/loading, operational and SSR/hydration limits; unchecked criteria remain unchecked.
  Approval does not claim that unperformed checks passed.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 projects pass from cache;
  12 reproduce the previously recorded dependency-check failures (1 minute 30 seconds).
  Affected app/e2e lint remains green. No unrelated manifests or lint findings are changed.
  Final formatter and whitespace checks pass; backlog table alignment changes are formatter-only.
- Parent remains open for filled/text secondary Buttons and remaining Checkbox-state audit.
- Commit only these four approved implementation/test/handoff files on current `main`; no push.
- Exact next invocation: separately scope filled/text secondary Button contrast as the next DR-032 child using fresh
  mounted consumers. Do not begin that implementation in this approved child.
