---
title: 'DR-086f: Model-backed sub-event and survey tests'
description: 'Restore existing domain models and repair club-local Jest model loading after review feedback.'
---

## Identity

- ID: DR-086f. Authoritative status: [backlog](../backlog.md).
- Parent: [DR-086](DR-086-club-builder-model-import-isolation.md); prerequisite DR-059 is complete.
- Selected on 2026-12-04 on existing `main`. Preserve the unrelated staged lockfile change.
- Design rules: [design refresh](../README.md).

## Original scope (superseded during review)

- Scope superseded during review on 2026-12-04: user requested existing models instead of test-driven types,
  including survey players, and tests that work with those models.
  Authorized corrective scope includes sub-event, survey matcher/import/editor declarations,
  directly dependent storage/specs and club-local Jest model loading.
  Prior data-boundary results below are provisional evidence, not acceptance of that approach.
- Nx project: `frontend-pages-club`; sub-event dialog data declaration, its spec and repository handoff.
- Fresh mounted-consumer evidence: [root routes](../../../apps/app/config/app.routes.ts) mount `/clubs`;
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts) mount `:clubId`.
  [Club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html) renders the
  permission-gated builder tab.
  [Builder template](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.html)
  routes the team card's `subEventClicked` to `openSubEventDialog`.
  [Builder implementation](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.ts)
  opens the real dialog with the current division, options, full division data and selected ID;
  its close handler applies only non-null results.
- Preserve all three original tests/assertions: labeled native choices, grouping/sorting, metadata/fallbacks,
  initial selection, exact confirmed ID, Auto-only state, cancellation and non-mutation.
- Declare only the model data fields read by the dialog using a type-only model import and typed plain fixtures.
  No entity construction or prototype behavior is used.
- Exclude UI markup/runtime behavior, other failing suites, earlier approved children, dependencies,
  Jest setup/transforms, shared/global styles, browser/server changes and live operations.
- No dumb/smart extraction: this repairs a data boundary, not repeated presentation.

## Provisional baseline and approach

- Default focused baseline with both caches disabled fails before assertions: zero tests, 3.085 seconds.
  Runtime fixture import reaches the model barrel, `club-player-membership.ts` and ESM `@nestjs/graphql`.
- Replace entity fixtures with a data-only projection; retain optional metadata and concrete division names.
- No markup, utilities, colors, styles, requests or runtime control flow will change.
  Browser/theme/viewport/accessibility/SSR checks are not applicable to this type/fixture-only repair;
  inherited visual limits remain unchecked.

## Provisional implementation checklist

- [x] Confirm completed prerequisite, mounted consumer and bounded child scope.
- [x] Reproduce the default uncached import failure.
- [x] Declare the data boundary and typed fixtures, preserving original assertions.
- [x] Format changed files; run focused tests, club lint/build and full-suite comparison.
- [x] Persist exact results and next action.

## Provisional verification (not approved)

- [x] All three original tests pass with default setup and both Nx/Jest caches disabled.
- [x] Concrete division names, optional metadata, sorting/grouping and native labels remain verified.
- [x] Exact selection/Auto payloads, cancellation and supplied-data non-mutation pass.
- [x] Full-suite comparison shows no new failures; remaining failures stay separately tracked.
- [x] Club lint/build pass; warnings and exact commands are recorded.
- [x] No model mock, entity cast, markup/runtime logic, setup, transform or dependency changes.
- [ ] User review or explicit approval with disclosed limits.

## Provisional evidence

- Implemented SubEventChoice as a Pick of exactly the six model fields read by the dialog:
  ID, name, minimum/maximum level and minimum/maximum base index. Optional metadata stays optional.
  Its model import is type-only; real builder entities remain structurally compatible.
- Spec fixtures are typed plain objects; no model mock, entity constructor or cast.
  All three original tests/assertions remain, using real native PrimeNG radio/button controls.
  Added literal current/choice-name assertions and explicit supplied-array/current-metadata preservation evidence.
- Utility/style comparison: zero production markup, utilities, colors or stylesheet changes.
  Production changes are data declarations only; no runtime control flow, requests or controls change.
- No shared presentation abstraction is warranted; this follows the preceding data-only boundary pattern.
- Exceptions: none.

### Validation

Run from the repository root on 2026-12-04:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-builder/sub-event-dialog.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Before: failed before assertions on the backend GraphQL ESM import; zero tests, 3.085 seconds.
- After: one suite, three tests pass, 5.024 seconds. Default setup and both caches disabled.
  Existing ts-jest decorator-metadata warnings remain.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Fifteen suites pass, one fails imports; all sixty-two executed tests pass, 41.519 seconds.
- Only remaining failure: club-team-builder-tab, before assertions on the same backend GraphQL ESM import.
  No new failures compared with DR-086e; no full-suite-green claim.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, none cached, 48.3 seconds. Thirty-seven existing lint warnings, zero errors.
  Production build checks the template and real builder consumer's structural compatibility.
- Repository Prettier ran on all five changed files before validation; handoff formatted again after results.
- Browser light/dark, narrow/wide, focus/contrast and SSR checks not run: no markup/runtime styling change.
  These are not inferred from tests/build; inherited visual verification limits remain unchecked.
- No dependencies installed, browser/server changes, live operations, commits or pushes.
  Unrelated staged lockfile remains untouched.

## Corrected implementation and handoff

- User rejected the provisional approach: "revert to using our models (also for the playersurvey)
  and make the tests work with them". No completion or commit approval.
- Removed SubEventChoice, SurveyPlayer and EditSurveyPlayer; restored CompetitionSubEvent, Player and existing
  TeamBuilderPlayer declarations in the dialogs, matcher and directly dependent import-player storage.
- Fixtures construct real Player, RankingLastPlace and CompetitionSubEvent models; all original assertions remain.
  Removed the DR-086a/b/c model mocks. The unrelated pre-existing team-edit mock is unchanged.
- API display-name/ranking regressions remain. Fixtures override only the model's display-name property when
  simulating an API-supplied name different from its getter. Other fixtures use the real getter.
- Search mappings retain the existing plain API objects and their original `as Player` boundary assertions:
  the partial search endpoint does not return entity methods/full fields. Restoring these pre-existing assertions
  preserves runtime output, including API display names, without constructing backend entities in production.
  No `as any`, new DTO, model mock or test entity cast is introduced.
- Club-local Nx test command launches Jest with `node --experimental-vm-modules`.
  Dependencies are left untransformed, so native ESM imports and `import.meta.url` remain intact.
  Angular source/tests still use the existing transformer and strict zoneless bootstrap.
- Scope includes the three dialogs/matcher, directly dependent builder storage, seven DR-086 specs,
  club Jest/Nx configuration and historical child handoff corrections. No global configuration or dependency changes.
- No production template, controls, runtime control flow, requests, stylesheet or shared presentation changes.
  No dumb/smart extraction is warranted for this model-loading correction.
- A transient `NODE_OPTIONS=--experimental-vm-modules` diagnostic failed before assertions with
  `module is not defined` in transformed Angular core. It was not persisted; no global environment changes.
- Allowlisting Nest dependencies for CommonJS transformation also failed before assertions at
  `@nestjs/common/utils/load-package.util.js`, which uses `import.meta.url`.
- Native VM loading with an ESM-aware Angular transformer advanced further but failed at fdir's
  `createRequire(import.meta.url)` because the transformer targets ES2016 and strips import metadata.
  Leaving dependencies untransformed resolved this cause without rewriting dependency code or adding mocks.
  Transient ESM transformer/allowlist settings were removed; no shell environment override is needed.
- The initial native-loading diagnostic passes the previously failing builder-tab suite:
  ten tests, 7.723 seconds. It is not the final default-command validation.

### Final acceptance

- [x] Existing models replace all three test-driven types and DR-086a/b/c model mocks.
- [x] All original tests/assertions pass with actual model-backed fixtures and real PrimeNG controls.
- [x] Concrete names, grouping/metadata, selection/cancel/non-mutation and API names/rankings pass.
- [x] Full default club suite passes with both Nx/Jest caches disabled and no shell overrides.
- [x] Club lint/build pass; directly dependent production consumers remain compatible.
- [x] No production markup/runtime/style, dependency or shared/global setup changes.
- [x] Updated historical child notes, authoritative backlog and exact next action.
- [x] User review or explicit completion approval of this corrected approach.

### Final validation

Run from the repository root on 2026-12-04:

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Passed: sixteen suites, seventy-two tests, 31.084 seconds. Both caches disabled; no `NODE_OPTIONS` override.
  The persistent Nx command supplies the VM flag. All seven originally failing suites now execute and pass.
  The full suite covers all seven changed specs and the remaining existing consumers; no assertion removed.
- Existing ts-jest decorator-metadata and Angular dynamic-import warnings remain; Node reports its VM-module
  experimental warning. No silent errors or claimed browser validation.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, ten cached, 8.0 seconds. Club lint and production build execute.
  Thirty-seven existing lint warnings, zero errors. Build verifies restored consumer/model compatibility.
- Prettier ran on all changed files before validation; handoff formatted again after final evidence.
- Browser light/dark, narrow/wide, focus/contrast and SSR checks not run: no markup/runtime styling changes.
  Inherited visual limits remain unchecked. No installations, live operations, browser/server changes or push.
- This slice did not edit or stage the initially staged lockfile. At final inspection it matches HEAD and
  no longer appears in status; branch and HEAD are unchanged. Do not include it in an eventual scoped commit.
- Exceptions: no styling exceptions. Native VM module support requires the installed modern Node/Jest runtime;
  its experimental warning is disclosed rather than suppressed.

### Review and next action

- User selected `Approve corrected DR-086f with documented limits and commit`, and `Nothing else`,
  on 2026-12-04. Approval covers the restored models and working tests, absent browser checks, existing
  lint/ts-jest/Angular warnings and Node's experimental VM-module warning.
  Inherited visual criteria remain unchecked; approval is not evidence of unperformed checks.
- DR-086f and parent DR-086 are Done: all required children are reviewed and full-suite green is verified.
  The original test-driven type approach was rejected and is not retained.
- Approved commit contains only this correction and its repository handoff on existing `main`, without pushing.
- Required pre-commit command:

  ```powershell
  npx nx run-many --target=lint --output-style=static
  ```

  Twenty-two of thirty-four projects pass; twelve reproduce the recorded dependency-check failures
  in backend-authorization, backend-ranking, i18n, backend-search, utils, frontend-modules-translation,
  backend-health, backend-seo, backend-translate, shared, backend-database and backend-graphql.
  Club lint passes from cache; no unrelated fixes or full-workspace-green claim.
  Backlog table alignment outside the new focus/status rows is repository-formatter-only.

- No separate builder-tab data-boundary child is needed: the shared loading fix already passes its ten tests.
- After approval, the next candidate is scoping DR-030 shared header overflow at 320px with fresh consumer evidence.
  No Ready item currently exists; do not promote or implement another item in this invocation.
