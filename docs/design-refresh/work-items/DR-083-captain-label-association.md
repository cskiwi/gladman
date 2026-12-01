---
title: 'DR-083: Mounted club captain visible-label association'
description: 'Associate the visible captain label with the native PrimeNG input without changing team editing.'
---

## Identity and scope

- Authoritative status: [backlog](../backlog.md); design rules: [plan](../README.md).
- Dependency: completed [DR-082](DR-082-captain-option-labels.md).
- Started on existing `main`, 2026-11-29, with a clean worktree; no new branch/worktree.
- Project: `frontend-pages-club`; route: `/clubs/smash-for-fun`, overview > Team bewerken.
- Fresh [club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.ts)
  source and browser evidence confirm `editTeam` mounts TeamEditComponent in the real Dialog.
- Scope: native captain label association in
  [the template](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.html)
  and focused regression coverage in
  [existing tests](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.spec.ts).
- Preserve translated label/placeholder, selected text/ID, clear, search minimum length and gender filtering,
  pristine/dirty form, permissions, Save gates and existing mutation variables.
- Exclude outer-editor styling, nested add-member changes, shared/global styling, dependencies,
  live team/membership mutations, other routes and exhaustive clear-control accessibility.

## Baseline and approach

- Fresh native input has an empty ID, zero associated labels and no aria-label/aria-labelledby.
  The visible Teamkapitein label targets the AutoComplete host `id="captain"`.
  Clicking the label does not focus the input; the placeholder currently provides the observed combobox name.
- Installed PrimeNG 22 AutoComplete exposes `inputId` and binds it to the native input's ID.
  The existing nested add-member control uses this same native label association.
- Replace only host `id` with native `inputId`; keep the existing label `for`, translation and all visual markup.
  Update directly dependent test selectors; source search found no application/style dependence on the host ID.
- No smart/presentational extraction: one native accessibility binding has no repeated domain structure.
- No new classes, wrapper, SCSS, inline styling, colors, pt/dt or dependencies.
- Use only safe synthetic search interception and mock-only persistence tests; never submit live mutations.

## Implementation and acceptance

- [x] Confirm clean worktree, completed dependency, mounted consumer, prior art and installed native API.
- [x] Reproduce missing input association and failed label-click focus.
- [x] Associate the translated visible label with the native captain input without duplicate IDs.
- [x] Verify label-click focus, native keyboard selection/Escape/Cancel and unchanged dirty/Save gates.
- [x] Verify settled light/dark 390px/1440px labels and unchanged input dimensions.
- [x] Run focused Nx lint/build/test and scoped formatter/whitespace checks.
- [x] Persist exact evidence, validation results and remaining actions.
- [x] Obtain user review with disclosed verification limits.
- [ ] Full contrast/screen-reader, alternate-locale, permissions, live persistence and SSR/hydration regression.

## Evidence and handoff

- Baseline mounted consumer confirmed with nine real Team bewerken actions; inspect only the first editor.
  The native input has zero associated labels and label-click focus is false; pristine Save stays disabled.
- Browser checks use the explicitly shared page via Playwright for viewport/geometry and synthetic request interception,
  capabilities not available in Browser Code Mode. No Browser Task Group opened.
  Initial browser: home `/`, dark, 1810 x 1272, viewport override null.
- Changed scope: one template attribute, one rendered-label regression and two directly dependent selectors
  in the existing suite, this brief and the backlog. Application TypeScript/handlers remain unchanged.
- Utility/style comparison: every class and visual template remains unchanged. No wrappers, stylesheet or token changes.
- Four before samples, both themes at 390px/1440px and height 1000px:
  native ID empty, zero labels, label-click focus false, pristine Save disabled.
- Four after samples in the same matrix:
  native ID `captain`, exactly one matching ID, one associated Teamkapitein label,
  and the combobox accessible name is Teamkapitein rather than the placeholder.
  Label click focuses the input; pristine Save stays disabled.
- Each after sample verifies one-character query makes zero search requests and leaves Save disabled.
  Synthetic search filters the male fixture out of the women's team; typing alone leaves Save disabled.
  Native ArrowDown/Enter selects `Example Captain F`, enables Save and preserves the readable selected text.
  Escape collapses suggestions while keeping the editor open; focused Cancel plus Enter closes it.
- Eight matrix searches intercepted; the GraphQL mutation guard observed zero mutation attempts.
  Handlers removed in `finally`; no live team or membership Save submitted.
- Input x/width/height are unchanged in both themes:

| Width  | Input x | Input width / height |
| ------ | ------- | -------------------- |
| 390px  | 52px    | 271 / 33px           |
| 1440px | 352.5px | 720 / 33px           |

- Before-focus y is 949.015625px narrow and 679.015625px wide.
  Restored native label focus scrolls the narrow editor: after matrix y is 518.015625px;
  wide y remains 679.015625px. This is focus scrolling, not a layout or styling change.
  A separate light-narrow pre-focus sample confirms the original 949.015625px y.
- Safe synthetic-text dark-wide/light-narrow label/input crops inspected: native focus ring and text fit.
  Crop preparation included one additional intercepted empty search and one read-only synthetic-text search.
  No private screenshot, contact information or browser dump is committed.
- New label regression fails before the fix: `label.control` is null rather than the native input.
  After the fix all thirteen tests pass with the existing tournament zoneless setup override.
  Existing captain tests continue to verify initial text, pointer/keyboard selection, M/F filtering,
  pristine/dirty semantics, clear and mock-only selected/null captain mutation IDs.
- Existing aborted GraphQL/navigation/authentication errors are not resolved or counted as a clean-console/SSR pass.
- Browser restored home `/`, dark, 1810 x 1272 with zero dialogs; all scoped handlers removed.
  Original viewport override was null; restoration uses explicit matching dimensions.

### Validation

```powershell
npx nx show project frontend-pages-club --json
npx prettier --write libs\frontend\pages\club\src\components\team-edit\team-edit.component.html libs\frontend\pages\club\src\components\team-edit\team-edit.component.spec.ts docs\design-refresh\work-items\DR-083-captain-label-association.md docs\design-refresh\backlog.md
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --setupFilesAfterEnv=C:\Users\glenn\Documents\Code\cskiwi\gladman\libs\frontend\pages\tournament\src\test-setup.ts --testNamePattern="associates the visible captain label" --output-style=static
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --setupFilesAfterEnv=C:\Users\glenn\Documents\Code\cskiwi\gladman\libs\frontend\pages\tournament\src\test-setup.ts --output-style=static
npx nx run-many -t lint build -p frontend-pages-club --output-style=static
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --output-style=static
npx prettier --check libs\frontend\pages\club\src\components\team-edit\team-edit.component.html libs\frontend\pages\club\src\components\team-edit\team-edit.component.spec.ts docs\design-refresh\work-items\DR-083-captain-label-association.md docs\design-refresh\backlog.md
git diff --check
```

- Red focused run: one expected association failure, twelve skipped.
- Full focused zoneless Jest: thirteen pass; existing ts-jest metadata warning remains.
- Club lint/build: 12 tasks pass, 10 dependency builds cached; 37 existing warnings, zero errors.
- Default focused Jest: fails before execution on missing `zone.js`, freshly reproducing DR-059.
- Scoped formatter/whitespace checks pass.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 targets pass (cached).
  Twelve reproduce existing `@nx/dependency-checks` failures: `shared`, `backend-seo`, `backend-authorization`,
  `backend-health`, `i18n`, `backend-ranking`, `backend-translate`, `utils`, `backend-search`,
  `frontend-modules-translation`, `backend-database`, `backend-graphql`. No unrelated fixes or dependencies changed.
- Not run: full application build/suites, exhaustive contrast/screen-reader/keyboard-clear,
  alternate-locale runtime, permission variants, live persistence, outer-editor responsive audit and SSR/hydration.

### Remaining actions

- Exceptions: none.
- On 2026-11-29 the user selected `Approve DR-083 with documented limits and commit`, and `Nothing else`.
  Resulting status: Done by explicit approval with disclosed verification limits.
  Full contrast/screen-reader/keyboard-clear/locale/permissions/live-persistence/outer-editor/SSR remain unverified.
  Approval does not claim unperformed checks passed; the default Jest limitation remains recorded.
- Exact next invocation: separately scope existing DR-076 shared page-header subtitle contrast
  with fresh mounted-consumer evidence and a bounded brief. It is a candidate, not started.
- Approved commit scope: template/tests/brief/backlog only on existing `main`; no push.
- Native clear-control accessibility remains the separate deferred investigation recorded by DR-082;
  no exhaustive keyboard-clear or screen-reader claim is made here.
