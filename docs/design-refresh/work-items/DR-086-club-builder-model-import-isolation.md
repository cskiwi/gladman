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

- Project: `frontend-pages-club`; existing test fixtures and explicitly scoped data-boundary repairs.
- Confirmed mounted consumer: `/clubs/:clubId`, including the permission-gated `team-builder` tab in
  [club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html).
- [Root routes](../../../apps/app/config/app.routes.ts) mount the
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts).
- DR-059 recorded seven suites failing before assertions when runtime `@app/models` imports reach
  the backend-decorated model barrel and ESM `@nestjs/graphql`.
- DR-086d's user-approved scope includes data-only dialog/matcher declarations and directly dependent
  imported-player storage. It replaces its provisional entity mock rather than copying the earlier pattern.
- Exclude production UI behavior/markup changes, global/shared Jest configuration, dependencies, other project setups,
  live operations, browser/server changes and styling/component extraction.
- Each implementation child must confirm the relevant mounted consumer and preserve existing behavior assertions.
  Prefer accurate data-only contracts and typed plain fixtures where entity runtime behavior is not used;
  do not default to another model mock or silently change previously approved children.

## Child slices

- [DR-086a: Calculator fixture isolation](DR-086a-calculator-fixture-isolation.md):
  independently verify team-validation and interpolation regressions.
- [DR-086b: Player-chip fixture isolation](DR-086b-player-chip-fixture-isolation.md):
  preserve concrete names, membership events, warnings, survey content, locale updates and native overlay focus.
- [DR-086c: Builder team-card fixture isolation](DR-086c-team-card-fixture-isolation.md):
  preserve index boundaries, native actions, locale updates, player grouping, drag/drop and chip events.
- [DR-086d: Import-survey dialog fixture isolation](DR-086d-import-survey-fixture-isolation.md):
  preserve upload/retry, row actions, manual selection, exact payloads, cancellation and confidence severities.
- [DR-086e: Edit-survey dialog data boundary](DR-086e-edit-survey-data-boundary.md):
  preserve editable fields, metadata, identity/rankings, save payloads and cancellation.
- Remaining two suites need separate bounded scoping: club-team-builder-tab and sub-event-dialog.
  Do not assume one fixture repair meets every component's runtime requirements.

## Acceptance and verification

- [x] Record original seven-suite failure and completed zoneless prerequisite in DR-059.
- [x] Split out one independently reviewable child with a confirmed application consumer.
- [x] Complete and review DR-086a.
- [x] Complete and review DR-086b by explicit approval with disclosed limits.
- [x] Complete and review DR-086c by explicit approval with disclosed limits.
- [x] Complete and review DR-086d by explicit approval with disclosed limits.
- [x] Review DR-086e by explicit approval with its documented verification limits.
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
- No production UI/style changes are authorized by this parent. DR-086d's approved type-only scope is recorded above.
  Inherited visual verification limits remain open.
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
- DR-086d selected on 2026-12-02 on existing `main` with a clean worktree.
  Fresh source confirms the permission-gated builder toolbar action opens ImportSurveyDialogComponent.
- DR-086d's initial provisional spec-local mock passed four original tests plus literal rendered/payload names.
  Full comparison: thirteen suites pass, three fail imports; all fifty-four executed tests pass.
  Club lint/build pass with thirty-seven existing warnings, zero errors.
- User questioned repeated Player mocks and approved replacing DR-086d's provisional mock with a data-only contract
  and typed fixtures. That initial decision approved implementation scope; completion approval is recorded below.
- DR-086d now uses SurveyPlayer field projections, type-only imports, plain fixtures and compatible imported-player
  storage. No production template/request/runtime logic changes, no model mock in the selected specs.
  Added regression preserves API-supplied display names and hydrated rankings.
- Final uncached comparison: thirteen suites pass, three fail the same imports; all fifty-five executed tests pass.
  Corrected club lint/build pass: twelve tasks, ten cached, thirty-seven existing lint warnings, zero errors.
- User approved DR-086d with documented limits and commit on 2026-12-02 after disclosure of the three remaining
  import failures and no browser checks. Approval closes only this child, not those failures or inherited visual limits.
- Required pre-commit workspace lint: twenty-two of thirty-four pass; twelve reproduce recorded dependency-check
  failures. Club lint passes; no unrelated repairs.
- DR-086e selected on 2026-12-02 with a clean worktree and fresh mounted-consumer evidence.
  Scope its dialog data declaration and typed fixtures, reusing SurveyPlayer without a model mock.
- DR-086e now uses an EditSurveyPlayer data contract extending SurveyPlayer with optional survey data
  and type-only imports. Its spec has typed plain fixtures, no model mock or entity cast.
  All three original tests remain; API display names/rankings and concrete default names are verified.
- Focused default uncached result: four tests pass. Full comparison: fourteen suites pass,
  two fail the same backend imports; all fifty-nine executed tests pass.
  Club lint/build pass: twelve tasks, ten cached, thirty-seven existing warnings, zero errors.
- Remaining import failures: club-team-builder-tab and sub-event-dialog. No full-suite-green claim.
  Browser checks are not applicable to this type/fixture-only repair; inherited visual limits remain unchecked.
- Exact next action: separately scope sub-event-dialog with fresh consumer/runtime evidence.
  Parent remains open; full-suite green stays unchecked. No second implementation slice started.
- DR-086e review continuation on 2026-12-02 reconciled the existing uncommitted slice and mounted consumer.
  No application changes were needed; the default focused uncached rerun passes all four tests in 6.25 seconds.
  Prior lint/build and full-suite results were not rerun during that review continuation.
- User explicitly requested `commit` on 2026-12-02, approving DR-086e with disclosed verification limits.
  Child is Done; two import failures, inherited visual checks and the parent remain open.
  Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded
  dependency-check failures. Club lint passes from cache; no unrelated fixes.
  Scoped commit excludes unrelated tournament edits and does not push.
