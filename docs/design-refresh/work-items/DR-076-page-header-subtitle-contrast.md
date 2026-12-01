---
title: 'DR-076: Shared page-header subtitle contrast'
description: 'Improve shared subtitle contrast on the app canvas without changing global theme tokens.'
---

## Identity

- ID: DR-076.
- Area: shared PageHeaderComponent subtitle foreground.
- Status: authoritative row in the [backlog](../backlog.md).
- Dependencies: none; DR-011b recorded the original contrast finding.
- Design rules: [design refresh](../README.md).
- Working branch: existing `main`; clean worktree at selection on 2026-11-29.

## Scope

- Change only the shared subtitle semantic foreground utility.
- Source: [header template](../../../libs/frontend/components/page-header/src/page-header.component.html).
- Affected Nx projects: `frontend-components`, `frontend-pages-player`, `frontend-pages-admin`.
- Mounted consumers confirmed by root and feature routes and template imports:
  - `/players/glenn-latomme/edit`: localized editor description and existing Save/Cancel actions.
  - `/players/glenn-latomme/head-to-head`: player context; preserve filters and data.
  - `/admin`: localized administration description; no indexing/sync operations.
- Root routes: [app routes](../../../apps/app/config/app.routes.ts).
- Feature routes: [player](../../../libs/frontend/pages/player/src/lib.routes.ts) and
  [admin](../../../libs/frontend/pages/admin/src/lib.routes.ts).
- Exclude all consumer templates/handlers, global preset/styles, other shared headings, dependencies and mutations.
- Competition sub-events has no mounted route or application consumer; do not enable or redesign it.
  Admin's `@if (false)` permission header and the hero test host are not mounted application consumers.

## Baseline and approach

- DR-011b measured the light subtitle at 4.46:1 versus the app canvas; dark was 8.74:1.
- Fresh source confirms `text-sm text-muted-color` on the subtitle wrapper, with no component stylesheet.
- Use existing `text-muted-color-emphasis`, mapped by installed `tailwindcss-primeui` to
  `--p-text-hover-muted-color`. Verify the actual rendered contrast before accepting it.
- Preserve every layout utility, projection slot and native consumer control.
- Reuse the existing presentation-only shared header; no new dumb/smart split or primitive wrapper is needed.
- Capture safe header-only evidence; never submit operational/admin or player mutations.

## Implementation checklist

- [x] Confirm the independently reviewable scope and mounted consumers.
- [x] Change only the semantic subtitle foreground while preserving structure and translations.
- [x] Check all three mounted consumers without changing global theme behavior.
- [x] Record unrelated discoveries without expanding implementation.

## Acceptance and verification

- [x] Fresh baseline and after measurements cover light/dark at 390px/1440px on all three mounted routes.
- [x] Every rendered subtitle text sample achieves at least 4.5:1 against its effective background.
- [x] Header geometry, projection and existing control names/disabled gates remain unchanged.
- [x] Safe keyboard checks preserve editor Cancel and header-adjacent navigation/filter access.
- [x] No new SCSS, inline styles, non-semantic colors, pt/dt bindings or dependencies.
- [x] Relevant existing Nx lint/build and focused shared-heading tests pass.
- [ ] Full screen-reader, locale, permission, loading/error and SSR/hydration regression.
- [x] User explicitly approves completion with the documented limits.

## Evidence and handoff

- Fresh source inventory finds four production template files, with three mounted routes.
  Competition sub-events is referenced only by its own component definition; admin's denied branch is disabled.
- Browser confirmed mounted player-editor heading, subtitle and disabled Save controls before implementation.
- Browser Task Group finalized after restoring its claimed tab home; the separately shared VS Code page is used
  for computed CSS/viewport measurement because Browser Code Mode does not expose those capabilities.
- Utility comparison: one-for-one semantic color substitution; every other class and all markup unchanged.
- Exceptions: none.
- User selected `Approve DR-076 with documented limits and commit`, and `Nothing else`, on 2026-11-29.
  Mark Done by explicit approval; retain the unchecked full-regression criterion above.
  Approval does not claim unperformed screen-reader, locale, permission/state/workflow or SSR checks passed.
- Approved commit scope: only shared template, this brief and backlog on existing `main`; no push.
- Exact next invocation: separately scope one mounted admin-indexing localization child under existing DR-055.
  It is not started; preserve DR-059, DR-066, bracket-test failures and other inherited findings.

### Browser measurements

All three routes were mounted afresh. Twelve before and twelve after samples cover both themes and both widths.
Computed subtitle and projected-span colors were read from the served application, not inferred from source tokens.
Browser canvas conversion to 8-bit sRGB plus WCAG relative luminance supplies the ratios below (approximate).
Every after projected span matches the wrapper color; transparent ancestors have opacity 1 and reveal the body canvas.
The observed subtitle font is 12.25px, so the normal-text 4.5:1 threshold applies without large-text exemptions.

| Theme | Before foreground     | After foreground     | Effective canvas      | Before ratio | After ratio |
| ----- | --------------------- | -------------------- | --------------------- | ------------ | ----------- |
| Light | oklch(0.55 0.015 250) | oklch(0.42 0.02 250) | oklch(0.97 0.005 250) | 4.4579:1     | 7.7414:1    |
| Dark  | oklch(0.75 0.012 250) | oklch(0.83 0.01 250) | oklch(0.16 0.015 250) | 8.7369:1     | 11.5149:1   |

These values are observed preset tokens, not newly authored colors. All twelve after samples pass >=4.5:1.

| Consumer     | 390px header width/height | 1440px header width/height | Subtitle width at 390px/1440px |
| ------------ | ------------------------- | -------------------------- | ------------------------------ |
| Player edit  | 347 / 177.125             | 1280 / 63.875              | 319 / 821.15625                |
| Head-to-head | 347 / 57.3125             | 1280 / 63.875              | 319 / 1252                     |
| Admin        | 362 / 57.3125             | 1398 / 63.875              | 334 / 1370                     |

Header/subtitle dimensions and relative offsets match before/after in both themes.
Subtitle height remains 17.5px; projected span widths remain unchanged.
Editor Save controls remain disabled, Cancel enabled, with unchanged names and button dimensions.
No subtitle controls exist in these consumers; native controls stay owned by their pages.
The first 600ms baseline recorded transient narrow shell overflow (375/424px) and vertical shell shifts.
Settled 1500ms after samples show 375/375px for both player routes and 390/390px for admin.
This is not a shell overflow fix or exhaustive responsive proof; existing DR-066 stays open.

Safe light-narrow admin header crops were inspected before and after; a dark-wide after crop was also inspected.
No personal form fields, operational data or screenshots are committed.
Four editor Shift+Tab-to-Cancel and Enter navigation checks pass.
Four admin Tab-to-Players and Shift+Tab-to-Indexering focus checks pass without toggling checkboxes.
Initial head-to-head Enter reads did not establish an opened overlay; no overlay success was claimed.
Four subsequent settled ArrowDown/open-listbox/Escape checks pass, with retained focus and unchanged Partners selection.
No Save, indexing, sync or other operational mutation was submitted; no live persistence checks are claimed.
Navigation reproduces existing view-transition errors and one aborted GraphQL request; no runtime-infrastructure change.
Shared VS Code page restored to home/dark/1446 x 1272 with zero dialogs.

### Commands and results

- Passed: `npx prettier --write` on the three changed files, before application validation.
- Passed: `npx nx run-many -t lint build -p frontend-components frontend-pages-player frontend-pages-admin`.
  Sixteen tasks succeeded, twelve cached; all three mounted-consumer/shared projects lint and build.
- Failed, unrelated: the first
  `npx nx run frontend-components:test --runTestsByPath=libs/frontend/components/hero/src/hero/hero.component.spec.ts
--runInBand` forwarded the boolean Jest selector incorrectly and ran fourteen suites.
  Thirteen suites/143 tests passed; six bracket-tree tests failed on absent `getTeamName` and ordering expectations.
  These same failures are already recorded in DR-006j and DR-007b; do not repair them in this slice.
- Passed: corrected focused invocation
  `npx nx run frontend-components:test --args="--runTestsByPath libs/frontend/components/hero/src/hero/hero.component.spec.ts
--runInBand" --output-style=static`: one suite, seven shared-heading/projection/action tests.
- No new unit test simply checks a CSS class; actual browser measurements verify the contrast requirement.
- Not run: full screen-reader, locale/permission/state/workflow/live-persistence/SSR/hydration regression.
- Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 targets pass (cached);
  twelve reproduce documented dependency-check failures. Failed targets: `backend-health`, `shared`,
  `backend-seo`, `backend-authorization`, `i18n`, `backend-ranking`, `backend-search`, `utils`,
  `backend-translate`, `backend-database`, `frontend-modules-translation` and `backend-graphql`.
  No dependency manifest or unrelated source changes are made.
- Passed: final scoped formatter and `git --no-pager diff --check`; only the three intended files are changed.
  Git reports existing checkout-policy LF-to-CRLF warnings; formatter writes remain LF.
