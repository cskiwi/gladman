---
title: 'DR-086b: Player-chip fixture isolation'
description: 'Execute player-chip behavior regressions without importing backend model decorators.'
---

## Identity

- Current implementation note, 2026-12-04: [DR-086f](DR-086f-sub-event-data-boundary.md) removes this
  slice's model mock after explicit user feedback and repairs club-local native ESM model loading.
  Original approval/evidence below remains historical; chip tests now execute with actual models.

- ID: DR-086b. Authoritative status: [backlog](../backlog.md).
- Parent: [DR-086](DR-086-club-builder-model-import-isolation.md); prerequisite DR-059 is complete.
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Nx project: `frontend-pages-club`; only the
  [player-chip spec](../../../libs/frontend/pages/club/src/components/team-builder/player-chip.component.spec.ts)
  and repository handoff.
- Confirmed consumer: [root routes](../../../apps/app/config/app.routes.ts) mount `/clubs`;
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts) mount `:clubId`.
  [Club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html) mounts the
  permission-gated team-builder tab, whose
  [template](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.html)
  directly renders player chips in both unassigned and stopping player lists.
- Preserve all six original tests: concrete accessible names, membership events and double-click isolation,
  warning severity/content, survey values, ranking fallbacks, live locale updates and hover/keyboard focus.
- Exclude production files, other failing suites, dependencies, Jest setup/transforms, shared/global styles,
  browser/server changes and live operations.
- No dumb/smart extraction: one spec-local model boundary, not repeated presentation.

## Baseline and proposed approach

- Runtime `Player` fixture imports load the backend model barrel and ESM `@nestjs/graphql` before assertions.
- Reuse the local model mock from
  [DR-086a](DR-086a-calculator-fixture-isolation.md), preserving the source `Player.fullName` getter.
  Existing literal `Example Player` accessible-name assertions independently verify fixture name behavior.
- Keep the real component/template, native PrimeNG controls and all original assertions.
- No markup, utility, color, SCSS or component API changes. Theme/viewport/accessibility/SSR browser checks
  are not applicable to this test-only slice; inherited visual checks remain unchecked.

## Implementation checklist

- [x] Confirm completed prerequisite, actual mounted consumer and bounded child scope.
- [x] Reproduce the default uncached import failure.
- [x] Isolate the fixture while preserving relevant getter behavior and all original assertions.
- [x] Format changed files; run focused tests, club lint/build and full-suite comparison.
- [x] Record exact results, review status and next action.

## Acceptance and verification

- [x] All six original tests pass with default setup and both Nx/Jest caches disabled.
- [x] Concrete accessible names, membership events, warnings, survey values, locale and focus assertions pass.
- [x] Full-suite comparison shows no new failures; remaining failures stay tracked separately.
- [x] Club lint/build pass; warnings and exact commands are recorded.
- [x] No production styling/behavior, setup, transform or dependency changes.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

### Baseline

Run from the repository root on 2026-12-02:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-builder/player-chip.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Failed before assertions: one suite, zero tests, 3.678 seconds.
- Model barrel reaches `club-player-membership.ts`, then ESM `@nestjs/graphql/dist/index.js`.
- Default club zoneless setup, both caches disabled. Existing ts-jest decorator-metadata warnings remain.

### Implementation and after evidence

- Added only a spec-local Player mock retaining the production first-name/last-name getter semantics.
  The existing literal accessible-name expectations still require `Example Player`.
- First isolated run: five tests pass, one fails because its tooltip lookup expects a `P-BUTTON` host.
  The current template uses native `button pButton`. Corrected only the spec lookup to match `buttons[1]`
  by identity; both existing Base/Reserve tooltip assertions remain unchanged.
- No assertion removed or weakened; no stubbed component, PrimeNG control or overlay behavior.
- Focused baseline command now passes: one suite, all six original tests, 4.452 seconds.
  Default club zoneless setup is used with both caches disabled.
- Tests execute membership event/double-click isolation, concrete button names, ranking defaults, seven combined
  indicators, survey values, warning severity, open-popover locale changes, edit focus return and hover-to-keyboard pinning.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Full-suite comparison: eleven suites pass, five fail imports; all forty-six executed tests pass, 22.621 seconds.
- Remaining failures: club-team-builder-tab, builder-team-card, import-survey-dialog, edit-survey-dialog
  and sub-event-dialog, all before assertions on the same backend GraphQL ESM import.
- Compared with DR-086a's ten passing suites/forty passing tests and six import failures, only player-chip's
  six tests become executable. No new suite/test failures observed; full-suite green is not claimed.
- Existing ts-jest decorator-metadata warnings remain; no transform/setup/dependency change.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, eleven cached, including production build. Club lint executes:
  thirty-seven existing warnings, zero errors, none in the changed spec.
- Repository Prettier ran on all four changed files before validation; handoff formatting runs again after results.
  Backlog table alignment outside the focus/registry entries is formatter-only.
- Final `git diff --check` checks whitespace; no full diff reread required.
- Production markup/styles unchanged: zero added components, utility classes, colors or SCSS.
- Browser verification: not run, not applicable to this test-only slice. No light/dark, viewport, accessibility,
  locale-browser or SSR pass claimed; inherited visual verification limits stay unchecked.
- No browser checks, operational mutations, dependency installation or server changes.
- Exceptions: none.

### Review and next action

- Done by explicit approval on 2026-12-02: user selected `Approve DR-086b and commit`, and `Nothing else`.
- Approval follows disclosure of five remaining import failures and inherited visual limits.
  It does not claim full-suite green or completion of unperformed browser checks.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`:
  twenty-two of thirty-four projects pass; twelve reproduce recorded `@nx/dependency-checks` failures.
  Club lint passes; no unrelated fixes.
- Approved commit scope: only this spec, parent/child briefs and backlog on existing `main`. No push.
- Parent remains open. Exact next invocation: separately scope builder-team-card fixture isolation with fresh mounted
  consumer and runtime requirements; do not assume the same model fixture is sufficient.
- No second implementation slice started.
