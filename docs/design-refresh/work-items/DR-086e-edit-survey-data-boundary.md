---
title: 'DR-086e: Edit-survey dialog data boundary'
description: 'Execute edit-survey regressions with typed player data instead of backend entity fixtures.'
---

## Identity

- Current implementation note, 2026-12-04: [DR-086f](DR-086f-sub-event-data-boundary.md) supersedes
  EditSurveyPlayer after explicit user feedback, restoring the existing TeamBuilderPlayer declaration,
  actual model fixtures and club-local native ESM model loading. Original approval/evidence remains historical.

- ID: DR-086e. Authoritative status: [backlog](../backlog.md).
- Parent: [DR-086](DR-086-club-builder-model-import-isolation.md); prerequisite DR-059 is complete.
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Nx project: `frontend-pages-club`; edit-survey dialog data declaration, its spec and repository handoff.
- Fresh mounted-consumer evidence: [root routes](../../../apps/app/config/app.routes.ts) mount `/clubs`;
  [club routes](../../../libs/frontend/pages/club/src/lib.routes.ts) mount `:clubId`.
  [Club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.html) renders the
  permission-gated team-builder tab.
  [Builder template](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.html)
  routes player-chip and team-card player clicks to `openEditSurveyDialog`.
  [Builder implementation](../../../libs/frontend/pages/club/src/pages/detail/tabs/club-team-builder-tab.component.ts)
  opens the real EditSurveyDialogComponent with the selected player and handles its returned survey.
- Preserve all three original tests/assertions: twelve labeled fields, independent team preferences,
  imported metadata, free-text values, zero-team boundary, stopping toggle, manual defaults,
  exact save payloads, non-mutation and cancellation.
- Reuse the existing SurveyPlayer data contract using type-only imports; include optional survey data.
  The dialog reads identity, rankings and survey data only, without entity construction or methods.
- Exclude production UI behavior/markup, other failing suites, earlier approved fixtures, dependencies,
  Jest setup/transforms, shared/global styles, browser/server changes and live operations.
- No dumb/smart extraction: this is a data boundary repair, not repeated presentation.

## Baseline and proposed approach

- Reproduce the default focused failure with both Nx/Jest caches disabled.
- Replace the backend entity fixture with typed plain data; explicitly retain concrete names.
- Verify an API-provided display name differing from firstName + lastName and native rendered ranking data.
- No markup, utilities, colors, SCSS or requests change. Browser/theme/viewport/accessibility/SSR checks
  are not applicable to this type/fixture-only repair; inherited visual limits remain unchecked.

## Implementation checklist

- [x] Confirm completed prerequisite, mounted consumer and bounded child scope.
- [x] Reproduce the default uncached import failure.
- [x] Declare the data boundary and use typed fixtures, preserving all original assertions.
- [x] Format changed files; run focused tests, club lint/build and full-suite comparison.
- [x] Persist exact results and next action.

## Acceptance and verification

- [x] All three original tests pass with default setup and both Nx/Jest caches disabled.
- [x] Concrete rendered identity, API display-name payload and rankings are verified.
- [x] Imported metadata, manual defaults, independent fields, cancellation and non-mutation pass.
- [x] Full-suite comparison shows no new failures; remaining failures are tracked separately.
- [x] Club lint/build pass; warnings and exact commands are recorded.
- [x] No model mock, entity cast, UI/runtime logic, setup, transform or dependency changes.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

- Default focused baseline failed before assertions: zero tests, 3.701 seconds.
  The spec's runtime Player import reaches `club-player-membership.ts` and ESM `@nestjs/graphql`.
- Implemented EditSurveyPlayer extending existing SurveyPlayer with optional survey data.
  All imports supporting the contract are type-only; full builder players remain compatible.
  The spec uses typed plain data, without a model mock, entity constructor or cast.
- All three original tests/assertions remain. Added literal default display name/missing-ranking evidence
  and one API display-name/ranking regression covering manual matching identity and non-mutation.
- Utility/style comparison: zero production markup, utility, color or stylesheet changes.
  The only production edit is the dialog's data-type declaration; control flow and requests are unchanged.
- Exceptions: none.

### Validation

Run from the repository root on 2026-12-02:

```powershell
npx nx run frontend-pages-club:test --args="--runTestsByPath src/components/team-builder/edit-survey-dialog.component.spec.ts --runInBand --no-cache" --skipNxCache --output-style=static
```

- Before: failed before assertions, zero tests, 3.701 seconds.
- After: one suite, four tests pass, 4.907 seconds, default setup and both caches disabled.
  All three original tests remain; the added regression verifies API display-name/ranking data and manual identity.
  Literal default name and missing-ranking fallback assertions also pass.
- Existing ts-jest decorator-metadata warnings remain.

```powershell
npx nx run frontend-pages-club:test --args="--runInBand --no-cache" --skipNxCache --output-style=static
```

- Fourteen suites pass, two fail imports; all fifty-nine executed tests pass, 30.052 seconds.
- Remaining failures: club-team-builder-tab and sub-event-dialog, before assertions on the same
  backend GraphQL ESM imports recorded by DR-086d. No new failures; full-suite green is not claimed.

```powershell
npx nx run-many --targets=lint,build --projects=frontend-pages-club --output-style=static
```

- Passed: twelve tasks, ten cached; club lint and production build execute.
  Thirty-seven existing lint warnings, zero errors.
  Build checks the dialog template and structural compatibility of its real builder consumer.
- Repository Prettier ran on all five changed files before validation; handoff formatted again after results.
- Browser light/dark, narrow/wide, focus/contrast and SSR checks not run: no markup/runtime styling change.
  These are not inferred from tests/build; inherited visual verification limits remain unchecked.
- No browser/server changes, live operations or installations. Commit approval is recorded below; no push.

### Review and next action

- Review continuation on 2026-12-02 found the existing five-file slice uncommitted on `main`.
  Reconciled the production/spec diff, SurveyPlayer contract and real mounted builder dialog consumer.
  No application edits were needed; no runtime behavior or scope changes were found in the diff.
- Reran the exact focused test command above with both caches disabled: one suite, four tests pass,
  6.25 seconds. Existing ts-jest decorator-metadata warnings remain.
  Prettier reported all five slice files unchanged before validation.
- Lint/build and full-suite results above remain evidence from the prior implementation run;
  they were not rerun during this review continuation. No browser actions or server changes.
- User explicitly requested `commit` on 2026-12-02 after disclosure of the two remaining import failures
  and absent browser checks. This approves completion with those limits, not unperformed verification.
  Authoritative status is Done; parent DR-086 remains open and inherited visual checks remain unchecked.
- Required pre-commit validation:

  ```powershell
  npx nx run-many --target=lint --output-style=static
  ```

  Twenty-two of thirty-four projects pass; twelve reproduce recorded `@nx/dependency-checks` failures.
  Club lint passes from cache with thirty-seven existing warnings and zero errors. No unrelated fixes.

- Approved commit contains only the five DR-086e source/spec/handoff files on existing `main`.
  Unrelated tournament source/spec edits remain untouched and excluded; no push.
- Exact next invocation: separately scope the sub-event-dialog data boundary with fresh
  mounted-consumer/runtime evidence. Do not propagate mocks or change previously approved children.
