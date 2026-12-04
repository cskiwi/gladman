---
title: 'DR-086d: Import-survey dialog fixture isolation'
description: 'Execute import-survey dialog regressions without importing backend model decorators.'
---

## Identity

- Current implementation note, 2026-12-04: [DR-086f](DR-086f-sub-event-data-boundary.md) supersedes
  SurveyPlayer after explicit user feedback, restoring Player declarations, actual model fixtures and
  club-local native ESM model loading. Original approval/evidence below remains historical.

- ID: DR-086d. Authoritative status: [backlog](../backlog.md).
- Parent: [DR-086](DR-086-club-builder-model-import-isolation.md); prerequisite DR-059 is complete.
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Nx project: `frontend-pages-club`; originally only the
  [import-survey spec](../../../libs/frontend/pages/club/src/components/team-builder/import-survey-dialog.component.spec.ts)
  and repository handoff.
- Fresh mounted-consumer evidence: [root routes](../../../apps/app/config/app.routes.ts) mount `/clubs`;
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts) mount `:clubId`.
  [Club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html) renders the
  permission-gated team-builder tab.
  Its [toolbar](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.html)
  calls `openImportDialog($event)`, whose
  [implementation](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.ts)
  opens ImportSurveyDialogComponent with club/system data and handles the returned results.
- Preserve all four existing tests and assertions: local upload validation, processing/failure/retry,
  empty/disabled states, named row actions, counts, manual selection, exact confirmation payloads,
  cancellation from every step and native confidence severities.
- User approved a bounded scope adjustment on 2026-12-02:
  `Replace this slice's mock with a data-only contract and typed fixtures (recommended)`.
  Include dialog/matcher type declarations, directly dependent imported-player storage and matcher spec.
  Remove the provisional model mock and entity casts in those fixtures.
- Exclude production UI behavior/markup, other failing suites, dependencies, Jest setup/transforms, shared/global styles,
  browser/server changes and live operations.
- No dumb/smart extraction: this repairs a data-only model boundary, not repeated presentation.

## Baseline and proposed approach

- Reproduce the default focused test with both Nx/Jest caches disabled before editing the spec.
- Superseding approach approved after initial checks: define a data-only SurveyPlayer contract matching the
  matcher query/search response, using type-only model field references. Plain typed fixtures carry fullName
  like API responses rather than reproducing a backend getter. Keep parser/matcher replacements and real controls.
- Retain literal rendered-player-name and matchedPlayerName assertions to verify the response data reaches the UI/payload.
- No markup, utilities, colors, SCSS or runtime component API changes. Browser/theme/viewport/accessibility/SSR checks
  are not applicable to this type/fixture-only repair; inherited visual checks remain unchecked.

## Implementation checklist

- [x] Confirm completed prerequisite, actual mounted consumer and bounded child scope.
- [x] Reproduce the default uncached import failure.
- [x] Isolate the model fixture, preserving all original assertions and concrete player names.
- [x] Format changed files; run focused tests, club lint/build and full-suite comparison.
- [x] Persist exact results, user feedback and next action.
- [x] Replace provisional mock with approved data-only contract and typed fixtures.
- [x] Revalidate the revised dialog/matcher boundary and direct consumer.

## Acceptance and verification

- [x] All four original tests pass with default setup and both Nx/Jest caches disabled.
- [x] Concrete rendered matched-player names and matchedPlayerName payload semantics are verified.
- [x] Plain API display names and hydrated rankings survive the matcher without backend entity behavior.
- [x] Upload/retry, actions, counts, payload identity, cancellation and severity assertions pass.
- [x] Full-suite comparison shows no new failures; remaining failures stay tracked separately.
- [x] Club lint/build pass; warnings and exact commands are recorded.
- [x] Only production data-type declarations change; no styling/runtime behavior, setup, transform or dependency changes.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

### Baseline and provisional implementation

Run from the repository root on 2026-12-02:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-builder/import-survey-dialog.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Before: failed before assertions, zero tests, 4.312 seconds.
  The spec's Player import reaches `club-player-membership.ts`, then ESM `@nestjs/graphql/dist/index.js`.
- After: one suite, all four tests pass, 8.453 seconds, default setup and both caches disabled.
- Provisional spec-local Player mock retains the production getter from
  [player.model.ts](../../../libs/models/models/src/models/player.model.ts).
  All original tests/assertions, template, PrimeNG controls and service replacements remain.
  Two added literal assertions verify the matched-player table cell and confirmed survey's matchedPlayerName.
- Existing ts-jest decorator-metadata warnings remain.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Thirteen suites pass, three fail imports; all fifty-four executed tests pass, 24.851 seconds.
- Remaining failures: club-team-builder-tab, edit-survey-dialog and sub-event-dialog, before assertions
  on the same backend GraphQL ESM import. No new failures compared with DR-086c.
  Full-suite green is not claimed.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, eleven cached; club lint runs with thirty-seven existing warnings, zero errors.
  Production build result is cached. No production files changed.
- Repository Prettier ran on all four changed files before validation; handoff formatted again after results.
- Utility/style comparison: zero production markup, utility, color, stylesheet or component API changes.
- Browser verification: not run, not applicable to this test-only slice.
  Inherited visual verification limits remain unchecked.

### User feedback and exact next action

- User asked: "We've been mocking the player a couple of time alrady, this feels like hack,
  can't we find a better way? and is this really needed?"
- User approved replacing the mock with a data-only contract and typed fixtures.
  Earlier passing results above describe the provisional mock; final replacement results follow below.
- Source inspection confirms ImportSurveyDialogComponent and PlayerMatcherService use Player only as data,
  not via construction or instanceof. The matcher also builds plain response objects with fullName.
  The spec constructs the backend entity, bringing in ORM/GraphQL behavior irrelevant to dialog tests.
- Implemented one exported SurveyPlayer data contract in the existing matcher module, projecting Player identity
  fields and optional member/gender/slug data with a ranking projection matching the GraphQL query.
  Model references use `import type` and do not load backend decorators at runtime.
- MatchResult, matcher inputs/results, dialog selections/suggestions and directly dependent imported-player
  storage use the contract. Full entity instances remain structurally compatible.
  Requests, control flow, payload identity and stored objects are unchanged.
- Removed the provisional model mock, both dialog entity constructions and the matcher fixture's `as Player`.
  Removed the matcher's two existing search-result entity casts in favor of typed plain objects.
- Added one matcher regression using an API display name different from firstName + lastName;
  verifies search suggestions, hydrated object identity/rankings and survey name/id/confidence.
  Existing four dialog and two matcher tests/assertions remain; no new dependencies or shared test helpers.
- Earlier approved DR-086a/b/c mocks remain unchanged. Any replacement there requires separate bounded scoping.
- No shared component extraction or styling changes; this is a data boundary, not shared presentation.

### Final replacement validation

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-builder/import-survey-dialog.component.spec.ts src/pages/detail/tabs/team-builder/services/player-matcher.service.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Passed without the model mock: two suites, six original tests, 13.739 seconds, both caches disabled.
  The added matcher regression was then executed by the final full-suite comparison below.

```powershell
npx nx run-many --targets=test,lint,build --projects=frontend-pages-club --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Mixed result: test target executes successfully except for the same three pre-existing import failures.
  Thirteen suites pass; all fifty-five executed tests pass, 50.961 seconds, both caches disabled.
  This includes the final four dialog and three matcher tests, including the new API/ranking regression.
- Command invocation error: Jest-only arguments were also forwarded to lint and build.
  Lint rejects `--runInBand`; build rejects the `args` option. These are not source-code failures.
  Do not treat the combined command as passing lint/build.
- Remaining test failures: club-team-builder-tab, edit-survey-dialog and sub-event-dialog, all before assertions
  on the same backend GraphQL ESM imports. No new failures or full-suite-green claim.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Corrected command passes: twelve tasks, ten cached. Club lint and production build execute,
  verifying template and direct-consumer type compatibility; thirty-seven existing lint warnings, zero errors.
- All eight changed files formatted before validation; handoff reformatted after results.
  Final `git diff --check` passes. No browser, live operations, server changes or installations.
- Browser light/dark, viewport, accessibility and SSR checks not run: no template/runtime styling change.
  They are not inferred from tests/build; inherited visual limits stay unchecked.
- Done by explicit approval on 2026-12-02: user selected
  `Approve DR-086d with documented limits and commit`, and `Nothing else`.
  This completion approval follows disclosure of three existing import-failing suites and no browser checks.
  It does not claim full-suite green or completion of inherited visual verification.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`:
  twenty-two of thirty-four projects pass; twelve reproduce recorded `@nx/dependency-checks` failures.
  Club lint passes; no unrelated fixes.
- Approved commit scope: only the five changed source/spec files, this brief, parent brief and backlog,
  on existing `main`, without pushing.
- Exact next invocation: separately scope edit-survey-dialog's data boundary with fresh consumer/runtime evidence.
  No second implementation slice started; earlier approved mocks remain unchanged.
  Do not start a second child or undo approved earlier work implicitly.
- Exceptions: none. No push or second implementation slice.
