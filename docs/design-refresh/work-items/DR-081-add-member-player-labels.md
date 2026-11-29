---
title: 'DR-081: Mounted club add-member player labels'
description: 'Restore native accessible option names and selected player text without changing membership behavior.'
---

## Identity and scope

- Authoritative status: [backlog](../backlog.md); design rules: [plan](../README.md).
- Dependency: approved, completed [DR-080](DR-080-add-member-feedback.md).
- Started on existing `main`, 2026-11-29, with a clean worktree; no new branch/worktree.
- Project: `frontend-pages-club`; mounted route: `/clubs/smash-for-fun`, overview.
- [Club detail](../../../libs/frontend/pages/club/src/pages/detail/page-detail.component.ts)
  opens TeamEditComponent through the mounted Team bewerken action.
  Fresh browser navigation and Lid toevoegen confirm the nested Dialog renders its player AutoComplete.
- Scope: the nested player AutoComplete in
  [the template](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.html)
  and focused cases in
  [existing tests](../../../libs/frontend/pages/club/src/components/team-edit/team-edit.component.spec.ts).
- Preserve search minimum length, existing-member/gender filters, object selection, membership type,
  pending/error gates, immediate membership mutation variables, permissions, routes and translations.
- Exclude captain/outer-editor redesign, item appearance, shared/global styling, dependencies,
  operational mutations and other routes.

## Baseline and approach

- Installed PrimeNG AutoComplete has native `optionLabel`; no `field` input.
  Its `getOptionLabel` supplies both option aria-labels and selected input text.
  The nested template currently uses obsolete `field="fullName"`.
- Generated PrimeNG Objects example uses `optionLabel` without `optionValue`, preserving the selected object.
  Existing club builder and tournament partner selection use the same native fullName label pattern.
- Replace only the nested label attribute; retain native templates and every utility/style.
- No smart/presentational extraction: one native input binding has no repeated domain structure to extract.
- Browser evidence uses intercepted synthetic search results; never submit live membership operations.
- The Browser extension's separate user tab is unauthenticated; finalized its Task Group unchanged.
  The explicitly shared browser page is already authenticated and supports required search interception/viewport checks.
  No credentials or authentication storage are read or changed.

## Implementation and acceptance

- [x] Confirm mounted consumer, dependency, clean worktree and installed native API.
- [x] Replace obsolete nested label input without changing the selected object or handlers.
- [x] Verify option accessible names, pointer/keyboard selection text and unchanged Save/Cancel gates.
- [x] Verify existing-member/gender filtering and short-query/empty behavior with synthetic search.
- [x] Verify settled light/dark 390px/1440px before/after and keyboard overlay behavior.
- [x] Run focused Nx lint/build/test and scoped formatter/whitespace checks.
- [x] Persist exact evidence, validation results and remaining actions.
- [x] Obtain user review with disclosed verification limits.
- [ ] Full contrast/screen-reader, alternate-locale, permissions, live persistence and SSR/hydration regression.

## Evidence and handoff

- Changed scope: one nested template attribute, two focused regression cases in the existing test suite,
  this brief and the backlog. Application TypeScript, captain input and all handlers are unchanged.
- Utility/style comparison: exactly unchanged classes, markup and dimensions.
  No new colors, SCSS, inline styling, pt/dt bindings, wrappers, translation keys or dependencies.
  Existing item palette and inline dimensions remain out of scope.
- Native API evidence: installed `primeng-autocomplete.mjs` exposes `optionLabel`, with `getOptionLabel`
  resolving the name for selected text and option aria-labels. Its input metadata has no `field`.
  PrimeNG generated Objects example and existing club builder/partner-selection templates confirm prior art.
- Two new cases fail before the fix on expected `Example Player` versus actual `[object Object]`.
  They now pass for native pointer and ArrowDown/Enter selection, preserving the selected Player object,
  enabled selected Save, pristine outer form and mutation-free Cancel.
  Synthetic HTTP results include an existing member and wrong-gender player; only the eligible player remains.
- Test setup: the first attempt sampled before the native 300ms search timer; wait for that timer explicitly.
  Rendering the native overlay also requires the existing assembly-test `matchMedia` mock pattern in jsdom,
  restored after the suite. No test infrastructure/dependency changes.
- Four before samples use synthetic intercepted search results and pointer selection, in light/dark
  at 390px/1440px. Options and selected input say `[object Object]`; selected Save remains enabled.
- Four after geometry/name/short-query samples preserve dimensions and show `Example Player B` as the option name.
  The mounted women's team correctly excludes synthetic male Player A.
  A one-character query makes no search request in all four combinations; empty Save stays disabled.
- Four settled native keyboard selection cases in the same matrix show a focused option after ArrowDown,
  `Example Player B` after Enter and enabled Save. Pointer selection also passes in both wide themes
  and an additional light-narrow case. Keyboard Cancel closes without enabling the outer Save.
- Initial combined workflow used a dynamic `last()` dialog locator which resolved to the outer editor after
  successful nested cancellation; use the exact dialog name instead. No application failure claimed from that timeout.
- Initial 300ms/750ms overlay samples and immediate post-requery keyboard dispatch were transient.
  They are not accepted as final evidence. Final overlay matrix waits 1000ms after suggestions and
  1500ms after Escape: all four samples change aria-expanded true to false, retain the nested dialog
  and leave zero visible options. No Escape behavior change or extra keyboard guard is introduced.
- Additional intercepted empty-search result shows existing localized `Geen spelers gevonden` and disabled Save.
  Pending/error/success behavior is covered by the eight existing synthetic tests, not a fresh browser mutation run.
- Before/after geometry in both themes, viewport height 1000px:

| Metric             | 390px before / after  | 1440px before / after |
| ------------------ | --------------------- | --------------------- |
| Dialog width       | 390 / 390px           | 450 / 450px           |
| Dialog height      | 269 / 269px           | 269 / 269px           |
| Player input width | 320.1875 / 320.1875px | 379.875 / 379.875px   |

- Native option rectangles fit inside the viewport in all four after samples.
  Safe nested-dialog-only light-narrow and dark-wide selected-player crops were inspected.
  No private screenshots, browser dumps or credentials are committed.
- All search responses were synthetic/intercepted. The guarded eight-search matrix observed zero mutation attempts;
  other checks only searched, selected and canceled. No Save or operational mutation was submitted.
  Route handlers were removed in `finally` after each check.
- Browser restored to home `/`, dark, 1571 x 1272, zero dialogs; original viewport override was null.
  Restoration uses explicit dimensions matching the initial viewport. The separate Browser Task Group was finalized.
- Existing navigation/hot-update aborted GraphQL and transition errors remain; no clean-console/SSR pass claimed.
- Deferred discovery: mounted outer captain AutoComplete also uses `field="fullName"`.
  Record DR-082 for separate synthetic option-label verification; no captain symptom or implementation claimed here.

### Validation

```powershell
npx nx show project frontend-pages-club --json
npx prettier --write libs\frontend\pages\club\src\components\team-edit\team-edit.component.html libs\frontend\pages\club\src\components\team-edit\team-edit.component.spec.ts docs\design-refresh\work-items\DR-081-add-member-player-labels.md docs\design-refresh\backlog.md
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --setupFilesAfterEnv=C:\Users\glenn\Documents\Code\cskiwi\gladman\libs\frontend\pages\tournament\src\test-setup.ts --output-style=static
npx nx run-many -t lint build -p frontend-pages-club --output-style=static
npx nx run frontend-pages-club:test --runInBand --runTestsByPath src\components\team-edit\team-edit.component.spec.ts --output-style=static
npx prettier --check libs\frontend\pages\club\src\components\team-edit\team-edit.component.html libs\frontend\pages\club\src\components\team-edit\team-edit.component.spec.ts docs\design-refresh\work-items\DR-081-add-member-player-labels.md docs\design-refresh\backlog.md
git diff --check
```

- Focused zoneless Jest: ten tests pass; existing ts-jest metadata warning remains.
- Club lint/build: 12 tasks pass, 10 cached; 37 existing lint warnings, zero errors.
- Default focused Jest: fails before test execution on missing `zone.js`, reproduced fresh (DR-059).
- Scoped formatter and whitespace checks pass.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 targets pass (cached).
  Twelve reproduce documented `@nx/dependency-checks` failures: `backend-seo`, `backend-health`,
  `backend-ranking`, `i18n`, `backend-translate`, `shared`, `backend-authorization`, `utils`,
  `backend-search`, `frontend-modules-translation`, `backend-database`, `backend-graphql`.
  No unrelated fixes or dependency changes.
- Not run: full app build/suites, full contrast/screen-reader/touch audit, alternate-locale runtime,
  permission variants, live membership persistence and SSR/hydration regression.

### Remaining actions

- Exceptions: none.
- On 2026-11-29 the user selected `Approve DR-081 with documented limits and commit`, and `Nothing else`.
  Resulting backlog status: Done by explicit approval with disclosed verification limits.
  Full contrast/screen-reader/locale/permissions/live-persistence/SSR checks remain unchecked;
  approval does not claim unperformed checks passed. Default Jest and workspace lint limits remain recorded.
- Approved commit scope: template/tests/brief/backlog only on existing `main`; no push.
- Exact next invocation: separately scope DR-082 mounted captain option-label verification with synthetic data.
  DR-082 is not started. DR-059 and inherited findings remain open.
