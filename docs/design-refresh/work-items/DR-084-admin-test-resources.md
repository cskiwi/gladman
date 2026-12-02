---
title: 'DR-084: Admin test resource-error reconciliation'
description: 'Reconcile the historical unresolved admin template/style error without changing test infrastructure.'
---

## Identity

- ID: DR-084. Authoritative status: [backlog](../backlog.md).
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Investigation-only slice, following the explicit next action from
  [DR-085](DR-085-admin-indexing-test-isolation.md).
- Historical evidence: [DR-055a](DR-055a-indexing-static-copy.md);
  subsequent non-reproduction: [DR-055b](DR-055b-indexing-feedback.md) and DR-085.
- No incomplete prerequisites. Default missing zone.js remains separate under DR-059.
- Design rules: [design refresh](../README.md).

## Scope

- Confirmed source consumer: `/admin?tab=0`, through
  [root routes](../../../apps/app/config/app.routes.ts) and
  [admin routes](../../../libs/frontend/pages/admin/src/lib.routes.ts).
- Nx project: `frontend-pages-admin`; inspect the existing
  [admin spec](../../../libs/frontend/pages/admin/src/pages/admin/page-admin.component.spec.ts)
  and [Jest configuration](../../../libs/frontend/pages/admin/jest.config.ts).
- Reconstruct the recorded external CommonJS zoneless setup and retry its command shape against current source.
- Compare with the existing
  [tournament zoneless setup](../../../libs/frontend/pages/tournament/src/test-setup.ts),
  bypassing both Nx and Jest caches.
- Preserve production components, real templates, styles, routes, translations, permissions and mutations.
- Exclude application implementation, fixture changes, dependencies, Jest configuration/setup repairs,
  live indexing, browser/server operations and other design-refresh slices.
- No dumb/smart extraction: this is a historical test-run investigation, not repeated presentation structure.
- No application styling changes; utility classes, colors and styles remain unchanged.
- Browser light/dark, viewport, accessibility and SSR checks are not applicable to this investigation.
  Inherited DR-055a/DR-055b browser verification limits remain unchecked.

## Baseline and approach

- DR-055a records five failures at `TestBed.configureTestingModule` on unresolved `templateUrl`/`styleUrl`.
  Its temporary CommonJS setup called `setupZonelessTestEnv` with both strict unknown-element/property options.
- That setup and alternate diagnostic configurations were removed. Their exact original bytes are unavailable;
  reproducing documented semantics is not an exact replay of the deleted files or historical source.
- DR-085 subsequently passed all fifteen current tests with a repository TypeScript zoneless setup,
  with both caches disabled. It changed only fixture isolation and a suite-local ResizeObserver mock.
- First retry the documented external setup shape, then use the existing repository setup as a control.
  Do not invent a root cause or configuration repair if the historical error cannot be reproduced.
- Before/after evidence consists of command outcomes, not visual screenshots.

## Investigation checklist

- [x] Confirm mounted consumer, historical evidence and bounded scope.
- [x] Reconstruct external setup semantics and run the current full admin spec.
- [x] Compare cache-independent external and repository setup outcomes.
- [x] Record default-run limitation separately from resource resolution.
- [x] Remove temporary diagnostics and format changed documentation.
- [x] Persist results and the exact next action in the backlog.

## Acceptance and verification

- [x] Record exact commands and distinguish resource failures, unrelated setup failures and assertion results.
- [x] Reproduce the historical resource error or explicitly document bounded non-reproduction.
- [x] Preserve every current test and production file without configuration/dependency changes.
- [x] Explain which historical conditions cannot be reconstructed.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

- Resolved Nx test target runs `jest` from `libs/frontend/pages/admin` through `nx:run-commands`.
  The admin setup uses `setupZoneTestEnv`; the existing tournament setup uses `setupZonelessTestEnv`
  with `errorOnUnknownElements: true` and `errorOnUnknownProperties: true`.
- Reproduced the historical resource-error signature on current source using an external `.cjs` setup:
  five rendered-copy cases fail at `TestBed.configureTestingModule` with unresolved
  `PageAdminComponent` template/style resources; ten operational-feedback tests pass.
- Control using the existing repository `.ts` zoneless setup: one suite, all fifteen tests pass.
- Narrowed comparison: external `.ts` setup in the same diagnostic directory, with byte-identical contents
  to the external `.cjs`, also passes all fifteen tests.
  SHA256 for both formatted setup files:
  `D9DC1F71E9E260748BBE14EE9A15258CC5AB59391C813C98DDF1552A1C488A47`.
- All three comparisons use `--no-cache` and `--skipNxCache`; none relies on cached task or Jest output.
  No selectors omit tests. The same current spec and component run in every comparison.
- This establishes a setup-extension/transform-path boundary, not a component regression or an external-directory
  restriction. The configured transform expression matches `.ts`, `.mjs`, `.js` and `.html`, but not `.cjs`.
  The installed preset's
  [compiler](../../../node_modules/jest-preset-angular/build/compiler/ng-jest-compiler.js)
  registers the resource-replacement and Angular JIT transforms.
  Exact internal initialization/transform ordering is not established by these comparisons;
  do not infer that merely adding `.cjs` to the transform regex would be a safe fix.
- The original DR-055a setup bytes, temporary alternate configurations and historical runtime state are unavailable.
  This reproduces the documented error signature and setup semantics, not an exact replay of that environment.
  DR-085's successful repository-setup checks and DR-055a's failure are therefore compatible observations.
- Default admin setup still fails before any assertions with missing `zone.js` (DR-059).
  The resource-error diagnostic does not repair or supersede that independent limitation.

### Exact diagnostic commands

The temporary files lived outside the worktree and used the following identical body:

```javascript
const {
  setupZonelessTestEnv,
} = require('C:\\Users\\glenn\\Documents\\Code\\cskiwi\\gladman\\node_modules\\jest-preset-angular\\setup-env\\zoneless');

setupZonelessTestEnv({
  errorOnUnknownElements: true,
  errorOnUnknownProperties: true,
});
```

Run from the repository root; the diagnostic directory below identifies the executed files, not a durable dependency.
To repeat later, recreate the two identical files in a disposable session directory and update `$diagnostics`.

```powershell
$diagnostics = 'C:\Users\glenn\.copilot\session-state\9ef81641-280d-40d7-a4b6-dde6a711407d\files'
$setup = Join-Path $diagnostics 'dr-084-zoneless.cjs'
npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand --no-cache --setupFilesAfterEnv=$setup" --skipNxCache --output-style=static
```

- Failed: one suite, five unresolved-resource failures and ten passes; 7.795 seconds.

```powershell
npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand --no-cache --setupFilesAfterEnv=../tournament/src/test-setup.ts" --skipNxCache --output-style=static
```

- Passed: one suite, fifteen tests; 8.041 seconds.

```powershell
$setup = Join-Path $diagnostics 'dr-084-zoneless.ts'
npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand --no-cache --setupFilesAfterEnv=$setup" --skipNxCache --output-style=static
```

- Passed: one suite, fifteen tests; 7.849 seconds.
  Both passing runs emit the existing ts-jest `isolatedModules`/`emitDecoratorMetadata` warning.

```powershell
npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Failed before assertions: missing `zone.js`; zero tests run; 1.306 seconds. DR-059 remains open.

### Result and next action

- Investigation complete and explicitly approved on 2026-12-02; the backlog uses Done.
- No production, test, configuration, dependency or generated files changed.
  No application utility/style changes or component extraction; no live operations, browser use or new worktree.
- Both named temporary setup files removed. Repository Prettier ran on both changed documents;
  final formatting and whitespace checks cover only this documentation handoff.
- Lint/build not run: this slice changes documentation only; existing tests were executed as investigation evidence.
- Browser light/dark, viewport, accessibility and SSR checks not run and not applicable to this slice.
  No inherited DR-055a/DR-055b verification limit is checked off.
- No repository setup repair is warranted by this evidence: the existing TypeScript zoneless override already
  executes the complete current suite. Default setup repair remains separately scoped under DR-059.
- User selected `Approve DR-084 and commit`, and `Nothing else`, after disclosure of the reproduced `.cjs`
  failure, passing `.ts` controls and internal-cause/default-setup limits.
  Approval closes this diagnostic record, not the failing commands or inherited browser verification gaps.
  No claim that the historical setup or default zone setup was repaired.
- Approved commit scope: this brief and backlog only on existing `main`; no push or second slice.
- Exact next invocation: separately scope DR-059 default setup repair; not started here.
  Do not repeat DR-084 solely because earlier historical handoffs said the error was not reproduced.
- Exceptions: none.
