---
title: 'DR-031: Focused FloatLabel contrast'
description: 'Audit mounted FloatLabel consumers and correct focused-label contrast with native theme tokens.'
---

## Identity

- ID: DR-031.
- Status: authoritative in the [backlog](../backlog.md).
- Dependencies: approved shared theme and DR-030; no open prerequisite.
- Design rules: [rollout](../README.md).

## Scope

- Confirmed mounted chain: [root routes](../../../apps/app/config/app.routes.ts) loads competition,
  [feature routes](../../../libs/frontend/pages/competition/src/lib.routes.ts) mounts `/competition/assembly`,
  and [page template](../../../libs/frontend/pages/competition/src/pages/assembly/page-assembly.component.html)
  renders `app-assembly`.
- All four current FloatLabel declarations are in the
  [assembly template](../../../libs/frontend/pages/competition/src/pages/assembly/components/assembly/assembly.component.html):
  captain and add-player AutoCompletes, generation time-range Select and conditional weeks InputText.
  Case-insensitive source search finds no other production consumers in `libs/frontend` or `apps/app`.
- Actual supplied assembly URL renders captain, add-player and time-range fields; weeks requires `last-weeks`.
  Both responsive branches reuse the captain/add-player templates. Generation fields are desktop-only;
  do not add them to mobile as part of this audit. All use native `variant="on"`.
- Affected projects: `app` (shared preset) and `app-e2e` (focused regression coverage).
- Preserve all form values, selection, routes, translations, permissions, native overlays and responsive branches.
- Exclude primary palette/form-field-wide changes, other component contrast audits, assembly logic,
  page markup/SCSS, dependencies, operational writes and unrelated existing failures.

## Baseline and proposed approach

- Clean existing `main` on 2026-12-04; no worktree or branch creation.
- Prior evidence records focused light text at 2.66:1 and dark at 10.22:1.
  Fresh live light baseline reproduces 2.662120978482777:1 at 10.5px.
  Historical dark measurements are not reused as current evidence against a different background.
- Installed Aura FloatLabel root `focusColor` maps to `{form.field.float.label.focus.color}`.
  PrimeNG documentation and installed theme types support a component-level color-scheme/root override.
- Use a native light FloatLabel focus token referencing existing `{text.color}`; do not alter
  the primary palette, focus border/ring, other label states or native dark defaults.
  Explicitly retain the dark `{form.field.float.label.focus.color}` mapping: without a dark component branch,
  the new light component token becomes its dark fallback too. Shared-browser measurements caught this
  during verification, and the final regression checks both the AA threshold and intended semantic mapping.
- No abstraction is warranted: the single assembly component already reuses its two field templates.
  Native PrimeNG owns presentation; a smart/dumb split would not remove duplicated styling.
- Utility/style baseline and result: four FloatLabels without utility classes; zero template/utility/style changes.
- Existing localhost health endpoint returns 200. Browser plugin has no connected instances;
  use the available shared VS Code browser page and existing Playwright tooling for measurable contrast.

## Implementation checklist

- [x] Confirm mounted consumers and the smallest independently reviewable slice.
- [x] Reproduce focused-label contrast failure against actual rendered backgrounds.
- [x] Use native component tokens without page/global CSS workarounds.
- [x] Preserve markup, behavior, translations and shared consumer coverage.
- [x] Record discoveries outside scope without expanding implementation.

## Acceptance and verification

- [x] Focused labels meet WCAG AA 4.5:1 on all four actual fields in light/dark.
- [x] Empty, filled/unfocused and focused labels retain associations and usable native presentation.
- [x] Native Select keyboard selection/dismissal and AutoComplete focus/escape remain usable.
- [x] Both responsive branches work at 320px and 1440px in both themes.
- [x] Zero new authored palette colors, utilities, CSS/SCSS, inline styles or pt/dt bindings.
- [x] Focused existing Nx lint/build/browser checks pass; exact results are recorded.
- [ ] Exhaustive screen-reader, localization, permission and SSR/hydration checks.
- [x] User approves completion with the disclosed verification limits (2026-12-04).

## Evidence and handoff

- Changed scope: [preset](../../../apps/app/config/theme.preset.ts),
  [browser spec](../../../apps/app-e2e/src/floatlabel-contrast.spec.ts), this brief and backlog.
  Only production change is the FloatLabel focus token configuration. No application component extraction,
  markup, TypeScript logic, SCSS, translation, dependency, form binding or permission changes.
- Before: fresh supplied-route light focus is `oklch(0.68 0.14 210)` on `oklch(1 0 0)`, 2.66:1.
  Corrected consumer-aware baseline suite: two light tests fail at that exact ratio; two dark tests pass.
- Final live supplied-route matrix: all four fields at 1440px and both mounted AutoCompletes at 320px,
  in both themes, pass contrast and label viewport bounds: twelve measured field/theme/width cases.
  Light focus is semantic text `oklch(0.14 0.02 250)` on white, **19.87:1**.
  Dark retains native focus `oklch(0.78 0.12 210)` on form-field `oklch(0.22 0.018 250)`, **9.04:1**.
  Ratios use canvas sRGB resolution of computed colors and WCAG relative luminance, after native transitions.
- A provisional light-only token also inherited into dark (14.52:1 with semantic body text).
  Fixed before handoff by explicitly retaining the native dark mapping; no dark redesign is included.
  Tests now assert the expected resolved semantic color as well as a numeric contrast threshold.
- Four final uncached Chromium cases pass (17.7 seconds). Tests use a synthetic empty team through
  intercepted GraphQL reads and mocked assembly validation; unknown operations fail explicitly.
  No live fixture records or personal/account data are committed.
  Coverage: actual mounted route, conditional weeks, both responsive branches, all field label associations,
  focused contrast, native time-range keyboard open/End/Enter/close/focus retention, editable weeks,
  filled/unfocused weeks contrast, label bounds, Tab-away and empty AutoComplete Escape/focus.
  This does not claim AutoComplete suggestion selection or operational assembly workflows were exercised.
- Screenshots inspected: focused captain Card at 320px in light/dark, and generation Card with a filled
  time-range and focused weeks field at 1440px in light/dark. Labels remain readable, native input borders
  indicate focus and no new clipping is visible. No screenshots or logs with account/player information
  are committed. Shared browser is left on the supplied assembly route at 1440px in dark mode for review.
- Initial test harness incorrectly expected desktop generation fields on mobile and sampled a transitioning
  label background. Corrected the test to select desktop-only options before resizing, assert actual mounted
  field counts and await native color/background transitions. These were harness failures, not new UI defects.
  Initial spec lint found an unused expression and three non-null assertions; final lint has none.
- Exact final commands:

  ```powershell
  npx prettier --write apps\app\config\theme.preset.ts apps\app-e2e\src\floatlabel-contrast.spec.ts docs\design-refresh\work-items\DR-031-floatlabel-contrast.md docs\design-refresh\backlog.md
  $env:BASE_URL='http://localhost:3000'
  npx nx run app-e2e:e2e --args="--project=chromium --grep=assembly.FloatLabel --workers=1" --skipNxCache --output-style=static
  npx nx run-many --targets=lint --projects=app,app-e2e --output-style=static
  npx nx run app:build:production --output-style=static
  git --no-pager diff --check
  ```

- Final lint: both affected projects execute and pass, zero warnings/errors (3.5 seconds).
- Final production build: application executes and passes with 29 cached dependency tasks (25.7 seconds).
  Existing 1.60MB initial-bundle warning remains below the 2MB error limit; existing CommonJS and cached
  dependency dynamic-import warnings also remain. No build-success-as-visual-review claim.
- Existing localhost server reused; no server launch, dependency installation or admin/operational mutations.
  Live browser only changes in-memory time-range selection and theme/viewport; no save/download/generate actions.
  One live animation wait was canceled during a responsive/theme transition; fresh state and settled
  computed-color checks produced the complete final matrix. No hidden application catch or workaround.
- Other browsers, real screen-reader use, mounted English/French, complete permission/state matrices,
  invalid/disabled FloatLabels, AutoComplete suggestion selection, full legacy suites and exhaustive
  SSR/hydration checks: not run. Existing markup/state bindings are unchanged, but that is not runtime proof.
  Navigation-aborted GraphQL requests recur on reload, as already recorded for the shell; no clean-console claim.
- Utility/style comparison: unchanged zero class lists on the four FloatLabels; no SCSS/CSS/style workaround.
  Native semantic-token configuration is the shared styling mechanism, not a new wrapper or smart/dumb split.
- Discoveries: desktop-only generation fields are existing behavior, not a new backlog item.
  Other native control contrast work remains in DR-032/DR-033; do not expand this slice.
- Exceptions: no styling exception. User subsequently approved completion with the verification limits below.
- Review continuation, 2026-12-04: existing `main` contains exactly the four uncommitted slice files above;
  preserved their implementation without application edits or starting another slice. Fresh source search
  confirms the same four FloatLabel declarations. The recorded Prettier command reports all four unchanged;
  the exact uncached Chromium command passes again, four cases in 16.1 seconds.
  The recorded affected-project lint command passes with both targets from cache; `git --no-pager diff --check`
  passes. Production build and the complete live visual matrix are prior evidence, not rerun here.
  Reopened the supplied live assembly route and inspected its dark captain-field crop for user review.
  A first screenshot selector matched multiple regions; the specific captain region succeeds.
  The previously recorded transition-aborted console error recurs; no clean-console claim.
  Other-browser, screen-reader, localization, permission/state and SSR/hydration limits remain unchanged.
  At that point user visual approval was still required and status remained Review.
- Approval, 2026-12-04: user selected `Approve DR-031 with documented limits and commit`, then clarified
  that they had already committed and pushed the implementation and requested only the backlog update and commit.
  Fresh local status is clean and commit `b2effab7` contains all four slice files.
  Record approval and reconcile the backlog plus this directly related brief only; no application edits or push.
  Completion accepts the recorded other-browser, screen-reader, localization, permission/state and SSR/hydration
  limits; unchecked criteria remain unchecked, not represented as passed.
  This documentation-only follow-up needs no additional application lint/build/test run.
- Exact next action: commit only this approval/status handoff on existing `main`. In a later invocation,
  separately scope DR-032 using fresh mounted consumers and native PrimeNG evidence; do not start it here.
