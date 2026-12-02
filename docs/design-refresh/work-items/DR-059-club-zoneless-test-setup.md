---
title: 'DR-059: Club zoneless Jest setup'
description: 'Repair the club default test bootstrap without adding zone.js or changing application behavior.'
---

## Identity

- ID: DR-059. Authoritative status: [backlog](../backlog.md).
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Next candidate from [DR-084](DR-084-admin-test-resources.md); no incomplete prerequisites.
- Design rules: [design refresh](../README.md).

## Scope

- Nx project: `frontend-pages-club`; only its
  [default setup](../../../libs/frontend/pages/club/src/test-setup.ts) and this repository handoff.
- Confirmed application consumers: root `/clubs` lazy route and club `:clubId` detail and
  `:clubId/teams/:teamId` routes in
  [root routes](../../../apps/app/config/app.routes.ts) and
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts).
- Existing club tests cover mounted detail, team-edit and team-detail behavior, alongside builder/helper tests.
  Running existing tests does not establish that every tested component has a current application consumer.
- Replace the Zone bootstrap with the existing
  [tournament zoneless pattern](../../../libs/frontend/pages/tournament/src/test-setup.ts).
- Preserve strict unknown-element/property errors and all existing test assertions.
- Exclude production components/templates, routes, localization, global/shared styles, dependencies,
  Jest transforms/configuration, other projects' setups, live operations and browser/server changes.
- No dumb/smart extraction: this is a project-local test bootstrap repair, not repeated presentation structure.

## Baseline and approach

- Application configuration already uses `provideZonelessChangeDetection`.
- Club setup imports `setupZoneTestEnv`; installed preset unconditionally requires missing `zone.js`.
- Tournament setup uses `setupZonelessTestEnv` with both strict template options.
- Club tests have no Zone, `fakeAsync`, `waitForAsync` or Zone timer dependencies found;
  HTTP mock `flush` and `TestBed.tick` are not Zone helpers.
- Reproduce default failure, change only the setup, then execute the existing full club suite without overrides
  and with both Jest and Nx caches disabled.
- Application markup, utility counts, colors and styles remain byte-for-byte unchanged.
- Light/dark, narrow/wide, keyboard/contrast, locale and SSR checks are not applicable to this test-only slice.
  No inherited visual or workflow verification limit is checked off.

## Implementation checklist

- [x] Confirm bounded scope, current mounted consumers and existing repository pattern.
- [x] Reproduce default bootstrap failure before assertions.
- [x] Use project-local zoneless bootstrap with strict unknown-element/property errors preserved.
- [x] Preserve every existing test and production file.
- [x] Format changed files and record focused validation.
- [x] Persist results and next action in the backlog.

## Acceptance and verification

- [x] Default club test invocation executes assertions without any setup override or zone.js dependency.
- [x] Independent full-suite failures are explicitly recorded and compared against the existing zoneless control.
- [ ] Full existing club suite passes: seven import failures remain under DR-086.
- [x] Club lint/build pass; exact results and warnings recorded.
- [x] No changes to production code, styles, dependencies, shared setup or test selectors/assertions.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

- Replaced only the club bootstrap with `setupZonelessTestEnv` and its explicit strict template options.
  Removed the legacy `globalThis.ngJest` assignment and its TypeScript suppression;
  no shared helper or dependency is necessary for this six-line existing pattern.
- All original test files/assertions are unchanged; no new tests restate the bootstrap implementation.
  Existing rendered interaction tests supply the before/after regression evidence.
- Browser verification: not run, not applicable to this test-only repair.
- Other projects still using Zone setup remain excluded; DR-084 records the independent admin failure.
- Exceptions: none.
- Utility/style comparison: no production markup or styles changed; no new component or extraction.

### Exact commands and results

Run from the repository root on 2026-12-02:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-edit/team-edit.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Before: failed before assertions, missing `zone.js` imported by `setup-env/zone`; zero tests, 1.914 seconds.
- After: one suite, thirteen tests pass with the default setup; 17.042 seconds.
  Covers native labels, pointer/keyboard player and captain selection, clear/cancel behavior,
  mocked payloads and failure feedback. No live operations performed.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Default full suite: nine suites pass, seven fail to import, all thirty-eight executed tests pass;
  23.494 seconds. No missing-zone.js error or assertion failure.
- Seven suites import runtime `@app/models`, reaching `@nestjs/graphql/dist/index.js` through
  `club-player-membership.ts`; Jest reports `Must use import to load ES Module`.
- Affected specs: club-team-builder-tab, player-chip, builder-team-card, import-survey-dialog,
  edit-survey-dialog, sub-event-dialog and team-index-calculator.
  They remain unchanged; no broad transform configuration or model mocking repair in this slice.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache --setupFilesAfterEnv=../tournament/src/test-setup.ts" --skipNxCache --output-style=static
```

- Unchanged repository zoneless control: identical seven suites fail on the same ESM import;
  nine suites and thirty-eight tests pass; 27.529 seconds.
- Both full-suite commands bypass Nx and Jest caches. This reproduces the model-import boundary
  independently of the changed club setup, not an all-green full suite.
  Separate follow-up DR-086 records the remaining failures.
- Existing ts-jest isolatedModules/emitDecoratorMetadata warnings remain in all test runs.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, ten cached. Club lint reports thirty-seven existing warnings, zero errors.
- Repository Prettier ran on all three changed files before application validation;
  final handoff formatting/whitespace checks run after evidence updates.
- No dependency restoration/install, browser interaction, server change, new branch/worktree or second slice.

### Review and next action

- Done by explicit user approval on 2026-12-02 of this project-local bootstrap repair.
- User selected `Approve DR-059 with documented limits and commit`, and `Nothing else`.
  Approval accepts the disclosed seven-suite limitation; full-suite green remains unchecked.
- Full-suite green remains unchecked; seven independent ESM import failures are disclosed, not fixed or waived.
- No browser, theme/viewport, accessibility, locale or SSR pass claimed; inherited visual limits remain unchecked.
- Approved Conventional Commit scope: only club setup, this brief and backlog on existing `main`; no push.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`:
  twenty-two of thirty-four projects pass; twelve reproduce recorded `@nx/dependency-checks` failures.
  Club lint passes. No unrelated dependency repairs.
- Exact next invocation: separately scope DR-086 club builder model-import test isolation as the next candidate;
  confirm current mounted consumers before selecting an implementation child. Do not repair all seven blindly.
- Other projects' default missing-zone.js setups remain outside this club-only repair.
