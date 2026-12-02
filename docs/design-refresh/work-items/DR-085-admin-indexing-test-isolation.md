---
title: 'DR-085: Admin indexing test isolation'
description: 'Isolate indexing rendered-copy tests from unrelated sync-dashboard authentication dependencies.'
---

## Identity

- ID: DR-085. Authoritative status: [backlog](../backlog.md).
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Related completed slices: [DR-055a](DR-055a-indexing-static-copy.md) and
  [DR-055b](DR-055b-indexing-feedback.md). No incomplete prerequisites.
- DR-059 default zone.js setup and DR-084 historical unresolved resources remain separate.
- Design rules: [design refresh](../README.md).

## Scope

- Real mounted consumer: `/admin?tab=0`.
  [Root routes](../../../apps/app/config/app.routes.ts) lazy-load
  [admin routes](../../../libs/frontend/pages/admin/src/lib.routes.ts), which mount
  [PageAdminComponent](../../../libs/frontend/pages/admin/src/pages/admin/page-admin.component.ts).
- Nx project: `frontend-pages-admin`.
- Change only the rendered-copy fixture in the existing
  [admin spec](../../../libs/frontend/pages/admin/src/pages/admin/page-admin.component.spec.ts).
- Replace the unrelated sync child with a test-only standalone stub, retaining the real parent template,
  native PrimeNG controls, translation assets and existing assertions.
- Preserve all production routes, data, permissions, indexing payloads, notifications, localization and styling.
- Exclude sync integration behavior, application component extraction, dependencies, global/shared changes,
  Jest configuration/setup repairs, operational mutations and browser/server changes.

## Baseline and approach

- Fresh full admin spec with the existing tournament zoneless setup: ten operational tests pass;
  all five rendered-copy tests fail during fixture creation on `this.auth.token is not a function`.
- The real sync child initializes
  [SyncPlansTabService](../../../libs/frontend/pages/sync-admin/src/lib/components/sync-plans-tab/sync-plans-tab.service.ts),
  whose auth-token effect is outside indexing-copy coverage.
- Use `TestBed.overrideComponent` to remove only `SyncDashboardComponent` and add a same-selector empty stub.
  Existing [tournament admin tests](../../../libs/frontend/pages/tournament/src/pages/admin/page-admin.component.spec.ts)
  use this pattern for independently tested tabs.
- Do not add a token mock to grow this fixture into sync integration coverage, suppress unknown-element checks,
  replace the parent template or weaken assertions.
- Empty inline templates are limited to test doubles, following existing test conventions;
  no production template or design-rule exception is needed.
- After isolating the sync child, native PrimeNG Tabs reaches its `ResizeObserver` setup, absent from jsdom.
  Add the same suite-local observer mock used in the tournament admin tests and restore the original global afterward.
  This supports the real parent controls without altering shared test setup or claiming geometry verification.
- Application utility/style comparison: no production changes; classes, colors, markup and styles stay untouched.
- Before/after evidence is automated fixture output, not screenshots: no visual change is proposed.
  Light/dark, viewport, accessibility and SSR browser checks do not apply to a test-only fixture repair.
  This does not complete any unverified DR-055a/DR-055b browser criteria.
- No dumb/smart extraction: this slice repairs a test boundary, not shared presentation structure.

## Implementation checklist

- [x] Confirm mounted consumer, exact failure, prior art and one independently reviewable slice.
- [x] Isolate the sync child without changing application code or existing indexing assertions.
- [x] Format every changed file with the repository formatter.
- [x] Run the fifteen existing tests together and relevant Nx lint/build checks.
- [x] Reconcile DR-084 and record default-run limitations without repairing unrelated setup.
- [x] Persist results and the exact next action in the backlog.

## Acceptance and verification

- [x] All five rendered-copy tests pass with real en/nl_BE/fr_BE assets and native label associations.
- [x] Locale switching retains the same checkbox nodes and selected form value.
- [x] Localized select-all/select-none still avoid indexing mutations.
- [x] All ten operational-feedback tests continue to pass alongside rendered-copy tests.
- [x] Focused admin lint/build pass.
- [x] No production UI, classes, colors, SCSS, component APIs, dependency or shared test-setup changes.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

- Baseline command:

  ```powershell
  npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand --setupFilesAfterEnv=../tournament/src/test-setup.ts" --output-style=static
  ```

  Result: five rendered-copy failures on `auth.token`, ten operational-feedback passes, fifteen tests total.
  DR-084's unresolved-template/style-resource error was not reproduced; this does not prove it fixed.

- After implementation, the first uncached run reaches missing `ResizeObserver` in native Tabs;
  ten operational tests pass and five rendered-copy tests fail. The scoped observer mock fixes that fixture dependency.
- Passed full project suite, explicitly bypassing both Nx and Jest caches:

  ```powershell
  npx nx run frontend-pages-admin:test --args="--runInBand --no-cache --setupFilesAfterEnv=../tournament/src/test-setup.ts" --skipNxCache --output-style=static
  ```

  One suite, fifteen tests pass. No name/path filtering or skipped tests.
  The five original rendered-copy tests now reach and pass their existing assertions;
  no extra tests are needed to demonstrate this repair.
  Existing ts-jest warnings concern `isolatedModules` with `emitDecoratorMetadata`; no configuration changes.

- Passed `npx nx run-many --targets=lint,build --projects=frontend-pages-admin --output-style=static`:
  twelve tasks, eleven cached. Admin lint has zero errors/warnings.
  Final fixture change also passes `npx nx run frontend-pages-admin:lint --output-style=static` uncached.
- Failed default command, before assertions:

  ```powershell
  npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand" --output-style=static
  ```

  Missing `zone.js` from the default zone setup reproduces DR-059. No dependency or setup repair in this slice.

- DR-084 reconciliation: no unresolved template/style resources in the fresh baseline or either uncached after run.
  The original historical failure is not reproduced, not declared fixed. Keep DR-084 open for separate investigation.
- Repository Prettier ran on the spec, this brief and backlog; registry alignment changes outside the new focus/row
  are formatter-only. `git diff --check` passes; Git warns about future LF-to-CRLF conversion, not whitespace errors.
  Files are written with LF; no unrelated application files are changed.
- Visual review: not applicable to this test-only change; no live application or browser operations.
  Inherited DR-055a/DR-055b browser, accessibility and SSR limits remain unverified.
- Reusable decision: isolate unrelated tab children using the existing standalone fixture-stub pattern.
- Exceptions: none.
- Approval on 2026-12-02: user selected `Approve DR-085 and commit`, and `Nothing else`, after disclosure
  of the default zone.js limitation and test-only scope. Approval is not a pass for the failed default command
  or inherited unverified browser/accessibility/SSR criteria.
- Result: Done by explicit approval; scoped tests pass using the disclosed existing setup override.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 projects pass.
  Twelve reproduce recorded `@nx/dependency-checks` failures: backend-health, backend-seo, shared, backend-ranking,
  backend-authorization, backend-search, i18n, backend-translate, utils, backend-database,
  frontend-modules-translation and backend-graphql. Admin lint passes; no unrelated repairs.
- Approved commit scope: only the fixture, this brief and backlog on existing `main`.
- Exact next invocation: separately scope DR-084 historical-resource-error reconciliation using its original
  recorded failing command; current baseline and uncached checks do not reproduce it. Not started.
- No push, new branch/worktree or second implementation slice.
