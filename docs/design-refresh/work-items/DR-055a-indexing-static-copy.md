---
title: 'DR-055a: Admin indexing static copy'
description: 'Localize mounted indexing instructions and type names while preserving native controls and behavior.'
---

## Identity

- ID: DR-055a. Parent: [DR-055](DR-055-indexing-localization.md).
- Authoritative status: [backlog](../backlog.md). Dependencies: none.
- Selected on 2026-11-29 on existing `main`, initially clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Actual consumer: `/admin?tab=0`, mounted through
  [root routes](../../../apps/app/config/app.routes.ts) and
  [admin routes](../../../libs/frontend/pages/admin/src/lib.routes.ts); confirmed in browser.
- Nx project: `frontend-pages-admin`. Translation assets: `en`, `nl_BE`, `fr_BE`.
- Sources:
  [template](../../../libs/frontend/pages/admin/src/pages/admin/page-admin.component.html),
  [component](../../../libs/frontend/pages/admin/src/pages/admin/page-admin.component.ts).
- Localize static instructions, four checkbox labels, four information labels/descriptions.
- Preserve form keys, index enum values/order, selection, URL tab synchronization, native label associations and submit.
- Exclude pending/toast/error messages (DR-055b), dead permission branch (DR-056), sync tab, SCSS/global theme,
  dependencies, operational mutations and other pages.
- No dumb/smart extraction warranted: one mounted tab, no repeated cross-consumer presentation structure.
  Reuse translation label keys across the checkbox and information list rather than adding a wrapper component.

## Baseline

- Dutch browser shows English instructions, `Players`, `Clubs`, `Competition Events`, `Tournament Events`,
  and four English explanations alongside localized panel/action headings.
- Native select-all produces four checked controls; select-none produces four unchecked controls.
  Neither action submits an operation.
- Dark safe content crop inspected. No screenshot or sensitive browser output committed.
- Preserve all utility classes, layout wrappers, native Panel/Checkbox/Button components and stylesheet references.

## Implementation checklist

- [x] Confirm mounted consumer, parent scope and independent child.
- [x] Translate static copy using existing ngx-translate pipes and locale assets.
- [x] Keep native controls and handlers; no global/shared changes.
- [x] Record remaining operational localization separately as DR-055b.

## Acceptance and verification

- [ ] All three real locale assets render localized instructions, four native checkbox names and information text.
- [ ] Runtime language switching preserves the native checkbox elements and selected form values.
- [ ] Native visible labels retain input association and selection controls remain functional.
- [x] Zero new classes, palette colors, SCSS or equivalent styling workarounds.
- [ ] Relevant focused Nx lint/build/test checks pass.
- [ ] Light/dark visual checks pass at the available browser viewport.
- [ ] Narrow/wide layout matrix, full keyboard/focus/contrast and screen-reader checks pass.
- [ ] Relevant SSR/hydration behavior verified.
- [x] User visual review or explicit approval with disclosed limits.

## Evidence and handoff

- Changed scope: template pipes, `indexTypes.label` translation keys, nine strings per locale, five focused tests,
  parent/child briefs and backlog. No handlers, form keys, native IDs, enum values, routes or styles changed.
- No component extraction: shared translation keys keep checkbox and information names consistent.
- Utility comparison against `HEAD`: all 19 class attributes and 41 utility tokens are identical, before/after.
- All three JSON assets parse and contain the instructions and eight name/description strings.
  This is asset completeness, not evidence of successful rendering or runtime language switching.
- Repository formatter ran on every changed file. It also normalized existing backlog table formatting.
- Passed:
  `npx nx run-many --targets=lint,build --projects=frontend-pages-admin --output-style=static`.
  Twelve tasks pass, ten cached; admin template compilation and lint pass.
- Failed:
  `npx nx run frontend-pages-admin:test
--args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand" --output-style=static`.
  Default setup cannot find `zone.js`; no test assertions run. Same missing-package symptom as DR-059, now also
  observed in the admin project. No dependency or test-infrastructure changes.
- Failed bounded alternate test command:

  ```powershell
  $setup = 'C:\Users\glenn\.copilot\session-state\cd40a61b-4e96-47bc-9784-2e70bfcc1b10\files\dr-055a-zoneless.cjs'
  npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand --setupFilesAfterEnv=$setup" --output-style=static
  ```

  The temporary setup called the installed `jest-preset-angular/setup-env/zoneless` export with
  `errorOnUnknownElements: true` and `errorOnUnknownProperties: true`.
  All five cases stop at `TestBed.configureTestingModule`: `PageAdminComponent` has unresolved
  `templateUrl`/`styleUrl`. Observed before and after implementation; no assertion-based red/green proof.
  A `--no-cache` run, temporary CJS configuration entry point and temporary full-program
  `isolatedModules: false` override also failed on the same resource error. These diagnostics did not justify
  changing repository configuration. Temporary diagnostic files were removed; use DR-084 to investigate separately.

- Browser after verification blocked: `/admin?tab=0` reload returned an SSR `TimeoutError` page.
  Subsequent home observations returned `PAGE_CHANGED`; no after screenshot or localized-control result claimed.
  Read-only local-shell translation endpoint probe could not connect; browser and shell host availability
  must not be assumed equivalent. No server restarted or shared process terminated.
- Before evidence remains valid: mounted Dutch indexing tab, English static copy, four checked controls after
  select-all and four unchecked after select-none, safe dark crop inspected.
- Claimed browser tab URL restored to its original `/players/glenn-latomme`;
  finalization released it with no cleanup failures. Original player content was not revalidated.
- Not verified: three-locale rendered names/descriptions, runtime locale changes, after light/dark,
  390px/1440px matrix, full keyboard/focus/contrast/screen-reader and SSR/hydration.
- No indexing submitted, no dependencies installed, no new branch/worktree or push.
- Exceptions: none.
- Approval on 2026-11-30: the user requested `commit` after the saved handoff disclosed the test/browser blockers.
  Under the design-refresh completion rule this approves Done and committing the active slice with these limits.
  It does not claim that unchecked acceptance checks passed; retain them and DR-059/DR-084.
- Generated translation types now contain exactly the nine new static-copy keys, matching the locale changes.
  Include this directly dependent generated update; no unrelated generated changes.
- Required pre-commit command: `npx nx run-many --target=lint --output-style=static`.
  Result: 22 of 34 projects pass; twelve fail existing `@nx/dependency-checks` checks:
  backend-health, backend-seo, shared, backend-ranking, backend-authorization, i18n, backend-translate,
  backend-search, utils, backend-database, backend-graphql and frontend-modules-translation.
  No dependency or infrastructure changes made to bypass these failures.
- Exact next invocation: scope DR-055b operational feedback localization; not started in this invocation.
- Commit only this implementation, focused tests, matching generated types and repository handoff on existing `main`.
  No push, branch or worktree creation.
