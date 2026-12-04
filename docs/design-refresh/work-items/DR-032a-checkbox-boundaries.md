---
title: 'DR-032a: Unchecked Checkbox boundaries'
description: 'Verify and correct native unchecked Checkbox boundaries without restyling pages or other controls.'
---

## Identity

- ID: DR-032a; parent DR-032 remains open for secondary Buttons and any remaining contrast work.
- Status: authoritative in the [backlog](../backlog.md).
- Dependencies: approved shared theme and DR-031; no open prerequisite.
- Design rules: [rollout](../README.md).

## Scope

- Existing clean `main`, 2026-12-04; no new branch or worktree.
- Mounted consumer: [root routes](../../../apps/app/config/app.routes.ts) loads competition,
  [feature routes](../../../libs/frontend/pages/competition/src/lib.routes.ts) mounts `/competition/assembly`,
  [page template](../../../libs/frontend/pages/competition/src/pages/assembly/page-assembly.component.html)
  renders the [assembly](../../../libs/frontend/pages/competition/src/pages/assembly/components/assembly/assembly.component.html)
  select-all, regular-player and backup-player native Checkboxes.
- The supplied live assembly route confirms real rendered Checkboxes.
  Desktop-only pool controls must not be added to mobile for testing.
- Narrow consumer: [tournament routes](../../../libs/frontend/pages/tournament/src/lib.routes.ts) mounts
  `/tournament/create`; its official Checkbox belongs to the real creation form.
  Test only an intercepted synthetic club and in-memory input; never submit.
- Additional live shared consumer: `/clubs/smash-for-fun?tab=players` mounts the
  [player-list MultiSelect](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-players-tab.component.html).
  Its native header/option Checkboxes also inherit the component tokens.
- Affected projects: `app` (shared preset), `app-e2e` (focused native-control regression checks).
- Scope unchecked default/hover/focused boundaries and their actual adjacent backgrounds.
  Preserve native checked colors, invalid-state priority, disabled semantics, forms, labels, routes and permissions.
- Exclude secondary Buttons, other control contrast, primary palette, page markup/styles/logic,
  dependencies, operational writes and exhaustive permission/browser matrices.

## Baseline and proposed approach

- Historical evidence reports unchecked borders at 1.48:1 light / 1.40:1 dark.
  Fresh source has a newer dark form-field border mapping; do not assume those old ratios still apply.
- Current safe-fixture baseline: all three light cases fail at **1.4795:1**; all three dark cases pass.
  Dark default/focus border is **3.7502:1**, hover **5.3598:1**, focus ring **9.0356:1**.
  Correct only the light boundary; the historical dark failure is not reproduced.
- Installed Aura Checkbox maps root border and focus border to `{form.field.border.color}`,
  hover border to `{form.field.hover.border.color}` and checked colors to primary tokens.
- Measure native rendered colors before implementation. Correct only failed Checkbox states with existing
  semantic tokens in the shared preset; explicitly preserve dark mappings if a light branch is introduced.
- Direct PrimeNG is appropriate: all consumers already share the same native control and theme.
  A smart/dumb wrapper would add indirection without consolidating any duplicated styling.
- Utility/style baseline and result: no template or utility changes; zero new CSS/SCSS.

## Implementation checklist

- [x] Confirm real mounted consumers and split the broad parent into one bounded child.
- [x] Reproduce current boundary failure with safe data.
- [x] Use native semantic component tokens only where required.
- [x] Preserve checkbox behavior and verify representative shared consumers.
- [x] Record exact validation, remaining work and review requirements.

## Acceptance and verification

- [x] Tested enabled unchecked default/hover/focused boundaries meet 3:1 against interior and adjacent surfaces.
- [x] Native keyboard focus remains visible and creation-form Space/label toggles preserve state and accessible names.
- [x] Tested checked border/background retain primary colors; primary palette is unchanged.
- [x] Light/dark and 320px/1440px mounted consumers remain within bounds.
- [x] Zero new authored palette colors, utilities, CSS/SCSS, inline styles or pt/dt bindings.
- [x] Focused existing Nx browser/lint/build checks pass.
- [ ] Disabled/invalid/indeterminate Checkbox interaction and visual matrices.
- [ ] Exhaustive shared-consumer, screen-reader, localization, invalid-state and SSR/hydration checks.
- [x] User approves completion with the disclosed verification limits (2026-12-04).

## Evidence and handoff

- Changed scope: [preset](../../../apps/app/config/theme.preset.ts),
  [browser spec](../../../apps/app-e2e/src/checkbox-contrast.spec.ts), this brief and backlog.
  Only production change: light Checkbox root default/focus borders reference `{text.muted.color}`,
  and hover references `{text.hover.muted.color}`. Explicit dark mappings retain the native form-field tokens.
  No application component extraction, markup, form binding, logic, translation, dependency or permission changes.
- Before: fresh three-case light baseline fails at **1.48:1** on the actual white Card/form-field surface.
  After: all three light cases measure **4.87:1** default/focused and **8.46:1** hover.
  Native unchanged focus ring is **3.65:1** against the Card.
  Dark remains **3.75:1** default/focused, **5.36:1** hover and **9.04:1** focus ring.
  Both interior and exterior boundary measurements pass 3:1.
  Measurement resolves computed colors into canvas sRGB with ancestor-background compositing and
  WCAG relative luminance, after native transitions.
- Six final uncached Chromium cases pass (12.8 seconds). Four exercise tournament creation at 320/1440px
  in light/dark; two exercise assembly's real desktop select-all and its absence after switching to mobile.
  Coverage: explicit accessible names, native input keyboard focus, default/hover/focused boundaries,
  numeric outline contrast, semantic border mapping (including preserved dark behavior), Space checked/unchecked,
  exact checked primary border/background, label pointer toggles and creation Checkbox viewport bounds.
  The assembly fixture intentionally has no players; it does not claim per-player or select-all domain toggling.
- Synthetic club/team data and intercepted GraphQL reads only; unknown operations fail explicitly.
  Validation endpoint is intercepted. No server launch, dependencies, admin action or operational writes.
  Creation submission stays disabled; its empty name is never filled or submitted.
- Inspected actual creation-form Card screenshots in both themes at 320px and 1440px, including native
  unchecked keyboard focus. Boundary and outline remain visible without label clipping or new overflow.
  No account/player screenshots or logs are committed. The initial dark narrow crop was too tight to
  assess the outline; the full form Card screenshots provide the surrounding-surface context.
- Additional live shared-consumer check: club player-list MultiSelect header Checkbox measures **4.87:1**
  light and **3.75:1** dark on its native overlay. Open and targeted-combobox Escape close with restored
  trigger focus pass, without changing filters. An untargeted Escape left the overlay open; a subsequent
  hidden-state wait timed out. Fresh observed combobox targeting and Escape succeed. No clean blanket
  overlay-interaction claim or production workaround is made from the initial unsuccessful input.
- Source inventory: 28 authored native Checkbox declarations in 16 templates across competition, club,
  tournament, player, indexing and sync administration. No authored Checkbox-specific SCSS overrides found.
  Additional native MultiSelect consumers include tournament enrollment filters and scheduling.
  The shared token change affects these native controls too; only the representative mounted consumers above
  were exercised, not every permission-gated form or overlay.
- Disabled unchecked controls inherit the new light neutral border through the native root token and retain
  native disabled opacity/background/interaction rules. Checked, checked-disabled and invalid token mappings,
  dimensions, focus-ring tokens and transition rules are untouched. This is source evidence, not a passed
  disabled/invalid/indeterminate runtime matrix.
- Exact final commands:

  ```powershell
  npx prettier --write apps\app\config\theme.preset.ts apps\app-e2e\src\checkbox-contrast.spec.ts docs\design-refresh\work-items\DR-032a-checkbox-boundaries.md docs\design-refresh\backlog.md
  $env:BASE_URL='http://localhost:3000'
  npx nx run app-e2e:e2e --args="--project=chromium --grep=native.Checkbox --workers=1" --skipNxCache --output-style=static
  npx nx run-many --targets=lint --projects=app,app-e2e --output-style=static
  npx nx run app:build:production --output-style=static
  git --no-pager diff --check
  ```

- Final affected lint passes with zero warnings/errors; app is cached and e2e lint executes (3.5 seconds).
  Production build passes (26.3 seconds), application executes with 29 cached dependency tasks.
  Existing 1.60MB initial-bundle, CommonJS and cached dependency dynamic-import warnings remain.
  Build success is not visual or exhaustive SSR/hydration evidence.
- Initial harness hovered the decorative box obscured by the real input, causing dark-case timeouts.
  Corrected to hover the native input. Corrected baseline then yields three light failures/three dark passes.
  Initial spec lint also caught an unused expression and conditional-in-test warning; final lint has neither.
- Not run: other browsers, screen reader, mounted English/French, complete permission/shared-consumer matrix,
  disabled/invalid/indeterminate Checkbox states, full legacy suites, operational workflows and exhaustive
  SSR/hydration. Existing navigation-aborted transition errors recur in the shared browser; no clean-console claim.
- Browser plugin installation is present, but its running Host does not match the Plugin.
  Diagnostic versions: Plugin 0.2.1, Extension 0.2.2, running Host 0.1.0; active installation Host 0.2.1.
  Restart Chrome/Edge to reconnect to the active Host. No repair or browser restart performed.
  Use the available shared VS Code browser page and existing Playwright tooling instead.
- Exceptions: none. Native semantic preset configuration is the single shared styling mechanism.
- Approval, 2026-12-04: user selected `Approve DR-032a with documented limits and commit`, and `Nothing else`.
  This closes the child with the disclosed other-browser, screen-reader, localization, shared-consumer,
  disabled/invalid/indeterminate, operational and SSR/hydration limits; unchecked criteria remain unchecked.
  Approval does not claim the unperformed checks passed.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 projects pass from cache;
  12 reproduce the previously recorded dependency-check failures (13.0 seconds). Affected app/e2e lint remains green.
  No unrelated dependency manifests or lint findings are changed.
  Final formatter and whitespace checks pass; Git emits existing LF-to-CRLF conversion warnings.
  Backlog table alignment outside the new focus/status entries is repository-formatter-only.
- Commit only these four approved implementation/test/handoff files on current `main`; no push.
  Parent DR-032 stays open for secondary Button text/borders/focus and any remaining Checkbox-state audit.
- Exact next invocation: separately scope secondary Button contrast as the next DR-032 child using fresh
  mounted consumers and native PrimeNG evidence. Do not start it as part of this approved child.
