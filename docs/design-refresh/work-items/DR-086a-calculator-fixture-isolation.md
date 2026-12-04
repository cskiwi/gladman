---
title: 'DR-086a: Calculator fixture isolation'
description: 'Execute existing team-builder validation regressions without loading backend model decorators.'
---

## Identity

- Current implementation note, 2026-12-04: [DR-086f](DR-086f-sub-event-data-boundary.md) removes this
  slice's model mock after explicit user feedback and repairs club-local native ESM model loading.
  Original approval/evidence below remains historical; calculator tests now execute with actual models.

- ID: DR-086a. Authoritative status: [backlog](../backlog.md).
- Parent: [DR-086](DR-086-club-builder-model-import-isolation.md); prerequisite DR-059 is complete.
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Nx project: `frontend-pages-club`; only the
  [calculator spec](../../../libs/frontend/pages/club/src/pages/detail/tabs/team-builder/utils/team-index-calculator.spec.ts)
  and repository handoff.
- Confirmed consumer: root `/clubs` mounts club `:clubId`; the permission-gated `team-builder` tab mounts
  [ClubTeamBuilderTabComponent](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.ts).
- Its [service](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.service.ts)
  calls `recalculateTeam` from both selected-sub-event and managed-team paths.
- Preserve ordered validation descriptors, interpolation data, backup exclusions, inclusive index bounds,
  gender constraints, named level warnings and recalculated validity.
- Exclude the other six failing suites, production files, Jest transforms/setup, dependencies, localization,
  global/shared styles, browser/server changes and live operations.
- No dumb/smart extraction: this child repairs one pure-calculator test boundary, not repeated presentation.

## Baseline and proposed approach

- Runtime fixture constructors imported from `@app/models` pull backend ORM/GraphQL decorators into jsdom Jest.
  The calculator itself uses plain data; the model barrel is not required for these behavior tests.
- Reuse the spec-local `jest.mock('@app/models', ...)` pattern from
  [team-edit tests](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.spec.ts).
- Preserve the actual `Player.fullName` getter semantics needed by the named-warning expectations;
  empty model mocks alone would weaken that evidence.
- Keep all existing assertions and add an explicit expected warning-name assertion independent of the fixture getter.
- Native PrimeNG, layout utilities, colors and stylesheet counts are unchanged.
  Browser light/dark, narrow/wide, focus/contrast, locale and SSR checks are not applicable to this test-only slice.
  No inherited UI verification is checked off.

## Implementation checklist

- [x] Confirm completed prerequisite, mounted consumer and bounded child scope.
- [x] Reproduce the default uncached import failure before editing.
- [x] Add spec-local model fixtures preserving relevant getter behavior.
- [x] Preserve existing assertions and verify concrete player names.
- [x] Format changed files; run focused tests and club lint/build.
- [x] Record suite comparison, review status and exact next action.

## Acceptance and verification

- [x] Both original calculator tests pass with default setup and both caches disabled.
- [x] Named level warnings contain the concrete expected player names, not undefined/empty fixture output.
- [x] Full-suite comparison shows no new failures; remaining failures stay explicitly tracked under DR-086.
- [x] Club lint/build pass; warnings and exact commands recorded.
- [x] Only this spec and handoff change; no production styling or behavior changes.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

### Baseline

Run from the repository root on 2026-12-02:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/pages/detail/tabs/team-builder/utils/team-index-calculator.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Failed before assertions: one suite, zero tests, 3.575 seconds.
- `@app/models` reaches `club-player-membership.ts`, then ESM `@nestjs/graphql/dist/index.js`.
- Default club zoneless setup is used; both Jest and Nx caches are disabled.
- Existing ts-jest isolatedModules/emitDecoratorMetadata warnings remain.

### Implementation and after evidence

- Added only a spec-local model mock, following the existing team-edit fixture boundary.
  `Team` and `CompetitionSubEvent` need no runtime behavior; `Player.fullName` retains the source getter semantics.
- All original assertions remain. An additional explicit seven-name string expectation prevents the named-warning
  check from passing merely because both actual and expected names use a broken fixture getter.
- The focused baseline command above now passes: one suite, two tests, 4.48 seconds.
  Ordered validation/interpolation, backup exclusions, inclusive bounds, gender/level warnings and validity execute
  against the unchanged production calculator using the default club setup with both caches disabled.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Full-suite comparison: ten suites pass, six fail imports; all forty executed tests pass, 19.678 seconds.
- The same six component suites remain blocked before assertions by the backend GraphQL ESM import:
  club-team-builder-tab, player-chip, builder-team-card, import-survey-dialog, edit-survey-dialog and sub-event-dialog.
- Compared with DR-059's nine passing suites/thirty-eight passing tests and seven import failures,
  only the repaired calculator suite/two tests become executable. No new failure observed.
- No assertion, setup, transform or dependency change is hidden by the comparison.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, eleven cached, including the production build.
  Club lint executes and reports thirty-seven existing warnings, zero errors; none in the changed spec.
- Repository Prettier ran on all four changed files before validation.
  Backlog table realignment outside the new focus/registry entries is formatter-only.
- Final handoff formatting and `git diff --check` run after recording results.
- Browser verification: not run, not applicable to this test-only slice. No UI, light/dark, viewport,
  accessibility, locale or SSR pass claimed; inherited visual limits stay unchecked.
- Production markup/styles remain unchanged; zero added components, utility classes, colors or SCSS.
- No temporary diagnostics, dependency installation, live mutation, server change or new branch/worktree.
- Exceptions: none. This is a local test fixture boundary, not a shared mocking framework.

### Review and next action

- Done by explicit user approval on 2026-12-02.
- User selected `Approve DR-086a and commit`, and `Nothing else`, after disclosure of six remaining suite import failures.
  Approval closes this child only; it is not evidence that the full suite or inherited visual criteria passed.
- Parent DR-086 remains open; full club suite green is not claimed.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`:
  twenty-two of thirty-four projects pass; twelve reproduce recorded `@nx/dependency-checks` failures.
  Club lint passes; no unrelated fixes.
- Approved commit scope: only this spec, both DR-086 briefs and backlog on existing `main`; no push.
- Exact next invocation: separately scope the player-chip spec as the next candidate, confirming its mounted consumer
  and relevant runtime fixture behavior before selecting a child. Not started in this invocation.
- No second implementation slice in this invocation.
