---
title: 'DR-055: Admin indexing localization'
description: 'Parent scope for localizing the mounted admin indexing tab without operational redesign.'
---

## Identity and scope

- ID: DR-055. Authoritative status: [backlog](../backlog.md).
- Mounted consumer: `/admin?tab=0`, through
  [root routes](../../../apps/app/config/app.routes.ts) and
  [admin routes](../../../libs/frontend/pages/admin/src/lib.routes.ts).
- Follow the [design rules](../README.md). No global theme or permission changes.
- Fresh source and browser inspection on 2026-11-29 confirms hard-coded English static copy and operational feedback.
- Both children are complete by explicit user approval with disclosed verification limits; parent is Done.

## Children

- [DR-055a](DR-055a-indexing-static-copy.md): instructions, checkbox labels and information list.
  Complete by explicit user approval with disclosed verification limits on 2026-11-30.
- [DR-055b](DR-055b-indexing-feedback.md): pending, submit-time access-denied, empty-selection, success and failure copy.
  Preserve mutation variables and permission gates; test operations only with mocks.
  Complete by explicit user approval with disclosed verification limits on 2026-12-02; dependency: DR-055a.

## Handoff

- Both children are approved for completion and commit; their unperformed verification remains unchecked.
  Parent is Done by that approval, not by an assertion that all browser/full-suite checks passed.
- Required source tests stop on missing `zone.js`, then unresolved Angular resources with a zoneless override.
  DR-084 records the latter; neither problem is fixed as a hidden localization side effect.
- Live after-browser checks encountered an SSR timeout. No localized rendering, runtime locale or viewport pass claimed.
- DR-055b admin lint/build and ten mocked operational-feedback tests pass.
  Default Jest still fails on missing zone.js; full zoneless suite now reaches the five existing rendered-copy fixtures
  but fails on a missing AuthService token mock (DR-085). DR-084's earlier resource error was not reproduced;
  reconcile separately rather than declaring it fixed.
- Exclude the disabled access-denied branch (DR-056), sync dashboard, global theme, dependencies and live index rebuilds.
- Do not infer completed operational localization from DR-055a.
- DR-055b approval on 2026-12-02: `Approve DR-055b with documented verification limits and commit`.
  The disclosed browser/accessibility/SSR/full-suite limits are retained in its brief.
- Exact next action: separately scope DR-085 admin rendered-copy fixture isolation/token mock repair.
  Keep DR-059/DR-084/DR-085 independent; no second implementation slice started.
