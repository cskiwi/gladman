---
title: 'DR-055b: Admin indexing operational feedback'
description: 'Localize indexing progress and operational feedback without changing indexing behavior or styling.'
---

## Identity

- ID: DR-055b. Parent: [DR-055](DR-055-indexing-localization.md).
- Authoritative status: [backlog](../backlog.md). Dependency: DR-055a, complete by approval.
- Selected on 2026-12-02 on existing `main`, starting with a clean worktree.
- Design rules: [design refresh](../README.md).

## Scope

- Mounted consumer: `/admin?tab=0`, freshly confirmed in source and browser.
  [Root routes](../../../apps/app/config/app.routes.ts) load
  [admin routes](../../../libs/frontend/pages/admin/src/lib.routes.ts), mounting
  [PageAdminComponent](../../../libs/frontend/pages/admin/src/pages/admin/page-admin.component.ts).
- Nx project: `frontend-pages-admin`; locales: `en`, `nl_BE`, `fr_BE`.
- Translate pending text, submit-time access denial, empty selection, success summary, failure summary/detail
  and inline retry message. Preserve the existing translated success detail.
- Preserve selection, permission guard, mutation variables/order, loading reset, logging, native components and layout.
- Exclude the dead access-denied template branch (DR-056), sync tab, global/shared styles, dependencies,
  test-infrastructure fixes and live operational mutations.
- No dumb/smart extraction: one consumer and no repeated presentation structure. Use existing translate pipes/service.

## Baseline and approach

- Dutch browser mounts localized DR-055a static copy and four native checkbox names.
- Select-none followed by submit shows English `No Selection` / `Please select at least one type to index.`
  The empty-selection guard returns before any indexing mutation.
- Pending and other operational strings are English in source, except existing success detail.
- Retain every class attribute and existing stylesheet; introduce no colors, CSS, wrappers or component APIs.
- Inline error stores a translation key, rendered through the translate pipe so an existing error follows language changes.
- Mock all submitted operations in focused tests; browser checks are limited to safe non-operational states.

## Implementation checklist

- [x] Confirm mounted consumer, dependency and one independently reviewable slice.
- [x] Localize operational feedback in all three locale assets.
- [x] Preserve handlers, native severities, classes and index payload semantics.
- [x] Add focused mocked feedback/gate/pending/failure/retry tests.
- [x] Record findings and precise next action in parent and backlog.

## Acceptance and verification

- [x] Submit-time denial and empty selection are localized in mocked tests and do not call the mutation.
- [x] Mocked success/failure notifications use the active locale and unchanged severities.
- [x] Mocked pending/error/reset/retry preserve selection and exact mutation inputs.
- [x] Inline error and pending template text use translation pipes; admin template compilation passes.
- [x] Zero new classes, colors, SCSS or equivalent styling workarounds.
- [ ] Relevant focused Nx lint/build/test tasks pass.
- [ ] Browser confirms localized empty-selection feedback and safe keyboard dismissal in light/dark.
- [ ] Three-locale rendered progress/error and narrow/wide layout matrix verified.
- [ ] Full keyboard/focus/contrast/screen-reader and SSR/hydration checks pass.
- [x] User review or explicit approval with disclosed limits.

## Evidence and handoff

- Before: mounted Dutch indexing tab and English empty-selection Toast confirmed on 2026-12-02.
  Safe select-none and empty submit only; no indexing request was submitted.
- Changed scope: two template pipes, submit-time translation lookups, inline error translation key,
  nine new strings per locale, ten mocked regressions, matching generated types and repository handoff.
- All 19 template class attributes / 41 utility tokens exactly match `HEAD`; no new styles, colors or components.
  Existing PrimeNG Panel, Checkbox, Button, ProgressBar, Message and Toast APIs/severities are unchanged.
- Asset audit: all three JSON files parse and each has nine nonempty feedback strings.
  This is not proof of rendered progress/error states in each locale.
- Generated translation type update inspected: only the nine feedback keys are added.
- Repository formatter ran on every changed file, including generated types. No dependencies or tooling added.
- Passed:
  `npx nx run-many --targets=lint,build --projects=frontend-pages-admin --output-style=static`.
  Twelve tasks pass, eleven cached in the final run; admin lint has zero errors/warnings.
- Passed focused command:

  ```powershell
  npx nx run frontend-pages-admin:test --args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --testNamePattern=indexing.operational.feedback --runInBand --setupFilesAfterEnv=../tournament/src/test-setup.ts" --output-style=static
  ```

  Ten operational-feedback tests pass; five existing rendered-copy tests are deliberately excluded by this selector.
  Uses the existing tournament zoneless setup without changing any repository configuration.
  Tests instantiate the real component inside an injection context, without mounting the sync dashboard.
  They cover real en/nl_BE/fr_BE translation assets, denied/empty mutation guards, success/failure severities,
  selected enum inputs, retained selection, inline error retranslation, pending/reset and completion-time locale.
  Correctly selected pre-implementation run: nine failures on English feedback/inline error, one pass.
  An earlier quoted selector skipped all tests and is not counted as a pass.

- Failed default command:
  `npx nx run frontend-pages-admin:test
--args="--runTestsByPath src/pages/admin/page-admin.component.spec.ts --runInBand" --output-style=static`.
  Missing `zone.js` stops the suite before assertions, reproducing DR-059.
- Full source suite with the same zoneless setup and without `--testNamePattern`:
  ten operational tests pass, five existing rendered-copy tests fail during fixture setup:
  `this.auth.token is not a function` in the mounted sync dashboard's
  [service](../../../libs/frontend/pages/sync-admin/src/lib/components/sync-plans-tab/sync-plans-tab.service.ts).
  Existing static-copy AuthService mock has no token signal. Record DR-085 separately; no unrelated mock/config repair.
  The earlier DR-084 unresolved-resource failure was not reproduced in this run; keep it open for reconciliation.
- Browser after-check: reload returned `ACTION_OUTCOME_UNKNOWN`; a fresh snapshot confirmed an Internal Server Error
  / SSR `TimeoutError` for `/admin?tab=0`. Reload was not replayed; no server restarted or shared process terminated.
- Not verified: after rendered feedback, light/dark, narrow/wide, real runtime locale changes, full keyboard/focus/
  contrast/screen-reader, and SSR/hydration. No after screenshot or visual pass claimed.
- Browser Task Group finalized: one agent tab closed, no cleanup failures; user tabs were untouched.
- Exceptions: none. Single-consumer translation reuse, not component extraction, is the appropriate reuse boundary.
- Approval on 2026-12-02: user selected `Approve DR-055b with documented verification limits and commit`,
  and `Nothing else`, after disclosure of the SSR timeout and default/full-suite test blockers.
  This authorizes Done and committing the slice, not a claim that unchecked checks passed.
- Result: Done by explicit approval with disclosed limits; both children approved, so parent DR-055 is also Done.
  DR-059/DR-084/DR-085 and unchecked browser/accessibility/SSR/full-suite criteria remain independent and open.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 projects pass.
  Twelve reproduce recorded `@nx/dependency-checks` failures: backend-ranking, backend-seo, backend-health,
  backend-authorization, shared, i18n, backend-search, backend-translate, utils, backend-database,
  frontend-modules-translation and backend-graphql. Admin lint passes; no unrelated fixes.
- Exact next invocation: separately scope DR-085 admin rendered-copy fixture isolation/token mock repair.
  Reconcile the current error with DR-084's earlier resource error; do not silently repair default zone.js setup
  or run live indexing operations. DR-085 is a candidate, not started.
- Commit only this approved implementation, tests, generated types and handoff on existing `main`.
  No push, new branch/worktree, live rebuild or second implementation slice.
