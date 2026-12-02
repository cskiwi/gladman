---
title: 'DR-086: Club builder model-import test isolation'
description: 'Parent tracking bounded repairs of club builder tests importing backend-decorated models.'
---

## Identity

- ID: DR-086. Authoritative status: [backlog](../backlog.md).
- Depends on [DR-059](DR-059-club-zoneless-test-setup.md), Done by explicit approval.
- Design rules: [design refresh](../README.md).
- This parent remains open until its required children are complete; do not repair all suites as one slice.

## Scope

- Project: `frontend-pages-club`; existing test fixtures only.
- Confirmed mounted consumer: `/clubs/:clubId`, including the permission-gated `team-builder` tab in
  [club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html).
- [Root routes](../../../apps/app/config/app.routes.ts) mount the
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts).
- DR-059 recorded seven suites failing before assertions when runtime `@app/models` imports reach
  the backend-decorated model barrel and ESM `@nestjs/graphql`.
- Exclude production changes, global/shared Jest configuration, dependencies, other project setups,
  live operations, browser/server changes and styling/component extraction.
- Each implementation child must confirm the relevant mounted consumer and preserve existing behavior assertions.

## Child slices

- [DR-086a: Calculator fixture isolation](DR-086a-calculator-fixture-isolation.md):
  independently verify team-validation and interpolation regressions.
- [DR-086b: Player-chip fixture isolation](DR-086b-player-chip-fixture-isolation.md):
  preserve concrete names, membership events, warnings, survey content, locale updates and native overlay focus.
- [DR-086c: Builder team-card fixture isolation](DR-086c-team-card-fixture-isolation.md):
  preserve index boundaries, native actions, locale updates, player grouping, drag/drop and chip events.
- Remaining four suites need separate bounded scoping: club-team-builder-tab,
  import-survey-dialog, edit-survey-dialog and sub-event-dialog.
  Do not assume one fixture repair meets every component's runtime requirements.

## Acceptance and verification

- [x] Record original seven-suite failure and completed zoneless prerequisite in DR-059.
- [x] Split out one independently reviewable child with a confirmed application consumer.
- [x] Complete and review DR-086a.
- [x] Complete and review DR-086b by explicit approval with disclosed limits.
- [x] Complete and review DR-086c by explicit approval with disclosed limits.
- [ ] Scope, repair and review the remaining mounted-consumer suites.
- [ ] Full club suite passes with default setup and both Nx/Jest caches disabled.

## Evidence and handoff

- DR-086a selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Fresh calculator baseline reproduces `Must use import to load ES Module` at `@nestjs/graphql/dist/index.js`,
  through `club-player-membership.ts` and the model barrel; zero tests execute.
- DR-086a now executes both original calculator tests with a local model mock retaining player-name behavior;
  the user approved completion and commit on 2026-12-02. The extra explicit name expectation passes.
- Default uncached full-suite comparison: ten suites pass, six fail imports, forty executed tests pass.
  Club lint/build pass (twelve tasks, eleven cached; thirty-seven existing lint warnings, zero errors).
- At DR-086a handoff the six remaining suites were unchanged. DR-086b repairs player-chip and DR-086c
  repairs builder-team-card; four import failures remain.
  No full-suite-green or production/browser validation claim.
- No production/UI/style changes are authorized by this parent. Inherited visual verification limits remain open.
- Pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded dependency-check failures.
  No unrelated repairs; child approval does not close parent or inherited verification limits.
- DR-086b selected on 2026-12-02 with fresh mounted-consumer evidence and the same uncached import failure.
- DR-086b retains all six original tests and assertions. A spec-local Player getter mock isolates backend decorators;
  the now-executing test also required correcting its stale tooltip selector to the actual native membership button.
- DR-086b uncached focused result: six tests pass. Full comparison: eleven suites pass, five fail imports;
  all forty-six executed tests pass. Club lint/build pass with thirty-seven existing warnings, zero errors.
- User approved DR-086b and its commit on 2026-12-02 after disclosure of the five remaining import failures.
  Approval closes only the child; inherited visual checks and full-suite green remain unchecked.
- Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce the recorded
  dependency-check failures. Club lint passes; no unrelated repairs.
- DR-086c selected on 2026-12-02 with a clean worktree and fresh mounted team-card consumer evidence.
  Its default uncached baseline reproduces the backend GraphQL ESM import failure before assertions.
- DR-086c retains all four original tests/assertions, real child chips, PrimeNG and CDK controls.
  Local model fixtures retain Player.fullName; added literal rendered-name evidence passes for all four chips.
- DR-086c default uncached focused result: four tests pass. Full comparison: twelve suites pass, four fail imports;
  all fifty executed tests pass. Club lint/build pass with thirty-seven existing warnings, zero errors.
- User approved DR-086c with documented limits and its commit on 2026-12-02.
  Approval closes only the child; four import failures and inherited visual limits remain unchecked.
- Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded
  dependency-check failures. Club lint passes; no unrelated repairs.
- Exact next action: separately scope import-survey-dialog isolation with fresh consumer/runtime evidence.
  Parent remains open; full-suite green stays unchecked. No second implementation slice started.
