---
title: 'DR-082: Mounted club captain option labels'
description: 'Verify and restore native captain option names while preserving team editing behavior.'
---

## Identity and scope

- Authoritative status: [backlog](../backlog.md); design rules: [plan](../README.md).
- Dependency: completed [DR-081](DR-081-add-member-player-labels.md).
- Started on existing `main`, 2026-11-29, with a clean worktree; no new branch/worktree.
- Project: `frontend-pages-club`; route: `/clubs/smash-for-fun`, overview > Team bewerken.
- Fresh source/browser checks confirm
  [club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.ts)
  opens the real TeamEditComponent Dialog containing the captain AutoComplete.
- Scope: native captain option-label binding in
  [the template](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.html)
  and focused cases in
  [existing tests](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.spec.ts).
- Preserve current captain text, search minimum length/gender filters, selected Player ID, clearing,
  dirty form, permission gates and existing mutation variables.
- Exclude outer-editor/item styling, nested add-member changes, shared/global styling, dependencies,
  live operational mutations and other routes.

## Baseline and approach

- Installed PrimeNG AutoComplete exposes `optionLabel`; `getOptionLabel` supplies option accessible names.
  The captain template still uses obsolete `field="fullName"`.
  Current selected captain is supplied as display text; verify the actual symptom rather than infer it.
- PrimeNG's source-backed Objects example and the corrected add-member consumer use native `optionLabel`
  without `optionValue`, retaining Player objects.
- No smart/presentational extraction: one native binding has no repeated domain structure to extract.
- Retain every class, item template, handler and existing style; no new SCSS, colors or pt/dt.
- Use synthetic intercepted searches and mock-only tests for persistence; never submit live team/membership mutations.

## Implementation and acceptance

- [x] Confirm clean worktree, completed dependency, mounted consumer and installed native API.
- [x] Reproduce the captain option-name symptom with safe synthetic search data.
- [x] Correct only the confirmed native label binding and preserve selected text/ID and clear behavior.
- [x] Verify pointer/keyboard selection, gender filtering, short-query gate and unchanged dirty/save behavior.
- [x] Verify settled light/dark 390px/1440px labels, layout and overlay cancellation.
- [x] Run focused Nx lint/build/test and scoped formatter/whitespace checks.
- [x] Persist exact evidence, validation results, remaining actions and unrelated discoveries.
- [x] Obtain user review with disclosed verification limits.
- [ ] Full contrast/screen-reader, alternate-locale, permissions, live persistence and SSR/hydration regression.

## Evidence and handoff

- Changed scope: one captain template attribute, two parameterized regression cases in the existing suite,
  this brief and the backlog. Application TypeScript and all handlers remain unchanged.
- Utility/style comparison: exactly unchanged classes, native item markup and input geometry.
  No new wrapper, SCSS, inline style, non-semantic color, pt/dt, translation key or dependency.
- Installed native API evidence: `primeng-autocomplete.mjs` exposes `optionLabel` and uses `getOptionLabel`
  for option aria-labels; its metadata has no `field` input. PrimeNG's generated Objects example confirms prior art.
- Four before samples, light/dark at 390px/1440px and height 1000px:
  synthetic women's-team search filters out the male fixture; the sole visible option text is `Example Player F`,
  but its accessible name is `[object Object]`. Pointer selection already displays the correct name and enables Save.
- Four after samples in the same matrix: option accessible names are `Example Player F`.
  Native ArrowDown/Enter selects that name and enables Save; the native pointer clear icon clears it.
  A one-character query makes zero search requests and leaves pristine Save disabled.
  Escape closes suggestions (`aria-expanded=false`, zero options) while preserving the outer Dialog.
  Focused Cancel followed by Enter closes the editor in every combination.
- Eight after-matrix searches were intercepted; the mutation guard observed zero mutation attempts.
  Before samples also observed zero mutation attempts. Additional pointer selection for safe crops uses synthetic search.
  No live team or membership Save was submitted. All route handlers were removed in `finally`.
- Input geometry is identical before/after in both themes:

| Width  | Input x / y          | Input width / height |
| ------ | -------------------- | -------------------- |
| 390px  | 52 / 924.015625px    | 271 / 33px           |
| 1440px | 352.5 / 679.015625px | 720 / 33px           |

- Safe captain-input-only dark-wide and light-narrow selected-fixture crops inspected; native text and focus fit.
  No private screenshots, browser dumps or contact information are committed.
- Browser validation uses the explicitly shared authenticated page via Playwright because synthetic interception,
  viewport emulation and geometry are unavailable in Browser Code Mode. No Browser Task Group was opened.
  Browser restored home `/`, dark, 1810 x 1272 (the fresh initial dimensions), zero dialogs.
  Original viewport override was null; restoration uses explicit matching dimensions.
- Initial theme-button attempt was blocked by the already-open modal. Cancel it before changing themes;
  the subsequent complete before/after matrices passed. No application failure inferred from that timeout.
- New tests fail before the correction on expected `Example Captain` versus actual `[object Object]`.
  Both pass after it for pointer/keyboard selection with M/F gender filtering, initial captain text,
  non-clearing typed search, pristine/dirty semantics and mock-only selected/null captain mutation IDs.
  The first after run exposed a test-only SVG `.click()` assumption; dispatch a bubbling MouseEvent on the native SVG.
  No application workaround or infrastructure change.
- Deferred discovery: the visible captain label targets the AutoComplete host `id`, not the native input.
  Fresh native input has empty ID, zero associated labels and no aria-label/aria-labelledby.
  Its placeholder supplies the observed name, not the visible Teamkapitein label. Record DR-083 for a separate slice.
  The native clear SVG also has no role; exhaustive screen-reader/keyboard-clear behavior is not claimed.
- Existing aborted GraphQL/navigation and transient authentication rendering remain; no clean-console/SSR pass.

### Validation

```powershell
npx nx show project frontend-pages-club --json
npx prettier --write libs\frontend\pages\club\src\components\team-edit\team-edit.component.html libs\frontend\pages\club\src\components\team-edit\team-edit.component.spec.ts docs\design-refresh\work-items\DR-082-captain-option-labels.md docs\design-refresh\backlog.md
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --setupFilesAfterEnv=C:\Users\glenn\Documents\Code\cskiwi\gladman\libs\frontend\pages\tournament\src\test-setup.ts --testNamePattern="names captain options" --output-style=static
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --setupFilesAfterEnv=C:\Users\glenn\Documents\Code\cskiwi\gladman\libs\frontend\pages\tournament\src\test-setup.ts --output-style=static
npx nx run-many -t lint build -p frontend-pages-club --output-style=static
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --output-style=static
npx prettier --check libs\frontend\pages\club\src\components\team-edit\team-edit.component.html libs\frontend\pages\club\src\components\team-edit\team-edit.component.spec.ts docs\design-refresh\work-items\DR-082-captain-option-labels.md docs\design-refresh\backlog.md
git diff --check
```

- Red focused run: two expected option-name failures, ten skipped.
- Full focused zoneless Jest: twelve tests pass; reuse existing tournament setup and existing matchMedia fixture.
  Existing ts-jest metadata warning remains; no dependency/test-infrastructure change.
- Club lint/build: 12 tasks pass, 10 dependency builds cached; 37 existing lint warnings, zero errors.
- Default focused Jest: fails before execution on missing `zone.js`, freshly reproducing DR-059.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 targets pass (cached).
  Twelve reproduce existing `@nx/dependency-checks` failures: `shared`, `backend-seo`, `backend-authorization`,
  `backend-health`, `i18n`, `backend-ranking`, `backend-translate`, `utils`, `backend-search`,
  `frontend-modules-translation`, `backend-database`, `backend-graphql`. No unrelated fixes or dependencies changed.
- Scoped formatting and whitespace checks pass.
- Not run: full app build/suites, exhaustive contrast/screen-reader/keyboard-clear audit,
  alternate-locale runtime, permission variants, live persistence, complete outer-editor responsiveness and SSR/hydration.

### Remaining actions

- Exceptions: none.
- On 2026-11-29 the user selected `Approve DR-082 with documented limits and commit`, and `Nothing else`.
  Resulting backlog status: Done by explicit approval with disclosed verification limits.
  Full contrast/screen-reader/keyboard-clear/locale/permissions/live-persistence/outer-editor/SSR checks remain unchecked.
  Approval does not claim unperformed checks passed; the default Jest limitation remains recorded.
- Exact next invocation: separately scope DR-083 captain label association; it is not started.
- Approved commit scope: template/tests/brief/backlog only on existing `main`; no push.
