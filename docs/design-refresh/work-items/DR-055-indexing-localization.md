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
- Keep this parent open until both children are complete.

## Children

- [DR-055a](DR-055a-indexing-static-copy.md): instructions, checkbox labels and information list.
  Complete by explicit user approval with disclosed verification limits on 2026-11-30.
- DR-055b: separately scope pending, access-denied, empty-selection, success and failure feedback localization.
  Preserve mutation variables and permission gates; test operations only with mocks.
  No brief or implementation yet; dependency: DR-055a.

## Handoff

- DR-055a is approved for completion and commit; its unperformed verification remains unchecked.
  Parent remains open in Backlog because DR-055b still needs scoping and implementation.
- Required source tests stop on missing `zone.js`, then unresolved Angular resources with a zoneless override.
  DR-084 records the latter; neither problem is fixed as a hidden localization side effect.
- Live after-browser checks encountered an SSR timeout. No localized rendering, runtime locale or viewport pass claimed.
- Exclude the disabled access-denied branch (DR-056), sync dashboard, global theme, dependencies and live index rebuilds.
- Do not infer completed operational localization from DR-055a.
- Exact next action: scope DR-055b; do not silently mark the independent DR-059/DR-084 findings resolved.
