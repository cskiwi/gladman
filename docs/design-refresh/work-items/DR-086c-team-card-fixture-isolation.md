---
title: 'DR-086c: Builder team-card fixture isolation'
description: 'Execute team-card regressions without importing backend model decorators.'
---

## Identity

- Current implementation note, 2026-12-04: [DR-086f](DR-086f-sub-event-data-boundary.md) removes this
  slice's model mocks after explicit user feedback and repairs club-local native ESM model loading.
  Original approval/evidence below remains historical; team-card tests now execute with actual models.

- ID: DR-086c. Authoritative status: [backlog](../backlog.md).
- Parent: [DR-086](DR-086-club-builder-model-import-isolation.md); prerequisite DR-059 is complete.
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Nx project: `frontend-pages-club`; only the
  [team-card spec](../../../libs/frontend/pages/club/src/components/team-builder/builder-team-card.component.spec.ts)
  and repository handoff.
- Fresh mounted-consumer evidence: [root routes](../../../apps/app/config/app.routes.ts) mount `/clubs`;
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts) mount `:clubId`.
  [Club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html) renders the
  permission-gated team-builder tab, whose
  [template](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.html)
  renders `app-builder-team-card` for `service.sortedTeams()`.
- Preserve all four original tests: index boundaries/severities, contextual native actions and removal,
  live locale updates, mixed groups/sorting, CDK drag/drop data and forwarded player-chip events.
- Exclude production files, other failing suites, dependencies, Jest setup/transforms, shared/global styles,
  browser/server changes and live operations.
- No dumb/smart extraction: this repairs a spec-local model boundary, not repeated presentation.

## Baseline and proposed approach

- Default uncached baseline fails before assertions at ESM `@nestjs/graphql/dist/index.js`,
  through `club-player-membership.ts` and the model barrel.
- Reuse the local model-isolation pattern from
  [DR-086b](DR-086b-player-chip-fixture-isolation.md) and team-edit tests.
- Preserve `Player.fullName` first/last-name getter semantics; Team and CompetitionSubEvent fixtures
  supply only assigned data used by the real component/template.
- Keep all four original tests and assertions, real player chips, PrimeNG controls and CDK directives.
  Add concrete rendered-name evidence so getter behavior cannot silently disappear behind the mock.
- No markup, utilities, colors, SCSS or component API changes. Browser/theme/viewport/accessibility/SSR checks
  are not applicable to this test-only slice; inherited visual checks remain unchecked.

## Implementation checklist

- [x] Confirm completed prerequisite, actual mounted consumer and bounded child scope.
- [x] Reproduce the default uncached import failure.
- [x] Isolate model fixtures, preserving existing assertions and concrete rendered names.
- [x] Format changed files; run focused tests, club lint/build and full-suite comparison.
- [x] Persist exact results, review status and next action.

## Acceptance and verification

- [x] All four original tests pass with default setup and both Nx/Jest caches disabled.
- [x] Concrete rendered player names, groups, drag/drop, events, severities, actions and locale assertions pass.
- [x] Full-suite comparison shows no new failures; remaining failures stay tracked separately.
- [x] Club lint/build pass; warnings and exact commands are recorded.
- [x] No production styling/behavior, setup, transform or dependency changes.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

### Baseline

Run from the repository root on 2026-12-02:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-builder/builder-team-card.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Failed before assertions: one suite, zero tests, 3.593 seconds.
- Default club zoneless setup, both caches disabled; existing ts-jest decorator-metadata warnings.
- Model barrel reaches `club-player-membership.ts`, then ESM `@nestjs/graphql/dist/index.js`.

### Implementation and after evidence

- Added only a spec-local model mock: Player retains the production fullName getter; Team and CompetitionSubEvent
  retain the assigned fixture data. No model barrel, ORM or GraphQL decorators execute in this suite.
- All four original tests and assertions remain unchanged. Added one literal rendered-name assertion for
  `Example A`, `Example B`, `Example C` and `Example Z` on the real child chips' native details buttons.
- No components, PrimeNG controls or CDK directives stubbed; no test setup/transform/dependency changes.
- The baseline command now passes: one suite, all four tests, 6.429 seconds, default setup and both caches disabled.
- This executes min/max boundaries, null maximum and absent sub-event, native contextual actions and removal,
  live locale interpolation without team mutation, mixed groups, sorting, CDK data/drop and forwarded chip events.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Full-suite comparison: twelve suites pass, four fail imports; all fifty executed tests pass, 26.72 seconds.
- Remaining failures: club-team-builder-tab, import-survey-dialog, edit-survey-dialog and sub-event-dialog,
  all before assertions on the same backend GraphQL ESM import.
- Compared with DR-086b's eleven passing suites/forty-six passing tests and five import failures, only team-card's
  four tests become executable. No new suite/test failures observed; full-suite green is not claimed.
- Existing ts-jest decorator-metadata warnings remain.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, eleven cached, including production build. Club lint executes:
  thirty-seven existing warnings, zero errors, none in the changed spec.
- Repository Prettier ran on all four changed files before validation; handoff formatting runs again after results.
- Final `git diff --check` checks whitespace. No production markup/styles changed:
  zero added components, utility classes, colors or SCSS.
- Browser verification: not run, not applicable to this test-only slice. No light/dark, viewport, accessibility,
  locale-browser or SSR pass claimed; inherited visual verification limits stay unchecked.
- No operational mutations, dependency installation or server changes.

### Review and next action

- Done by explicit approval on 2026-12-02: user selected
  `Approve DR-086c with documented limits and commit`, and `Nothing else`.
- Approval follows disclosure of four remaining import failures and inherited visual limits.
  It does not claim full-suite green or completion of unperformed browser checks.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`:
  twenty-two of thirty-four projects pass; twelve reproduce recorded `@nx/dependency-checks` failures.
  Club lint passes; no unrelated fixes.
- Approved commit scope: only this spec, parent/child briefs and backlog on existing `main`. No push.
- Parent remains open. Exact next invocation: separately scope import-survey-dialog fixture isolation,
  confirming mounted consumer and runtime requirements first. No second implementation slice started.
- Exceptions: none. Inherited visual verification limits stay unchecked.
