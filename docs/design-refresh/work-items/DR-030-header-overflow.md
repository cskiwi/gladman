---
title: 'DR-030: Shared header overflow'
description: 'Keep the mounted shell controls within the viewport at 320px without hiding actions.'
---

## Identity

- ID: DR-030.
- Area: shared shell header responsiveness.
- Status: authoritative in the [backlog](../backlog.md).
- Dependencies: approved DR-003 shell; no open prerequisite.
- Design rules: [rollout](../README.md).

## Scope

- Confirmed consumer: browser and server bootstrap mount ShellComponent at the application root.
  [Browser bootstrap](../../../apps/app/src/main.ts), [server bootstrap](../../../apps/app/src/main.server.ts)
  and [root routes](../../../apps/app/config/app.routes.ts) confirm home, player, club, competition,
  tournament and admin consumers.
- Source: [shell template](../../../libs/frontend/components/shell/src/shell.component.html).
- Nx projects: `frontend-components`, `app`, `app-e2e`.
- Preserve logo/home navigation, mobile drawer, search, notifications, theme toggle, login/account,
  account-menu permissions and translations.
- Exclude page content, authentication logic, search behavior, theme/preset, dependencies, existing shell SCSS,
  unrelated shell/router observations and operational mutations.

## Baseline and approach

- Clean worktree on existing `main`, 2026-12-04; no branch/worktree creation.
- DR-016e recorded anonymous tools extending to x=338 with document client width 305 at viewport 320.
- Fresh authenticated browser at 320: document client/scroll widths 305/305, tools right=302.375.
  Controls already intrude into the intended right padding; flex items shrink to squeeze into a single row.
- Keep native PrimeNG login, Menu and Drawer. Allow the identity/tools row to wrap, preserve logo/control
  sizes and use an auto margin instead of an empty spacer. No new component earns its place:
  the shell is already the single real shared consumer-facing presentation.
- Browser-use plugin has no connected instances; the shared VS Code browser page is available through
  the existing page tools. Geometry checks use Playwright because snapshots cannot measure overflow.

## Implementation checklist

- [x] Confirm mounted consumers and bounded scope.
- [x] Preserve behavior/translations with a wrapping header row.
- [x] Keep native PrimeNG controls and avoid styling workarounds.
- [x] Record layout utility comparison and affected-consumer checks.
- [x] Record any unrelated discoveries without expanding scope.

## Acceptance and verification

- [x] Anonymous header controls and logo fit inside padded content at 320, 390 and 1440px in both themes.
- [x] Authenticated header controls fit at narrow/wide widths in both themes.
- [x] Mobile drawer and account menu retain keyboard access and dismissal, with focus restored to their triggers.
- [ ] Exhaustive visible-focus and contrast audit.
- [x] Search remains available on mobile/desktop; no control is hidden to solve overflow.
- [x] Zero new authored colors, SCSS, inline styles or PrimeNG pt/dt bindings.
- [ ] Routes, localization, permissions and SSR/hydration behavior remain unchanged.
- [x] Mounted route/header smoke checks pass; production behavior/translation declarations are unchanged.
- [x] Focused existing Nx lint/build/browser checks pass with exact results recorded.
- [ ] Required user visual review passes.

## Evidence and handoff

- Changed scope: shell template, new focused browser spec, this brief and backlog only.
  Template adds wrapping, mobile vertical padding and non-shrinking logo/tools; replaces the empty flex spacer
  with `ml-auto`. Three existing class lists gain seven layout utilities; removes one spacer and its utility.
  Increased utility count has a concrete layout purpose, not a styling workaround.
- No production TypeScript, SCSS, global/theme behavior or feature template changes. Existing shared shell
  remains the single presentation; no smart/dumb extraction or one-to-one PrimeNG wrapper is needed.
- Before: fresh anonymous Chromium reproduces scroll width 338 against client width 320 in both themes.
  Initial test setup exposed transient SSR/client duplicate search inputs; wait for one hydrated combobox.
  Drawer has native `complementary`, not `dialog`, semantics. Corrected the test locator, not the component.
- After: ten uncached Chromium checks pass (20.3 seconds), covering six anonymous theme/width combinations,
  theme-toggle interaction and four mobile keyboard drawer open/Escape/focus-restoration cases.
- Live authenticated home: all six 320/390/1440 theme combinations fit padded bounds.
  With the shared browser's scrollbar, client widths are 305/375/1425 and tools right edges are
  291/361/1404 respectively, in both themes. Account menu opens with Enter, dismisses with Escape and
  restores focus; authenticated mobile drawer does likewise. Wait for native overlay exit animations.
- All six supplied feature routes: competition, player, club, new tournament, imported finished tournament
  and assembly header checks pass at 320 dark and 1440 light; search remains visible.
  New tournament and assembly were additionally checked in all four narrow/wide theme combinations.
  Initial immediate-resize measurements caught the old desktop branch before the existing responsive signal
  settled; fresh checks wait for mobile menu/desktop nav before measuring and pass. No responsive logic change.
  These are header smoke checks, not page-content or operational-workflow acceptance.
- Header screenshot inspected at 320 light and 1440 dark: native controls remain readable, tools wrap below
  the identity row at 320, and the wide header retains its existing composition. No screenshot with account
  information is committed. Shared browser returned to home at 1440 in the original dark theme.
- Exact validation commands:

  ```powershell
  npx prettier --write libs\frontend\components\shell\src\shell.component.html apps\app-e2e\src\shell-responsive.spec.ts docs\design-refresh\work-items\DR-030-header-overflow.md docs\design-refresh\backlog.md
  $env:BASE_URL='http://localhost:3000'
  npx nx run app-e2e:e2e --args="--project=chromium --grep=anonymous.header --workers=1" --skipNxCache --output-style=static
  npx nx run-many --targets=lint --projects=frontend-components,app-e2e --output-style=static
  npx nx run app-e2e:lint --output-style=static
  npx nx run app:build:production --output-style=static
  git --no-pager diff --check
  ```

- Lint: component project passes with 38 existing warnings and zero errors. Initial browser spec lint had
  six conditional-test warnings; final spec separates drawer cases and uses Playwright's theme fixture.
  Final e2e lint passes with zero warnings/errors. No unrelated lint fixes.
- Production application build and 29 dependency tasks pass (1m17s). Existing initial-bundle budget warning:
  1.60MB against 1MB warning threshold; below the 2MB error threshold. No build-success-as-visual-review claim.
- Initial Nx CLI attempt consumed `--project=chromium` as an Nx project; forwarding via `--args` resolves it.
  First valid run was blocked by missing Playwright Chromium; restored only the existing browser binaries
  with `npx playwright install chromium`, then reproduced the actual overflow. No manifest/lockfile edits.
  Existing healthy localhost server was reused; no server start, database setup or operational mutation.
- Other browsers, full legacy e2e title smoke, full component unit suite, admin route UI, exhaustive contrast,
  other languages, full permission matrix and exhaustive SSR/hydration checks: not run.
  SSR-enabled page navigation/hydration renders usable headers; that is not exhaustive SSR proof.
- Existing `InvalidStateError: Transition was aborted because of invalid state` and navigation-aborted GraphQL
  requests recur during reload/navigation. Already recorded shell/router observations remain out of scope;
  no clean-console claim or hidden router fix.
- Repository formatter realigned existing backlog tables during the In progress update;
  unchanged table content is formatting-only.
- Review outcome: user selected `Approve DR-030 with documented limits and commit`, and `Nothing else`,
  on 2026-12-04. Authoritative status is Done by explicit approval with the disclosed unchecked limits.
  Approval is not evidence that unperformed checks passed; retain those unchecked criteria.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 projects pass
  (including both affected projects); 12 reproduce the already recorded `@nx/dependency-checks` failures.
  No unrelated dependency-manifest fixes. Approval authorizes only the four DR-030 files on existing `main`.
- Exceptions: none.
- Exact next invocation: separately scope DR-031 focused FloatLabel contrast with fresh mounted-consumer
  evidence and native PrimeNG investigation. No second implementation slice started; no push.
