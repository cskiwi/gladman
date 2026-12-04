---
title: 'Design refresh backlog'
description: 'Persistent status registry and frontend area inventory for the incremental redesign.'
---

## Current focus

DR-032b [Outlined secondary Button contrast](work-items/DR-032b-outlined-secondary-buttons.md) is Done by explicit approval
on existing `main`, 2026-12-04, starting with a clean worktree.
Fresh source and the supplied assembly route confirm native outlined secondary Cancel/Download/save-menu consumers.
Scope default/hover/pressed/focused text, boundaries and focus through native shared-preset tokens and existing tests.
Verify both themes at 320px/1440px with synthetic reads only; do not submit, download, save or run assembly operations.
Preserve all page markup/logic, dimensions, routes, permissions and localization.
No smart/dumb extraction: native Buttons already share the preset styling mechanism.
Exclude filled/text secondary Buttons, other severities, primary palette, Checkbox states and operational writes.
Baseline: light boundaries fail 1.13-1.23:1 and pressed label fails 4.46:1; dark pressed boundary fails 2.43:1.
Only light outlined-secondary text and both themes' outlined-secondary borders change to existing semantic tokens.
After: light text minimum 18.20:1, boundary minimum 4.46:1; dark text minimum 9.40:1, boundary minimum 5.06:1.
Unchanged native keyboard rings pass 8.46:1 light / 9.04:1 dark; historical dark focus failure is not reproduced.
All six uncached Chromium cases pass, including original Checkbox checks and eight Button theme/width/consumer cases.
Both affected lint tasks execute with zero warnings/errors; production build passes with 29 cached dependencies.
Existing 1.60MB/CommonJS/dynamic-import warnings remain. Inspected live assembly screenshots in both themes at both widths.
Save-menu Enter/Escape/focus return pass in both themes at 1440px; no menu action or operation is selected.
Not run: other browsers, screen reader, mounted English/French, complete permission/shared-consumer/state matrices,
other Button variants, operational workflows, legacy suites and exhaustive SSR/hydration.
Unrelated creation Cancel route mismatch is recorded separately as DR-087, not fixed here.
User selected `Approve DR-032b with documented limits and commit`, and `Nothing else`.
Approval accepts those limits; unchecked criteria remain unchecked, not represented as passed.
Required pre-commit workspace lint: 22 of 34 projects pass from cache; 12 reproduce prior dependency-check failures.
Affected app/e2e lint remains green. No unrelated fixes; backlog table alignment changes are formatter-only.
Commit only its four approved implementation/test/handoff files on existing `main`, no push.
Parent DR-032 stays open. Exact next invocation: separately scope filled/text secondary Button contrast as the
next child using fresh mounted consumers; do not start it here.

### Previous focus: Unchecked Checkbox boundaries (DR-032a)

DR-032a [Unchecked Checkbox boundaries](work-items/DR-032a-checkbox-boundaries.md) is Done by explicit approval
on existing `main`, 2026-12-04, starting with a clean worktree.
Parent DR-032 remains open for secondary Buttons and remaining Checkbox-state contrast work.
Fresh mounted source and the supplied assembly route confirm real native Checkbox consumers.
Scope default/hover/focused unchecked boundaries through native shared-preset tokens and focused regression checks.
Use mounted tournament creation for narrow-screen coverage; do not add desktop-only assembly Checkboxes to mobile.
Preserve checked colors, disabled semantics, forms, permissions, routes and translations.
No smart/dumb extraction: native Checkboxes already share their styling through the preset.
Exclude secondary Buttons, primary palette, other components, page markup/SCSS/logic and operational writes.
Fresh baseline reproduces 1.48:1 light boundaries; current dark already passes at 3.75:1.
Native light root border/focus now use semantic muted text and hover uses semantic hover-muted text.
Explicit dark mappings preserve existing defaults. Light default/focus is 4.87:1 and hover is 8.46:1;
unchanged native focus rings pass 3.65:1 light / 9.04:1 dark against the Card.
All six final uncached Chromium cases pass; affected app/e2e lint passes with zero warnings/errors.
Production app build passes with 29 cached dependency tasks; existing 1.60MB/CommonJS/dynamic-import warnings remain.
Inspected light/dark creation-form screenshots at 320/1440px and live club player-list MultiSelect Checkbox contrast.
No application markup/logic/SCSS/dependency changes or operational writes.
Not run: other browsers, screen reader, mounted English/French, full permission/shared-consumer/state matrices,
disabled/invalid/indeterminate Checkboxes, legacy suites, operational workflows and exhaustive SSR/hydration.
User selected `Approve DR-032a with documented limits and commit`, and `Nothing else`.
Approval accepts those limits; unchecked criteria remain unchecked, not represented as passed.
Required pre-commit workspace lint: 22 of 34 projects pass from cache; 12 reproduce prior dependency-check failures.
Affected app/e2e lint remains green. No unrelated fixes; backlog table alignment changes are formatter-only.
Commit only the four approved implementation/test/handoff files on existing `main`; no push.
Exact next invocation: separately scope secondary Button contrast as the next DR-032 child using fresh mounted
consumers and native PrimeNG evidence. Parent stays open; do not begin another implementation slice here.

### Previous focus: Focused FloatLabel contrast (DR-031)

DR-031 [Focused FloatLabel contrast](work-items/DR-031-floatlabel-contrast.md) is Done by explicit approval
on existing `main`, 2026-12-04, starting with a clean worktree.
Fresh mounted source and the supplied assembly route confirm all four remaining FloatLabel declarations:
captain/add-player AutoCompletes, time-range Select and conditional weeks InputText.
Scope native focused-label contrast in the shared preset and focused browser regression coverage only.
Preserve primary palette, other components/states, page markup/styles, forms, routes and permissions.
No smart/dumb extraction is warranted: assembly already shares its captain/add-player templates.
Generation fields are existing desktop-only consumers; narrow checks cover the two mounted AutoCompletes.
Fresh light baseline reproduces 2.66:1. Native FloatLabel light focus now uses semantic text, 19.87:1.
Explicit dark token preserves the native mapping, measured 9.04:1 against its actual on-label background.
A provisional light-only token also inherited into dark; caught and corrected before handoff.
Twelve live field/theme/width measurements pass contrast and bounds; all four final uncached Chromium
cases pass, including semantic-color preservation, labels, keyboard time-range, editable weeks and focus.
Both affected projects lint with zero warnings/errors. Production app build passes with 29 cached
dependency tasks; existing 1.60MB bundle/CommonJS/dependency dynamic-import warnings remain.
Inspected light/dark screenshots at 320/1440px; no page markup/SCSS/logic/dependency changes or new abstraction.
Not run: other browsers, screen reader, mounted English/French, full permission/state matrices,
invalid/disabled FloatLabels, suggestion selection, legacy suites and exhaustive SSR/hydration.
User approved DR-031 with the documented limits and confirmed already committing and pushing the implementation.
Local commit `b2effab7` contains the preset, browser spec and both handoff documents.
This follow-up commits only approval/status documentation on existing `main`; no application changes or push.
Unchecked verification limits remain unchecked; approval does not claim unperformed checks passed.
Exact next invocation: separately scope DR-032 using fresh mounted consumers and native PrimeNG evidence.
Do not begin a second slice in this invocation.
Review continuation on 2026-12-04 preserved the four existing uncommitted slice files on `main`.
Fresh source confirms the same four FloatLabels; all four uncached Chromium cases pass again (16.1 seconds).
Both affected lint targets pass from cache; all four scoped files format unchanged and whitespace checks pass.
Prior production-build and full visual-matrix results above were not rerun in this continuation.
The supplied live assembly route is open; user approval subsequently completed this slice with the disclosed limits.

### Previous focus: Shared header overflow (DR-030)

DR-030 [Shared header overflow](work-items/DR-030-header-overflow.md) is Done by explicit approval
on existing `main`, 2026-12-04.
Clean starting worktree. Fresh browser/server bootstrap and root routes confirm all mounted shell consumers.
Scope only header row wrapping and focused responsive regression checks; preserve all controls, search,
drawer, account/login behavior, localization and existing styling. No new component abstraction is warranted.
Acceptance: padded bounds at 320/390/1440px in light/dark, anonymous and authenticated layouts,
keyboard drawer/account access and relevant Nx lint/build/browser checks. No operational mutations.
Implemented wrapping/non-shrinking identity and tools, replacing the empty spacer with an auto margin.
No production TypeScript/SCSS/global-theme changes or extra component abstraction.
Ten uncached Chromium tests pass; six authenticated home theme/width checks and all six supplied
feature-route header smokes pass. Drawer/account keyboard open, Escape and restored focus pass.
Component lint passes with 38 existing warnings; final e2e lint has zero warnings/errors.
Production app build and 29 dependency tasks pass with the existing 1.60MB initial-bundle warning.
Not verified: exhaustive focus/contrast, other languages/browsers, full permission matrix, admin UI,
full legacy/component suites and exhaustive SSR/hydration. Existing transition errors remain out of scope.
User selected `Approve DR-030 with documented limits and commit`, and `Nothing else`.
Approval accepts the disclosed limits; unchecked criteria remain unchecked, not represented as passed.
Required pre-commit workspace lint: 22 of 34 projects pass; 12 reproduce existing dependency-check errors.
Only the four scoped DR-030 files are approved for commit on existing `main`; no push or second slice.
Exact next invocation: separately scope DR-031 focused FloatLabel contrast using fresh mounted consumers
and native PrimeNG evidence. No Ready item is silently promoted in this invocation.

### Previous focus: Model-backed builder tests (DR-086f)

DR-086f [Model-backed sub-event and survey tests](work-items/DR-086f-sub-event-data-boundary.md) is Done by explicit approval
on existing `main`, 2026-12-04. The initially staged lockfile was not edited or staged by this slice;
at final inspection it matches HEAD and no longer appears in the worktree status. Branch/HEAD are unchanged.
Fresh source confirms mounted `/clubs/:clubId`, its permission-gated builder tab and the team-card action
opening the real sub-event dialog; survey dialog consumers are recorded in DR-086d/e.
User rejected the provisional test-driven types and explicitly requested existing models, including survey players,
with working model-backed tests. Corrective scope includes dialog/matcher declarations, dependent storage/specs,
removal of DR-086a/b/c model mocks and club-local Jest model loading; no second implementation slice.
Removed SubEventChoice, SurveyPlayer and EditSurveyPlayer. Restored CompetitionSubEvent, Player and existing
TeamBuilderPlayer declarations; fixtures construct actual models and retain every original test/assertion.
API display-name/ranking regressions remain; search mappings preserve their prior runtime objects and boundary casts.
Club-local Nx test command enables native VM modules; dependencies remain untransformed to preserve import.meta.url.
Final default full uncached run, without shell overrides: sixteen suites and all seventy-two tests pass.
The remaining builder-tab failure is resolved by the loading fix, not a separate component redesign.
Club lint/build pass: twelve tasks, ten cached; club lint/build execute, thirty-seven existing warnings, zero errors.
Existing ts-jest, VM-module and Angular dynamic-import warnings remain documented.
No production markup, runtime control flow, requests, styles, dependencies, browser/server changes or live operations.
The unrelated pre-existing team-edit spec mock is unchanged; all DR-086 model mocks are removed.
User selected `Approve corrected DR-086f with documented limits and commit`, and `Nothing else`.
Approval accepts absent browser checks, existing lint/ts-jest/Angular warnings and experimental VM-module warning;
it does not claim inherited visual limits passed. All DR-086 children are reviewed and the full suite is green,
so parent DR-086 is also Done. Commit only the approved correction/handoff on existing `main`; no push.
Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce the recorded
dependency-check failures. Club lint passes from cache; no unrelated fixes.
Backlog table alignment outside the new focus/status rows is repository-formatter-only.
Exact next invocation: separately scope DR-030 shared header overflow at 320px with fresh consumer evidence.
No Ready item currently exists; do not silently promote one or begin another slice in this invocation.
Browser checks were not run; no markup/runtime styling change, and inherited visual limits remain unchecked.

### Previous focus: Edit-survey dialog data boundary (DR-086e)

DR-086e [Edit-survey dialog data boundary](work-items/DR-086e-edit-survey-data-boundary.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Fresh source confirms mounted `/clubs/:clubId`, the permission-gated builder tab and real dialog opening
from player-chip/team-card clicks. Scope dialog player data declaration, typed spec fixtures and handoff.
Reuse SurveyPlayer without another model mock; preserve the three original tests and real controls.
Acceptance includes independent labeled fields, imported metadata, manual defaults, exact save/cancel payloads,
concrete names, API display-name/ranking data and non-mutation.
Exclude UI behavior/markup, component extraction, dependencies, Jest setup/transforms, other failing suites,
earlier approved mocks, shared/global styles, browser/server changes and live operations.
Implemented EditSurveyPlayer extending SurveyPlayer with optional survey data and type-only imports.
Typed plain fixtures replace backend entity construction; no model mock or entity cast.
All three original tests remain; added API display-name/ranking and concrete default-name evidence.
Default uncached baseline fails before assertions. After: one suite, four tests pass with both caches disabled.
Full uncached comparison: fourteen suites pass, two fail the same imports; all fifty-nine executed tests pass.
Remaining failures are club-team-builder-tab and sub-event-dialog; no new failures or full-suite-green claim.
Club lint/build pass: twelve tasks, ten cached; club lint and production build execute,
thirty-seven existing warnings, zero errors. Production markup, controls and runtime logic remain unchanged.
Exact next invocation: separately scope sub-event-dialog's data boundary with fresh consumer/runtime evidence.
Parent remains open; no second implementation slice started.
Browser checks are not applicable to this type/fixture-only repair; inherited visual limits remain unchecked.
Continuation on 2026-12-02 reconciled all five existing uncommitted slice files and confirmed the mounted
consumer and type-only boundary. No application edits were needed. Prettier reports all five unchanged;
the exact focused uncached command recorded in the brief passes again: one suite, four tests, 6.25 seconds.
Lint/build and full-suite results above are prior recorded runs, not rerun during this review continuation.
User explicitly requested `commit` on 2026-12-02 after disclosure of the verification limits.
Approval closes only DR-086e; two remaining import failures and inherited visual limits stay open.
Required pre-commit `npx nx run-many --target=lint --output-style=static`: twenty-two of thirty-four
projects pass; twelve reproduce recorded dependency-check failures. Club lint passes from cache.
Approved commit scope: the five DR-086e source/spec/handoff files only, on existing `main`, without pushing.
Unrelated tournament source/spec edits are excluded and preserved.

### Previous focus: Import-survey dialog fixture isolation (DR-086d)

DR-086d [Import-survey dialog fixture isolation](work-items/DR-086d-import-survey-fixture-isolation.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Fresh source confirms mounted `/clubs/:clubId`, its permission-gated team-builder tab, the toolbar import action
and `openImportDialog()` opening the real import-survey dialog.
User approved replacing the provisional mock with a bounded data-only contract and typed fixtures.
Scope dialog/matcher player declarations, directly dependent imported-player storage, dialog/matcher specs and handoff.
Preserve all original tests, real PrimeNG controls and concrete player-name data.
Exclude production UI behavior, component extraction, dependencies, Jest setup/transforms, other failing suites,
shared/global styles, browser/server changes and live operations. No new branch/worktree or second slice.
Acceptance: preserve upload validation, processing/failure/retry, empty and disabled states, named row actions,
manual selection, exact confirmation payloads, cancellation and native confidence severities.
Add concrete rendered-name and matchedPlayerName evidence; validate default focused tests with both caches disabled,
club lint/build and a full-suite comparison. Browser checks are not applicable to this type/fixture-only repair;
inherited visual verification limits stay unchecked.
Default uncached baseline reproduces the backend GraphQL ESM import failure before assertions.
After user feedback, replaced the provisional mock with SurveyPlayer: data-only model-field projections,
type-only imports, typed plain fixtures and compatible imported-player storage. No model mock or ORM-entity casts
remain in the selected dialog/matcher specs. Production template, controls, requests and runtime logic are unchanged.
Original dialog/matcher tests pass; added literal rendered/payload names and API display-name/ranking preservation.
Final full uncached comparison: thirteen suites pass, three fail the same backend model imports;
all fifty-five executed tests pass, including the four dialog and three matcher tests.
Club lint/build pass: twelve tasks, ten cached; club production build and lint execute.
Thirty-seven existing lint warnings, zero errors. An initial combined command wrongly forwarded Jest flags to
lint/build; corrected lint/build command passes. Brief records exact commands and distinctions.
User selected `Approve DR-086d with documented limits and commit`, and `Nothing else`.
Approval accepts the three existing import failures and no browser checks; it does not claim those checks pass.
Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded
`@nx/dependency-checks` failures. Club lint passes; no unrelated fixes.
Approved commit scope: only the five dialog/matcher/storage source/spec files, both briefs and backlog,
on existing `main`, without pushing. Parent remains open; no full-suite-green claim.
Exact next invocation: separately scope edit-survey-dialog's data boundary using fresh consumer/runtime evidence.
Do not propagate more model mocks or change previously approved children in this invocation. Parent remains open.

### Previous focus: Builder team-card fixture isolation (DR-086c)

DR-086c [Builder team-card fixture isolation](work-items/DR-086c-team-card-fixture-isolation.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Fresh source confirms mounted `/clubs/:clubId`, its permission-gated team-builder tab and `app-builder-team-card`.
Scope only the team-card spec and repository handoff, retaining all four original tests and real controls.
Exclude production UI, component extraction, dependencies, Jest setup/transforms, other failing suites,
shared/global styles, browser/server changes and live operations. No new branch/worktree or second slice.
Default uncached baseline reproduces backend GraphQL ESM import failure before assertions.
Acceptance: preserve index boundaries, severities, named actions, removal, locale updates, groups,
drag/drop data and player-chip events; explicitly verify concrete rendered names.
Implemented spec-local Player/Team/CompetitionSubEvent fixtures, retaining the Player fullName getter.
All four original tests and assertions remain; an added literal rendered-name expectation verifies all four chips.
Default focused tests pass with both caches disabled: four tests.
Full uncached comparison: twelve suites pass, four fail the same backend model imports; all fifty executed tests pass.
Club lint/build pass: twelve tasks, eleven cached; thirty-seven existing lint warnings, zero errors.
No production markup/styles changed; no new component abstraction warranted for a one-spec test boundary.
Browser/theme/viewport/accessibility/SSR checks not applicable to this test-only slice; inherited limits stay unchecked.
User selected `Approve DR-086c with documented limits and commit`, and `Nothing else`.
Approval closes only this child, not parent DR-086, the four import failures or inherited visual limits.
Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded
`@nx/dependency-checks` failures. Club lint passes; no unrelated fixes.
Approved commit scope: only team-card spec, parent/child briefs and backlog on existing `main`; no push.
Exact next invocation: separately scope import-survey-dialog fixture isolation with fresh mounted-consumer/runtime
evidence. Parent remains open; no second implementation slice started and no full-suite-green claim.

### Previous focus: Player-chip fixture isolation (DR-086b)

DR-086b [Player-chip fixture isolation](work-items/DR-086b-player-chip-fixture-isolation.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Fresh source confirms mounted `/clubs/:clubId`, its permission-gated team-builder tab and direct player-chip consumers.
Scope only the player-chip spec and repository handoff, preserving all six original behavior tests and native controls.
Exclude production UI, component extraction, dependencies, shared Jest setup/transforms, other failing suites,
global/shared styles, browser/server changes and live operations. No new branch/worktree or second slice.
Default uncached baseline reproduces the backend GraphQL ESM import failure before assertions.
Acceptance: preserve concrete player names, membership events, warning/survey content, locale updates and focus behavior;
run focused default tests with both caches disabled, club lint/build and a full-suite comparison.
Implemented a spec-local Player fixture retaining fullName semantics; no original assertions removed or weakened.
Unblocked execution exposed a stale P-BUTTON tooltip lookup; target the actual native membership button instead.
All six original tests pass with default setup and both caches disabled, including names, events, warnings and focus.
Full uncached comparison: eleven suites pass, five fail the same backend model imports; all forty-six executed tests pass.
Club lint/build pass: twelve tasks, eleven cached; thirty-seven existing lint warnings, zero errors.
No production markup/styles changed; no new component abstraction warranted for a one-spec test boundary.
Browser/theme/viewport/accessibility/SSR checks not applicable to this test-only slice; inherited limits stay unchecked.
Repository formatter ran on all four changed files; backlog registry alignment is formatter-only outside this slice.
User selected `Approve DR-086b and commit`, and `Nothing else`, after disclosure of the five remaining import failures.
Approval closes only this child, not parent DR-086 or inherited visual verification limits.
Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded
`@nx/dependency-checks` failures. Club lint passes; no unrelated fixes.
Approved commit scope: only player-chip spec, both DR-086 briefs and backlog on existing `main`; no push.
Exact next invocation: separately scope builder-team-card fixture isolation with fresh mounted-consumer/runtime evidence.
Parent remains open; no second implementation slice started and no full-suite-green claim.

### Previous focus: Calculator fixture isolation (DR-086a)

DR-086a [Calculator fixture isolation](work-items/DR-086a-calculator-fixture-isolation.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Parent DR-086 is now split into bounded test-isolation children; DR-059 is a completed prerequisite.
Fresh source confirms mounted `/clubs/:clubId`, its permission-gated team-builder tab and service calculator calls.
Scope only calculator-spec model fixtures, preserving every existing validation assertion and concrete player names.
Exclude the six other import failures, production UI, component extraction, dependencies, Jest setup/transforms,
shared/global styles, live operations and browser/server changes. No new branch/worktree or second slice.
Default uncached baseline reproduces the backend GraphQL ESM import failure before assertions.
Acceptance: both original tests plus explicit concrete-name evidence pass with default setup and both caches disabled;
run club lint/build and compare the full suite without claiming the other six imports are fixed.
Implemented spec-local model isolation using the existing team-edit pattern, retaining fullName getter semantics.
Both original calculator tests and the added explicit seven-name expectation pass: one suite, two tests, both caches off.
Default uncached full-suite comparison: ten suites pass, six fail imports, all forty executed tests pass.
Only the calculator failure is repaired; the same six component import failures remain under parent DR-086.
Club lint/build pass: twelve tasks, eleven cached; thirty-seven existing lint warnings, zero errors.
No production markup/styles changed; browser/theme/viewport/accessibility/locale/SSR checks are not applicable here.
Inherited visual verification limits stay unchecked. No live operations or server changes.
Repository formatter ran on all four changed files; remaining backlog table alignment changes are formatter-only.
User selected `Approve DR-086a and commit`, and `Nothing else`, after disclosure of the six remaining import failures.
Approval closes only this child, not the full-suite failures or inherited visual verification limits.
Required pre-commit workspace lint: twenty-two of thirty-four projects pass; twelve reproduce recorded
`@nx/dependency-checks` failures. Club lint passes; no unrelated fixes.
Approved commit scope: only the spec, both DR-086 briefs and backlog on existing `main`; no push.
Exact next invocation: separately scope player-chip spec isolation, confirming mounted consumer and runtime needs first.
Parent remains open; no second implementation slice started and no full-suite-green claim.

### Previous focus: Club zoneless Jest setup (DR-059)

DR-059 [Club zoneless Jest setup](work-items/DR-059-club-zoneless-test-setup.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Scope only the club project's default test bootstrap: use the existing tournament zoneless pattern,
preserving strict template checks and every existing assertion.
Fresh source confirms mounted `/clubs/:clubId` and team-detail consumers; application config is already zoneless.
Exclude production UI, component extraction, dependencies, shared/global styles, other projects' setups,
live operations and browser/server changes. No new branch/worktree or second implementation slice.
Acceptance: reproduce the default failure, run the full club suite without setup overrides and with both caches
disabled, then run club lint/build. Record independent failures rather than weakening assertions.
Implemented only the club bootstrap using `setupZonelessTestEnv` with both strict template options.
Default focused baseline changes from missing zone.js before assertions to thirteen passing team-edit tests.
Default uncached full suite: nine suites pass, seven fail imports, all thirty-eight executed tests pass.
Unchanged tournament zoneless control reproduces the identical seven `@app/models` to `@nestjs/graphql` ESM failures.
Separate DR-086 records those failures; no assertion/fixture/transform changes or full-suite-green claim.
Club lint/build pass: twelve tasks, ten cached; thirty-seven existing lint warnings, zero errors.
No application UI/style changes; browser/theme/viewport/accessibility/SSR checks not applicable to this test-only slice.
Inherited visual verification limits stay unchecked. Other projects' Zone setups remain outside this club-only repair.
User selected `Approve DR-059 with documented limits and commit`, and `Nothing else`.
Full-suite green remains unchecked; approval accepts the disclosed limits, not the seven failing imports.
Required pre-commit workspace lint: twenty-two of thirty-four pass; twelve reproduce recorded dependency-check
failures. Club lint passes; no unrelated fixes.
Approved commit scope: only club setup, brief and backlog on existing `main`; no push.
Exact next invocation: separately scope DR-086 club builder model-import isolation, confirming mounted consumers first.
No second slice started.

### Previous focus: Admin test resource-error reconciliation (DR-084)

DR-084 [Admin test resource-error reconciliation](work-items/DR-084-admin-test-resources.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Investigation complete: fresh source confirms mounted `/admin?tab=0`; no application or fixture changes.
Reconstructed external CommonJS `.cjs` zoneless setup reproduces five unresolved template/style failures;
ten operational-feedback tests pass. Existing repository `.ts` zoneless control passes all fifteen tests.
A byte-identical external `.ts` setup in the same directory also passes all fifteen tests.
All comparisons bypass both Nx and Jest caches; identical diagnostic-file hashes recorded in the brief.
This narrows the failure to the setup-extension/transform path, not component resources or the external directory.
Exact internal initialization/transform ordering is not established; no speculative configuration repair.
The original deleted setup bytes/historical runtime remain unavailable; reproduction is of recorded semantics/signature.
Default setup independently reproduces DR-059 missing zone.js before assertions; no dependency/setup changes.
Only brief/backlog changed. No component extraction, styling, live operations, browser/server changes or second slice.
Lint/build not run for documentation-only changes; inherited browser/accessibility/SSR limits remain unchecked.
User selected `Approve DR-084 and commit`, and `Nothing else`, after disclosure of the reproduced failure and limits.
Approval closes the investigation, not the failing diagnostic/default commands or inherited browser checks.
Approved commit scope: only brief/backlog on existing `main`; no push, new branch/worktree or second slice.
Exact next invocation: separately scope DR-059 default setup repair as the next candidate; not started.

### Previous focus: Admin indexing test isolation (DR-085)

DR-085 [Admin indexing test isolation](work-items/DR-085-admin-indexing-test-isolation.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Fresh source confirms mounted `/admin?tab=0`; the full zoneless admin spec reproduces five rendered-copy failures
on the unrelated sync child's missing `auth.token` mock, while ten operational-feedback tests pass.
Implemented a test-only standalone sync-dashboard stub using the existing tournament fixture override pattern.
The next fixture failure exposed missing ResizeObserver in native PrimeNG Tabs; add the existing suite-local mock
and restore the original global after the suite. No shared setup or production changes.
The real indexing template, PrimeNG controls, locale assets and all fifteen original tests/assertions remain.
All fifteen tests now pass together with both Jest and Nx caches disabled and the existing tournament zoneless setup.
This covers rendered en/nl_BE/fr_BE copy, native label association, retained checkbox nodes/selection and safe quick actions,
alongside the ten operational-feedback tests. Existing ts-jest decorator-metadata warnings remain.
Admin lint/build pass: twelve tasks, eleven cached; final fixture lint rerun passes without warnings.
Default Jest still fails before assertions on missing zone.js (DR-059); no infrastructure/dependency repair.
DR-084 unresolved resources are not reproduced in baseline or uncached after runs; keep historical finding open.
No application UI/behavior, shared/global styles, dependencies, Jest setup, live operations or browser changes.
Browser theme/viewport/accessibility/SSR checks are not applicable to this test-only repair;
no inherited DR-055a/DR-055b visual verification limits are checked off.
Repository formatter ran on all three files; backlog registry alignment is formatter-only outside the new focus/row.
User selected `Approve DR-085 and commit`, and `Nothing else`, after disclosure of the default zone.js limitation.
Approval does not turn unperformed browser checks or the failed default command into passes.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce recorded dependency-check failures.
Admin lint passes; no unrelated fixes.
Approved commit scope: only the fixture and two handoff documents on existing `main`.
No new branch/worktree, component extraction, push or second implementation slice.
Exact next invocation: separately scope DR-084 historical-resource-error reconciliation using its original
recorded failing command; current baseline and uncached checks do not reproduce it. DR-084 is not started.

### Previous focus: Admin indexing operational feedback (DR-055b)

DR-055b [Admin indexing operational feedback](work-items/DR-055b-indexing-feedback.md) is Done by explicit approval
on existing `main`, 2026-12-02, starting with a clean worktree.
Fresh source/browser confirms mounted `/admin?tab=0` and English empty-selection feedback in Dutch.
Scope pending copy, submit-time denial, empty selection, success summary and failure feedback in en/nl_BE/fr_BE.
Preserve native controls/severities, layout, permission guard, selection and mutation payloads.
Exclude dead permission branch (DR-056), sync tab, global/shared styling, dependencies and live rebuilds.
No component extraction warranted for this single-consumer copy slice.
Implemented nine operational-feedback strings per locale, native translation pipes/lookups and ten mocked regressions.
All 19 class attributes/41 utility tokens are identical; no styles, gates, payloads or component APIs changed.
Admin lint/build pass: twelve tasks, eleven cached in the final run; zero admin lint warnings/errors.
Ten focused tests pass with the existing tournament zoneless setup; default tests reproduce missing zone.js.
Full zoneless source suite: ten new tests pass, five existing rendered-copy cases fail on missing auth.token mock.
Record DR-085 independently; DR-084 unresolved-resource failure not reproduced in this run, not declared resolved.
Browser baseline confirms English empty-selection Toast in Dutch; safe empty submit only, no live rebuild.
After reload was uncertain; fresh snapshot confirms SSR TimeoutError. No after visual/locale/accessibility pass claimed.
Agent tab closed and Browser Task Group finalized with no failures; user tabs untouched.
Generated types add only the nine feedback keys. No dependencies, operational mutations or new branch/worktree.
User selected `Approve DR-055b with documented verification limits and commit`, and `Nothing else`.
Unchecked full-suite/browser/locale/accessibility/SSR criteria remain unchecked; approval is not a test pass.
Both children are now Done by approval; parent DR-055 is Done with the same disclosed limits.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce recorded dependency-check failures.
Admin lint passes; no unrelated dependency or infrastructure repairs.
Approved commit scope: only operational copy, focused tests, matching generated types and repository handoff on `main`.
No push. Exact next invocation: separately scope DR-085 admin rendered-copy fixture isolation/token mock repair,
reconciling DR-084's earlier resource error without silently fixing zone.js setup or running live rebuilds.
DR-085 is a candidate, not started; DR-059/DR-084/DR-085 remain separate. No second implementation slice.

### Previous focus: Admin indexing static copy (DR-055a)

DR-055a [Admin indexing static copy](work-items/DR-055a-indexing-static-copy.md) is Done by explicit approval
on existing `main`, 2026-11-30; the user requested `commit` after disclosure of verification limits.
Fresh source and browser confirm `/admin?tab=0` mounts the indexing form and information list.
Scope static instructions, four checkbox names and four information descriptions in en/nl_BE/fr_BE.
Preserve all styling, native controls, form keys/enum values, selection, routes and operational behavior.
No dumb/smart extraction warranted for this one-consumer copy slice; reuse meaningful translation keys.
Exclude sync tab, global/shared changes, dependencies, live index rebuilds and operational feedback (DR-055b).
Static pipes and nine new strings per locale are implemented; five focused source regressions added.
All 19 class attributes/41 utility tokens are identical; no handler or style changes.
Admin lint/build pass: twelve tasks, ten cached. Default Jest reproduces missing zone.js.
Zoneless/no-cache/CJS/full-program diagnostic variants stop before assertions on unresolved component resources.
Record separate DR-084; no dependency/configuration changes and no test assertion pass claimed.
After-browser reload returned SSR TimeoutError; subsequent home snapshots returned PAGE_CHANGED.
No after-theme/locale/viewport/keyboard/contrast/SSR review claimed; no indexing mutation submitted.
Claimed tab URL restored to original player route and Browser Task Group finalized; temporary diagnostics removed.
Unchecked browser/locale/accessibility/SSR and focused-test criteria remain unchecked; approval is not a test pass.
Required pre-commit `npx nx run-many --target=lint --output-style=static`: 22 of 34 pass;
twelve reproduce existing dependency-check failures. No unrelated fixes.
Generated translation types contain only the nine new DR-055a keys and are included with the approved slice.
Exact next invocation: scope DR-055b operational feedback localization as one child; not started.
DR-059/DR-084 and the recorded verification limits remain open independently.
Parent DR-055 remains open until both children are complete; no second implementation slice.

### Previous focus: Shared page-header subtitle contrast (DR-076)

DR-076 [Shared page-header subtitle contrast](work-items/DR-076-page-header-subtitle-contrast.md)
is Done by explicit approval on existing `main`, 2026-11-29, starting with a clean worktree.
Scope one semantic subtitle foreground utility in the existing shared presentation-only header.
Fresh source confirms mounted player edit, player head-to-head and admin consumers.
Exclude global theme/styles, consumer behavior, unused competition sub-events and live operational mutations.
Verify actual subtitle contrast >=4.5:1 in light/dark at 390px/1440px across all three mounted routes.
Preserve geometry, projection, names, disabled gates and safe keyboard behavior; no component extraction warranted.
Changed only `text-muted-color` to `text-muted-color-emphasis`; all layout classes/markup remain unchanged.
Twelve before/after light/dark 390px/1440px samples cover all three mounted routes.
Actual subtitle contrast improves 4.4579 to 7.7414:1 light and 8.7369 to 11.5149:1 dark.
Projected spans, header geometry, names and observed editor gates match; twelve safe keyboard checks pass.
Safe admin header crops inspected; no player/admin mutation submitted or full state/locale/permissions/SSR pass claimed.
Shared/consumer lint/build: 16 tasks pass, 12 cached; focused shared-heading suite: seven tests pass.
First equals-form boolean Jest selector accidentally ran all suites, reproducing six recorded bracket failures.
Corrected `--args` selector passes; no unrelated bracket or test-infrastructure changes.
Browser restored home/dark/1446 x 1272; Browser Task Group finalized with claimed tab restored home.
User selected `Approve DR-076 with documented limits and commit`, and `Nothing else`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Approved commit scope: only shared header template/brief/backlog on existing `main`; no push.
Exact next invocation: separately scope one mounted admin-indexing localization child under DR-055; not started.
DR-059, DR-066, existing bracket-test failures and inherited findings remain open; no second slice.

### Previous focus: Mounted club captain visible-label association (DR-083)

DR-083 [Mounted club captain visible-label association](work-items/DR-083-captain-label-association.md)
is Done by explicit approval on existing `main`, 2026-11-29, starting with a clean worktree.
Fresh source/browser evidence confirms `/clubs/smash-for-fun` > Team bewerken mounts the captain AutoComplete.
Scope native input label association only; preserve layout, selection/clear, search/filtering, dirty form and mutations.
Exclude outer-editor styling, shared/global changes, dependencies and live operational mutations.
Replaced only host `id` with native `inputId`; one new regression and two directly dependent test selectors.
Before: no native ID/associated labels and label-click focus false. After: one associated label and focus true.
Settled light/dark 390px/1440px names, input dimensions, keyboard selection/Escape/Cancel and Save gates pass.
Native label focus now scrolls the narrow editor to reveal the input; no class or styling changes.
Thirteen focused zoneless tests pass, including existing selected/null captain ID and gender-filter regressions.
Club lint/build pass: 12 tasks, 10 cached; 37 existing warnings, zero errors.
Default Jest freshly reproduces DR-059 missing zone.js; no infrastructure changes.
Safe dark-wide/light-narrow crops inspected; no full contrast/screen-reader/locale/permissions/live-persistence/SSR pass.
Eight matrix searches intercepted, zero mutation attempts; no live team/membership operations.
Browser restored home/dark/1810 x 1272 with zero dialogs; scoped formatting/whitespace checks pass.
No extraction is warranted for one native binding without repeated domain structure.
User selected `Approve DR-083 with documented limits and commit`, and `Nothing else`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Approved commit scope: template/tests/brief/backlog only on existing `main`; no push.
Exact next invocation: separately scope DR-076 shared page-header subtitle contrast with fresh mounted-consumer evidence.
DR-076 is a candidate, not started; native captain clear-control accessibility remains separately deferred.
No new branch/worktree or second slice; DR-059 and inherited findings remain open.

### Previous focus: Mounted club captain option labels (DR-082)

DR-082 [Mounted club captain option labels](work-items/DR-082-captain-option-labels.md)
is Done by explicit approval on existing `main`, 2026-11-29, starting with a clean worktree.
Fresh source/browser evidence confirms `/clubs/smash-for-fun` > Team bewerken mounts the captain AutoComplete.
Scope native option labels only, preserving selection/clear, gender filtering, dirty form and mutation variables.
Exclude outer-editor styling, shared/global changes, dependencies and live team/membership operations.
Replaced only obsolete captain `field` with native `optionLabel`; all classes, templates and handlers remain.
Before: `[object Object]` option names; after: correct fixture names in both themes at 390px/1440px.
Selected text already worked; native selection, clearing, short-query gates, Escape and keyboard Cancel still pass.
Input geometry is unchanged; safe captain-input-only dark-wide/light-narrow crops inspected.
Twelve focused zoneless tests pass, including selected/null captain mutation IDs and M/F filtering with mocks.
Club lint/build pass: 12 tasks, 10 cached; 37 existing warnings, zero errors.
Default Jest freshly reproduces DR-059 missing zone.js; no infrastructure changes.
No full contrast/screen-reader/keyboard-clear/locale/permissions/live-persistence/outer-editor/SSR pass claimed.
All searches synthetic/intercepted; matrices observe zero mutation attempts; handlers removed.
Browser restored home/dark/1810 x 1272 with zero dialogs; no Browser Task Group opened.
Recorded separate DR-083 visible captain label association; do not fix it in this slice.
No extraction is warranted for one native binding without repeated domain structure.
User selected `Approve DR-082 with documented limits and commit`, and `Nothing else`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Approved commit scope: template/tests/brief/backlog only on existing `main`; no push.
Exact next invocation: separately scope DR-083 visible captain label association; it is not started.
No new branch/worktree or second slice; DR-059 and inherited findings remain open.

### Previous focus: Mounted club add-member player labels (DR-081)

DR-081 [Mounted club add-member player labels](work-items/DR-081-add-member-player-labels.md)
is Done by explicit approval on existing `main`, 2026-11-29, starting with a clean worktree.
Fresh source/browser evidence confirms `/clubs/smash-for-fun` > Team bewerken > Lid toevoegen.
Scope only native option accessible names and selected player text; preserve search/filter/object selection and gates.
Exclude captain/outer-editor styling, shared/global changes, dependencies and live membership mutations.
No extraction is warranted for one native input binding without repeated domain structure.
Only the nested obsolete `field` is replaced with native `optionLabel`; all classes and handlers are unchanged.
Ten focused tests pass with the existing zoneless setup override; two new cases fail before the fix on object labels.
Club lint/build pass: 12 tasks, 10 cached; 37 existing warnings and zero errors.
Default club Jest reproduces DR-059 missing zone.js; no infrastructure/dependency changes.
Light/dark 390px/1440px option names and geometry pass; dialog/input dimensions match before/after.
Settled native keyboard selection, Escape overlay and Cancel checks pass in all four combinations.
Synthetic search preserves gender/existing-member filters, short-query gates and empty feedback.
Safe light-narrow/dark-wide crops inspected; no live mutations, full contrast/locale/permissions/persistence/SSR pass.
Browser restored home/dark/1571 x 1272, zero dialogs; handlers removed and separate Task Group finalized.
User selected `Approve DR-081 with documented limits and commit`, and `Nothing else`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Approved commit scope: only template/tests/brief/backlog on existing `main`; no push.
Exact next invocation: separately scope DR-082 mounted captain option-label verification; it is not started.
No new branch/worktree or second slice; DR-059 and inherited findings remain open.

### Previous focus: Mounted club add-member pending and error feedback (DR-080)

DR-080 [Mounted club add-member pending and error feedback](work-items/DR-080-add-member-feedback.md)
is Done by explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Fresh source/browser evidence confirms Team bewerken > Lid toevoegen on `/clubs/smash-for-fun`.
Scope native pending gates and localized inline error/retry feedback, preserving immediate membership persistence.
User selected keeping the nested dialog open until the request finishes; guard its dismissal and dependent outer actions.
No extraction is warranted for one dialog without repeated domain structure.
Exclude outer-editor redesign, shared/global styles, dependencies, live mutations and other routes.
Native loading/disabled/error states now preserve immediate mutation variables, roster update and dirty form semantics.
Installed Dialog Escape listener ignores dynamic closeOnEscape; pending-only capture guard preserves idle/overlay Escape.
Eight focused tests pass with the existing zoneless override; default club tests reproduce DR-059 missing zone.js.
Club lint/build pass: 12 tasks, 10 cached; 37 existing lint warnings, zero errors.
Settled light/dark 390px/1440px pending gates, failure/retry/success/reopen and keyboard Cancel checks pass.
Empty geometry is unchanged; native error Message adds 62px height and fits with footer controls in all four samples.
All browser mutations were intercepted; no server mutations. Safe dark-wide/light-narrow crops inspected.
No full contrast/screen-reader/locale/permissions/live-persistence/navigation-during-pending/SSR pass claimed.
Browser restored home/dark/1571 x 1272 with no dialogs; handlers removed and synthetic cache cleared by navigation.
Existing player option/selection labels show `[object Object]`; recorded separately as DR-081 without fixing here.
User approval: `Approve DR-080 with documented limits and commit`, and `Nothing else`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Approved commit scope: component/template/tests/brief/backlog only on existing `main`; no push.
Exact next invocation: separately scope DR-081 with synthetic search data; it is not started.
DR-059 and inherited findings remain open; no new branch/worktree or second slice.

### Previous focus: Mounted club add-member dialog footer (DR-079)

DR-079 [Mounted club add-member dialog footer](work-items/DR-079-add-member-footer.md)
is Done by explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Fresh mounted consumer: club overview Team bewerken opens TeamEditComponent; Lid toevoegen opens the nested Dialog.
Installed PrimeNG 22 queries a direct `#footer`; the existing `pTemplate="footer"` is not projected.
Restored only native footer projection; all handlers, classes, gates and translations remain unchanged.
Exclude outer-editor redesign, shared/global styles, dependencies, operational mutations and other routes.
No extraction is warranted for one native projection slot with no repeated domain structure.
Four settled light/dark 390px/1440px samples confirm visible footer actions and unchanged field dimensions.
Native footer increases dialog height 218.5 to 269px; both buttons fit in the dialog.
Four keyboard Cancel/reopen/Escape cases pass, with zero observed mutations; outer team Save remains disabled.
Club lint/build pass: 12 tasks, 10 cached; 37 existing lint warnings, zero errors.
Four focused rendered-control tests pass with existing zoneless setup override; default tests reproduce DR-059.
Inspected safe dark-wide/light-narrow crops; full contrast/locale/state/workflow/permissions/SSR checks not run.
Existing add-member pending/error feedback recorded separately as DR-080; no handler changes in this slice.
Browser restored home/dark/1571 x 1272; scoped formatting/diff checks pass.
User approval: `Approve DR-079 with documented limits and commit`, then `Nothing else`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Approved commit scope: only template/test/brief/backlog on existing `main`, no push.
Exact next invocation: separately scope DR-080 with safe mocked operations; it is not started.
No new branch/worktree or second slice; DR-059 and inherited findings remain open.

### Previous focus: Mounted club add-member dialog control names (DR-077)

DR-077 [Mounted club add-member dialog control names](work-items/DR-077-add-member-control-names.md)
is Done by explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Fresh source and browser checks confirm club overview Team bewerken opens TeamEditComponent;
Lid toevoegen opens the nested dialog with unnamed player input/dropdown and close button.
Scope only native accessible names and label associations in that nested dialog; preserve layout and all data/gates.
Verify membership Type naming too; do not restyle the outer editor, change global styling or submit any mutations.
Native player input/dropdown, membership Type and close names now reuse existing translations.
No extraction is warranted for native accessibility bindings in one real consumer; no new styles or colors.
Settled light/dark 390px/1440px geometry matches before/after; all four safe keyboard/overlay/close checks pass.
Club lint/build pass: 12 tasks, 10 cached; lint has 37 existing warnings and no errors.
Two rendered-control tests pass using the existing tournament zoneless setup override;
default club tests fail before execution on missing `zone.js`, already tracked as DR-059.
Inspected safe light-narrow/dark-wide crops; full contrast/screen-reader/locale/state/workflow/SSR checks not run.
Existing nested footer is absent before/after; record separately as DR-079 without changing it here.
Browser restored home/dark/1571 x 1272; existing auth/navigation/hydration errors remain.
User approval: `Approve DR-077 with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Exact next invocation: separately scope DR-079 mounted add-member missing footer actions with fresh consumer/API checks.
DR-079 is not started; commit only approved template/test/brief/backlog on existing `main`, no push.
DR-029, DR-059 and inherited findings remain open; no dependencies, operational mutations or new branch/worktree.

### Previous focus: Tournament admin Planning narrow overflow (DR-078)

DR-078 [Tournament admin Planning narrow overflow](work-items/DR-078-planning-narrow-overflow.md)
is Done by explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
User rejected the complex descendant selector; replace the non-collapsible outer Panel with native Card.
Keep only simple `block`; no styling exception, pt/dt, global change or nested Card.
Earlier selector validation is superseded; fresh native Card lint/build and 40 focused tests pass.
Settled light/dark 390px document client/scroll is 375/375px, previously 375/663px.
Native Card Toolbar is 278.5px narrow/1211.5px wide; native spacing accounts for the 3.5px wide change.
Native controls, disabled gates and four fresh settled keyboard/filter/toggle checks pass.
Other four admin tabs sampled in both themes at 390px/1440px; Settings busy subsection remains unverified.
Transient 15px other-tab transition overflow was sampled; no exhaustive other-tab responsive pass.
Lint/build pass: 32 tasks, 29 cached; two focused suites/40 tests pass.
Preserve native Toolbar, all data/gates, global/theme styles and nested Panels; no nested Cards.
Native Card owns the outer surface; existing nested Panels and loading Panel remain.
No extraction, dependencies, operational mutations, new branch/worktree or second slice.
Full contrast/accessibility/state/locale/workflow/SSR regression not run; existing auth/reload errors remain.
Explicit approval: `Approve DR-078 with documented limits and commit`; unchecked limits stay unchecked.
Required pre-commit workspace lint: 22 of 34 pass; twelve reproduce documented dependency-check failures.
Exact next invocation: separately scope DR-077 mounted club add-member control names with fresh consumer checks.
DR-077 is not started.
Commit only approved admin component/test/brief/backlog on existing `main`; no push.
DR-029 and inherited findings remain open.

### Previous focus: Unused Toolbar region override retirement (DR-029o)

DR-029o [Unused Toolbar region override retirement](work-items/DR-029o-unused-toolbar-regions.md)
is Done by explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Removed only unmatched center/end flex selectors and end justification after fresh 1,310-file checks.
Preserved used start, Card-flush, form widths, every component and theme behavior.
Both mounted Toolbar consumers match in eight before/after light/dark 390px/1440px samples.
Eight safe keyboard checks pass; native names and observed disabled states match; served CSS confirms removal.
App lint/build pass: 31 successful tasks, 29 cached; no app test target.
DR-078 narrow Planning overflow persists; full visual/contrast/state/locale/workflow/SSR regression not run.
No extraction, dependencies, operational mutations, new branch/worktree or second slice.
Browser restored home/dark at captured 1571 x 1272 using explicit override; original override was null.
Required pre-commit workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Explicit approval: `Approve with documented limits and commit` and `Nothing else`; unchecked limits stay unchecked.
Approved commit scope: only stylesheet/brief/backlog on existing `main`; no push.
Exact next invocation: separately scope existing DR-078 narrow Planning overflow with fresh consumer checks.
DR-078 is not started.
DR-029 and inherited findings remain open.

### Previous focus: Toolbar region consumer verification (DR-029n)

DR-029n [Toolbar region consumer verification](work-items/DR-029n-toolbar-region-verification.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Investigation only: 1,310 tracked files and installed template conditions show no center/end consumers.
Eight settled light/dark 390px/1440px samples verify both actual mounted Toolbar consumers.
Builder uses one start region; imported tournament Planning projects no regions, with its gate respected.
All application styling, used start, Card-flush and every component remain unchanged.
Existing narrow Planning page overflow is separately recorded as DR-078; no responsive pass claimed.
Scoped formatting/diff checks pass; browser returned home/dark at documented 1571 x 1272.
Full visual/accessibility/state/locale/workflow/SSR regression and application build/tests not run.
Required pre-commit workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
No extraction, dependencies, data mutations, new branch/worktree or second slice.
Explicit approval: `Approve inventory with documented limits and commit`; unchecked limits remain unchecked.
Approved commit scope: only this brief/backlog on existing `main`; no push.
Exact next invocation: separately scope DR-029o to retire only unmatched center/end overrides with fresh checks.
DR-029 stays open; inherited findings remain unresolved. DR-029o is not started.

### Previous focus: Unused pair-value rule retirement (DR-029m)

DR-029m [Unused pair-value rule retirement](work-items/DR-029m-unused-pair-value.md) is Done
on existing `main`, 2026-11-27, starting with a clean worktree.
Fresh 1,310-file tracked inventory finds only the two definitions; removed only the eleven-line global block.
Preserve Toolbar, Card-flush, generic small, form widths, all components and theme tokens.
Served CSS confirms removal and retained overrides; home light/dark 390px/1440px geometry matches.
All six supplied dark-wide feature route samples match; four native theme Enter/focus checks pass.
App lint/build pass: 31 successful tasks, 29 cached; no app test target.
Required pre-commit workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Full visual/accessibility/state/locale/workflow/SSR regression remains unchecked; inherited findings stay open.
Existing navigation/auth-reload errors remain; returned home/dark at documented 1571 x 1272 baseline viewport.
No component extraction, dependencies, operational mutations, new branch/worktree or second slice.
Explicit approval: `commit`, 2026-11-27; unperformed checks remain unchecked.
Approved commit scope: only stylesheet/brief/backlog on existing `main`; no push.
Exact next invocation: separately scope DR-029n; not started.
DR-029n must separately verify generated Toolbar center/end consumers; retain used start and Card-flush.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: Remaining global layout selector inventory (DR-029l)

DR-029l [Remaining global layout selector inventory](work-items/DR-029l-global-layout-inventory.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Documentation-only scope: pair-value, Toolbar-region and Card-flush global rules.
1,310-file tracked inventory finds no pair-value readers; retain every application rule in this slice.
Builder's generated start region uses flex growth; no center/end templates in either current Toolbar consumer.
Retain used start and Card-flush; seven Card-flush declarations in four source-mounted templates.
Club builder/schedule light/dark 390px/1440px geometry sampled; player/live-upcoming dark-wide consumers confirmed.
Tournament admin Planning is disabled in the sampled phase; do not bypass its gate.
No component extraction, styling changes, dependencies, operational mutations, new branch/worktree or second slice.
Formatting/document checks pass; application build/tests and full regression not run.
Required workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Original home/dark/1571 x 1272 restored; existing navigation errors remain.
Explicit approval: `Approve inventory with documented limits and commit`; unperformed checks remain unchecked.
Approved commit scope: only this brief/backlog; no push.
Exact next invocation: separately scope DR-029m pair-value-only retirement with fresh checks; not started.
Unmatched Toolbar center/end retirement requires a later generated-consumer check; retain start and Card-flush.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: Unused global feedback selector retirement (DR-029k)

DR-029k [Unused global feedback selector retirement](work-items/DR-029k-unused-feedback-selectors.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Retired only `.error-text`, `label.required::after`, `small.hint` and their three comments.
Preserved generic `small`, grouped widths, native feedback and every other global rule/component.
Fresh 1,309-file consumer checks find no class readers; served CSS confirms removal.
Light/dark 390px/1440px before/after hint styles/geometry match; required properties and labels remain.
Four native theme Enter/focus and information-tab keyboard checks pass; app lint/build pass.
Existing narrow overflow remains DR-066; navigation transition errors persist.
Full visual/accessibility/state/locale/workflow/SSR regression not run; unchecked limits remain preserved.
No extraction, dependencies, operational mutations, new branch/worktree or second implementation slice.
Original home/dark/1571 x 1272 restored.
Explicit approval: `Approve with documented limits and commit`; approved scope only stylesheet/brief/backlog; no push.
Required workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Exact next invocation: separately scope remaining pair-value/toolbar/Card-flush global consumer inventory under DR-029.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: Global error, required and hint selector inventory (DR-029j)

DR-029j [Global error, required and hint selector inventory](work-items/DR-029j-error-required-hint-inventory.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Documentation-only scope: inventory `.error-text`, `label.required::after` and `small.hint`.
Tracked searches find three definitions and no class readers; served CSS confirms all three rules.
Mounted competition editor has required inputs and ordinary semantic `small` hints, not these classes.
Four light/dark 390px/1440px hint samples have zero candidate matches and 13px generic small text.
Preserve all application styling/components, generic `small`, grouped widths and all other global rules.
No extraction, dependencies, operational mutations, new branch/worktree or second implementation slice.
Application build/tests and full visual/accessibility/state/locale/workflow/SSR regression not run.
Required workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Explicit approval: `Approve inventory with documented limits and commit`; unperformed checks remain unchecked.
Approved commit scope: only this inventory/backlog; no push.
Exact next invocation: separately scope DR-029k to recheck and retire only these unused selectors/comments; not started.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: AutoComplete direct-child width retirement (DR-029i)

DR-029i [AutoComplete direct-child width retirement](work-items/DR-029i-autocomplete-child-width.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Verified eleven declarations/nine source-mounted templates and installed branches: no direct-child div.
Removed only the obsolete four-line rule; preserve grouped form widths and all other styles/components.
App lint/build pass: 31 successful tasks, 29 cached; no app test target.
Search and add-member dropdown geometry match before/after in light/dark at 390px/1440px.
Four final settled header Tab/ArrowDown/Escape checks pass; native dropdown Enter/Escape passes all four cases.
Dark-wide/light-narrow search crops inspected; full visual/contrast/state/locale/workflow/SSR regression not run.
Existing unnamed add-member controls recorded as DR-077; native feedback DR-037 and inherited findings stay open.
No extraction, dependencies, operational mutations, service changes, new branch/worktree or second implementation slice.
Original home, dark and 1571 x 1272 restored; existing navigation/auth-reload errors remain.
Explicit approval: `Approve with documented limits and commit`; unperformed checks remain unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Approved commit scope: only this child/global styles/backlog; no push.
Exact next invocation: separately scope DR-029j error/required/hint global-selector inventory; not started.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: Global form-width override inventory (DR-029h)

DR-029h [Global form-width override inventory](work-items/DR-029h-form-width-inventory.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Inventoried both global form-width rules, eleven selectors, native fluid APIs and tracked template candidates.
Confirmed header, club roster/season, head-to-head and assembly consumers; preserve the grouped rule.
Corrected settled-theme sizing matrices pass in light/dark at 390px/1440px for roster and head-to-head.
Old AutoComplete direct-child div rule has no sampled matches; keep it pending separate variant verification.
No application styling/code changes, extraction, dependency or operational mutations.
Application lint/build/tests and full visual/accessibility/workflow/SSR regression not run: documentation only.
Explicit approval: `Approve inventory with documented limits and commit`; unperformed checks remain unperformed.
Approved commit scope: only this brief/backlog; no push.
Exact next invocation: separately scope DR-029i AutoComplete direct-child width-rule retirement verification; not started.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: Radius utility consumers and cascade (DR-029g)

DR-029g [Radius utility consumers and cascade](work-items/DR-029g-radius-consumers-cascade.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Documentation-only investigation of four retained radius overrides, generated Tailwind readers and mounted consumers.
Preserve all application styling, components, data and behavior; no radius retirement or component extraction.
Source inventory: 17 utilities in seven templates; distinguish mounted KO/conditional qualification from unused callers.
Served CSSOM confirms layered defaults/readers and winning unlayered app overrides; retain all four radius values.
Mounted KO bracket: 20 rounded-lg nodes, three samples at 12px in light/dark at 390px/1440px; no page overflow.
Original home/dark/1571 x 1272 restored; existing navigation errors remain. No final-regression pass claimed.
Application lint/build/tests not run: documentation only. Formatting/document checks recorded in the brief.
Explicit approval: `Approve inventory with documented limits and commit`; unperformed checks remain unperformed.
Approved commit scope: only this brief/backlog; no push.
Exact next invocation: separately scope DR-029h remaining global form-width override inventory; not started.
DR-029 remains open; inherited findings and final regression remain unresolved.

### Previous focus: Unused spacing token retirement (DR-029f)

DR-029f [Unused spacing token retirement](work-items/DR-029f-unused-spacing-radius-tokens.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Removed eight unmatched spacing declarations and their obsolete comment from the mounted global theme stylesheet.
Generated CSS exposes indirect Tailwind radius consumers missed by DR-029e's literal-source inventory.
Restore/preserve all four radius overrides and correct that inventory and the source comment.
Preserve compatibility colors/gradient, qualification typography, PrimeNG/Tailwind and all other rules.
App lint/build pass: 31 successful tasks, 29 cached; no app test target.
Home samples match in light/dark at 390px/1440px; all six supplied dark-wide route samples match.
Four native theme Enter/focus checks pass; original home/dark/1571 x 1272 restored.
Full regression and inherited findings remain unchecked; existing navigation-transition errors remain.
Explicit approval: `Approve with documented limits and commit`; unchecked criteria remain unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Approved commit scope: only this child and directly related handoff/inventory correction; no push.
Exact next invocation: separately scope DR-029g radius utility-consumer/cascade investigation;
retain radius overrides and do not redesign unused components or begin another slice here.
DR-029 remains open; inherited findings and verification limits remain unresolved.

### Previous focus: Spacing/radius consumer inventory (DR-029e)

DR-029e [Spacing/radius consumer inventory](work-items/DR-029e-spacing-radius-inventory.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Documentation-only scope: inventory twelve global spacing/radius tokens and confirm the mounted stylesheet.
Exact tracked and focused indirect-reader searches find twelve declarations and no readers.
Read-only home browser check confirms all twelve computed values in dark presentation at 1571 x 1272.
Existing comments claiming component SCSS consumers are unsupported by current tracked source.
All declarations/comments remain unchanged; PrimeNG/Tailwind classes are not these custom properties.
Do not delete tokens, redesign unused components, change shared/global styling or begin another slice.
No application lint/build/test or visual/accessibility/workflow/SSR regression pass claimed.
Scoped Prettier, whitespace, LF/frontmatter, 458 local links and registry/scope checks pass.
Explicit approval: `Approve inventory and commit`; application and regression checks remain unperformed.
Approved commit scope: only this inventory and handoff; no push.
Exact next invocation: scope DR-029f separately with fresh consumer checks; it is not started.
DR-029 remains open; inherited findings and verification limits remain unresolved.

### Previous focus: Unused palette and gradient token retirement (DR-029d)

DR-029d [Unused palette and gradient token retirement](work-items/DR-029d-unused-palette-tokens.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Scope only four unreferenced tokens and their light overrides in the mounted global theme stylesheet.
Fresh exact tracked search returns seven definitions and no consumers.
Retain referenced win/loss/rank-gradient tokens, qualification typography, spacing/radius and other global rules.
Removed only the four candidates and obsolete comments; emitted CSS retains all excluded compatibility tokens.
App lint/build pass (31 successful tasks, 29 cached); no app test target or new behavior test.
Home light/dark 390px/1440px and all six supplied dark-wide route metrics match before/after.
Four native theme-control Enter/focus checks pass; restored home, dark presentation and 1571 x 1272 geometry.
Full regression, contrast/locale/SSR checks and inherited findings remain unverified; no clean-console claim.
Explicit approval: `Approve with documented limits and commit`; unchecked verification limits remain unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce historical dependency-check failures.
Approved commit scope: only this child and handoff; no push.
Exact next invocation: scope one separate DR-029 spacing/radius consumer inventory; do not delete referenced tokens.
DR-029 remains open. No component extraction, dependency, operational change or new implementation slice.

### Previous focus: Unused Chip/Tag modifier retirement (DR-029c)

DR-029c [Unused Chip/Tag modifier retirement](work-items/DR-029c-unused-chip-tag-modifiers.md) is Done
on existing `main`, 2026-11-27, starting with a clean worktree.
Removed only four unmatched global Chip/Tag modifiers and their private pulse animation (43 lines).
Fresh tracked searches and emitted CSS confirm removal; all excluded tokens and qualification typography remain.
App lint/build pass (31 successful tasks, 29 cached). No app test target; no new behavior test needed for dead CSS.
Home heading/cell/native Tag metrics match before/after in light/dark at 390px/1440px.
Six supplied feature routes retain sampled heading/Tag/cell metrics with zero retired modifier nodes.
Club rows vary during asynchronous loading (70 before, 45 after); no settled dataset equality claim.
Four native theme Button Enter/focus checks pass; original home, dark presentation and viewport restored.
Keep existing transition errors, inherited contrast findings and unchecked full regression limits.
No component extraction, new styling exception, dependency or operational changes.
Explicit approval: `Approve with documented limits and commit`, 2026-11-27; unchecked criteria stay unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce existing dependency-check failures.
Commit only this approved child and handoff; no push.
Exact next invocation: scope DR-029d for remaining unused palette/gradient tokens using fresh tracked consumer checks.
DR-029 remains open; this candidate is not started and does not authorize deletion of referenced tokens.
Do not delete qualification typography, redesign unused components or begin another implementation slice here.

### Previous focus: Unused typography retirement (DR-029b)

DR-029b [Unused typography retirement](work-items/DR-029b-unused-typography.md) is Done on existing
`main`, 2026-11-27, starting with a clean worktree.
Removed only four unmatched typography helpers and three private size tokens after fresh tracked consumer checks.
The mounted app imports the global stylesheet; retained `.t-eyebrow` for conditional competition qualification.
Exclude other tokens, global overrides, unused components and final cross-route regression.
App lint/build pass (31 successful tasks including dependencies, 27 cached).
Compiled CSS has no retired selector/token and retains the qualification helper/token.
Settled home typography, geometry, twelve rows and contained scrolling match before/after in light/dark at 390/1440px.
Six supplied feature routes have unchanged sampled dark-wide heading metrics/table counts and no helper nodes.
Native theme Button Enter activation and visible focus pass four theme/width checks.
Retain existing navigation-transition errors and navigation-time aborted requests; no clean-console claim.
Full cross-route visual/accessibility, workflow, locale and SSR/hydration regression remain unchecked.
Explicit approval: `Approve with documented limits and commit`, 2026-11-27; unchecked criteria stay unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce existing dependency-check failures.
Commit only this approved child and handoff; no push.
Next invocation: scope a separate DR-029 cleanup child using fresh consumer evidence.
Do not delete the qualification helper, redesign unused components or claim final regression passed.

### Previous focus: Player editing parent reconciliation (DR-011)

DR-011 [Player editing](work-items/DR-011-player-editing.md) parent reconciliation
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Reconciled required DR-011a/b/c/d and nested ranking children against their briefs and current mounted source.
Approved commits confirmed: profile `34e06bb5`, chrome `8907a115`, claims `643aee47`,
history `89b7c6ec`, dialog `f83321a5`, ranking parent `a96239dd`.
Existing page/form separation and list-driven ranking fields need no extra smart/presentational wrapper.
All required children remain Done by their own approvals; optional functional DR-011e does not gate this parent.
Retain every unchecked child limit, claims' interrupted catalog/state checks, DR-033/034/076 contrast failures,
and twelve existing workspace dependency-check failures. No new application/browser validation claimed.
Documentation-only scope; no application/shared/global, service, dependency or operational changes.
Scoped Prettier, whitespace, LF/frontmatter, 536 local links, registry and unchanged-child-checklist checks pass.
Explicit approval: `Approve with documented limits and commit`; all unchecked child criteria remain unchecked.
Approved commit scope: only this parent reconciliation and directly related handoff; no push.
The next invocation should scope one bounded DR-029 cleanup child using DR-029a and fresh
consumer evidence; no remaining Ready item. Do not start cleanup, another UI slice or optional DR-011e here.
Do not restart completed player work or claim the accepted limits passed.

### Previous focus: Ranking editor parent reconciliation (DR-011d)

DR-011d [Player ranking editor](work-items/DR-011d-player-ranking.md) parent reconciliation
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Both approved children are present and committed: history `89b7c6ec`, dialog `f83321a5`.
Confirmed the root/player route and actual Ranking tab consumer in current source; no fresh browser pass claimed.
Reconciled child evidence and corrected stale commit/next-action instructions; child checklist limits stay unchecked.
Existing page/form separation and list-driven dialog fields need no extra smart/presentational wrapper.
Retain DR-033 light Save/Delete contrast failures, inherited DR-034/076 and all unperformed visual/accessibility,
screen-reader/touch, locale, live-mutation and SSR/hydration checks. Existing workspace lint failures remain unresolved.
Documentation-only scope: no application, shared/global style, dependency, service or operational changes.
Scoped Prettier, `git diff --check`, LF/frontmatter and 523 local link targets pass; no application checks rerun.
Explicit approval: `Approve with documented limits and commit`; child unchecked checks and failures remain unchanged.
Approved commit scope: only this reconciliation/handoff; no push.
Exact next invocation: reconcile DR-011 separately against all required children and their accepted limits.
DR-011 remains open; do not start another implementation slice or optional DR-011e here.

### Previous focus: Ranking dialog, validation and mutation feedback (DR-011d2)

DR-011d2 [Ranking dialog, validation and mutation feedback](work-items/DR-011d2-ranking-dialog.md)
is Done after explicit approval on existing `main`, 2026-11-27, starting with a clean worktree.
Mounted Ranking tab confirmed at `/players/glenn-latomme/edit`: 41 groups/313 rows.
Scope only responsive dialog fields, validation and independently saved mutation feedback.
Preserve history, permissions, adjacent forms and shared/global styles; no live mutation for visual verification.
Keep existing page/form separation; no additional real consumer justifies extraction.
Native responsive Dialog, named fluid fields, validation Messages and native submit footer implemented.
Typed/explicit payloads preserve values and omit response metadata; guarded pending and confirmation lifecycle
prevents duplicate, partial/false-success and stale-context feedback. Local close restores opener focus.
39 ranking/editor tests and player lint/build pass; sixteen existing lint warnings remain.
Four settled light/dark 390px/1440px cases pass normal/calendar geometry and final keyboard/focus restoration.
Four theme/width invalid/pending/error presentation fixtures pass without real mutations.
Dialog utility tokens 66 -> 26; class/styleClass attributes 31 -> 10. No new styling exception or dependency.
Light Save/Delete text contrast fails at 3.65/3.76:1 under DR-033; dark samples pass.
Inherited DR-034/076 and full visual/accessibility, screen-reader/touch, locale, live-save/delete and SSR checks remain open.
Two dialog screenshots inspected; no private screenshot/log committed. No service/authentication/storage changes.
Explicit approval: `Approve with documented limits and commit`; unchecked verification limits remain unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce existing dependency-check failures from DR-011d1.
Commit only this approved child and handoff; no push.
Exact next candidate: reconcile DR-011d against its two completed children in a subsequent invocation,
then reconcile DR-011 separately with all child verification limits intact.
Do not start another implementation slice. DR-011/DR-011d remain open.

### Previous focus: Ranking history and read states (DR-011d1)

DR-011d1 [Ranking history and read states](work-items/DR-011d1-ranking-history.md) is Done after explicit approval on existing `main`,
2026-11-25, starting with a clean worktree. Mounted Ranking tab confirmed at `/players/glenn-latomme/edit`.
Retained 41 groups/313 rows; native named Tables, dated edit Buttons and explicit read states replace custom rows.
Zero points are visible; missing points remain absent. Failed/partial/missing reads cannot masquerade as empty,
and stale responses cannot overwrite a changed player/system context.
Existing page/form-child separation retained; no new wrapper, styles, dependencies or shared/global changes.
Dialog markup is unchanged; mutations, permissions, other forms and parent chrome remain excluded.
Two read-state keys added to all three locale catalogs and their generated type; Dutch rendering verified.
Ten ranking tests plus eleven parent regressions and player lint/build pass; twenty existing lint warnings remain.
Final settled light/dark 390px/1440px checks pass geometry, contained scrolling, visible Tab focus and Enter/Escape.
Multiple expansion and Enter/Space collapse verified; read-state browser fixtures show loading/error/empty distinctly.
Sampled rank/metadata contrast passes both themes; history crops inspected.
User date-layout feedback addressed: plain date cells match rank typography/color and top alignment.
By subsequent user choice, update Tags now appear in dated accordion headings, never in date/body cells.
Separate native edit icons stay in the leading Actions column.
Four theme/width cases confirm identical date/rank text top offsets (5.25px), with and without updates.
Twenty-one tests and player lint/build pass again; final light-narrow update-group crop inspected.
Canonical localized discipline headers resolve as Enkel/Dubbel/Gemengd; metadata is simply Punten: value.
English/Dutch/French header/points keys are verified in actual catalogs and a locale-switching component test.
History utility tokens 63 -> 20, class attributes 19 -> 13. No new styling exceptions.
Full screenshot/contrast audit, screen-reader/touch, locale switching and SSR/hydration checks remain unperformed.
Inherited DR-033/034/076 findings remain open; no real ranking save/delete or operational action submitted.
Temporary browser fixtures removed; original home URL, dark presentation and 1571x1272 geometry restored.
External Browser Task Group finalized; no services started, stopped or restarted.
Explicit approval: `Approve DR-011d1 with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce the existing dependency-check failures from DR-011c.
Commit only this approved slice and handoff; no push.
Exact next candidate: scope DR-011d2 separately in a subsequent invocation. Do not start it here.
DR-011 and DR-011d remain open.

### Previous focus: Player claims form (DR-011c)

DR-011c [Player claims form](work-items/DR-011c-player-claims.md) is Done after explicit approval on existing `main`, 2026-11-25,
starting with a clean worktree. Mounted Claims tab confirmed at `/players/glenn-latomme/edit`: 59 choices/18 categories.
Refreshed only child grouping, accessible selection and loading/error/save states with native Panels/Checkboxes.
Fixed asynchronous permission initialization, bulk-action dirty tracking and pending/failed/unconfirmed save handling.
Added two missing claims-state keys in the three existing catalogs and their generated i18n type.
Existing page/form separation retained; no new wrapper, shared/global styles or adjacent form changes.
Three focused suites/28 tests and player lint/build pass; twenty existing lint warnings remain.
Four settled safe-fixture light/dark 390px/1440px cases pass geometry and native checkbox/category keyboard checks.
Real mounted counts and settled external-browser current-save activation verified; no real save submitted.
Utility tokens 60 -> 43; class attributes 19 -> 13; no new styling exceptions or dependencies.
Further screenshot/contrast, browser states and translated-label checks interrupted by local frontend/API unavailability.
Observed GraphQL 502/SSR timeout; localhost 5000 had no listener. Temporary frontend helper did not reach readiness;
stopped only that helper. Did not restart shared services or backend jobs.
Browser fixtures removed, viewport restored and Browser Task Group finalized. No full visual/accessibility,
locale, real-save/navigation or SSR/hydration pass claimed. DR-033/034/076 inherited findings remain open.
Explicit approval: `Approve DR-011c with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 of 34 targets pass; twelve reproduce existing dependency-check failures matching DR-011b.
Commit only this approved child and its handoff; no push. DR-011 remains open.
Exact next candidate: scope DR-011d ranking form and confirm its mounted consumer in a subsequent invocation.
Do not begin it here; preserve DR-011c's disclosed verification limits.

### Previous focus: Player editor chrome and feedback (DR-011b)

DR-011b [Player editor chrome and feedback](work-items/DR-011b-player-editor-chrome.md) is Done after explicit approval on existing
`main`, 2026-11-25, starting with a clean worktree.
Mounted consumer confirmed at `/players/glenn-latomme/edit`. Refreshed only parent chrome/native tabs/load-save feedback;
child forms and shared/global styling remain unchanged. Existing page/form separation retained.
Native tab changes now select the correct save target; pristine/Ranking current-save is disabled.
Named loading, explicit missing/read failure, native unsaved Message and a responsive local Toast replace custom feedback.
Pending saves prevent duplicate dispatch; invalid profile and rejected/partial saves cannot report all-save success.
Eleven page tests plus seven existing profile tests and player lint/build pass; 20 existing lint warnings remain.
Four settled light/dark 390px/1440px normal cases pass geometry, retained edits and native tab keyboard/focus checks.
Loading/error and busy/Toast fixtures exercised without a real mutation; final Toast bounds/dismissal pass all four cases.
Narrow Toast viewport-unit clipping was corrected using its native percentage breakpoint option.
Light primary Button/warning Message/subtitle contrast fails at 3.65/2.83/4.46:1; retained under DR-033/034/076,
not patched through page-local or global styling. Dark samples pass. Full audit and live-save/locale/SSR checks remain open.
Sanitized dark-wide/light-narrow header crops inspected; no full screenshot or screen-reader/touch pass claimed.
Temporary browser fixtures removed; original home URL, dark preference and measured 1571x1272 geometry restored.
Browser Task Group finalized; temporary frontend helper stopped after recovery from an existing-server interruption.
DR-011c must also review asynchronously added claims controls remaining enabled in a permission-false test.
Explicit approval: `Approve DR-011b with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 targets pass; twelve reproduce existing dependency-check failures outside this slice.
Commit only its page implementation/tests and DR-011/b handoff; no push.
Exact next candidate: scope DR-011c claims form, including its recorded permission initialization finding,
in a subsequent invocation. Do not start it here. DR-011 remains open.

### Previous focus: Player profile form (DR-011a)

DR-011a [Player profile form](work-items/DR-011a-player-profile.md) is Done after explicit approval on existing `main`,
2026-11-25,
starting with a clean worktree. Mounted consumer confirmed at `/players/glenn-latomme/edit`, default Profile tab.
Refreshed only its three form groups, field naming/validation and saving/error presentation with native PrimeNG.
Preserved permissions, reactive controls, dirty state, date limits and mutation payload.
Seven focused tests and player lint/build pass; 24 existing lint warnings remain, none introduced.
Four settled light/dark 390px/1440px cases pass profile geometry, validation/recovery and native keyboard checks.
Saving/error browser fixtures also pass all four cases; no mutation or operational action was submitted.
Sampled label/metadata/validation contrast passes both themes; sanitized dark-wide/light-narrow crops inspected.
Existing page/form separation retained; no parent chrome/tab, claims/ranking, shared/global changes or new wrapper.
Full screenshot/contrast, screen-reader/touch, locale-switching, live save and SSR/hydration checks remain open.
Browser fixtures/routes removed; real form reload confirms pristine/no alerts; Browser Task Group finalized.
DR-011 remains open for its other children. Optional functional identifier follow-up is DR-011e.
Explicit approval: `Approve DR-011a with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 targets pass; twelve reproduce existing dependency-check failures outside this slice.
Commit only its profile implementation/tests and DR-011/a handoff; no push.
Exact next candidate: scope DR-011b editor chrome, native tab state and feedback in a subsequent invocation.
Do not begin DR-011b or another implementation slice in this invocation.

### Previous focus: Head-to-head table name without pass-through (DR-009d)

DR-009d [Head-to-head table name without pass-through](work-items/DR-009d-head-to-head-table-name.md)
is Done after explicit approval on existing `main`, 2026-11-25, starting with a clean worktree.
Mounted consumer freshly confirmed at `/players/glenn-latomme/head-to-head`: Partners has fifteen rows/total 26;
Tegenstanders has 34 rows/total 35. Preserve both translated actual table names without `[pt]` or `[dt]`.
Only the grid template, focused tests and this handoff are in scope; no new extraction or shared/global changes.
Replaced pass-through with a translated native caption through the existing `colgroup` template pattern.
Fourteen focused tests and player lint/build pass; 24 existing lint warnings remain.
Eight settled light/dark 390px/1440px mode cases pass actual table names, populated/empty/recovery,
contained scrolling and Enter/Space sorting/focus. Totals and averages remain unchanged.
Existing smart/presentational separation retained; no styles, dependencies, shared settings or operations added.
SSR/hydration, full screenshot/contrast audit and screen-reader/touch verification remain unperformed.
Browser restored to dark 1571x1272, Partners, minimum zero.
Explicit approval: `Approve DR-009d with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 targets pass; twelve reproduce existing dependency-check failures outside this slice.
Commit only its implementation/tests/handoff; no push.
Exact next candidate: scope DR-011 player editing, first confirming the mounted consumer and choosing one form
before promotion. Do not start DR-011 or another implementation slice here.

### Previous focus: Head-to-head parent reconciliation (DR-009)

DR-009 [Player head-to-head](work-items/DR-009-player-head-to-head.md) parent reconciliation completed on existing `main`,
2026-11-25, starting with a clean worktree. Parent is Done by explicit `commit` approval with disclosed limits.
Approved children DR-009a/b/c are committed as `dcaefdfe`, `910de41b` and `287b77ab`; their limits remain unchanged.
Fresh hydrated dark 1332x1272 inventory confirms one filter Panel/four groups, guidance/four items and one named grid.
Partners retain fifteen rows, three columns, average 33.24% and total 26; no nested Cards, alerts or page overflow.
This DOM inventory is not a new theme/width, visual, accessibility, interaction or SSR/hydration pass.
Existing smart page/presentational grid separation already provides reuse; no additional wrapper is justified.
Reconciliation found the existing grid `[pt]` binding conflicts with the user's no-`[pt]`/`[dt]` rule.
Follow-up child [DR-009d](work-items/DR-009d-head-to-head-table-name.md) is Ready, not started.
Remove pass-through while preserving a translated accessible table name through supported native/semantic markup.
Keep historical DR-009c approval intact; it does not establish compliance with this outstanding requirement.
Retain existing locale/caption/service-copy follow-ups and all child verification limits.
Scoped Prettier, 489 local-link checks, LF/frontmatter/registry and whitespace checks pass.
No application build/test rerun for this documentation-only slice; required pre-commit workspace lint is recorded
in the parent brief: 22 targets pass, twelve reproduce existing dependency-check failures.
Commit only these three documents; no push.
Exact next action: implement only DR-009d, verify the real table name in both modes and focused regression checks,
then obtain its review. Parent approval does not mark that follow-up or unperformed verification complete.
No other implementation slice is started.

### Previous focus: Head-to-head matchup grid (DR-009c)

DR-009c [Head-to-head matchup grid](work-items/DR-009c-head-to-head-grid.md) is Done after explicit approval on existing `main`,
2026-11-25, starting with a clean worktree.
Confirmed mounted consumer: `/players/glenn-latomme/head-to-head`, fifteen partner and 34 opponent rows.
Native small/scrollable table, semantic club metadata, named table and translated empty row implemented.
Fixed local partner-name sorting and partner-club field rendering; no service calculations or filter/page-state edits.
Retained existing smart page/presentational grid boundary; deleted local grid SCSS, no shared/global changes.
Thirteen focused tests and player lint/build pass; twelve tasks, ten cached, 24 existing lint warnings.
Settled light/dark 390px/1440px checks pass geometry, empty/recovery, sorting and native keyboard-focus checks.
Real rows/totals remain 15/26 and 34/35; 24 opponent partner-club labels and ten missing-partner markers.
Sampled metadata contrast passes at 7.82:1 dark / 4.87:1 light. Screenshot crops inspected, not a full matrix.
Full screenshot/contrast audit, screen-reader/touch, locale/workflow and SSR/hydration checks remain open.
Initial viewport/dark presentation restored; no operations, dependencies or new styling exceptions.
Explicit approval: `Approve DR-009c with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 targets pass from cache; twelve fail existing dependency checks, matching DR-009a/b.
Commit only this approved slice and its handoff; no push.
Exact next action for the next invocation: reconcile DR-009 parent scope against approved DR-009a/b/c,
retaining all disclosed verification limits. DR-009 stays open until that reconciliation.
No other slice is started.

### Previous focus: Head-to-head guidance and page states (DR-009b)

DR-009b [Head-to-head guidance and page states](work-items/DR-009b-head-to-head-guidance.md) is Done after explicit approval,
2026-11-25, on existing `main`, starting with a clean worktree.
Mounted consumer confirmed at `/players/glenn-latomme/head-to-head`: guidance and fifteen populated partner rows.
Restored native guidance title/translated dismissal and loading/error feedback; filters, grid and calculations preserved.
Guarded failed resource reads and retained non-HTTP error messages instead of silently showing empty results.
Eight focused tests and player lint/build pass; twelve tasks, ten cached. No shared/global changes or new wrapper.
Four guidance and eight settled loading/error light/dark 390px/1440px cases pass names, state and geometry checks.
Enter/Space dismissal persists after reload; Tab continues to the table. All browser fixtures/preferences restored.
Dark guidance crops inspected; full screenshot matrix, measured contrast, screen-reader/touch, locale/workflow and
SSR/hydration checks remain open. No operations, dependencies or new styling exceptions.
Explicit approval: `Approve DR-009b with documented limits and commit`; unchecked limits remain unchecked.
Required workspace lint: 22 targets pass from cache; twelve other targets fail, matching DR-009a's failing target list.
Commit only this approved slice and its handoff; no push.
Exact next candidate: scope DR-009c grid/states in the next invocation; do not start it here.
DR-009 remains open; DR-009c is not started.

### Previous focus: Head-to-head filters (DR-009a)

DR-009a [Head-to-head filters](work-items/DR-009a-head-to-head-filters.md) is Done after explicit approval on existing `main`,
2026-11-25, starting with a clean worktree.
Mounted consumer confirmed at `/players/glenn-latomme/head-to-head`: filters and fifteen populated partner rows.
Replaced only the filter Card's missing legacy header/toggle with native Panel, semantic groups and fluid named inputs.
Preserved service/filter semantics, guidance, grid and shared/global styling; no extra single-consumer wrapper.
Player lint/build passes (twelve tasks, ten cached); three focused interaction tests pass.
Eight settled light/dark 390px/1440px mode cases pass geometry, names and Enter/Space toggle/focus checks.
Minimum-games filtering and retained values, named searchboxes and sampled Select/DatePicker keyboard overlays pass.
Inspected light-wide/dark-narrow filter crops; full screenshot/contrast/screen-reader/locale/state/SSR audits remain open.
Early unsettled shared-browser samples are not accepted evidence; settled Playwright repeats are recorded in the brief.
No new styling exceptions, operational mutations or dependencies.
Explicit approval: `Approve DR-009a with documented limits and commit`; unchecked verification limits stay unchecked.
Required workspace lint: 22 targets pass from cache; twelve fail existing dependency checks outside this slice.
Commit only its implementation/tests/handoff; no push.
Exact next candidate: scope DR-009b guidance/page states in a subsequent invocation.
DR-009 remains open for its filters, guidance/page states and grid children; no other implementation slice is started.

### Previous focus: Player detail parent reconciliation (DR-008)

DR-008 [Player detail](work-items/DR-008-player-detail.md) parent reconciliation is Done after explicit approval,
2026-11-25, on existing `main`; preserve the unrelated generated i18n worktree change.
Documentation-only: reconciled approved DR-008a-c and shared DR-004/DR-005/DR-006 with current source and mounted route.
Fresh dark 1288x1272 checks: one hero/ranking host, four native sidebar Cards, ten recent/three upcoming articles,
31 tier badges, ten current-form Tags and correct player-relative ranking hrefs; no legacy hosts or nested sidebar Cards.
Existing shared presentation already supplies reuse; no additional smart/presentational split or new child is justified.
No application edits, theme/viewport changes, operational mutations or new exceptions.
Scoped Prettier, 481 local-link checks, LF/frontmatter/registry and whitespace validation pass.
No application build/test rerun for this documentation-only slice; required pre-commit workspace lint is recorded
in the brief. Historical child results are not fresh passes.
Retain all child approvals and unchecked theme/width, state, keyboard/contrast, locale, tests and SSR/hydration limits.
Aggregate DOM presence is not a fresh visual/accessibility pass; document language remains `en` beside Dutch copy.
UI-only Follow, repeated stats-service instances, W/L copy and broken homepage ranking destinations remain deferred.
Explicit approval on 2026-11-25: `Commit`; retain all unchecked verification limits.
Required workspace lint: 22 targets pass from cache, twelve reproduce existing dependency-check failures
outside this documentation slice; no unrelated fixes.
Commit only this parent brief/backlog, preserving unrelated generated i18n. No push.
Exact next candidate: DR-009; confirm mounted head-to-head scope and create a bounded brief before promotion.
Do not begin DR-009 or another implementation slice here.

### Previous focus: Native Toast light summary contrast (DR-075)

DR-075 [Native Toast light summary contrast](work-items/DR-075-toast-light-summary-contrast.md) is Done after explicit approval,
2026-11-25, on existing `main`; preserve the unrelated generated i18n worktree change.
Corrected only light success/warn/error native foreground tokens; no page, template or dark-theme changes.
Light summary contrast improves from 3.16/2.85/4.44:1 to 4.80/4.77/5.94:1.
All 120 settled native checks across five routes pass; current mounted counts remain 13/36/37/1/1.
Four actual localized shell-info fixture checks also pass; no operational command or refresh was activated.
App lint/build and 29 dependency tasks pass; existing admin/sync-admin dynamic-import warnings only.
Narrow light warning before/after crops inspected; dark screenshot capture failed.
Full screenshot/pixel, screen-reader/touch, locale/permission/operational, other-workflow and SSR checks remain open.
Native Toast already centralizes styling; no extra smart/presentational extraction or new styling exception.
Explicit approval: `Approve DR-075 with documented limits and commit`; unchecked limits remain unchecked.
Required workspace lint: 22 targets pass from cache, twelve reproduce existing dependency-check failures outside this slice.
Commit only its preset/brief/backlog; preserve unrelated generated i18n. No push.
Exact next candidate: reconcile DR-008's remaining mounted player-detail scope against completed DR-008a-c
and shared DR-005/DR-006 before selecting a new child; no completed work should be restarted.
Do not begin another implementation slice in this invocation.

### Previous focus: Native Toast contrast verification (DR-074)

DR-074 [Native Toast contrast verification](work-items/DR-074-toast-contrast.md) is Done after explicit approval, 2026-11-25,
on existing `main`. Investigation only: verify the committed `8af9f4ff` correction, not another theme redesign.
Checked mounted sync Toast consumers with safe browser-only fixtures in light/dark at 390px/1440px.
Measured native summary/detail contrast, geometry, alert attributes, close names and keyboard dismissal.
No sync/cache operations, new extraction, application changes or unrelated generated i18n edits.
Completed 120 safe cases across all five routes: all details and dark summaries exceed 4.5:1.
Bounds, GUID wrapping, alert attributes, close names, trigger focus and Enter/Space dismissal pass.
Settled light/dark error crops inspected; no full screenshot matrix, screen-reader, locale or SSR pass.
Light success/warn/error summaries fail 4.5:1; separate DR-075 records the finding, with no restyling here.
Initial logged-out tournament-detail blocker resolved after user login; fresh counts are 13/36/37/1/1.
Remaining 48 tournament-detail checks pass except the same light summaries; total thirty light-summary failures.
Explicit approval: `Approve DR-074 with documented limits and commit`; unchecked limits remain unchecked.
Required workspace lint: 22 targets pass from cache, twelve fail existing dependency checks outside this slice.
Commit only the approved audit brief/backlog; preserve unrelated generated i18n. No push.
Exact next action: scope DR-075's native light-summary token correction against real consumers.
Do not start DR-075 or another implementation slice here.

### Previous focus: Shared controls parent completion (DR-007)

DR-007 [Shared form controls and sync feedback](work-items/DR-007-shared-controls.md) parent completion
reconciliation is Done after explicit approval, 2026-11-25, on existing `main`.
Only the parent brief and backlog are in scope; preserve the unrelated generated i18n worktree change.
Completed: reconcile DR-018b1/DR-007a/DR-067/DR-073/DR-007b approvals, source/history and mounted consumers.
Fresh hydrated dark 1288px/1272px inventory retains 13/36/37/1/1 controls, with 13/15/16/1/1 visible.
Only event/sub-event/draw configurations; zero unnamed dropdowns or open game dialogs. No operations activated.
Keep game-only actions/dialog and dormant ConfirmDialog deferred; existing shared boundaries need no new extraction.
Later theme commit `8af9f4ff` addresses native Toast dark detail tokens; DR-074 remains a fresh-verification audit.
Historical child tests/matrices and accepted limits remain historical; no new visual/accessibility/SSR pass.
Documentation formatting, local-link/LF/frontmatter/registry and whitespace validation are recorded in the brief.
No application edits or new exceptions; no push. Required pre-commit workspace lint is recorded in the brief.
Fresh workspace lint: 22 targets pass, twelve fail dependency checks outside this slice; no unrelated fixes.
Explicit approval: `Approve DR-007 with documented limits and commit`; unchecked limits remain unchecked.
Commit only this parent brief/backlog, preserving unrelated changes.
Exact next action for the next invocation: scope DR-074 fresh native Toast contrast
verification against the already committed theme correction, without assuming it passed or restyling again.
Do not start DR-074 or another implementation slice in this invocation.

### Previous focus: Localized mounted sync-action feedback (DR-007b)

DR-007b [Localized mounted sync-action feedback](work-items/DR-007b-sync-action-feedback.md) is Done after explicit approval,
2026-11-23, on existing `main`, starting with a clean worktree.
Localize only shared mounted event/sub-event/draw and cache notifications; preserve operations and native styling.
Implementation and 33 focused tests pass; three-project lint/build passes (15 tasks, seven cached).
Headings/failure details use en/nl_BE/fr_BE assets; optional display names fall back to their entity IDs.
Existing shared controller remains the reuse boundary; no extra smart/presentational extraction is warranted.
User restart resolved the localhost:3000 connection blocker; updated code and locale assets are confirmed.
Fresh mounted counts remain 13/36/37/1/1 across competition/tournament detail/draw routes.
Safe fixtures check 252 localized notifications and twenty light/dark 390px/1440px mounted cases.
Eight early geometry samples were unsettled; all twenty longer-settled repeats pass, including GUID wrapping.
Alert attributes, close names and main-button focus pass; 24 Enter/Space dismissals pass without operational commands.
Light/dark Toast images inspected; no full viewport screenshot matrix or contrast/accessibility/SSR pass claimed.
Existing dark Toast detail text is nearly invisible before/after; recorded separately as DR-074, no theme edits.
Full screen-reader/touch, contrast, exhaustive permission/locale workflows and SSR/hydration remain unverified.
Explicit approval: `Approve DR-007b with documented limits and commit`.
This accepts the unchecked limits and DR-074 contrast issue, not unperformed checks.
Required pre-commit workspace lint reproduces dependency-version errors in ten unchanged manifests;
24 targets pass, nineteen cached. No unrelated fixes.
No operational mutations, unused game-dialog changes, new extraction or global styles.
Commit only this approved slice and handoff; no push. DR-007 remains open for parent completion reconciliation.
Exact next action: reconcile DR-007 parent completion in the next invocation; do not start another slice here.

### Previous focus: Shared controls reconciliation (DR-007)

DR-007 [Shared form controls and sync feedback](work-items/DR-007-shared-controls.md) reconciliation is complete
and approved for commit, 2026-11-23, on existing `main`, starting with a clean worktree.
The parent remains In progress for its required child; this approval completes only the documentation-only slice.
No application edits or operational mutations.
Fresh hydrated dark-wide inventory confirms 13/36/37/1/1 mounted controls across the five detail/draw routes.
Only event/sub-event/draw configurations are used; leave the unmounted game dialog and dormant ConfirmDialog unchanged.
Country/state, status presentation, dropdown naming and Escape focus work remain approved Done with accepted limits.
The existing shared control already centralizes real consumers; no additional smart/presentational extraction is needed.
Required remaining scope: [DR-007b](work-items/DR-007b-sync-action-feedback.md), localized native sync/cache notifications.
English headings/failure details remain beside translated queued/cache details; existing tests do not cover those outcomes.
DR-007b is Ready, not implemented. DR-007 remains open pending this child and review; no parent closure is claimed.
Explicit approval: `commit`, 2026-11-23, authorizes only this reconciliation, its child brief and backlog handoff.
Unchecked implementation/visual/workflow criteria remain open; no push is authorized.
No fresh screenshots, theme/width matrix, operational outcomes, accessibility or SSR/hydration pass is claimed.
Three-file Prettier, LF/frontmatter/local-link/registry assertions and whitespace validation pass.
Reconciliation needed no application tasks; required pre-commit workspace lint reproduces dependency-version errors
in ten unchanged manifests, with 24 targets passing from cache. Historical child results stay historical.
Exact next action: implement DR-007b using mocked operations and safe browser-only notification fixtures.
Do not begin that implementation or any other slice in this invocation. DR-065 is unrelated builder feedback.

### Previous focus: Shared sync menu Escape focus restoration (DR-073)

DR-073 [Shared sync menu Escape focus restoration](work-items/DR-073-sync-menu-focus.md) is Done after explicit approval,
2026-11-23, on existing `main`, starting with a clean worktree.
Corrects only shared sync-menu Escape focus return, using its native `aria-controls` association.
Preserves native appearance, actions, translated names and loading; no operational mutations or new extraction/styles.
Nine focused tests and scoped components/competition/tournament lint/build pass; existing warnings only.
Twenty mounted light/dark 390px/1440px cases pass: 32 first/last-visible Escape checks plus Tab/outside dismissal.
Controls retain mounted counts 13/36/37/1/1; tournament details expose 15/16 on their initial active tabs.
Initial hidden-tab and unsettled-arrow samples are invalid; settled visible-control repeats pass.
No full screenshot matrix, contrast, screen-reader/touch, exhaustive locales/permissions or SSR check is claimed.
Explicit approval: `Approve DR-073 with documented limits and commit`.
Completion accepts the unchecked limits and narrow native-focus workaround, without claiming unperformed checks passed.
Required workspace lint reproduces dependency-version errors in ten unchanged manifests; the other 24 targets pass.
Commit only this approved slice and handoff; no push. DR-007 stays open.
Exact next action: reconcile remaining DR-007 sync-action/dialog scope against mounted consumers before parent closure.
DR-065 is unrelated builder feedback, not a DR-007 prerequisite. Do not start that reconciliation in this invocation.

### Previous focus: Shared sync dropdown accessible name (DR-067)

DR-067 [Shared sync dropdown accessible name](work-items/DR-067-sync-dropdown-name.md) is Done after explicit approval,
2026-11-23, on existing `main`, starting with a clean worktree.
Completed: native SplitButton expand-button label in en/nl_BE/fr_BE, six tests and mounted-consumer verification.
Competition/new tournament/imported tournament expose thirteen/36/37 controls; both checked draw routes expose one.
Preserve native appearance, menu/main actions, permissions, loading and mutation contracts.
No new extraction, theme/styles, dependencies or operational mutations; do not redesign the unmounted game dialog.
Correction: the prior sync-dropdown handoff incorrectly cited DR-065; the actual discovery is DR-067.
DR-065 remains unrelated builder import-failure feedback, not a prerequisite for DR-007.
All twenty light/dark 390px/1440px mounted cases retain correct names, main labels and control bounds.
Live locale switching and a browser-only disabled-state fixture pass. Six tests and scoped lint/build pass.
Settled menu association, ArrowDown and dismissal pass; Escape drops focus to body, recorded separately as DR-073.
Full screen-reader/touch, contrast and exhaustive locale/permission/SSR checks remain unverified.
App connection blocker resolved after user restart. No sync/cache command was activated.
Explicit approval: `Approve DR-067 with documented limits and commit`.
Completion accepts the unchecked limits and generator-owned formatting without claiming those checks passed.
Required workspace lint reproduces dependency-version errors in ten unchanged manifests; the other 24 targets pass.
No unrelated fixes. Commit only the approved slice and repository handoff; no push.
Next action: scope DR-073's native menu focus return against real consumers. Do not start it here. DR-007 stays open.

### Previous focus: Compact semantic sync-status presentation (DR-007a)

DR-007a [Compact semantic sync-status presentation](work-items/DR-007a-sync-status-presentation.md)
is Done after explicit approval, 2026-11-23, on existing `main`, starting with a clean worktree.
Replaces palette-colored sync icons with compact native Tag severities and translated accessible image names.
Existing shared presentational component is reused; no extra extraction, styles, theme or consumer edits.
Mounted competition/new tournament/imported tournament retain thirteen/36/37 indicators in all twelve
light/dark 390px/1440px cases, with zero unnamed indicators or sub-event header overflow.
Twenty browser-only all-status fixture cases pass; minimum icon contrast is 4.52:1 light / 8.73:1 dark.
Six focused tests and scoped components/competition/tournament lint/build pass; existing warnings only.
Narrow document overflow predates this slice and remains DR-066. No sync/cache operation was activated.
Light/dark narrow screenshots inspected; complete wide screenshots, screen-reader/touch, locales,
SSR/hydration and actual operational transitions remain unverified; approval accepts these disclosed limits.
Country/state integration is already approved Done under DR-018b1; do not restart it.
Review feedback: native icon-only Tag has extra right spacing from its empty label and native gap.
A scoped `gap-0!` layout exception removes only that gap; all twelve mounted cases now have equal 7px padding.
Six focused tests and scoped lint/build pass again; fresh narrow light/dark screenshots inspected.
Explicit approval: `Approve DR-007a with documented limits and commit`.
Required workspace lint reproduces dependency-version errors in ten untouched projects; the other 24 pass.
No unrelated fixes. Commit only this approved implementation, tests and repository handoff; no push.
Next action: scope one sync action/dialog slice under DR-007 against existing DR-065 and mounted consumers.
Do not begin it here or restart completed country/state work.
Parent DR-007 stays open for remaining sync-action/dialog scope and existing DR-065.

### Previous focus: Shared games, matches, and brackets completion (DR-006)

DR-006 [Shared games, matches, and brackets](work-items/DR-006-games-matches-brackets.md) is Done,
2026-11-23, on the existing `main` branch, starting from a clean worktree.
Documentation-only completion reconciliation confirms all fourteen DR-006a-n children are approved Done.
Latest DR-006k/l/m/n commits and current source agree; no application edits, extraction or new implementation child.
Fresh mounted checks: ten recent/three upcoming player articles, four KO rounds/fifteen matches/28 player links,
fourteen team encounters, 72 competition-draw encounters and 120 club-schedule encounters.
Schedule expansion loads eight divided game rows with no nested Cards and collapses after Angular settles.
Initial hydration/click-timing samples were repeated; only settled results are evidence.
All child limits remain: missing populated live game/nonzero summary pixels, broader doubles/TBD,
current recent-result accessibility/contrast, full keyboard/touch/screen-reader, locale and SSR verification.
DR-006m's accepted absence of explicit overall-result labels is not a current accessibility pass.
Existing shared-control contrast/focus and breakpoint/page-size discoveries remain separately recorded below.
No fresh theme/width/contrast matrix or screenshots; only Markdown changed.
Prettier, LF/local-link/registry assertions and whitespace validation cover this handoff.
Explicit approval, 2026-11-23: `Approve DR-006 with documented limits and commit`.
This accepts parent completion and the unchecked limits, without claiming unperformed checks passed.
Required pre-commit workspace lint reproduces dependency-version errors in the same ten untouched projects;
the other 24 targets pass from cache. No unrelated fixes; final formatting/link/LF/Done-registry checks pass.
Commit only this parent brief/backlog handoff; no push or application changes.
Next candidate is DR-007: confirm a real country/state or sync-control consumer and scope one child
from the template. No Ready rows remain; do not begin DR-007 or change global theme behavior in this invocation.

### Previous focus: Bracket score and connector contrast (DR-006n)

DR-006n [Bracket score and connector contrast](work-items/DR-006n-bracket-contrast.md) is Done,
2026-11-23, on the existing `main` branch, starting from a clean worktree.
Mounted KO draw reconfirmed: four rounds, fifteen matches, 28 player links, 26 scores and 28 connector segments.
Scope only winning score and progression-line contrast; preserve neutral match borders, geometry, content and links.
Existing KO adapter/shared bracket already separate data and presentation; no new extraction is warranted.
Winning scores now use semantic emphasized text; progression lines use neutral currentColor/muted text fill.
Fresh before/after light/dark at 390px/1440px preserves all content, hrefs and match/connector geometry.
Winning score contrast improves from 2.90:1 / 8.16:1 to 16.30:1 / 14.45:1 (light/dark);
connector contrast from 1.00:1 / 1.10:1 to 4.46:1 / 6.91:1. No document overflow; all 28 links pass keyboard checks.
Focused presentation tests and components/tournament lint/build pass; four after screenshots inspected.
Populated doubles/TBD browser fixtures, screen-reader/touch, locales, SSR and full stale suite remain unverified.
Explicit approval, 2026-11-23: `Approve DR-006n with documented limits and commit`.
This accepts the unchecked limits, without claiming unperformed checks passed.
Required pre-commit workspace lint reproduces existing dependency-check errors in ten untouched projects;
the other 24 targets pass from cache. Scoped checks, formatting, LF, links and whitespace checks pass.
Commit only its implementation, tests and handoff; no push or operational mutations.
Next candidate: reconcile DR-006's remaining required follow-ups and accepted child limits before closing the parent.
Do not begin that reconciliation here; DR-006 stays open.

### Previous focus: Recent-game result and score evidence (DR-006m)

DR-006m [Recent-game result and score evidence](work-items/DR-006m-recent-game-evidence.md) is Done,
2026-11-23, on the existing `main` branch, starting from a clean worktree.
Documentation-only reconciliation confirms later commit `a78b0401`, current guide and tests deliberately remove
overall result icons/labels and use winning-set Tags with plain losing/tied values. No application edits or extraction.
The mounted player profile passes four light/dark 390px/1440px DOM overflow/side-correspondence checks.
Light mobile and dark desktop first-card screenshots inspected; all 29 existing recent-game tests pass.
Numeric set comparisons are non-color meaning, not an explicit authoritative overall win/loss/unknown result.
Historical DR-006b/c label/contrast/SSR checks do not establish today's accessibility.
Current contrast, full keyboard/screen-reader/touch, locales, SSR and nonstandard-result behavior remain unverified.
Explicit approval, 2026-11-23: `Approve DR-006m with documented limits and commit`.
This accepts the disclosed limits, not unperformed accessibility/nonstandard-result/SSR checks.
Only DR-006m is complete; any result-accessibility correction needs separate bounded scope. DR-006 remains open.
Next candidate: scope DR-006n bracket score/connector contrast; do not begin it here.
Commit only this approved documentation handoff; no push.
Required pre-commit workspace lint reproduces existing dependency-check errors in ten untouched projects;
the other 24 targets pass from cache. Formatting, links, LF and whitespace checks pass; no unrelated fixes.

### Previous focus: Expanded encounter game surfaces (DR-006l)

DR-006l [Expanded encounter game surfaces](work-items/DR-006l-expanded-encounter-games.md) is Done,
revised 2026-11-23 on the existing `main` branch, preserving the first revision's uncommitted changes.
Confirmed mounted consumers: club schedule, team detail and competition draw; all three expand eight games.
Removed per-game nested Cards in the shared encounter, using divided semantic rows inside the
unchanged summary Card. Expansion, loading, scores, player routes/levels and translated outcomes remain.
No new extraction, theme/CSS change, services, dependencies or operational mutations.
Before/after light/dark at 390px/1440px: all twelve cases retain eight games, unchanged rendered content
and no document/row overflow. After: zero nested Cards, semantic row separators and no final-row separator.
Enter/Space expansion and controlled IDs pass. All twenty focused tests and components/club/competition
lint/build pass, with existing warnings/cache results. Four after screenshots inspected.
Live games omit memberships/set scores; populated real-game visuals, contrast/full traversal, touch, locales,
screen-reader use and SSR remain unverified. No new production consumers were added.
Review feedback, 2026-11-23: align the shifting left divider and match player-profile game presentation.
Final revision shares column sizing, adopts the profile's 72px rail, winning-set Tags and responsive pairing.
Both rail/score dividers align across all rows at 640px/768px/1440px; mobile sides align with their own scores.
Profile itself remains unchanged. Fifty encounter/profile tests and scoped lint/build pass.
Nx Cloud artifact upload failed with ECONNABORTED after successful targets; this is not a build failure.
Twenty-four mounted plus eight explicitly synthetic populated theme/width cases pass without overflow.
The synthetic read-only response override checks long Singles/Doubles/Mixed names, badges and three-set scores;
it changes no server data and does not establish populated live-game verification.
Explicit approval, 2026-11-23: `Approve DR-006l with documented limits and commit`.
Completion accepts the unchecked limits, without claiming those checks passed.
Required pre-commit workspace lint fails in ten untouched projects on dependency-version checks;
scoped frontend checks pass. No unrelated fixes or push.
Next candidate: reconcile DR-006m's recent-game result meaning/current-score evidence against later approved
changes and its actual mounted player consumer; scope only that concern in a fresh invocation.
DR-006 stays open; DR-006n remains separate. Commit only the approved DR-006l slice and its handoff.

### Previous focus: Bracket semantic presentation (DR-006k)

DR-006k [Bracket semantic presentation](work-items/DR-006k-bracket-semantic-presentation.md) is Done,
2026-11-21, on the existing `main` branch, with explicit approval:
`Approve revised DR-006k with the documented limits and commit`.
The user prefers the original production bracket's neutral match boundaries. Its computed borders are
`border-surface`; the historical numbered primary class was overridden. Matches and round headings now use
one neutral border utility, with no completion-dependent outline. Winner highlights, geometry and adapters
are unchanged. No new component extraction, CSS, theme change or dependency.
Components/tournament lint and build pass; three focused layout/presentation tests pass.
Baseline mounted draw: four rounds, fifteen completed matches and 28 player links.
The user restarted the app; HTTP 200 confirms the blocker is resolved. Isolated installed Playwright/Chrome
checks pass at 390px/1440px in both themes: no document overflow, all 28 player links keyboard-reachable,
visible native focus outlines and unchanged geometry/content against reconstructed original palette styling.
Final neutral match colors match the original computed styling in both themes. Header/player text contrast
passes (minimum 12.77:1 / 14.45:1); quiet outlines are decorative, not completion or interaction indicators.
DR-006n records unchanged winner-score and connector contrast separately; do not expand this slice into that work.
Full original before-capture matrix, populated doubles/TBD, screen-reader use, locales and SSR remain unverified.
Completion approval accepts the brief's unchecked verification limits without claiming they passed.
Required pre-commit workspace lint still fails in ten untouched projects; the scoped frontend checks pass.
Next action: scope DR-006l's expanded encounter-game surfaces against its real mounted consumers;
do not begin that implementation in this invocation. DR-006n remains a separate contrast follow-up.
Commit only this approved slice and its handoff; no push. DR-006 stays open for its remaining follow-ups.

### Previous focus: Shared games, matches, and brackets parent reconciliation (DR-006)

DR-006 [Shared games, matches, and brackets](work-items/DR-006-games-matches-brackets.md) remains Backlog
after approved documentation-only parent reconciliation on `main`, 2026-11-21.
Approval: `Approve this reconciliation handoff and commit, keeping DR-006 open`.
All ten DR-006a-j children retain their approved Done statuses and verification limits.
Current mounted consumers: player detail, populated knockout draw, club team detail, club schedule and competition draw.
Read-only browser checks confirm ten recent/three upcoming player Cards, four bracket rounds/28 player links,
fourteen team encounters, 72 competition-draw encounters, and 120 club-schedule encounters.
Schedule expansion shows eight nested game Cards, then collapses; no operational mutations or preference writes.
DR-006k [Bracket semantic presentation](work-items/DR-006k-bracket-semantic-presentation.md) is Ready:
replace only numbered round-header/completed-border palette utilities, preserving DR-006j geometry/scrolling.
DR-006l separately records nested expanded-game surfaces; DR-006m records recent-result evidence reconciliation.
Current recent games no longer show DR-006c's explicit result icon/label; losing sets are muted text,
not DR-006b's historical secondary Tags. Investigate intended later revisions before changing them.
No application changes, extraction or Nx run. No fresh visual/accessibility/theme-width matrix, locales or SSR check.
Formatting, LF/relative-link/registry assertions and whitespace checks pass; browser Task Group finalized.
Next action: implement only Ready DR-006k in a fresh invocation; reconciliation review is approved.
Do not mark the parent Done while required follow-ups remain or reopen finished children.

### Previous focus: Tier badge contrast presentation (DR-072)

DR-072 [Tier badge contrast presentation](work-items/DR-072-tier-badge-native-styling.md) is Done with explicit
approval (`Approve DR-072 with the documented limits and commit`, 2026-11-21).
The user explicitly permitted a custom badge after rejecting native contrast Tags, 2026-11-21.
The shared badge uses semantic highlight fill, readable text and a primary border, without `[dt]`/`[pt]` or custom CSS.
The user confirmed removing minimum widths intentionally; content-sized badges retain size-dependent typography
and the existing input API. The concurrent width-edit blocker is resolved; obsolete test assertions are removed.
Confirmed mounted consumers: `/players/glenn-latomme` and `/players/glenn-latomme/ranking/single`, 2026-11-21.
Three focused tests and components/player/tournament lint/build pass for the final revision (existing warnings only).
Both player routes fit at 390px/1440px in light/dark, with unclipped labels and no document horizontal overflow.
Minimum custom badge text contrast: 17.10:1 light, 11.98:1 dark; border-to-fill contrast: 3.15:1 / 7.65:1.
No new interactive/focusable badge elements, consumer-page redesign, theme change, or extraction.
Screen-reader use, locales, surrounding workflows, SSR/hydration, and broader populated consumer checks remain
unverified. Completion approval accepts these limits without claiming unperformed checks passed.
Next candidate: DR-006 parent reconciliation. Confirm its completed children and mounted consumers, then scope
only any remaining shared heading/data-surface concern; do not reopen completed children or begin it here.

### Previous focus: Shared ranking/statistics/status parent reconciliation (DR-005)

DR-005 [Shared ranking, statistics, and status patterns](work-items/DR-005-ranking-statistics.md)
is Done with explicit approval (`Approve DR-005 with the documented limits and commit`, 2026-11-21)
after documentation-only parent reconciliation.
All five DR-005a-e children remain Done with their approvals and verification limits retained.
Mounted player detail shows shared ranking progress, tier badges and form sequence; the club Teams tab
shows 45 form sequences across nine cards. Form sequence now has real consumers added by DR-008b/DR-012d.
Sparkline/stat-card still have no production callers; skip them without inventing verification consumers.
No application changes or new extraction. No Nx tasks or fresh visual/accessibility matrix were run.
Approval accepts the limits in the parent and child briefs; it does not establish unperformed checks as passed.
Next candidate: scope DR-072; the shared tier badge still uses `[dt]`, contrary to the current user direction.
Confirm its mounted consumers and native styling options in a separate bounded slice; do not reopen DR-005a
or begin DR-072 here. DR-006 parent reconciliation remains a later independent candidate.

### Previous focus: Native simulation level stepper (DR-071)

DR-071 [Native simulation level stepper](work-items/DR-071-simulation-level-stepper.md) is Done with explicit
approval (`misclicked, commit`, 2026-11-21), accepting the disclosed verification limits.
Confirmed mounted consumers: `/players/glenn-latomme/ranking/single`, `/double` and `/mix`, 2026-11-21.
The installed PrimeNG arrows are deliberately `aria-hidden="true"` and `tabindex="-1"`; the associated
spinbutton labels, value and bounds are present. Singles arrow-key changes, bounds and Escape focus return passed.
The user directed `Always use primeng components`; retain native InputNumber without duplicate controls or DOM hacks.
Documentation-only reconciliation: no application changes, extraction, styles, dependencies or Nx validation run.
Wide Singles light and Mixed dark screenshots were observed. Narrow layouts, touch, screen-reader use,
contrast, full tab traversal, alternate locales and SSR/hydration remain unverified.
Next candidate: DR-005. No Ready items remain. Reconcile its completed children and confirmed mounted consumers,
then scope one remaining shared ranking/statistics/status concern if required; do not reopen completed children.
Do not start that candidate in this invocation or treat DR-071 approval as passing unperformed checks.

### Previous focus: Ranking details parent reconciliation (DR-070)

DR-070 [Ranking details and average explanations](work-items/DR-070-ranking-details.md) is Done with explicit
approval (`Approve DR-070 with the documented limits and commit`, 2026-11-21), after documentation-only
parent reconciliation. DR-070a and DR-070b remain Done with their approvals and unchecked verification limits.
Confirmed mounted consumer: `/players/glenn-latomme/ranking/single`, 2026-11-21.
The Dutch dark-theme table renders six date controls and six named promotion averages with dashed underlines.
Source inspection confirms both average directions share one local template and the date-details handlers.
No application changes, new extraction, fresh visual matrix or Nx run; touch, contrast, screen-reader use,
broader fixtures, locales and SSR/hydration remain unverified.
Next candidate: DR-071. Confirm the mounted simulation dialog and scope only its unnamed InputNumber stepper
controls in a separate invocation. Do not reopen completed children or treat approval as passing unperformed checks.

### Previous focus: Ranking table average explanations (DR-070b)

DR-070b [Ranking table average explanations](work-items/DR-070b-ranking-average-explanations.md) is Done with explicit
approval (`Approve DR-070b with the documented limits and commit`, 2026-11-20).
Confirmed mounted consumer: `/players/glenn-latomme/ranking/single`, 2026-11-20.
Both averages have named controls using one row template. Dutch keyboard, hover and layout bounds passed.
Doubles: compact count labels show full names in native tooltips; averages use dashed text underlines.
Touch, contrast, screen-reader use, broader fixtures, locales, and SSR/hydration remain unverified.
Next: reconcile parent DR-070 against the completed DR-070a and DR-070b briefs. DR-071 is separate.

### Previous focus: Ranking game date details (DR-070a)

DR-070a [Ranking game date details](work-items/DR-070a-ranking-game-date-details.md) is Done with explicit
approval (`Approve DR-070a with the documented limits and commit`, 2026-11-20).
Confirmed mounted consumer: `/players/glenn-latomme/ranking/single`, 2026-11-20.
Dates open an anchored Popover on hover or activation, with a compact date subtitle.
Dutch Singles hover, keyboard/mouse and light/dark bounds passed. Player lint/build and two existing tests passed.
Touch, contrast, other fixtures, locales and SSR/hydration remain unverified; workspace lint still fails in ten projects.
Next: confirm the mounted average explanations and scope DR-070b. DR-070 remains open; DR-071 is separate.

### Previous focus: Ranking breakdown parent reconciliation (DR-010)

DR-010 [Player ranking breakdown](work-items/DR-010-ranking-breakdown.md) is Done with explicit approval
(`Approve DR-010 with the documented limits and commit`, 2026-11-20). DR-010a-g are Done with their recorded limits.
The Dutch Singles route renders the refreshed sections together. No new visual matrix or Nx run; no application changes.
Next: confirm the mounted date-details trigger and scope DR-070 for keyboard and touch access to date details only.
Leave average explanations and DR-071 stepper labels for separate slices.

### Previous focus: Simulation row actions (DR-010g)

DR-010g [Simulation row actions](work-items/DR-010g-ranking-breakdown-row-actions.md) is Done with explicit
approval (`Approve DR-010g with the documented limits and commit`, 2026-11-20).
The Dutch Singles table has contextual names for both controls and returns focus to Simulation after removal.
Keyboard operation, local reset, light/dark bounds at 390px/1440px, and focused Nx lint/build/test passed.
The unchecked limits remain in the brief. Workspace lint still fails in ten unrelated projects.
Next: reconcile the open DR-010 parent against DR-010a-g and deferred DR-070 hover-details work.

### Previous focus: Simulation toolbar and settings (DR-010f)

DR-010f [Simulation toolbar and settings](work-items/DR-010f-ranking-breakdown-simulation-toolbar.md) is Done with
explicit approval (`Approve DR-010f with the documented limits and commit`, 2026-11-20).
The Dutch Singles route has a primary Add action, a named settings popover, and a conditional Reset action.
Light/dark bounds at 390px/1440px, keyboard focus, and local reset passed; player lint/build and two tests passed.
The unchecked visual, accessibility, locale, and SSR/hydration limits remain in the brief.
Workspace lint still fails in ten unrelated projects on dependency-version checks.
Next: confirm the mounted row actions and scope a separate DR-010 child for their unnamed controls.
Keep DR-010 open. Do not reopen the Add simulated game dialog or the toolbar.

### Previous focus: Add simulated game dialog (DR-010e)

DR-010e [Add simulated game dialog](work-items/DR-010e-ranking-breakdown-add-simulated-game.md) is Done with explicit
approval (`Approve DR-010e with the documented limits and commit`, 2026-11-20).
The mounted dialog now has translated field labels, a responsive layout, and a live points preview.
Player lint/build and two existing tests pass. Dutch browser checks covered layout, level bounds,
opponent selection, focus return, and a local-only simulated game. The dropdown shows member ID and discipline
level; the selected opponent and level survive reopening in the same ranking context.
The dialog also supports an optional Doubles/Mixed partner and uses the resolved player's name in simulated rows.
The unchecked visual and accessibility limits remain in the brief.
Next: confirm the mounted simulation toolbar and settings popover and scope them as a separate DR-010 child.
Keep DR-010 open; do not reopen the dialog or include row actions in that slice.

### Previous focus: Ranking breakdown games table (DR-010d)

DR-010d [Ranking breakdown games table](work-items/DR-010d-ranking-breakdown-games-table.md) is Done with explicit
approval (`Approve DR-010d with the documented limits and commit`, 2026-11-20).
The revised table uses the home ranking table's native Card, shared heading and default row spacing.
Confirmed mounted consumer: `/players/glenn-latomme/ranking/single`, 2026-11-20 (six Dutch game rows).
Player lint/build and two existing tests pass. Date sorting, conditional columns, empty state and table-local
scroll bounds pass. The unchecked browser limits remain in the brief.
Next: confirm the mounted simulation controls and scope them as a separate DR-010 child. Keep the parent open;
do not reopen completed children.

### Previous focus: Ranking breakdown filters and view toggles (DR-010c)

DR-010c [Ranking breakdown filters and view toggles](work-items/DR-010c-ranking-breakdown-filters.md) is Done with
explicit approval (`Approve DR-010c with the documented limits and commit`, 2026-11-20).
Confirmed mounted consumer: `/players/glenn-latomme/ranking/single`, 2026-11-20.
One native Card contains two named groups of compact toggles. Player lint/build and two existing tests pass.
Dutch light/dark bounds fit at 390px/1440px. All six toggles change the URL and restore on reload.
Keyboard tab order, visible focus, and representative row/column changes were observed.
The unchecked limits remain in the brief. Workspace lint still fails on ten unrelated dependency-version checks.
Exact next action: confirm the mounted games table and scope a separate DR-010 child; do not include simulation.
Keep DR-010 open; do not reopen the header, period controls, filters, or view toggles.

### Previous focus: Ranking breakdown period selection (DR-010b)

DR-010b [Ranking breakdown period selection](work-items/DR-010b-ranking-breakdown-period.md) is Done with explicit
approval (`Approve DR-010b with the documented limits and commit`, 2026-11-20).
Confirmed mounted consumer: `/players/glenn-latomme/ranking/single`, 2026-11-20.
The calendar uses a native Dialog and DatePicker; presets remain in the native Menu. Both triggers are translated.
Player lint/build and two focused tests pass. After the preview was restored, all five date changes updated the
display and URL; both overlays fit at 390px/1440px in light/dark and restore focus on Escape.
Full keyboard traversal, visible focus, contrast and the other limits in the brief remain unverified.
Workspace lint still fails on ten unrelated dependency-version checks; focused player lint passes.
Exact next action: confirm the mounted ranking filters and scope a separate DR-010 child for filters/view toggles.
Keep DR-010 open; do not reopen the header or period controls or start the games table.

### Previous focus: Ranking breakdown header (DR-010a)

DR-010a [Player ranking breakdown header](work-items/DR-010a-ranking-breakdown-header.md) is Done with explicit
approval (`Approve DR-010a with the documented limits and commit`, 2026-11-20).
The mounted Dutch route `/players/glenn-latomme/ranking/single` shows normal ranking-system context below the
title and a named game-type select. Header bounds fit in light and dark at 375px and 1440px; keyboard selection
routes to Doubles. Player lint/build pass; its test target found no tests. Period controls, filters, match results,
simulation and global styling are unchanged. DR-010 remains open.
Visible keyboard focus, contrast and the other verification limits in the brief remain unverified.
Precommit workspace lint failed on unrelated NestJS dependency specifiers; player lint passed.
Exact next action: confirm the mounted period controls and scope a separate DR-010 child for period selection,
including the unnamed calendar and overflow buttons. Do not reopen the header or change the shared theme.

### Previous focus: Tournament enrollment and legacy typography inventory

DR-021 [Tournament enrollment workflows](work-items/DR-021-tournament-enrollment.md) is Done with explicit
approval (`commit`, 2026-11-20). The general enrollment route renders Dutch rankings, 30 events and the cart.
All 61 focused tests pass across seven suites, including the retired-route assertions.
DR-021a-f and DR-021h are Done with their recorded limits; DR-021f1-f4 and DR-021g remain withdrawn.
No application changes, live enrollments, new shared components, or work on the deferred DR-021i overview.
DR-021i remains independent future Backlog work. Full visual and accessibility checks, alternate locales,
SSR/hydration and live workflows remain unverified; approval does not mark them as passed.

DR-029a [Legacy typography consumer inventory](work-items/DR-029a-legacy-typography.md) is Done with explicit
approval (`Approve DR-029a and commit`, 2026-11-20).
The mounted player ranking breakdown (DR-010) uses `.t-eyebrow`. The deferred competition qualification branch
also references it. Four other helpers have no tracked application references outside their definitions.
Nothing was removed. The browser check was a mounted baseline, not a visual regression test.
Recorded next action: scope only the DR-010 ranking breakdown header; do not start global removal on that route.

### Previous focus: Competition editor integrated review (DR-018)

DR-018 [Competition editing](work-items/DR-018-competition-editing.md) is Done after integrated parent checks and explicit
approval (`Approve DR-018 and commit with disclosed limits`, 2026-11-16).
All required children DR-018a/b/c/d/e remain Done with their recorded approvals and verification limits.
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, 2026-11-16.
Scope: assembled tabs, responsive layout, labels, permissions, navigation and non-mutating interaction checks.
Do not redesign completed children, run live saves, change shared styling or start DR-069.
Existing page/form separation remains sufficient; no additional smart/presentational extraction is justified.
All 18 focused tests pass across four suites. Twelve Dutch theme/width/tab DOM cases fit at 390px/1440px:
six information, seven date and five settings controls are labelled, with no duplicate IDs or control overflow.
Native tab/panel associations, dirty-value preservation, validation descriptions, busy/error recovery and
disabled-state browser fixtures pass. Native DOM Cancel returns the pristine editor to competition detail.
Dark-wide information screenshot inspected; light-narrow settings capture is partial in a larger blank canvas.
One physical ArrowRight/Enter attempt moves focus/state from information to dates; full keyboard/pointer,
native navigator/calendar/overlay, screenshot matrix, contrast/accessibility and animation exit remain unverified.
Alternate locales, operational save-all/persistence and full SSR/hydration remain unverified.
No browser save/mutation method activated; original values/state, dark theme and viewport restored.
This invocation changes only parent handoff documents. Existing DR-043/058/066/068/069 remain separate.
Approval accepts those limits without marking unperformed checks as passed; unchecked criteria remain in the brief.
Recorded next action: reconcile the open DR-021 parent against its completed enrollment children and deferred DR-021i.

### Previous focus: Competition editor chrome and actions (DR-018e)

DR-018e [Competition editor chrome and actions](work-items/DR-018e-competition-editor-chrome.md) is Done with explicit
approval (`Approve DR-018e and commit with disclosed limits`, 2026-11-16).
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, 2026-11-16.
Scope: header/actions, native tab surface, unsaved/load feedback and current-tab save routing.
Preserve child forms, permissions, values, translations, payloads and navigation. Exclude live saves and shared styling.
Existing page/form separation is sufficient; no additional smart/presentational extraction is justified.
Implemented normal heading/subtitle, native Card/Tabs, semantic warning/error Messages and named loading progress.
Native tab selection now updates current-save routing; child saving disables/guards all three page actions.
Template class tokens 58 -> 34; page-only stylesheet removed. No child/shared/theme/translation/payload changes.
Competition lint/build pass (12 tasks, ten cached; 39 existing warnings, zero errors); seven focused tests pass.
Required precommit workspace lint passes for all 34 projects, three cached; existing warnings remain.
Dutch light/dark 390px/1440px DOM checks fit header/actions/Card/tabs and long unsaved/load-error feedback.
Native DOM tab/dirty-value preservation and saving fixtures pass; unit tests cover denied permissions and cancel routing.
Dark-wide before/after screenshots inspected; light-narrow capture is partial in a larger blank canvas.
Physical ArrowRight/Enter did not advance focus in the hidden shared browser. Full screenshot review,
keyboard/pointer/native navigator, contrast/accessibility, animation exit, alternate locales, operational save-all
workflows, live persistence and full SSR/hydration remain unverified. No browser save/mutation method activated.
Existing DR-058/066/068 remain separate; source-only save-all invalid-form success discovery is recorded as DR-069.
Approval accepts those disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: perform DR-018 integrated parent review on the next invocation; do not restart completed children.
Keep DR-018 open and DR-069 unstarted. Approval authorizes only this slice and its handoff commit; no push.

### Previous focus: Competition settings (DR-018d)

DR-018d [Competition settings](work-items/DR-018d-competition-settings.md) is Done with explicit approval
(`Approve DR-018d and commit with disclosed limits`, 2026-11-16).
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, settings tab, 2026-11-16.
Scope: four semantic sections, five native labelled/described controls and accessible settings-tab saving feedback.
Preserve values, ranking bounds/units, permissions and persistence. Exclude page actions (DR-018e),
information/dates, translations, shared styling and live saves. Existing page/form separation is sufficient.
Implemented four semantic sections, five labelled native controls, four described hints, fluid sizing,
named ranking step buttons and native live saving feedback. Reused the official label to remove a raw heading key.
Template class tokens 74 -> 69; no production TypeScript, shared styling, translations or persistence changes.
Competition lint/build pass (12 tasks, ten cached; 41 existing warnings, zero errors); four focused tests pass.
Dutch light/dark 390px/1440px DOM checks fit all sections/controls and long saving/error feedback.
Native DOM label toggles/matcher edits and disabled-state fixtures pass; real enabled/pristine values restored.
Dark-wide after screenshot inspected. Remaining screenshot matrix, physical keyboard/pointer, ranking bounds/units,
overlays, full accessibility/contrast, alternate locales, live saves and SSR/hydration remain unverified.
Existing spinner contrast is DR-058; English editor options/messages are recorded as DR-068.
Approval accepts those disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: confirm mounted page chrome/actions, scope DR-018e and create its brief before implementation.
Keep DR-018 open and DR-018e unstarted. Approval authorizes only this slice and its handoff commit; no push.

### Previous focus: Competition dates (DR-018c)

DR-018c [Competition dates](work-items/DR-018c-competition-dates.md) is Done with explicit approval
(`Approve DR-018c and commit with disclosed limits`, 2026-11-16).
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, dates tab.
Scope: seven native date/time inputs, semantic sections, labels/hints and dates-tab saving feedback.
Preserve dates, optional values, permissions, deferred rendering and persistence behavior.
Exclude information/settings, page chrome/tab orchestration (DR-018e), shared styling, translations and live saves.
Existing form/page separation is sufficient; no new extraction is justified for this single consumer.
Implemented native fluid date/time inputs, labelled sections, input/hint/icon associations and named saving feedback.
Class tokens 68 -> 67; no production TypeScript, shared styling, translations or persistence changes.
Competition lint/build pass (12 tasks, ten cached; 41 existing lint warnings, zero errors).
Three focused presentation tests pass, covering labels/hints, disabled values and saving/error transitions.
Dutch light/dark 390px/1440px DOM measurements: sections, controls and long error/saving feedback fit.
Dark-wide full-page after screenshot inspected. Remaining screenshot matrix is inconclusive in this shared browser.
Physical keyboard/clear/time selection, contrast/full accessibility, alternate locales, live saves and full
SSR/hydration remain unverified. Native English calendar internals remain DR-043; topbar remains DR-066.
Real enabled/pristine/untouched values and original dark/viewport restored; no save or mutation method activated.
Approval accepts the disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: confirm the mounted settings tab, scope DR-018d and create its brief before implementation.
Keep DR-018 open and DR-018d/e unstarted. Approval authorizes only this slice and its handoff commit; no push.

### Previous focus: Location/contact integrated review (DR-018b)

DR-018b [Location/contact integrated review](work-items/DR-018b-location-contact.md) is Done with explicit approval
(`Approve DR-018b and commit with disclosed limits`, 2026-11-16).
Selected 2026-11-16 from the recorded next action; b1/b2 remain Done with their accepted limits.
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, information tab.
Integrated labels/sections, four-case responsive geometry and non-mutating form/CVA feedback checked.
The current account is editable, unlike the earlier child baselines; real enabled/pristine/untouched values restored.
Light/dark at 390px/1440px: all three sections and long email/error/saving feedback fit their containers.
Country-dependent state reset/disable, valid/empty email correction and stored-error transitions pass DOM fixture checks.
Physical Tab did not advance from country; keyboard/overlay behavior remains unverified.
Dark-wide integrated screenshot inspected. Four focused tests pass from Nx cache; no application code changed.
Child lint/build evidence remains historical. Full screenshot matrix, contrast/accessibility, alternate locales,
live persistence and full SSR/hydration remain unverified. No save or mutation method activated.
Original viewport/dark preference restored; real form reloaded and browser returned to homepage.
Exclude application redesign, dates/settings, page chrome, shared styling, translations and live saves.
Approval accepts the disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: confirm the mounted dates tab, scope DR-018c and create its brief before implementation.
Keep DR-018 open and DR-018c unstarted. Approval authorizes only this parent's three handoff documents; no push.

### Previous focus: Location/contact presentation and tab feedback (DR-018b2)

DR-018b2 [Location/contact presentation and tab feedback](work-items/DR-018b2-location-contact-presentation.md)
is Done with explicit approval (`Approve DR-018b2 and commit with disclosed limits`, 2026-11-16).
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, information tab, 2026-11-16.
Scope: semantic location/contact sections, native email validation and accessible information-tab saving feedback.
Dependency DR-018b1 is Done. Exclude completed basic fields, shared selectors/theme, page chrome, dates/settings,
translations and operational saves. Existing form/CVA separation is sufficient; no new component extraction.
Implemented labelled semantic sections, fluid/invalid email with described native Message, and named native saving feedback.
Template class tokens 64 -> 62; no shared styling, TypeScript form logic, translation or persistence changes.
Competition lint/build pass (12 tasks); four focused tests pass. Final lint: 41 existing warnings, zero errors.
Dutch light/dark DOM fixtures at 390px/1440px fit sections and long email/error feedback; real disabled/pristine values restored.
Native email fill/Tab and reverse focus to state pass partial checks; hidden Message exit does not detach in this browser.
Dark-wide before/after screenshots inspected. Remaining screenshot capture is stale/clipped or resets the viewport.
Full visual matrix, keyboard/contrast/accessibility, alternate locales, live saves and SSR/hydration remain unverified.
Approval accepts the disclosed limits without claiming unperformed checks passed; unchecked criteria remain in the brief.
Exact next action: integrated DR-018b acceptance review of already-Done b1/b2, without live saves.
Obtain parent approval separately with any remaining limits disclosed; keep DR-018/DR-018b open.
Keep DR-018c unstarted. Page chrome remains DR-018e and existing topbar overflow remains DR-066.
Approval authorizes only b2 and its handoff commit; no push.

### Previous focus: Country/state selector integration (DR-018b1)

DR-018b1 [Country/state selector integration](work-items/DR-018b1-country-state-selectors.md) is Done with explicit
approval (`commit`, 2026-11-16), accepting the disclosed verification limits below.
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, information tab, 2026-11-14.
Scope: shared selectors' native label forwarding, standalone inner ngModel and fluid sizing, with page label wiring.
Only this mounted consumer was found in source; preserve country filtering, CVA values and permission disabling.
DR-018b is split into b1 (shared prerequisite) and b2 (location/contact and tab feedback).
Exclude heading/contact restyling, translations, saves, dates/settings, shared theme and other components.
Implemented optional native label forwarding, standalone inner ngModel and fluid sizing; no new styling or wrappers.
Shared-components/competition lint/build pass (13 tasks, nine cached); no existing country/state test suites.
Dutch light/dark at 390px/1440px: both controls fit their columns with native fluid sizing.
Real values and disabled permissions preserved; NG01354 warnings no longer reproduce after hydration.
Browser-only fixtures verify country-dependent reset, empty-country disabling and dirty/touched CVA values.
Native DOM filter/option handlers select Germany/Bayern and Escape closes the state control.
These are DOM-handler checks, not passed pointer/physical keyboard or overlay accessibility checks:
browser actions time out and overlay measurements return zero-size bounds in this session.
Dark-wide after screenshot inspected. Full screenshot matrix, accessibility/contrast, alternate locales,
live saves, automated tests and full SSR/hydration remain unverified. No save action activated.
Approval accepts these limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: scope DR-018b2 location/contact presentation and tab feedback, and create its brief.
Keep DR-018/DR-018b open and DR-018b2 unstarted. Approval authorizes only b1 and its handoff commit; no push.

### Previous focus: Basic competition information (DR-018a)

DR-018a [Basic competition information](work-items/DR-018a-basic-information.md) is Done with explicit approval
(`Approve DR-018a and commit with disclosed limits`, 2026-11-14).
Confirmed mounted consumer: `/competition/pbo-competitie-2026-2027/edit`, information tab, 2026-11-14.
Scope: name, season and type section, native labels/validation and responsive semantic presentation.
Exclude location/contact, dates/settings, page chrome, shared selectors/theme, translations and operational saves.
Implemented semantic heading, native fluid controls, label associations and required-error Messages.
Basic class tokens 26 -> 23 (whole template 67 -> 64); no new colors, CSS, translations or form logic.
Competition lint/build pass (12 tasks, 10 cached). No existing editor suite; unrelated suites not run.
Dutch light/dark at 390px/1440px: empty/long-name sections fit, required feedback and correction pass.
Native name/season/type keyboard order, type selection and reverse focus pass in all four cases.
Synthetic season boundary checks pass; four after screenshots inspected. Zero observed GraphQL mutations.
Real account is read-only; editable fixtures stubbed only the browser component, not account/backend permissions.
Reload restores real values, read-only/pristine state and zero Messages; shared browser returned to homepage.
Not verified: full accessibility/contrast (native InputNumber inner aria-invalid absent), alternate locales,
live saves, automated test suites and full SSR/hydration.
Approval accepts these limits without claiming unperformed checks passed; unchecked criteria remain.
Existing shared selector warnings/label API remain explicit DR-018b dependencies; DR-066 stays separate.
Existing form components already separate responsibilities; no additional smart/presentational extraction needed.
DR-018 is now an open parent split into a-e. Only DR-018a is selected.
Exact next action: scope DR-018b with shared-selector dependencies and create its brief before implementation.
Keep DR-018 open and DR-018b unstarted. Approval authorizes only DR-018a and its handoff commit; no push authorized.

### Previous focus: Competition detail integrated review (DR-015)

DR-015 [Competition detail integrated review](work-items/DR-015-competition-detail.md) is Done with explicit
parent approval (`Approve DR-015 and commit with disclosed limits`, 2026-11-14).
The mounted `/competition/pbo-competitie-2026-2027` has seven already-Done children DR-015a-g.
Dutch populated page: 12 event Cards, 26 internal and 26 external draw links, three groups and no raw keys.
Light/dark 390px/1440px DOM measurements fit page sections; narrow topbar overflow remains DR-066.
Group Enter scrolling and one draw-link focus pass; dark wide screenshot inspected. No operational action activated.
The shared sync SplitButton dropdowns have no accessible name in the mounted snapshot; follow up as DR-067.
No application changes, shared styling, mutations or new extraction. Child checks remain historical.
Not verified: full screenshot matrix, full accessibility/contrast, alternate locales, operational sync/edit,
loading/error/empty states, full SSR/hydration or live navigation to external sites.
Approval accepts those limits and the DR-066/067 follow-ups without claiming unperformed checks passed.
Exact next action: investigate DR-018 competition editing, confirm a real mounted consumer and permission access,
then scope one bounded form-section child before implementation. DR-018 remains Backlog and was not started.
Do not restart completed children; no push is authorized.

### Previous focus: Club team detail parent (DR-014)

DR-014 [Club team detail](work-items/DR-014-club-team-detail.md) is Done with explicit parent approval
(`Approve and commit DR-014 with disclosed limits`, 2026-11-14).
All required children DR-014a/b/c/d are Done with recorded approval and disclosed limits.
Confirmed mounted consumer: `/clubs/smash-for-fun/teams/ea2d1aa1-14f9-4f3a-83e8-0acbd43864da`.
Scope: review the assembled page, preserve child implementations and record parent acceptance; no new redesign slice.
Exclude shared theme/topbar, unused team-encounters, operations and translation changes.
Dutch mounted page: seven roster rows, seven upcoming/three played Cards, no raw translation keys or nested Cards.
Theme/width DOM checks at 390px/1440px fit page sections; DR-066 topbar still overflows (424px/375px).
Keyboard contact/link/action focus, ascending/descending roster sort and played-match expand/collapse pass.
Dark 1693px-wide screenshot inspected; narrow screenshot verification is incomplete because the shared browser
resets requested viewports between operations. Theme pointer action also timed out; native DOM activation was used.
No application code, translations, shared styling, operational mutations or new extraction; existing separation retained.
Documentation-only: formatter and diff checks apply; child Nx results remain historical, not rerun here.
Not verified: complete four-case screenshot review, full accessibility/contrast, fr/en, live membership persistence,
full loading/error/empty matrix, default tests or SSR/hydration. DR-033/059/066 remain separate.
Parent approval accepts these limits without claiming unperformed checks passed; unchecked criteria remain.
Approval authorizes committing only this parent handoff. No push authorized.
Exact next action: scope DR-015 competition detail from its mounted route, split into children if needed, and select
one bounded child before implementation. DR-015 remains Backlog and was not started here.

### Previous focus: Team encounter section chrome (DR-014d)

DR-014d [Team encounter section chrome](work-items/DR-014d-team-encounter-chrome.md) is Done with explicit
approval (`Approve and commit with disclosed limits`, 2026-11-14).
Confirmed mounted consumer: `/clubs/smash-for-fun/teams/ea2d1aa1-14f9-4f3a-83e8-0acbd43864da`.
Implemented semantic upcoming/played headings and counts, and native overall-empty feedback; Card inputs unchanged.
Club lint/build pass; focused tests fail before execution on existing missing `zone.js` (DR-059).
Dutch real and synthetic states checked in the browser; light/dark 390px/1440px section bounds and empty Message fit.
The shared topbar overflows the narrow viewport in this browser session; investigate separately as DR-066.
Not verified: full visual review, fr/en browser, default tests, full accessibility or SSR/hydration.
Approval accepts the disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: review the integrated DR-014 team-detail page and its parent checklist before parent closure.
Retain DR-014 as an open parent; no push authorized.

### Previous focus: Team roster (DR-014c)

DR-014c [Team roster](work-items/DR-014c-team-roster.md) is Done with explicit approval
(`Approve and commit DR-014c with disclosed limits`, 2026-11-14).
Confirmed mounted consumer: `/clubs/smash-for-fun/teams/ea2d1aa1-14f9-4f3a-83e8-0acbd43864da`.
Clean worktree at selection on 2026-11-14; DR-014a/b are Done.
Scope: native roster surface, localized headings/membership, named actions, empty state and membership error feedback.
Preserve statistics, sorting, routes, permissions and callback payloads. No live mutations or shared styling changes.
Existing smart/service and presentational roster separation retained; no new wrapper needed.
Implemented native Card/Table scrolling, localized membership/headings, named actions and consolidated empty/error Message.
Statistics, sorting and mutation payloads preserved. Logged mutation failures now also display native translated feedback.
Roster template class tokens 56 -> 57; two inline palette colors removed, parent decorative empty wrappers removed.
Club lint/build pass (12 tasks); two suites / seven tests pass with temporary zoneless setup.
Default tests fail before execution on missing `zone.js` (DR-059); actual-template Jest resources also unavailable.
Source eight-key/interpolation parity and live API translations in nl_BE/fr_BE/en pass; related generated types retained.
Initial server blocker resolved after `Frontend restored; continue DR-014c verification` (2026-11-14).
Both ports now respond; no shared server was stopped/restarted here.
Mounted Dutch light/dark 390px/1440px real and long/missing/game-only/zero/empty/error states fit without page overflow.
Native Table scrolling, named keyboard Add/Remove recorder payloads, permission column gating and error clearing pass.
Header Enter sorting and narrow Tab/Shift+Tab link/action focus/scroll pass; zero action-check GraphQL mutations.
Native heading/metric/count/Tag text contrast passes; player links corrected to semantic normal text and rechecked.
Inherited native danger-icon light contrast 2.77 (<3:1) remains DR-033; no shared theme change.
Final dark-narrow/light-wide screenshots inspected; real data, homepage, original viewport/dark preference restored.
Not verified: live membership persistence, fr/en browser, full accessibility, default tests and full SSR/hydration.
Final link-correction club lint/build pass (12 tasks / 10 cached).
Approval accepts the disclosed limits and inherited DR-033 shortfall without claiming unperformed checks passed.
Unchecked criteria remain in the brief; temporary test helpers removed.
Exact next action: scope DR-014d encounter section chrome and create its brief before implementation.
Keep parent DR-014 open and DR-014d unstarted.
Approval authorizes only DR-014c implementation, tests, related generated types and repository handoff commit.
No push authorized.

### Previous focus: Team hero statistics (DR-014b)

DR-014b [Team hero statistics](work-items/DR-014b-team-hero-statistics.md) is Done with explicit approval
(`Approve and commit DR-014b with disclosed limits`, 2026-11-14).
Confirmed mounted consumer: `/clubs/smash-for-fun/teams/ea2d1aa1-14f9-4f3a-83e8-0acbd43864da`.
Scope: compact localized hero statistics/native severity; preserve calculations and next-encounter selection.
Exclude roster, encounter sections, shared components/theme and operations. Clean worktree at selection.
Implemented semantic label/value statistics, compact W/L, native Tag severity and seven localized keys.
Existing smart/service and shared presentational hero retained; no wrapper or shared styling change.
Stats class tokens 87 -> 62; six palette bindings removed. Outside-stats template is unchanged except formatting.
Club lint/build pass (12 tasks / 10 cached); source translation parity and `git diff --check` pass.
Default focused tests fail before execution on missing `zone.js` (DR-059); no infrastructure changes.
API regenerated only nine related stats type lines; preserve this generated output.
Initial server blocker resolved after `Servers restored; continue DR-014b verification` (2026-11-14).
Both ports now serve new keys in nl_BE/fr_BE/en. Dutch light/dark at 390px/1440px fits with no overflow.
Six synthetic cases per theme/width pass: zero data, ties, 50% threshold, away win, long names and undated encounter.
Existing calculations/ordering preserved; fixtures restored and zero GraphQL mutations observed.
Native definition-list labels/no new focus stops and sampled label/metric/success/danger contrast pass.
Final dark narrow/light wide stats-only screenshots reviewed; native dd indentation corrected with four m-0 utilities.
Focused lint/build after correction pass (12 tasks / 10 cached). No shared server stopped/restarted.
Not verified: fr/en browser, full accessibility, default tests and full SSR/hydration. DatePipe's existing locale preserved.
Initial real route/data, dark preference and browser dimensions restored.
Approval accepts the disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Exact next action: scope DR-014c roster and create its brief before implementation; it was not started here.
DR-014a remains Done; parent DR-014 stays open.
Approval authorizes only DR-014b template, locale assets, generated types and repository handoff commit. No push authorized.

### Previous focus: Team-detail page chrome (DR-014a)

DR-014a [Team-detail page chrome](work-items/DR-014a-team-page-chrome.md) is Done with explicit approval
(`Approve and commit DR-014a with disclosed limits`, 2026-11-14).
Parent [DR-014](work-items/DR-014-club-team-detail.md) is split into a-d; keep it open.
Confirmed mounted consumer: `/clubs/smash-for-fun/teams/1161b779-2cbe-457c-b829-e0d756ff99bc`,
linked from the club Teams tab. Worktree was clean at selection on 2026-11-14.
Implemented shared hero avatar/title, native level Tag and named email/telephone anchors, ProgressBar and error Message.
Main-resource guards prevent failed requests from throwing in the page/SEO selectors.
Identity class tokens 105 -> 36. Existing smart/service and shared presentational separation preserved; no new wrapper.
Statistics, roster and encounter markup are unchanged except repository formatting; unused team-encounters stays untouched.
Club lint/build pass (12 tasks); two failed-load/recovery regressions pass with a temporary zoneless override.
Default tests fail before execution on missing `zone.js` (DR-059); no infrastructure/dependency changes.
Dutch loaded hero fits light/dark at 390px/1440px; real data and synthetic metadata/contact cases checked.
Named contact Tab order/focus-visible pass; sampled text contrast passes after preserving semantic normal captain text.
Synthetic min-zero/min-only/max-only/missing levels, missing contacts and long unbroken title fit.
Native loading and both main-request failures render, and new team selection recovers; zero synthetic-check mutations.
Translation blocker resolved after the user's `I refreshed the API; continue verification` on 2026-11-14:
ports 5000/3000 now serve both new keys in nl_BE/fr_BE/en, and Dutch delayed loading / both request errors show
translated native feedback and recover, with no raw new keys or GraphQL mutations.
The API also regenerated only the four related type lines in `libs/utils/i18n/src/lib/i18n.generated.ts`;
preserve this generated output. Repository formatter respects its existing `prettier-ignore` declarations.
The verification-only frontend helper was stopped; the user's restored frontend/API remain running and were not stopped.
Not verified: full accessibility/focus-ring contrast, fr/en browser (cookie-switch attempt stayed Dutch), live membership/contact dispatch,
error recovery through URL navigation and full SSR/hydration.
Approval accepts those limits without claiming unperformed checks passed; unchecked criteria remain in the brief.
Exact next action: scope DR-014b hero statistics from the same mounted consumer and create its brief before implementation.
DR-014b/c/d remain Backlog and were not started. DR-013 and its children remain Done.
Approval authorizes only DR-014a implementation, tests, generated keys and repository handoff commit. No push authorized.

### Previous focus: Club team builder parent (DR-013)

DR-013 [Club team builder](work-items/DR-013-club-team-builder.md) is Done with explicit parent approval
(`Commit and close of the team-builder  DR-013  so for the next iteration we can move to the next component`,
2026-11-13). All required children DR-013a through DR-013h remain Done.
Confirmed consumer: `/clubs/smash-for-fun?tab=team-builder`; clean worktree at selection.
Found and fixed Settings Cancel losing trigger focus: restore the connected trigger only after modal destruction,
matching the other callers. Two regressions cover connected/disconnected triggers and cancellation isolation.
Existing smart/service and presentational Card/chip separation preserved; no new extraction, styling or translations.
Club lint/build pass (12 tasks, cache used); nine builder suites / 35 tests pass with the temporary existing zoneless
setup override. Default tests still fail before execution on missing `zone.js` (DR-059); no infrastructure change.
Dutch light/dark at 390px/1440px: nine Cards / 72 chips, toolbar/pools and all five dialog paths fit with no
horizontal overflow or raw keys. Keyboard opening/Cancel returns actual triggers in all 20 cases; Save confirmation
initially focuses Cancel and Escape returns its trigger. Card text remains unchanged; zero GraphQL mutations observed.
Settings focus wrap, label associations, unsaved numeric edit/discard/reopen and narrow pointer Cancel return pass.
Sort/backup/filter controls checked and restored. API and proxy return GraphQL 200; initial viewport/theme restored.
Not verified: live persistence, drag/drop/membership, populated pools, full loading/error/long-data matrix,
fr/en browser, full accessibility/contrast or SSR/hydration. Inherited DR-032/033/034/058/059/063/064/065 remain separate.
Parent approval accepts those disclosed limits without claiming unperformed checks passed; unchecked criteria remain.
Approval authorizes the scoped caller fix, tests and repository handoff commit.
Exact next action: scope DR-014 club team detail from its mounted consumer and split it if needed before implementation.
DR-014 remains Backlog and is not started. Do not reopen completed DR-013 children. No push authorized.

### Previous focus: Builder feedback localization (DR-013h)

DR-013h [Builder feedback localization](work-items/DR-013h-builder-feedback.md) is Done with explicit approval
(`Approve and commit DR-013h with disclosed limits`, 2026-11-13).
Implemented nl/fr/en validation, warning, notification and confirmation copy on the mounted
`/clubs/smash-for-fun?tab=team-builder`. Typed descriptors preserve render-time locale updates and context.
Existing service/presentational separation, calculations, severities and save payloads remain; no new shared styling.
Native ConfirmDialog supplies labelled actions, Cancel initial focus, plain-text message lines and responsive sizing;
native Toast supplies narrow breakpoints and a localized close action. Scoped confirmation trigger-focus return added.
Builder class tokens 111 -> 119; Card/chip unchanged at 74/54.
Club lint/build pass (12 tasks); nine builder suites / 33 tests pass with the existing temporary zoneless override.
Default setup still fails before execution on missing `zone.js` (DR-059). Locale key/parameter parity passes.
The user refreshed the API; real translation endpoints and GraphQL on ports 5000/3000 now return the new assets / 200.
Dutch light/dark at 390px/1440px: confirmation, Card warnings and Toast fit; no horizontal overflow or raw new keys.
Cancel initial focus, Tab/Shift+Tab wrap, Escape/Cancel/close and actual trigger-focus return pass.
Long synthetic unbroken DOM text wraps; unchanged in-memory settings Apply produces translated Toasts with zero
GraphQL mutations during the four-case Toast check. No team save/import/removal accepted.
Not verified: fr/en browser, live persistence, full accessibility/contrast or SSR/hydration. Default tests remain DR-059.
Approval accepts those limits without turning unperformed checks into passes and authorizes this slice's commit.
Exact next action: review the integrated DR-013 builder against its remaining parent checklist and agree any
parent-level verification limits before closing it. Keep DR-013 open; do not reopen completed children.
DR-064/065 remain Backlog. No push authorized.
DR-064 records native ConfirmDialog input issues; DR-065 records pre-existing import failure/success feedback.

### Previous focus: Sub-event dialog (DR-013g)

DR-013g [Sub-event dialog](work-items/DR-013g-builder-sub-event.md) is Done with explicit approval
(`Approve and commit DR-013g with disclosed limits`, 2026-11-13).
Mounted consumer confirmed: `/clubs/smash-for-fun?tab=team-builder` -> team Card -> Reeks wijzigen.
Implemented native labelled RadioButtons, localized nl/fr/en copy, responsive modal options and dismissal/focus return.
Auto/manual payloads, grouping and metadata preserved by regressions; no service algorithms, team saves or global styling.
Literal class tokens 46 -> 40. Club lint/build pass (12 tasks); eight builder suites / 26 tests pass with the existing
temporary zoneless setup. Default tests fail before execution on missing `zone.js` (DR-059).
API/proxy recovered after user intervention; both GraphQL endpoints return 200. Mounted Dutch light/dark at
390px/1440px fit with no horizontal overflow. All six radios have visible associated labels; initial focus,
Arrow/Space selection, Tab/Shift+Tab wrap, Escape/Cancel discard and actual trigger return checked.
Long synthetic DOM label wraps and native content scrolling reaches Apply in both themes at 390px.
Not verified: live Apply/team save, fr/en browser, full accessibility/contrast and SSR/hydration.
Approval accepts those limits without turning unperformed checks into passes and authorizes only this slice's commit.
Keep parent DR-013 open. Exact next action: scope DR-013h builder validation, notification and confirmation
localization before implementation; not started. No push is authorized.

### Previous focus: Survey edit dialog (DR-013f)

DR-013f [Survey edit dialog](work-items/DR-013f-builder-survey-edit.md) is Done with explicit approval
(`Approve and commit DR-013f with disclosed limits`, 2026-11-13).
Implemented on `/clubs/smash-for-fun?tab=team-builder` -> player details -> Enquête bewerken:
native Fluid/Panel, responsive labelled fields, localized nl/fr/en copy and one typed team-preference rendering loop.
Survey payloads and service/persistence algorithms unchanged. Only the existing chip edit paths additionally focus
their persistent details trigger so the modal can restore it after destruction; output payload remains unchanged.
Literal class tokens 123 -> 49. Club lint/build pass (12 tasks); all seven builder suites / 22 tests pass
with the temporary existing zoneless setup. Default tests fail before execution on missing `zone.js` (DR-059).
Dutch light/dark at 390px/1440px fit with no horizontal overflow. All 12 fields have labels; native team regions,
initial focus, keyboard opening, numeric adjustment, Tab/Shift+Tab wrap, Escape/Cancel and trigger return checked.
Long synthetic choice/remarks fit; dismissal/reopening discards edits. API and frontend proxy recovered.
No live survey/team save. Not verified: populated imported surveys in browser, unusually long player identity,
fr/en browser, full accessibility/contrast and SSR/hydration. Inherited contrast work stays DR-032/033/058.
Approval accepts these limits without changing unchecked checks into passes and authorizes the scoped commit.
Keep parent DR-013 open. Exact next action: scope DR-013g sub-event dialog before implementation; not started.
No push is authorized.

### Previous focus: Survey import dialog (DR-013e)

DR-013e [Survey import dialog](work-items/DR-013e-builder-survey-import.md) is Done with explicit approval
(`Approve and commit DR-013e with disclosed limits`, 2026-11-13).
Implemented on `/clubs/smash-for-fun?tab=team-builder` -> Enquête Importeren: native local validated upload,
responsive Dialog/Table, named actions, localized nl/fr/en confidence/empty/error states, Cancel in every step,
native focus on step/row changes and post-destruction trigger return. Native narrow suggestion chooser fits the viewport.
Literal class tokens 60 -> 18; no new CSS, shared theme or parser/matcher/persistence algorithm changes.
Club lint/build pass (12 tasks); six builder suites / 18 tests pass with the temporary existing zoneless setup.
Default tests still fail before execution on missing `zone.js` (DR-059).
Dutch light/dark at 390px/1440px: upload/review fit, long names scroll inside Table; synthetic invalid/malformed
file, retry, create/undo, named search, keyboard manual selection, focus wrap and Escape return checked.
No import confirmation, player creation or team save. API recovered after translation restart.
Not verified: fr/en browser, full accessibility/contrast, SSR/hydration, production workbook formats and live confirmation.
Approval accepts these limits without changing unchecked checks into passes and authorizes the scoped commit.
Exact next action: scope DR-013f survey edit before implementation; not started.
Keep parent DR-013 open. No push is authorized.

### Previous focus: Builder player chips (DR-013d)

DR-013d [Builder player chips](work-items/DR-013d-builder-player-chips.md) is Done with explicit approval
(`Approve and commit DR-013d with disclosed limits`, 2026-11-13), after implementing feedback.
Combined row indicators, equal padding, shared Basis (B)/Reserve labels and membership hover/focus explanation.
Hover and click share one native Popover, so direction and geometry cannot disagree; hover does not move focus,
while clicking pins the same panel with focus containment. Conditional autofocus fixes a browser-only focus issue.
The existing presentational chip serves both mounted pools and team cards on
`/clubs/smash-for-fun` -> Ploegopstelling; the current dataset has 72 card chips and empty pools.
Native warning Tags, named detail/membership Buttons, shared warning metadata and nl/fr/en common/domain copy.
Membership translations are shared with team edit/table and player-profile consumers; removed old duplicate keys.
Numbered teams, remarks, choices, rank summaries and survey labels live outside the builder namespace.
Only five builder-specific indicator/availability keys remain. Double-click editing and exact outputs remain.
Native FocusTrap, initial focus and Escape focus return cover gaps in the installed Popover (follow-up DR-063).
Ranks, survey values and output payloads preserved; dialogs, service logic, CDK parents and shared theme unchanged.
Literal class tokens 168 -> 54. Club/player lint/build pass (14 tasks); 13 tests in five suites pass with the existing
temporary zoneless setup override. Default tests still fail before execution on missing `zone.js` (DR-059).
Dutch light/dark at 1440px and 390px: no horizontal overflow in all 72 rows. Detail opening, Tab/Shift+Tab
containment, Escape return, narrow popover bounds and edit-dialog opening/Cancel checked without mutations.
Final eight-case theme/width/anchor matrix preserves DOM panel identity and rectangle within 1px:
normal panels open below, near-bottom panels above, identically after clicking. Pointer crossing/close pass.
Mounted chips show B with Basis tooltip; the migrated player profile renders Basis.
Sampled name/rank/membership contrast passes (4.87:1 light / 6.65:1 dark); warning icon passes (4.52/9.36:1).
Membership uses secondary severity: the initial success-outline trial failed light text contrast (DR-033).
Not verified: populated pools in the browser, unusually long/missing data layout, rich survey browser states,
fr/en browser, live membership/drag/drop/save, full accessibility/contrast and SSR/hydration.
API/proxy recovered after translation restarts. No operational mutations.
Approval accepts the disclosed limits without changing unchecked checks into passes and authorizes the scoped commit.
Keep DR-013 open. Exact next candidate/action: scope DR-013e survey import before implementation; not started.
No push is authorized.

### Previous focus: Builder team cards (DR-013c)

DR-013c [Builder team cards](work-items/DR-013c-builder-team-cards.md) is Done with explicit approval
(`Approve and commit DR-013c with disclosed limits`, 2026-11-13), after inline-field feedback.
The pencil sits beside its sub-event label, not in the header or after the right-aligned value.
Native index validity Tag/check restored; successful indices include localized screen-reader text.
All five first-card labels are 24.75px apart (previous plain bottom rows: 24.5px).
The native inline Button uses three documented scoped small-size tokens; its target is 24.5x24.75px.
Index, sub-event, range, level and standing now share one consistently aligned label/value block;
warnings follow the complete metadata instead of interrupting it.
Implemented on `/clubs/smash-for-fun` -> Ploegopstelling: native Card title, visible status/index Tags,
Messages, keyboard-accessible sub-event action, localized nl/fr/en labels and one player-group rendering loop.
Player-chip internals, dialogs, service algorithms and shared theme unchanged. Literal class tokens 175 -> 74.
Lint/build pass (12 tasks); eight related tests pass using the existing temporary zoneless setup override.
Default club tests fail before execution on missing `zone.js` (DR-059).
Dutch light/dark initially at 1440px and 390px; final alignment pass at verified 1280px and 390px:
no horizontal overflow in any of nine cards and all value-cell right edges match. Keyboard open/Cancel checked.
Focused lint/build and three card regressions pass again after final sizing; eight related tests also passed
after restoring the inline action and index validity feedback. API recovered after the translation restart.
Native Message contrast fails (DR-034); dark secondary-button focus ring is low contrast (DR-032).
Existing sub-event dialog ignores Escape (DR-013g); service validation remains English (new DR-013h).
Not verified: browser removal/empty/backup/long/missing states, fr/en browser, live mutations, full accessibility
and SSR/hydration. No operational mutations.
Approval accepts these disclosed limits without changing unchecked checks into passes and authorizes the scoped commit.
Keep DR-013 open. Next candidate/action: scope DR-013d player chips before implementation; not started.

### Previous focus: Club aside layout (DR-060)

DR-060 [Club aside layout rework](work-items/DR-060-club-aside-layout.md) is Done with explicit approval
(`Approve and commit DR-060 with disclosed limits`, 2026-11-13).
The latest feedback is implemented: S/D/MX wins / games played beneath each performer, using additive fields
on the existing season-filtered aggregation, with no extra per-player queries or ranking changes.
The second pass follows the mounted player profile: compact date-rail matchups and a performer list with trailing
native result Tags, not a Table. The user approved Upcoming (`Upcomming: perfect`) and requested moving performer
percentages to tooltips; implemented with native hover/focus tooltips, Escape dismissal and explicit description IDs.
Page/sidebar toggle, translations and shared theme are unchanged; no shared wrapper was warranted.
Literal class tokens 62 → 78; the increase supports date-rail alignment and accessible discipline metadata.
Club and GraphQL lint/build pass (19 tasks); backend tests pass (4 suites / 42 tests, including two new regressions).
All three club test suites fail before execution
on the existing missing `zone.js` setup (DR-059). Dutch loaded views checked in light/dark at 1440px and 390px:
no page/aside overflow, exact discipline ratios and unplayed `0/0` verified.
Player/result Tab order, hover/focus/Escape, mobile tooltip bounds and sampled contrast checks also pass.
The API and frontend proxy are responsive after the backend restart; live records match the displayed ratios.
Not verified: loading/empty/error states, synthetic unusually long/missing data, fr/en browser, full accessibility
and SSR/hydration. No operational mutations. DR-061 records an inherited wide sticky-header overlap.
DR-062 records the native Tooltip's missing generated description association; this slice explicitly supplies it.
Approval accepts these disclosed limits without changing unchecked checks into passes and authorizes the scoped commit.
Next candidate/action: scope DR-013c team cards before implementation; not started.

### Previous focus: Builder toolbar, layout and player pools (DR-013b)

DR-013b [Builder toolbar, layout and player pools](work-items/DR-013b-builder-layout-pools.md) is Done with explicit
approval (`Approve and commit DR-013b with disclosed limits`, 2026-11-13).
Implemented on `/clubs/smash-for-fun` → Ploegopstelling, 2026-11-13: native Toolbar/Panel surfaces, responsive
stacking and sticky wide pools, localized accessible controls (nl/fr/en), native empty-team Message.
Team-card/player-chip internals, dialogs, algorithms and shared theme unchanged. Literal class tokens 136 → 111.
Lint/build pass; two focused regressions pass with the existing tournament zoneless setup override.
Pre-commit repository lint also passes (34 tasks).
Default club tests fail before execution because `zone.js` is missing (DR-059).
Browser-checked Dutch, light/dark at 1440px and 390px with no horizontal overflow, filtering, sort/backup toggles,
select dismissal, label focus and wide sticky pools. Light Save text still fails contrast at 3.65:1 (DR-033).
Not checked: browser loading/error/no-team/removed-player states, real drag/drop/restore or save, full
keyboard/contrast, fr/en browser, SSR/hydration or full application build/suite. No operational mutations.
Approval accepts these disclosed limits without changing unchecked checks into passes and authorizes the scoped commit.
Keep DR-013 open. Next candidate/action: scope DR-013c team cards before implementation; not started.

### Previous focus: Team-builder settings dialog (DR-013a)

DR-013a Team-builder settings dialog is Done with explicit approval
(`Approve and commit DR-013a with disclosed limits`, 2026-11-13)
([brief](work-items/DR-013a-builder-settings.md)): six native fluid InputNumbers with associated labels/four help texts,
native Divider, localized existing title and responsive dialog sizing. Club lint/build pass; the accessibility
regression passes with the existing tournament zoneless setup used by a temporary test config.
The default club test setup fails before tests because `zone.js` is missing (DR-059).
Browser-checked Dutch, light/dark at 1440px and 390px, labels, numeric adjustment, focus containment and cancel;
no settings/team save performed. Existing light Save contrast fails (3.65:1, DR-033), as do spinner icons
(2.67:1 light / 2.26:1 dark, DR-058). Not checked: fr/en browser, live save or dedicated SSR/hydration.
The approval accepts these disclosed limits without changing unchecked checks into passes and authorizes the scoped
commit. Keep DR-013 open. Next candidate, not started: DR-013b (scope its toolbar/layout/pools before implementation).

### Previous focus: Club tournaments tab (DR-012g)

DR-012g Club tournaments tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012g-club-tournaments-tab.md)): the "Toernooien" tab of `/clubs/:clubId` (`app-club-tournaments-tab`) shows a counted heading, create button and native `p-table` (name link, official `p-tag`, localized phase tags from `all.tournament.phases.*`) directly on the tab panel with no nested Card (the same Card removal was applied to the DR-012e roster tab after review), native `p-message` error/empty states, a skeleton, nl/fr/en error copy and no SCSS; the service guards `value()` with `hasValue()`. Lint and build pass; browser-checked empty state and the table (stubbed GraphQL response, the dev DB has no club-linked tournaments) in dark wide and light 390px (before the Card removal; dark wide re-checked after). Not verified: real data, loading/error in the browser, keyboard/contrast, fr/en, tests. DR-012 parent is Done (children a-g; team builder is DR-013). Committed. Next candidate, not started: DR-013 club team builder or DR-014 club team detail; DR-029 must wait for unmigrated player/club pages.

### Previous focus: Club schedule tab (DR-012f)

DR-012f Club schedule tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012f-club-schedule-tab.md)): the "Programma" tab of `/clubs/:clubId` (`app-club-schedule-tab`) now follows the player profile pattern (plain h2 with a tabular count above the shared encounter cards, no outer Card so borders are not doubled, no green/blue palette icons), `xl` viewport columns, native `p-message` error/no-teams/empty states, semantic skeletons and nl/fr/en copy under `all.club.detail.schedule.*`; `hasValue()` guards in the schedule and teams services let the error state render. Lint and build pass; browser-checked dark wide and dark 390px after review rework (no overflow; light not re-checked). Not verified: loading/error/empty in the browser, keyboard/contrast, fr/en, tests. Committed. Next candidate, not started: DR-012g club tournaments tab. DR-012 stays open until DR-012g is done.

### Previous focus: Club player roster tab (DR-012e)

DR-012e Club player roster tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012e-club-player-roster-tab.md)): the `/clubs/:clubId` "Spelerslijst" tab replaces the per-player card grid with one native `p-card` holding a count, search `p-iconfield`, team `p-multiselect` and a sortable, paginated `p-table` (avatar, name link, member id, team tags linking to team pages, own-row highlight), native `p-message` error/empty/filtered-empty states, nl/fr/en copy under `all.club.detail.players.*`, and no SCSS. Lint and build pass; browser-checked dark 1024px, light wide and light 390px with search, team filter and paginator reset. Not verified: own-row highlight, loading/error in the browser, keyboard/contrast, fr/en, tests. Committed. Next candidate, not started: DR-012f club schedule tab. DR-012 stays open until DR-012e to DR-012g are done.

### Previous focus: Club teams tab (DR-012d)

DR-012d Club teams tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012d-club-teams-tab.md)): the `/clubs/:clubId` teams tab (`app-club-teams-tab`, `app-team-filter-bar`, `app-team-card`) uses native `p-card`, `p-selectbutton`, `p-table` (fixed colgroup so every team shares the same columns, tooltips on E/D/G), `p-tag`, `p-avatar`, `p-message` and `app-form-sequence`, two teams per row from `xl`, nl/fr/en copy under `all.club.detail.teams.*`, and no SCSS. Shared `app-form-sequence` tags are now equal width. Lint, build and form-sequence specs pass; browser-checked dark wide and 390px. Not verified: light wide, signed-in edit/own-row states, empty/loading states, keyboard/contrast, fr/en, card/filter tests. Committed. Next candidate, not started: DR-012e club player roster tab; DR-012 stays open until DR-012e to DR-012g are done.

### Previous focus: Club sidebar cards (DR-012c)

DR-012c Club sidebar cards is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012c-club-sidebar-cards.md)): the `/clubs/:clubId` aside has two native `p-card`s with nl/fr/en copy and no SCSS. Upcoming fixtures use a time rail with stacked home/away teams, top-performer rank numbers are gone, the club info card was removed (the hero carries that data) and top-performer links now go to `/players/:slug`. Lint and build pass; browser-checked dark wide and light 390px. Not verified: light wide, dark 390px, loading/empty states, keyboard/contrast, fr/en, tests. Committed. Next candidate, not started: DR-012d club teams tab; DR-012 stays open until its children are done (tabs DR-012d to DR-012g; team builder is DR-013).

### Previous focus: Club hero stats strip (DR-012b)

DR-012b Club hero stats strip is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012b-club-hero-stats.md)): the four `[stats]` items of the
`/clubs/:clubId` hero use the competition/tournament stat pattern with a native win-rate Tag and nl/fr/en copy; the page
SCSS is removed. Lint and build pass; browser-checked dark wide, light wide and light 390px (no overflow). Not verified:
dark 390px, keyboard/contrast, fr/en, tests. Committed. Next candidate, not started: DR-012c club tabs and sidebar cards;
DR-012 stays open until its children are done. `HeroStatValueComponent` has no application consumer left (DR-029).

### Previous focus: Club detail page chrome (DR-012a)

DR-012a Club detail page chrome is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-012a-club-page-chrome.md)): the `/clubs/:clubId`
hero identity row, hero actions copy and page-level loading/error, mirroring DR-008c. The hero stats strip and the tabs
are excluded (next children). Implemented: native secondary id Tag, localized season/members/Share/Follow (nl/fr/en),
wrapping actions, native ProgressBar/Message, and `DetailService.club` guarded with `hasValue()` so the error state
renders. Lint and build pass; the loaded hero was browser-checked in dark and light at 1280px and 390px (no overflow)
and the error state renders natively. Not verified: keyboard/contrast, fr/en, tests. Committed. Next candidate, not
started: DR-012b hero stats strip (then the tabs); DR-012 stays open until its children are done.

### Previous focus: Player detail page chrome (DR-008c)

DR-008c Player detail page chrome is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-008c-player-page-chrome.md)): the `/players/:playerId` hero member-id chip is a native Tag, Follow/Edit labels are localized (nl/fr/en), actions wrap, loading/error use native ProgressBar/Message, and the dead page SCSS is removed. Also fixed the error state never rendering (`resource.value()` threw). Lint and build pass; dark wide, light 375px and the error state browser-checked. Not verified: light wide, dark 375px, keyboard/contrast, fr/en, tests. Committed. Next candidate, not started: DR-012 club detail (hero identity and page-level states); DR-029 must wait for the unmigrated club page.

### Previous focus: Player detail sidebar (DR-008b)

DR-008b Player detail sidebar cards is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits
([brief](work-items/DR-008b-player-sidebar-cards.md)): the four legacy sidebar cards on `/players/:playerId` (current
form, season record, toughest match-ups, teams) now use native `p-card`, shared `app-form-sequence`, native Tag/Avatar
and localized nl/fr/en copy; their local SCSS is removed, and the season-record progress bar was dropped at the user's
request. Lint and build pass; dark 1440px and light 375px browser-checked. Not verified: light wide, dark 375px,
loading/empty states, fr/en, keyboard/contrast, tests. Committed. Next candidate, not started: the remaining DR-008 player detail content (hero identity row and
page-level loading/error), then DR-012 club detail. DR-029 must wait for the unmigrated player and club pages.

### Previous focus: Admin reconciliation (DR-027, DR-028)

DR-027 and DR-028 parent reconciliation is Done with explicit approval (`commit`, 2026-11-11; documentation only, no application code changed). DR-028 children a-d are Done with disclosed limits; team matching stays a deferred, unmounted surface (its `/admin` tab is commented out). DR-027's only child is DR-027a; the `/admin` tab shell was unchanged and still renders correctly beside the refreshed tabs. Not verified: light mode, keyboard/contrast and tests for the admin tabs (recorded per child). Committed. Next action: reconcile DR-021 (open only because DR-021i is deferred) and choose the next candidate, DR-029 final cleanup or a Backlog audit item (DR-030 to DR-034).

### Previous focus: Cron jobs tab (DR-028d)

DR-028d Cron jobs tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-028d-cron-jobs-tab.md)): refresh button and table in a native Card on `/admin?tab=1`, cron expressions no longer wrap. Lint and build pass; dark wide checked. Not verified: light, 375px, dialogs, keyboard/contrast, tests. Committed. Next action: reconcile parent DR-028 (all children done).

### Previous focus: Sync plans tab (DR-028c)

DR-028c Sync plans tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-028c-sync-plans-tab.md)): filters and hierarchy table in native Cards on `/admin?tab=1`, action row wraps at 375px. Lint and build pass; dark 375px and 1024px checked. Not verified: light, dialog, keyboard/contrast, tests. Committed. Next candidate: DR-028d cron jobs tab.

### Previous focus: Sync ranking tab (DR-028b)

DR-028b Sync ranking-systems tab is in Review ([brief](work-items/DR-028b-sync-ranking-tab.md)): table wrapped in a native Card on `/admin?tab=1`. Lint and build pass; dark wide and 375px checked. Not verified: light, dialogs, keyboard/contrast, tests. Approved and committed 2026-11-11 with disclosed limits; status Done. Dashboard tab panels also lose side padding so the three cards share one width. DR-028a was committed (cecbc37f). Next candidate: DR-028c sync plans tab.

### Previous focus: Sync overview (DR-028a)

DR-028a Sync overview section is in Review ([brief](work-items/DR-028a-sync-overview.md)): native Cards, ProgressBar and responsive stats grid on `/admin?tab=1`. Lint and build pass; dark 800px and 375px checked. Not verified: light, active-job bar, retry/details, keyboard/contrast, tests. Not committed. Next candidate: DR-028b ranking tab.

### Previous focus: Admin search indexing (DR-027a)

DR-027a Admin search-indexing tab is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-027a-admin-search-indexing.md)): native Card titles, form layout and ProgressBar on the `/admin` Indexering tab; no indexing is run. Sync tab stays DR-028. Parent DR-021 remains In progress only because DR-021i is a deferred future item; reconcile it separately. Lint and build pass; dark 800px and light 375px checked, no indexing run. Next candidate, not started: DR-028 (Synchronisatie tab, scope one child first); DR-027 stays open until reconciled.

### Previous focus: Live displays aggregate (DR-026)

DR-026 Tournament live displays and kiosk is Done with explicit approval (`commit`, 2026-11-11; documentation only). All four children (DR-026a courts, b results, c upcoming, d kiosk) are Done with disclosed limits, which stay unchecked in their briefs: keyboard/contrast and tests for every display, dark/375px/populated gaps per brief, announcements, and kiosk view cycling. `/tournament/:id/live` still redirects to `courts`. No application code changed. Next action: pick the next candidate from the backlog (DR-027 global administration `/admin`, scope one child first).

### Previous focus: Live kiosk (DR-026d)

DR-026d Live kiosk display is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits: [brief](work-items/DR-026d-live-kiosk.md). Hard-coded slate/rose/emerald palette replaced by semantic colors and native `p-card`/`p-tag`/`p-message`; cycling, clock and stats kept. Lint and build pass; light/dark wide empty state browser-checked. Not verified: populated views, announcements, 375px, keyboard/contrast, tests. Next candidate, not started: reconcile parent DR-026.

### Previous focus: Live upcoming (DR-026c)

DR-026c Live upcoming display is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-026c-live-upcoming.md)): shared header (breadcrumb + hero), new presentational `app-live-game-card` following the profile game cards (time rail, players per side, court column, two columns from `xl`), SSR guard in the live service. Lint and build pass; browser-checked light/dark wide and dark 375px. Not verified: announcements, light 375px, keyboard/contrast, tests, live courts/results with the reworked header. Next candidate, not started: DR-026d kiosk.

### Previous focus: Live results (DR-026b)

DR-026b Live results display is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits ([brief](work-items/DR-026b-live-results.md)): shared header, native Card/Tag, palette colors removed. Lint passes; browser-checked light wide/375px with fixture data. Compact multi-column grid for TV. Not verified: dark, empty state, 375px after compaction, build, keyboard/contrast, tests. Next candidate, not started: DR-026c upcoming, then DR-026d kiosk.

### Previous focus: Live courts (DR-026a)

DR-026a Live courts display is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits (keyboard/contrast, dark 375px populated, no tests) ([brief](work-items/DR-026a-live-courts.md)): native Card/Tag, shared
`app-live-display-header`, palette/inline colors removed. Lint/build pass; browser-checked with client-side fixture data (dark/light wide, light 375px). Next candidate, not started: DR-026b results, then DR-026c upcoming adopt the header; then DR-026b results and DR-026c upcoming adopt the header, DR-026d kiosk.

### Previous focus: Draws and scheduling aggregate (DR-024)

DR-024 Tournament admin draws and scheduling aggregate is Done with explicit approval (2026-11-11, documentation only):
[brief](work-items/DR-024-admin-draws-scheduling.md). DR-024a and DR-024b and all their children are Done with disclosed
limits, which stay unchecked in the child briefs. Approval retains the unchecked aggregate verification. Next candidate, not
started: DR-026 tournament live displays and kiosk (scope one display as a child first).

### Previous focus: Settings aggregate (DR-025)

DR-025 Tournament admin settings aggregate is reconciled as Done (documentation only, 2026-11-11): [brief](work-items/DR-025-admin-settings.md).
All children (DR-025a/b/c) are Done with disclosed limits, which stay unchecked in the brief (light theme,
keyboard/contrast, live mutations, previous-phase dialog). Next candidate, not started: DR-026 tournament live displays
and kiosk (scope one display as a child first), or reconcile parent DR-024.

### Previous focus: Settings confirmations (DR-025c)

DR-025c Settings confirmations and shared error feedback is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits: [brief](work-items/DR-025c-settings-confirmations.md).
Native `p-confirmdialog` for next/previous phase and sub-event delete, plus one shared error `p-message` in the tab
(removed from General settings); nl/fr/en keys added. Lint and build pass; browser-checked (Dutch, dark, wide and 375px): phase-next and sub-event delete dialogs.
Not verified: light theme, previous-phase dialog, error display, accepting a mutation, keyboard/contrast, tests.
Next candidate, not started: reconcile parent DR-025.

### Previous focus: Settings sub-events (DR-025b)

DR-025b Settings sub-events table and dialog is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits: [brief](work-items/DR-025b-settings-sub-events.md). Native
`p-panel`, `p-tag`, localized Any/Yes/No/Edit/Delete (new `settings.any` key nl/fr/en), palette classes removed.
Lint and build pass. Browser-checked (Dutch, dark, wide and 390px; fixed Panel overflow and raw select keys). Not verified: light theme,
keyboard/contrast, live create/edit/delete. Not committed. Next: authenticated browser review of DR-025a/b.

### Previous focus: Settings phase and general (DR-025a)

DR-025a Settings phase stepper and general settings is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits: [brief](work-items/DR-025a-settings-phase-general.md).
Both sections use a native `p-panel`, native stepper labels and plain form markup; lint and build pass, dark wide/390px
browser-checked. Mobile uses a ProgressBar summary below `lg`. Not verified: light theme, keyboard/contrast, live save/phase change.
4 existing `draws-tab`/`draw-locales` spec failures are pre-existing. Next candidate, not started: DR-025b sub-events.

### Previous focus: Scheduling aggregate (DR-024b)

DR-024b Scheduling aggregate is Done with explicit approval (2026-11-11) and disclosed limits:
[brief](work-items/DR-024b-admin-scheduling.md). No application code changed. DR-024 stays open until its remaining
children are reconciled. Next candidates, not started: expose/verify slot generation and auto-scheduling (backend,
needs explicit authorization), or DR-025 tournament admin settings and phase controls.

### Previous completed focus: Scheduling confirmations (DR-024b6)

DR-024b6 Scheduling confirmations and copy is Done with explicit approval (`commit`, 2026-11-11) and disclosed limits: [brief](work-items/DR-024b6-schedule-copy.md).
Publish/delete `window.confirm()` prompts become native localized `p-confirmdialog`s and the English "TBD"/"vs" game
name is localized (nl/fr/en). 30 focused tests, lint and build pass. Browser-checked: Publish confirmation
(Dutch, dark wide, dark/light 375px). Not verified: light wide, keyboard/contrast, live publish, delete dialog (no
template caller). Next candidate, not started: expose/verify slot generation. Keep DR-024b/DR-024 open; slot generation exposure stays a separate candidate.

### Previous completed focus: Scheduling dialogs (DR-024b5)

DR-024b5 Scheduling dialogs is Done with explicit approval on 2026-11-11 and disclosed verification limits:
[dialogs brief](work-items/DR-024b5-schedule-dialogs.md).
Generate and Auto-schedule dialogs are presentational components with native forms and localized nl/fr/en copy.
The Generate dialog gains a venue select so courts can be chosen when none are linked to the tournament.
27 focused tests, lint and build pass; Generate dialog browser-checked (Dutch/dark/wide).
Not verified: Auto-schedule dialog in a browser, light/narrow, keyboard/contrast, live mutations (`generateTimeSlots`
is not exposed by the API). Next candidate, not started: expose/verify slot generation, then DR-024b6 remaining English
copy (`confirm()` texts). Keep DR-024b/DR-024 open.

### Previous completed focus: Scheduling grid and game panel

DR-024b4 Scheduling grid/game panel is Done with explicit approval and disclosed verification limits: [grid brief](work-items/DR-024b4-schedule-grid.md).
Native table/Card/Panel/Tag with presentational `app-schedule-slot` and `app-schedule-game-card`; smart tab keeps
drag-and-drop and mutations. Palette colors removed; eight locale keys added. 20 focused tests, lint and build pass.
Browser-verified with a client-only fixture (dark wide, light 390px). Not verified: drag/drop, keyboard/contrast, new component tests. Not committed.
The user approves completion and commit on 2026-11-11. Unperformed checks stay unchecked: drag-and-drop,
block/unblock/remove clicks, keyboard/contrast, new slot/game-card component tests, 24-court and light-wide checks.
Next candidate, not started: DR-024b5 Generate/Auto-schedule dialogs and remaining English copy. Keep DR-024b/DR-024 open.

### Previous completed focus: Scheduling controls

DR-024b3 Scheduling filters/actions is Done with explicit approval and disclosed verification limits:
[controls brief](work-items/DR-024b3-schedule-controls.md).
Confirmed normally mounted authorized Scheduling consumer on 2026-11-10,
Dutch/dark/1355x1249, visible document and genuine empty data.
Scope only date filter/actions, consumed locale copy and focused tests.
Preserve handlers, count/updating gates, read states and panel visibility.
Exclude approved summary, grid, dialogs, operations, backend/schema and shared/global styling.
Native Toolbar, localized names/expansion, associated date label and named date templates are implemented.
All 20 focused tests pass fresh; tournament lint/build pass 12 tasks with ten cache replays.
Four Dutch/light-dark/390-1440px cases pass control/document containment.
Enabled text/icon contrast passes: minimum 4.87:1 light and 5.47:1 dark.
Tab/focus-visible, Enter panel toggle and pointer date selection/current-date refresh/Delete clear are checked.
Complete keyboard-only date selection remains unverified after one fixture timeout.
Static tokens fall 21 to 14 in controls, 521 to 514 overall; no new styling layer or wrapper.
DR-054 records inherited option narrowing/read-remount focus loss; DR-037 retains native feedback localization.
Original Dutch/dark/1355x1249/Scheduling, All Dates, games panel open and genuine zero reads are restored.
Keep full-suite/app/backend build, locale browser matrix, exhaustive accessibility/live operations
and SSR/hydration unclaimed. No operational browser writes.
The user selects "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-10.
Approval covers only these controls/tests/handoff, not unperformed checks or whole-tab acceptance.
Post-approval workspace lint passes all 34 projects with existing warnings and zero errors;
29 tasks replay cache and five execute. No fresh full-workspace lint execution is claimed.
Commit only this approved slice without pushing.
Exact next action in a fresh invocation: scope DR-024b5 dialogs on its real mounted consumer.
Do not begin another implementation slice here.
Keep DR-024b and DR-024 open.

### Previous completed focus: Scheduling summary

DR-024b2 Scheduling summary is Done with explicit approval and disclosed verification limits:
[summary brief](work-items/DR-024b2-schedule-summary.md).
Confirmed normally mounted authorized Scheduling consumer on 2026-11-09, Dutch/dark/1355x1249,
visible document and genuine empty data. Six decorative tiles are replaced with a native Panel,
semantic counts and localized labels/descriptions. Service/date/read-state behavior is preserved.
Exclude filters, grid, dialogs, operations, backend/schema and shared/global styling.
All 15 focused tests pass fresh; tournament lint/build pass 12 tasks with six cache replays.
Four Dutch/light-dark/390-1440px browser cases pass with no summary/document overflow.
Summary text contrast passes: minimum 4.87:1 light, 6.65:1 dark; semantic region/terms add no tab stops.
Static summary tokens fall 240 to 22; whole template 739 to 521. No new styling layer or wrapper.
API translation declarations regenerate only the six new string keys; retain them in this scope.
Original Dutch/dark/1355x1249/Scheduling is restored; no fixture or operational write.
Keep full-suite/app/backend build, populated/read-state browser, exhaustive accessibility,
three-locale browser and SSR/hydration checks unclaimed; test-backed states are identified in the brief.
The user selects "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this summary, tests and repository handoff, not unperformed checks or whole-tab acceptance.
Post-approval workspace lint passes all 34 projects with existing warnings and zero errors;
21 tasks replay cache and 13 execute. No fresh full-workspace lint execution is claimed.
Commit only this approved slice/handoff without pushing.
Exact next action in a fresh invocation: scope DR-024b3 filters/actions on its real mounted consumer.
Keep DR-024b and DR-024 open; no other implementation slice in this invocation.

### Previous completed focus: Scheduling read/error prerequisite

DR-024b1 Scheduling read/error prerequisite is Done with explicit approval and disclosed limits:
[read/error prerequisite](work-items/DR-024b1-schedule-read.md).
The user explicitly approved the independent read-API/error-handling repair after the initial
[access/schema blocker check](work-items/DR-024b-admin-scheduling.md).
Only consumed reads and relation fields are registered; dormant operational mutations remain unexposed.
Courts use active event/venue memberships; player reads use `gamePlayer`, not the scalar `player`.
Resource failures/malformed payloads are explicit and retryable; loading/error hide empty summaries and actions.
All 20 focused tests pass. Scoped lint/build pass all 19 tasks (17 cache replays);
API development build passes all 16 tasks by cache replay.
The exact source read returns HTTP 200 against port 5000 with and without a date; genuine counts are 0/0/0.
Static class/styleClass tokens fall 742 to 739 and one inline loading style is removed; no new styling layer.
The supplied tournament is subsequently observed in `DRAWS_MADE`, without an assistant phase/data mutation.
Its authorized Scheduling route now mounts normally; the earlier phase gate is no longer the blocker.
The initial stale frontend blocker is resolved after the user restarts the frontend.
The actual mounted browser query now contains `tournamentScheduleCourts` and `gamePlayer`, not `location`,
and returns HTTP 200 with genuine empty data at Dutch/dark/1355x1249.
Client-only delayed-read fixture confirms native busy/progress DOM, no controls/selectors and no document
overflow at dark/1440px. HTTP 400 fixture reaches explicit native Message plus Refresh rather than empty success.
Further fixture checks time out while the shared browser reports hidden and Message remains in entry animation.
No four-case theme/width, screenshot, keyboard/contrast, malformed/populated or complete retry browser pass is claimed.
The unauthenticated helper tab cannot establish authorized behavior and is no longer available at cleanup.
All browser routes/fixtures are removed; Dutch/dark/1355x1249/Scheduling and genuine 0/0/0 reads are restored.
The user selects "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only DR-024b1 repair/tests and its repository handoff, not unperformed checks or whole-tab acceptance.
Post-approval workspace lint passes all 34 projects with existing warnings and zero errors;
30 tasks replay cache and four execute. No fresh full-workspace lint execution is claimed.
Keep the remaining browser/full-suite/live-data/accessibility/SSR criteria unchecked and DR-024b/DR-024 open.
Commit only this approved scope without pushing; do not begin presentation or restart approved Draws children.
Exact next action in a fresh invocation: scope DR-024b2 Scheduling summary and its mounted missing count labels.
Read its real consumer and create its brief before starting; do not begin it in this invocation.
Dummy-data permission is recorded but unused; no assistant operational writes or push are made.

### Previous completed focus: draw-management aggregate

DR-024a draw-management aggregate reconciliation is Done with explicit approval:
[draw management](work-items/DR-024a-admin-draws.md).
All four required children are approved Done; their committed source, focused checks and browser evidence
are reconciled without application changes or restarting completed children.
Confirmed consumer on 2026-11-09: authorized tournament admin Draws tab, Dutch/dark, HE 1,
genuine empty counts 0/0/0/0, four descriptions, no dialog and no document overflow at 1355x1249.
All 127 focused tests and all 16 scoped lint/build tasks pass by Nx cache replay, not fresh execution.
Normal theme-toggle click times out after 3000ms while the shared browser reports hidden.
No fresh screenshot/theme/width/keyboard/overlay or refresh-network pass is claimed.
Keep smart tab/service boundaries; no repeated live domain consumer justifies extraction.
Exclude scheduling, other tabs, backend/schema, global/shared styling and operational browser writes.
Retain DR-033/DR-034 contrast failures, DR-052/DR-053 follow-ups and all unperformed full-suite/app-build,
populated real operation/permission, exhaustive accessibility and SSR/hydration checks.
Only three handoff documents change; no new styling layer, wrapper or exception.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this three-document aggregate handoff; failed/unperformed checks remain unchecked.
Commit only this approved scope without pushing; keep DR-024 open.
Exact next action in a fresh invocation is DR-024b: confirm a currently permitted mounted Scheduling consumer
and its recorded read-schema/HTTP 400 prerequisite before scoping. Current snapshot has Scheduling disabled;
do not enable gated tabs or mutate phase/permissions for verification.
Do not start DR-024b or another implementation slice in this invocation.

### Previous completed focus: draw dialogs and locales aggregate

DR-024a4 aggregate reconciliation is Done with explicit approval:
[draw dialogs and locales](work-items/DR-024a4-draw-dialogs-locales.md).
Three approved children are committed as `6ec04b39`, `91ca230c` and `ecbfe7fd`.
Combined source, focused tests and child evidence are reconciled on 2026-11-09; no application edits are needed.
All 127 focused tests and all 16 scoped lint/build tasks pass by Nx cache replay, not fresh execution.
Actual authorized Draws DOM confirms Dutch/dark/HE 8-9 with genuine counts 2/0/2/0 and four descriptions.
Fresh click/screenshot actionability checks time out while the shared page remains hidden, including after
desktop resize and bringToFront. No new visual/theme/width/keyboard or refresh-network pass is claimed.
Original 1355x1249/Dutch/dark/HE 8-9/Draws are restored; no dialog, selection, fixture or operational write.
Keep child three-locale/theme/width/overlay/feedback evidence attributed to its original verification.
Retain DR-033/DR-034 contrast failures, cached build warnings and unperformed full-suite/app-build,
live-operation/permission, exhaustive accessibility and SSR/hydration checks.
Only four handoff documents change; no new component, wrapper, styling layer or exception.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this four-document aggregate handoff; failed/unperformed checks remain unchecked.
Commit only this approved handoff without pushing.
Exact next action in a fresh invocation: reconcile DR-024a draw-management aggregate across its required
children, retaining all accepted limits. Do not begin it here. Keep DR-024a and DR-024 open.

### Previous completed focus: mounted draw locales

DR-024a4c is Done with explicit approval: [mounted draw locales](work-items/DR-024a4c-draw-locales.md).
Actual authorized Draws tab reconfirmed on 2026-11-09 with HE 8-9 and two genuine unassigned entries.
Summary descriptions, consumed French terminology, identity/type labels, native confirmations and
five mounted local operation fallbacks are implemented. Payloads, selection, server diagnostics and layout remain.
Exclude unused copy/methods, other tabs, backend/schema, shared/global styling and browser operational writes.
All 127 focused tests and scoped lint/build pass; 33 new asset-backed cases cover all three locales.
Twelve locale/theme/390/1440px populated cases, 36 settled overlays, nine canceled native confirmations
and 60 client-only feedback fixtures pass. No operational browser writes are performed.
Static class/styleClass tokens remain 124; no new component wrapper, styling layer or exception.
Retain DR-033/DR-034 contrast failures and unperformed full-suite/app-build, live-operation/permission,
exhaustive accessibility and SSR/hydration checks. Adjacent French labels and draw reliability are DR-052/DR-053.
Original Dutch/dark/1355x1249/HE 8-9/Draws and genuine two-unassigned-entry data are restored; no fixtures remain.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this child's implementation/tests/scoped copy/generated keys and repository handoff.
Failed/unperformed checks remain unchecked; approval is not evidence that they passed.
Post-approval workspace lint passes all 34 projects with existing warnings and zero errors;
22 tasks replay cache and twelve execute. No fresh full-workspace lint execution is claimed.
Commit only this approved scope without pushing.
Exact next action in a fresh invocation: reconcile DR-024a4 aggregate evidence across its three approved children.
Do not begin aggregate reconciliation or another implementation slice here.
Keep DR-024a4, DR-024a and DR-024 open; no sibling implementation in this invocation.

### Previous completed focus: creation dialog

DR-024a4b is Done with explicit approval: [creation dialog](work-items/DR-024a4b-creation-dialog.md).
Actual authorized Draws tab and both mounted Create Draw actions confirmed on 2026-11-09.
User explicitly selected removal of ignored gender/level controls; preserve selected sub-event/API.
Native responsive name/type/optional-size form, scoped translations, labels/focus and operation states are implemented.
Exclude backend/schema, other tabs, shared/global styling and operational browser writes.
The pre-existing enrollment template edit was committed externally; this slice did not touch or stage it.
All 94 focused tests pass freshly; scoped tournament/translation lint/build pass (final 16-task cache replay).
Four light/dark 390/1440px layouts and type/size overlays fit; selection, clear, keyboard and return focus pass.
Four browser-only pending/error signal fixtures fit and guard dismissal without operational submissions.
Static class/styleClass tokens fall 168 to 124 overall and 61 to 17 in creation; no new styling or wrapper.
Retain DR-033 light Create contrast 3.65:1 and DR-034 error Message 4.44/4.40:1 failures.
Full suite, app build, live operations/permissions, populated real reads, alternate browser locales,
exhaustive accessibility and SSR/hydration remain unverified.
API root readiness probe expected 200 but the restarted API returns 404; port 5000 listens and real Draws mounts.
Final automated refresh/network-observation attempts time out; do not claim final GraphQL status/focus verification.
Original Dutch/dark/1355x1249/HE 1 and genuine empty records are restored; no dialog or synthetic records remain.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this child implementation/tests/scoped copy and handoff; failed/unperformed checks remain.
Post-approval workspace lint passes all 34 projects with existing warnings and zero errors;
22 tasks replay cache and twelve execute. No fresh full-workspace lint execution is claimed.
Commit only this approved scope without pushing.
Exact next action in a fresh invocation: scope DR-024a4c remaining mounted draw locale completeness.
Do not start it here.
Keep DR-024a4, DR-024a and DR-024 open.

### Previous completed focus: seeding dialog

DR-024a4a is Done with explicit approval: [seeding dialog](work-items/DR-024a4a-seeding-dialog.md).
Split DR-024a4 into seeding, creation and remaining mounted locale children.
Actual authorized Draws tab and visible auto-seed action confirmed on 2026-11-09;
use only one-use safe browser read fixtures for its currently empty real data.
Scope responsive native seeding dialog, translated options, accessible labels/focus and operation states.
Preserve ranking/random/manual payloads and the smart tab/service; no one-off wrapper.
Exclude creation, other tabs, backend/schema behavior, shared/global styling and browser operational writes.
Native responsive Dialog/form/Select/actions, translated options and modal error/pending feedback are implemented.
Ranking/random/manual payloads, defaults/reset, cancellation, failure/retry and success refetch pass mock tests.
74 focused tests and scoped tournament/translation lint/build pass; final lint/build replays 14 of 16 tasks.
Four light/dark 390/1440px layouts and fresh option overlays fit; selection and return focus pass.
Four browser-only pending/error signal fixtures fit and block dismissal/selection; no operational handlers submitted.
Native Dialog registers Escape once without rechecking pending inputs. A visibility-guarded document handler
handles this body-ported dialog; overlay Escape, idle dismissal and pending blocking are verified.
Static class/styleClass tokens fall 171 to 168 overall, 16 to 13 in seeding; no new styling or wrapper.
Retain DR-033 light Apply contrast 3.65:1 default (2.79:1 sampled hover) and DR-034 error Message 4.44/4.40:1.
Full suite, populated real reads, live-operation/permission variants, alternative browser locales,
exhaustive accessibility and SSR/hydration remain unverified.
Final real TournamentAdmin/SubEventDrawsData return 200 without GraphQL errors; refresh retains focus.
Original Dutch/dark/1355x1249/HE 1/Draws and genuine empty records are restored; one-use fixtures expire.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this child implementation/tests/scoped copy and handoff; failed/unperformed checks remain.
Post-approval workspace lint passes all 34 projects with existing warnings and zero errors;
29 tasks replay cache and five execute. No fresh full-workspace lint execution is claimed.
Commit only this approved scope without pushing.
Exact next action in a fresh invocation: scope DR-024a4b creation and explicitly resolve its recorded
non-submitted gender/level controls before implementation. Do not start it here.
Keep DR-024a4, DR-024a and DR-024 open; do not start siblings in this invocation.

### Previous completed focus: draw presentation aggregate

DR-024a3 aggregate reconciliation is Done with explicit approval:
[draw filters, assignment and lists](work-items/DR-024a3-draw-presentation.md).
All three required presentation children are approved Done and committed; do not restart their implementation.
Combined source, child evidence and the actual authorized Draws consumer are reconciled on 2026-11-09.
Sixty focused tests and all twelve scoped lint/build tasks pass by Nx cache replay, not fresh execution.
Four genuine-empty light/dark 390/1440px layouts fit; selector keyboard order and HTTP 200 refresh/focus pass.
Prior populated/assignment/no-selection fixture evidence remains attributed to the children, not rerun here.
Retain the existing smart tab/service boundary; no repeated live consumer justifies a one-off dumb wrapper.
Exclude dialogs/locales under DR-024a4, summary, scheduling, backend/schema and shared/global styling.
Retain DR-033/DR-034 contrast failures and unperformed full-suite, populated-real-read,
live-operation/permission, exhaustive accessibility/locale and SSR checks.
Only aggregate/parent handoff documents change; no application implementation, operations or new exceptions.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this four-document aggregate handoff; failed/unperformed checks remain unchecked.
Commit only the approved handoff without pushing.
Exact next action in a fresh invocation: scope one DR-024a4 dialog/locale child from its mounted consumer.
Do not begin DR-024a4 or close DR-024a/DR-024 in this invocation.

### Previous completed focus: draw lists and actions

DR-024a3c is Done with explicit approval: [draw lists and actions](work-items/DR-024a3c-draw-lists.md).
Actual authorized Draws consumer reconfirmed on 2026-11-09 at the imported tournament administration route.
Scope native draw Panels/Tables, identity/type/capacity, seeds/names, actions and empty/no-selection feedback.
Native named Panels, scrolling Tables, contextual translated actions and empty/no-selection feedback are implemented.
Completed only surfaced draw-list locale gaps; preserve the smart tab/service without a one-off wrapper.
Exclude summary, filters, assignment, dialogs, scheduling, backend/schema and shared/global styling.
Sixty focused tests and scoped Nx lint/build pass; final build/lint run replays ten of twelve tasks.
Static class/styleClass tokens fall 272 to 171; no extraction, new styling or exception.
Backend reload initially blocked after-browser checks; user restored it on 2026-11-09.
HTTP now responds and the authorized actual Draws route mounts again with genuine-empty HE 1 data.
Four genuine-empty, four synthetic-populated/empty-draw and four synthetic-no-selection theme/390/1440px cases fit.
Native compact Table and unbroken headings correct an observed narrow-header readability issue.
Long names, native scrolling, action names, keyboard order and settled 1px focus outlines pass.
Sampled normal list text passes in both themes; native no-selection info Message fails dark at 4.32:1 under DR-034.
Full suite, populated real reads, live operations/permissions, exhaustive accessibility and SSR remain unverified.
Real TournamentAdmin/SubEventDrawsData return 200; refresh retains focus. No operational browser writes.
Original Dutch/dark/1355x1249/HE 1/Draws preferences and genuine empty records are restored; one-use fixtures expire.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this implementation, focused tests, scoped locales/generated type and repository handoff.
DR-034 failure and unperformed checks remain unchecked; approval is not evidence that they passed.
Post-approval workspace lint passes all 34 projects with existing warnings; 21 replay cache and 13 execute.
Commit only this approved scope; do not push.
Exact next action in a fresh invocation: reconcile DR-024a3 aggregate evidence/review from its three approved children,
then scope the next DR-024a4 dialog/locale child from its mounted consumer. Do not start that work here.
Keep DR-024a3, DR-024a and DR-024 open.

### Previous completed focus: unassigned entries

DR-024a3b is Done with explicit approval:
[unassigned entry selection and assignment](work-items/DR-024a3b-unassigned-entries.md).
Actual authorized Draws consumer confirmed on 2026-11-09 at the imported tournament administration route.
Scope only the unassigned Panel, entry/bulk selection, target selector, assignment and related empty messages.
Native named Panel/Table, bulk controls, counted Assign action and bound fluid target selector are implemented.
Retain the smart tab/service without a one-off wrapper; native selection replaces custom toggle markup/logic.
Exclude draw lists, dialogs, scheduling, backend/translations and shared/global styling.
Forty-five focused tests and scoped lint/build pass; ten prerequisite builds replay cache.
Four real-empty and four synthetic-populated theme/390/1440px cases pass without document/control overflow.
Native target overlays, checkbox/row keyboard toggles, bulk selection and Escape/selector focus pass with safe data.
Real DE 1/HE 1 reads and refresh return HTTP 200; refresh retains focus. No operational browser actions are clicked.
Template static class/styleClass tokens fall 357 to 272; no extraction, new style or exception.
Light Assign normal text fails 3.65:1 under existing DR-033; measured remaining normal text passes.
Full suite, populated real reads, live operations/permissions, exhaustive accessibility and SSR remain unverified.
Original dark/Dutch/1355x1249/HE 1/Draws preferences and genuine empty records are restored; one-use fixtures expire.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this implementation, focused tests and repository handoff; failed/unperformed checks remain.
Post-approval workspace lint passes all 34 projects from Nx cache with existing warnings and zero errors.
No fresh workspace lint execution is claimed.
Commit only this approved slice/handoff; do not push.
Exact next action in a fresh invocation: scope DR-024a3c draw lists/actions/empty-state presentation
from its mounted consumer before implementation.
Keep DR-024a3, DR-024a and DR-024 open; do not begin siblings in this invocation.

### Previous completed focus: draw filters and actions

DR-024a3a is Done with explicit approval: [draw filters and actions](work-items/DR-024a3a-draw-filters.md).
Actual authorized visible Draws consumer confirmed on 2026-11-09 at the imported tournament administration route.
Split DR-024a3 into filter/actions, unassigned assignment, and draw-list/empty-state children.
Only the top-level sub-event selector and generate/create/refresh group are selected.
Native filter Panel and fluid Select match enrollment/check-in; retain smart tab/service, no one-off wrapper.
Selection, read lifecycle, operational handlers and translated labels are preserved.
Exclude summary, assignment/list/empty panels, dialogs, scheduling, backend, translations and shared/global styling.
Thirty-one focused tests and scoped lint/build pass; ten prerequisite builds replay cache.
Four genuine-empty theme/390/1440px layouts and selector overlays pass without document/control overflow.
Keyboard selector/action order, DE 1 selection/restoration and HTTP 200 refresh with stable focus pass.
No browser operational writes; original dark/Dutch/1355x1249/HE 1/Draws preferences are restored.
Template static class/styleClass tokens fall 363 to 357. No extraction, new style or exception.
Normal label/selector/secondary text contrast passes; light primary Create fails 3.65:1 under existing DR-033.
Full suite, populated live reads, operational/permission checks, exhaustive accessibility and SSR remain unverified.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this filter/actions slice, focused tests and repository handoff; failed/unperformed checks remain.
Post-approval workspace lint passes all 34 projects from Nx cache with existing warnings and zero errors.
No fresh workspace lint execution is claimed.
Commit only this approved implementation/tests/handoff; no push.
Exact next action in a fresh invocation: scope DR-024a3b unassigned selection/assignment from its mounted consumer.
DR-024a3, DR-024a and DR-024 remain open. Do not start siblings in this invocation.

### Previous completed focus: draw summary

DR-024a2 is Done with explicit approval: [draw summary presentation](work-items/DR-024a2-draw-summary.md).
Actual authorized visible Draws consumer confirmed on 2026-11-09 at the imported tournament admin route.
Four decorative counters become a native Panel and typed semantic definition-list loop, matching Check-in.
Stats/read behavior and translations are preserved; filters/lists/dialogs, scheduling and global theme are unchanged.
Twenty-two focused tests and scoped lint/build pass; ten build prerequisites replay cache.
Four genuine-empty theme/390/1440px cases pass without document overflow; label contrast is 6.65/4.87 dark/light.
Keyboard selector overlay/Escape and HTTP 200 refresh with stable focus pass; no browser operational writes.
Template class/styleClass tokens fall 512 to 363. Existing smart tab/service boundary is sufficient; no extraction.
Dutch/French blank descriptions and existing French terminology remain for DR-024a4 locale completeness.
Full tournament suite, populated live reads/browser states, exhaustive accessibility and SSR/hydration remain unverified.
Original dark theme, Dutch locale, 1355x1249 viewport, HE 1 selection and Draws route are restored.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers this summary implementation, focused tests and repository handoff only; unchecked limits remain.
Post-approval workspace lint passes all 34 projects from Nx cache; no fresh workspace lint execution is claimed.
DR-024a and DR-024 remain open. Commit only this approved slice/handoff; do not push.
Exact next action in a fresh invocation: split DR-024a3 filters/assignment/draw-list into bounded children,
confirm their actual mounted consumers and select only one. Do not start that child in this invocation.

### Previous completed focus: draw read prerequisite

DR-024a1 is Done with explicit approval: [draw selection and read prerequisite](work-items/DR-024a1-draw-read.md).
Mounted authorized Draws consumer confirmed on 2026-11-09 at the imported completed tournament admin route.
Repaired the nonreactive selector, input replacement and stale assignment reset; real reads now return HTTP 200.
Failed/incomplete reads surface native errors instead of false empty success; loading hides metrics/empty panels.
Native named loading, correctly named selector/refresh and stable asynchronous refresh focus are implemented.
Seventeen focused tests and uncached scoped lint/build pass; ten build prerequisites replay cache.
Four real-empty theme/390/1440px cases and native overlays pass; eight failed/incomplete-read cases pass.
Keyboard DE 1 selection and refresh return HTTP 200; no operational browser writes.
Delayed browser-interception probes time out; only the observed dark/wide loading state is claimed.
Unit tests verify asynchronous recovery and late-response safety; no full delayed-browser matrix is claimed.
Existing generic loading/error/refresh dictionaries pass in all three locales without translation/backend changes.
Static class/styleClass tokens fall 519 to 512; existing decorative/palette markup remains for later children.
Exhaustive accessibility/contrast, full tournament suite, populated real reads, live operations and SSR remain unverified.
Exclude draw styling, dialogs, scheduling, backend/schema changes, shared components and global theme.
Existing smart tab/service split is retained; no genuinely repeated consumer warrants a dumb-component extraction yet.
Original dark theme, Dutch locale, viewport and Check-in route are restored; query interception is removed.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this prerequisite, focused tests and repository handoff; unchecked limits remain unchecked.
Post-approval `npx nx run-many --target=lint` passes all 34 projects from cache; no fresh lint execution is claimed.
DR-024a and DR-024 remain open. Commit only this approved slice/handoff; do not push.
Exact next action in a fresh invocation: scope DR-024a2 draw-summary presentation on its actual visible consumer.
Do not restart the approved prerequisite or start another child in this invocation.

### Previous completed focus: administration aggregate acceptance

DR-023 aggregate acceptance is Done with explicit approval:
[administration parent](work-items/DR-023-admin-acceptance.md).
Reconciled approved DR-023a/b/c against committed source (`1a4c2365`, `228e99d3`, `8f262e15`).
Fresh authorized enrollment/check-in consumers are confirmed on 2026-11-09; real phase is COMPLETED.
Scope: documentation and safe aggregate verification only; no new application styling or operational writes.
Twenty-four actual empty locale/theme/390/1440px cases and native status overlays pass.
Both real refreshes return HTTP 200; keyboard tab/status/search and stable refresh focus pass.
Four unsubmitted manual Dialog theme/width cases pass, including disabled invalid submit and Escape/trigger focus.
Scoped tournament tests (18 suites / 288 tests) and lint/build plus ten prerequisites pass from Nx cache.
No fresh test execution or compilation is claimed. Recorded uncached execution remains in DR-023c.
Original browser preferences, route, filters, genuine empty records and closed Dialog are restored; zero mutations.
Existing smart page/tab/service split and typed loops are sufficient; no new extraction or styling exception.
Known DR-032/DR-034/DR-044 contrast failures, exhaustive accessibility, live operations/API and SSR/hydration remain.
DR-051 reliability and DR-024 scheduling-query discovery remain separate.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this parent/backlog handoff; accepted failed/unperformed criteria remain unchecked.
Post-approval workspace lint passes all 34 projects from Nx cache with existing warnings and zero errors.
Commit only this approved handoff; no push.
Exact next action in a fresh invocation: scope one DR-024 child, draw management first,
confirming its actual visible consumer and read prerequisites before implementation.
Do not restart completed children or start DR-024 in this invocation.

### Previous completed focus: check-in aggregate acceptance

DR-023c aggregate acceptance is Done with explicit approval:
[check-in parent](work-items/DR-023c-admin-checkin.md).
Reconciled four approved children and commits (`67c3af15`, `0cdbbdd9`, `a159b804`, `a23f9d89`) against current source.
Fresh authorized consumer confirmed on 2026-11-09 at the recorded administration route.
Scope: aggregate verification and repository handoff only; no new application styling or operational writes.
Final tournament suite passes 18 suites / 288 tests without cache replay.
Scoped frontend lint/build and ten dependency tasks pass from cache; no fresh compilation is claimed.
Twelve settled real-empty locale/theme/390/1440px cases and native status overlays pass.
Keyboard Pending/search, locale preservation with zero extra queries, HTTP 200 refresh and stable focus pass.
Three actual HTTP 200 dictionaries contain all six diagnostics. Child populated/error/paging evidence is retained.
Original preferences, All status, empty search and genuine empty records restored; zero browser mutations.
No new component extraction: existing smart tab/service and typed loops remain sufficient.
Remaining limits: failed DR-034 contrast, exhaustive accessibility, dedicated SSR/hydration and live operations/API.
DR-024 scheduling and DR-051 operational reliability remain separate.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers only this parent/backlog reconciliation; failed/unperformed criteria remain unchecked.
All four children and DR-023c are Done; DR-023 stays open for its own aggregate reconciliation.
Commit only this approved parent/backlog handoff; no push.
Exact next action in a fresh invocation: reconcile DR-023 across approved a/b/c without restarting children.
Do not begin that reconciliation or DR-024 in this invocation.

### Previous completed focus: check-in locale completeness

DR-023c4 is Done with explicit approval: [check-in locale completeness](work-items/DR-023c4-checkin-locales.md).
Fresh authorized visible Check-in consumer confirmed on 2026-11-09 at the recorded administration route.
Six local diagnostics now use the active locale; mounted French status/action/sub-event wording is clarified.
Existing layout, enum/query/mutation contracts, permissions and server/network Error diagnostics are preserved.
Focused 33 tests, scoped lint/build and API development build pass; six generated keys are formatted.
API recovered after rebuild; all three actual HTTP 200 dictionaries contain the scoped copy.
Twelve populated and twelve incomplete-read locale/theme/390/1440px cases pass; native overlays fit.
Sixty synthetic local-update-feedback layout cases pass; mocked tests cover all five operation failures/recovery.
Keyboard selection persists across locale changes with zero extra queries; real empty data/preferences restored.
Template utility tokens remain 72 to 72; no styling, dependencies, other tabs or browser mutations changed.
Limits: full tournament suite, exhaustive accessibility/contrast, dedicated SSR/hydration and live operations.
DR-034 native error contrast, DR-024 scheduling and DR-051 operational reliability remain separate.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-09.
Approval covers this child's implementation, assets/generated keys, tests and repository handoff only.
Accepted failed/unperformed criteria remain unchecked; approval is not evidence that they passed.
Post-approval workspace lint passes all 34 projects with existing warnings.
Approved commit scope is this slice/handoff only; no push. DR-023c and DR-023 remain open.
Exact next action in a fresh invocation: reconcile DR-023c aggregate acceptance across its four approved children.
Do not begin that aggregate slice in this invocation.

### Previous completed focus: check-in table and actions

DR-023c3 is Done with explicit approval: [check-in table and actions](work-items/DR-023c3-checkin-table.md).
Fresh authorized visible Check-in consumer confirmed on 2026-11-08 at the recorded administration route.
Refresh native table/feedback and named selection/action presentation; preserve summary, filters and mutation contracts.
Exclude other tabs, global/shared styling, dependencies and browser operational writes.
DR-023c2 is already committed as `0cdbbdd9`; its pending-commit wording below is historical and superseded.
Native table/feedback/action presentation is implemented; utility tokens fall 133 to 31 with no new styling.
Focused 26 tests and scoped lint/build/API development build pass; final test/lint rerun has no lint findings.
User restarted API; port 5000 and all three actual dictionaries now pass, with the bounded generated key.
Populated narrow-screen verification found native Panel grid overflow; reused the approved enrollment section pattern.
Final 12 locale/theme/width cases, 25/50-row paging, keyboard selection and four recovery cases pass.
Sampled heading/member/status text contrast passes; no browser mutations and real data/preferences are restored.
Limits: full tournament suite, exhaustive accessibility/contrast, dedicated SSR/hydration and live operations.
DR-034 contrast, DR-024 scheduling and DR-051 operational reliability remain separate.
User selected "Approve completion and commit with disclosed limits" and "Nothing else".
Approval covers this child, bounded locale labels/generated key, tests and handoff; limits remain unchecked.
All 34 post-approval workspace lint targets pass with existing warnings.
Approved commit scope is this slice/handoff only; no push.
Exact next action in a fresh invocation: scope DR-023c4 remaining mounted check-in locale completeness.
Do not start it here; DR-023c and DR-023 remain open.
DR-023c and DR-023 remain open; do not start another child in this invocation.

### Previous completed focus: check-in filters

DR-023c2 is Done with explicit approval: [check-in filters/search](work-items/DR-023c2-checkin-filters.md).
Fresh authorized mounted Check-in consumer confirmed on 2026-11-08.
Native responsive filters, reactive status/local search and refresh consolidation are implemented.
Preserve initialization and selection; exclude table/operational redesign, other tabs and shared styling.
Focused 13 tests, scoped lint/build and API development build pass; utility tokens fall 36 to 15.
User restarted API; three actual HTTP 200 dictionaries now contain the initialization labels.
Final 12 settled locale/theme/390/1440px checks and four fresh status overlays fit.
Safe local-search/status/locale/loading/error/recovery checks pass; stable focus and zero mutations.
Sampled heading/labels and initialization contrast pass; exhaustive accessibility and SSR/hydration remain unverified.
Full tournament suite/live operations are not run; DR-034 native error contrast and DR-024 stay separate.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-08.
Approval covers this child, two initialization locale values, tests and handoff; limits remain unchecked.
All 34 post-approval workspace lint targets pass with existing warnings.
Commit this approved slice only; no push. DR-023c and DR-023 remain open.
Exact next action in a fresh invocation: scope DR-023c3 table/operational presentation with safeguards.
Do not start another child in this invocation.

### Previous completed focus: check-in summary

DR-023c1 check-in summary is Done with explicit approval: [summary brief](work-items/DR-023c1-checkin-summary.md).
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-08.
Approval covers this summary, its bounded API prerequisite, tests, summary locale assets and repository handoff.
Accepted failed/unperformed criteria remain unchecked; approval is not a claim that those checks passed.
Fresh authorized browser confirms the visible consumer at
`/tournament/759e0526-8440-4108-bba3-55a7d8b94e72/admin?tab=checkin`.
Native Panel/typed metric loop replaces five decorative tiles; scoped utility tokens fall 179 to 27.
Named loading/error feedback and a stable native refresh action preserve keyboard focus.
Resolver registration, initialization list output and typed filtering are corrected; query errors are explicit.
Summary descriptions are complete in three locales; remaining tab copy is excluded.
User restarted API; actual list/statistics now return HTTP 200 and genuine zeros.
Runtime introspection verifies `[TournamentCheckIn!]!` initialization output without executing the mutation.
Final 12 locale/theme/390/1440px cases fit; four safe loading/nonzero/error/recovery cases pass with zero mutations.
Sampled summary text contrast passes: labels/descriptions 4.87/6.65:1, title/values 19.87/16.00:1.
Native error Message contrast still fails at 4.44/4.40:1; preserve DR-034 rather than adding page styling.
Focused summary 9 / resolver 6 tests pass; final tournament suite passes 18 suites / 264 tests.
Affected Nx lint/build and API development build pass; final frontend lint/build rerun passes.
Limits: exhaustive accessibility/contrast, dedicated SSR/hydration, live writes and complete operational API validation.
Post-approval all 34 workspace lint targets pass with existing warnings.
Exact next action in a fresh invocation: scope DR-023c2 filters/search on the confirmed visible consumer,
including refresh consolidation and existing nonreactive controls. Do not begin it in this invocation.
DR-023c and DR-023 remain open. Other children are unstarted; no dependencies, operational mutations or push.

### Previous completed focus: enrollment aggregate acceptance

DR-023b aggregate acceptance is Done with explicit approval: [reconciled parent](work-items/DR-023b-admin-enrollments.md).
All five approved children are committed; DR-023b5 is `57c1fc65`, not a pending commit.
Current source matches the approved native Panels/filters/Table/Dialog and three-locale copy.
The parent's evidence matrix distinguishes child passes from remaining aggregate acceptance.
Corrected DR-023b4's stale review checkbox and verified DR-023b3's outstanding 25/50-row paging.
No application, shared styling, dependencies or operational data change in this documentation-only slice.
Initial browser was unauthenticated; user subsequently logged in and resolved that verification blocker.
Fresh actual enrollment tab and Add/Cancel dialog fit in light/dark at 390/1440px; return focus passes.
Safe 56-row read-only fixtures verify 25/50-row keyboard selection/paging in all four cases, zero mutations.
Final full tournament Nx tests pass: 17 suites / 255 tests. Interceptors removed; real empty data restored.
Remaining limits: screen-reader/exhaustive accessibility/contrast, live nonzero operational workflows
and dedicated SSR/hydration verification.
DR-034 native error contrast remains failed at 4.44/4.40:1; shared bracket failures and DR-050 remain separate.
Only the outstanding full-suite check was rerun; existing child lint/build evidence remains historical.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-08.
Approval covers this aggregate documentation handoff only; the remaining criteria stay unchecked.
Exact next action: scope one DR-023c child on the freshly confirmed visible Check-in tab at the same admin route.
Check-in has a real authorized consumer; its initial mixed-locale zero summary is recorded, not redesigned.
DR-023c stays Backlog pending scope/brief; DR-023 remains open. Do not start another implementation slice or push.

### Previous completed focus: enrollment locale completeness

DR-023b5 is Done with explicit user approval: [enrollment locale completeness](work-items/DR-023b5-enrollment-locales.md).
Fresh authorized non-DRAFT enrollment consumer is confirmed; approved DR-023b4 is committed as `29dd2ef1`.
Completed mounted summary descriptions, Withdrawn, identity annotations, confirmation prompts and local errors
in English/Dutch/French, without changing layout, operational behavior or backend business rules.
Existing dialog copy is complete; verify rather than redesign it. Leave unconsumed dictionary blanks unchanged.
Implementation and focused 54-test suite pass; scoped lint/build and API/app development builds pass.
User restarted API; actual three-locale dictionary responses and generated types now contain the new keys.
Twelve settled locale/theme/390/1440px checks fit; keyboard Withdrawn selection sends the correct enum.
Locale switching preserves selection without refetching; dialog Cancel returns focus.
Safe populated/query-error fixtures verify identity/status/prompt copy and recovery; zero browser mutations.
Sampled description contrast passes 4.87/6.65:1. No styles, wrappers or dependencies change.
Exhaustive accessibility/contrast, live operations, full tournament suite and SSR/hydration remain unverified.
Native DR-034 error-message contrast is unchanged; both parents remain open.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-08.
Approval covers the locale implementation/tests/generated types and repository handoff only; limits remain unchecked.
Post-approval all 34 workspace lint targets pass with existing warnings.
Commit this approved slice/handoff only; no push.
Exact next action in a fresh invocation: reconcile DR-023b aggregate acceptance with approved child limits,
then confirm a real phase-enabled DR-023c check-in consumer before selecting implementation.
Do not begin another slice in this invocation.

### Previous completed focus: manual enrollment

DR-023b4 is Done with explicit user approval: [manual enrollment dialog and creation](work-items/DR-023b4-manual-enrollment.md).
Authorized enrollment consumer and actual Add dialog confirmed on the recorded non-DRAFT route.
User chose functional manual enrollment with the refresh on 2026-11-08.
Native member/partner selection, guest validation, authorized creation and explicit feedback are implemented.
Scoped search matches every name/member-ID word in either order; all supplied live examples pass.
Preserve enrollment safeguards; exclude other tabs, shared styling and operational visual-test mutations.
Dialog utility tokens fall 83 to 32; zero authored palettes, inline styles or new stylesheets.
Four guest/doubles dialog and fresh-overlay theme/width checks fit; keyboard selection and return focus pass.
Guest browser branch uses a temporary query-response fixture, not a server policy change.
Heading/label/description/Cancel text contrast passes; native error Message fails DR-034 at 4.44/4.40:1.
Final scoped Nx lint/build/test passes: tournament 17 suites/245 tests, backend 1 suite/25 tests.
Translation target has no tests; all three asset-backed dialog-label tests pass.
App browser/SSR and API development builds pass. Existing warnings/other-tab query errors remain.
Live operational writes, exhaustive screen-reader/accessibility/contrast and SSR/hydration stay unverified.
Shared nested-filter converter defect is DR-050; it is not changed as a hidden side effect.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-08.
Approval covers this implementation/tests, dialog locale/generated types and repository handoff only.
Accepted contrast/live-operation/accessibility/hydration limits remain unchecked.
Post-approval all 34 workspace lint targets pass with existing warnings.
Parents remain open. Commit only this approved slice/handoff; no push.
Exact next action: scope DR-023b5 remaining enrollment locale completeness on the confirmed consumer.
Dialog copy is already completed; do not start another slice in this invocation.

### Previous completed focus: enrollment table

DR-023b3 is Done with explicit user approval: [enrollment table and feedback](work-items/DR-023b3-enrollment-table.md).
Fresh authorized browser confirms the actual enrollment tab on the recorded non-DRAFT consumer.
Refresh table/heading/rows/pagination and loading/empty/error/no-selection feedback only.
Correct swallowed query errors and guard resource selectors; preserve filters, data and operational handlers.
Exclude manual dialog/creation, other tabs, locale assets and shared theme/components.
One named semantic section on the existing Card contains a native small scrollable Table and feedback.
Query errors/missing response data are explicit; safe selectors and refresh recovery replace swallowed failures.
Visible notes, translated status Tags, named gated actions and meaningful existing labels preserve information.
Scoped utilities fall 173 to 35; zero authored inline styles, palettes, new stylesheets or shared changes.
Four populated/empty/error light/dark 390/1440px checks fit; narrow scrolling is local to the table.
Enter paginates ten rows; doubles columns/partner, named loading, error recovery and zero mutations verified.
Final empty secondary Message contrast passes 7.74/9.51:1; heading/count/header samples pass.
Nx lint/build passes; prior full Nx 17 suites/228 tests passes before final feedback-only changes.
Final full run has four unchanged-suite timeouts; serial Nx retries stall before execution.
Final configured Jest fallback passes all 27 enrollment tests with explicit 30-second timeout allowance.
After approval, execution recovered: final serial default-timeout Nx tests pass all 17 suites/228 tests.
All 34 workspace lint targets pass with existing warnings.
Exhaustive 25/50 browser interactions, screen-reader/accessibility/contrast,
SSR/hydration and live nonzero operational workflows remain unverified. No push.
User selected "Approve completion and commit with disclosed limits" and "Nothing else" on 2026-11-08.
Approval covers this table/feedback implementation/tests and repository handoff only; accepted limits stay unchecked.
Both parents remain open. Commit this approved slice/handoff only; no push.
Exact next action in a fresh invocation: scope DR-023b4 manual dialog/creation on this confirmed consumer.
Do not begin that implementation in this invocation.

### Previous completed focus: enrollment filters

DR-023b2 is Done with explicit user approval: [enrollment filters and selection](work-items/DR-023b2-enrollment-filters.md).
Native Card/grid/fluid Select/IconField controls replace the custom filter surface; utility tokens fall 40 to 21.
Reactive FormControl bridges now synchronize default/changed/cleared sub-event, status and local search.
Search does not refetch; native refresh reloads the current status/sub-event query.
Existing localized labels and native option accessible names are retained; missing Withdrawn localization is DR-023b5.
User explicitly extended the slice: remove redundant `border border-surface` from all p-cards now.
24 Card tags in 15 templates no longer repeat the border; preserve meaningful live-result emphasis borders.
After review approval, user requested the necessary shared border in the PrimeNG theme preset instead.
Supported Card component CSS uses the same semantic content-border token; no native Card border token exists.
User subsequently requested Panels rather than Cards inside Cards. This tab's summary/filters now use named
native Panels inside the existing administration Card; no operational contents or other tab behavior changes.
Final preset border CSS uses the existing low-priority theme layer so intentional utility accents override it.
Both themes preserve native 1px borders, primary 2px borders and green 4px left accents in safe cascade fixtures.
No other shared behavior, backend, translation assets, operations or dependencies change.
Final tournament lint/test/build passes: 17 suites / 221 tests and ten prerequisites.
Expanded four-project lint/build and home/competition/tournament tests pass.
Shared tests retain six known unchanged bracket-tree failures; ten suites / 96 tests pass.
Focused hero/games Card tests pass: four suites / 64 tests.
Four actual filter light/dark 390/1440px layout/overlay/keyboard checks pass; sampled text contrast passes.
Actual status/refresh queries preserve variables; search issues no query and monitored interactions no mutations.
Affected home/competition/player/club/tournament/draw/public-enrollment Card spot checks fit both themes/widths.
Screen-reader, exhaustive accessibility/contrast/hydration, live alternate locales/nonzero workflows
and exhaustive shared-consumer states remain unverified. Failed-query feedback is still DR-023b3.
Temporary preview helpers are stopped; normal browser routing is restored. No push.
User approved completion/commit with disclosed limits, then explicitly requested the centralized preset border.
Final checks pass: zero nested Cards on the enrollment tab, two named Panels and 28 settled
shared-consumer cases with exact semantic 1px Card borders and viewport fit.
Final app development browser/SSR build and all 34 workspace lint targets pass with existing warnings.
User again approved completion/commit with disclosed limits and selected "Nothing else" after the final corrections.
Approval covers filters, Panels, shared Card border/template cleanup, tests and repository handoff only.
Unchecked shared-suite, screen-reader, exhaustive accessibility/hydration and nonzero workflow limits remain.
Both parents stay open. Approved slice/handoff committed as `fd333c79`; no push.
Exact next action in a fresh invocation: scope DR-023b3 table/feedback on this confirmed consumer,
including swallowed-query error handling. Do not begin it in this invocation.

### Previous completed focus: enrollment summary

DR-023b1 is Done with explicit user approval: enrollment-management summary, within open parents DR-023b and DR-023.
See the [summary brief](work-items/DR-023b1-enrollment-summary.md).
User supplied `/tournament/759e0526-8440-4108-bba3-55a7d8b94e72/admin`; read-only phase is `ENROLLMENT_OPEN`.
The authorized integrated browser selects Inschrijvingen and mounts the actual enrollment tab.
One native Card and semantic definition-list counts replace five decorative metric tiles.
Preserve count computation/status grouping; use existing `totalEntries` for the otherwise blank localized total label.
Exclude filters, table, dialogs, services, operations, tab shell/theme and translation assets.
Summary static class tokens fall from 217 to 29; no new stylesheet, palette, shared component or service change.
Focused tournament Nx lint/test/build passes: 17 suites / 206 tests and ten prerequisite tasks.
Four actual light/dark 390/1440px checks preserve five zero counts and localized labels without overflow.
Four temporary safe long-label/description/count layout fixtures also fit; these are not enrollment workflow tests.
Sampled label/count contrast passes: light 4.87/19.87:1, dark 6.65/16:1.
English/Dutch/French asset-backed label/description tests pass; blank Dutch/French descriptions remain pre-existing.
Screen-reader, exhaustive accessibility/contrast, SSR/hydration, alternative browser locales and actual
nonzero enrollment workflows remain unverified; accepted limits stay unchecked. No operational mutations.
On 2026-11-08 user selected "Approve completion and commit with disclosed limits" and "Nothing else".
Approval covers this summary, tests and consumer/child handoff only; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects with existing warnings.
Exact next action in a fresh invocation: scope DR-023b2 filters/selection on the confirmed safe consumer.
Inspect non-reactive FormControl effects before defining behavior acceptance; do not start it in this invocation.

### Consumer confirmation and initial blocker

DR-023b's initial consumer blocker is resolved by the user-supplied safe route above.
See the [consumer confirmation brief](work-items/DR-023b-admin-enrollments.md).
On 2026-11-08 the originally supplied tournament's read-only GraphQL query returned `DRAFT`.
The initially available integrated browser rendered the admin heading and permission warning, with zero tabs and
zero `app-enrollments-tab` consumers. Source also excludes enrollment content while phase is `DRAFT`.
No implementation slice was selected before resolving that blocker; no permissions or phase were changed.
The user then supplied the safe non-DRAFT route above; the actual authorized enrollment tab was confirmed.
Initial documentation-only blocker checks did not establish application or visual acceptance;
the later summary validation is recorded separately above and in its child brief.

### Previous completed focus: administration chrome

DR-023a is Done with explicit user approval: mounted tournament administration chrome and page feedback only.
See the [administration chrome brief](work-items/DR-023a-admin-chrome.md).
The supplied tournament mounts the admin shell and Settings; enrollment/draw/schedule/check-in tabs are disabled.
Do not change phase, permissions or operational data to enable a redesign consumer.
Preserve the existing smart page and tab children; this explicitly shared shell affects DR-023/DR-024/DR-025.
Refresh heading/back action, native Card/Tabs and loading/error/permission feedback; exclude all tab contents.
DR-022 is reconciled as Done: all four children are approved Done, and DR-006j already covers the mounted bracket.
Inherited disclosed verification limits remain in the child briefs; reconciliation adds no new verification claims.
Compact localized header/native Back, bordered Card/scrollable Tabs and native loading/error/permission feedback
replace custom chrome and inline styles. The page stylesheet is removed; static utilities drop from 59 to 43.
An error-state regression exposed unsafe resource reads; the existing `hasValue()` guard now permits explicit feedback.
Final focused tournament Nx lint/test/build passes: 16 suites / 201 tests, production library build and ten prerequisites.
Four mounted authenticated light/dark 390/1440px cases preserve all five tabs, disabled gates and Settings contents.
No document overflow; native tab scroll buttons work by pointer and Enter, with visible 1px keyboard focus.
Sixteen isolated safe feedback/long-name/loading/error fixtures pass without page errors or mutation attempts.
Public admin SSR is HTTP 200 with heading/context/permission feedback; actual Back destination and restoration pass.
Native light Back text 4.46:1, selected tab 3.65:1, warning 2.83:1 and error 4.41:1 remain shared
DR-032/DR-044/DR-034 failures; dark text passes. No page-specific palette fixes.
Screen-reader, exhaustive accessibility/contrast/hydration, alternative browser locales and phase-enabled
operational tab workflows remain unverified. DR-023 stays open for DR-023b/c.
On 2026-11-08 user selected "Approve completion and commit with disclosed limits" and "Nothing else".
Approval covers the shell, guarded error selector, tests and repository handoff/DR-022 reconciliation only; no push.
Shared contrast failures and unperformed checks remain unchecked, not claimed as passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects with existing warnings.
Exact next action: confirm a real phase-enabled enrollment consumer before scoping DR-023b.
If none is available, record the blocker and request an appropriate safe tournament; do not mutate phase for testing.
Do not begin another implementation slice in this invocation.

### Previous completed focus: draw standings

DR-022d is Done with explicit user approval: standings match rankings through shared transparent table row defaults.
See the [draw standings brief](work-items/DR-022d-draw-standings.md).
Mounted `MD 1-2 - Poule A` has three standings; its tournament overview provides the real draw link.
Keep the existing smart-page/input-only child split. Exclude games/bracket, feedback/actions, services,
backend and translation assets. Preserve identity precedence and source order.
On 2026-11-08 user requested transparent backgrounds as the default for all project tables.
Shared PrimeNG row tokens now use `transparent` in light/dark; remove the superseded homepage row `[dt]`.
Preserve opaque sticky headers/footers, explicit stripes and hover/selection states.
This is an explicit shared-theme scope extension, not an unapproved page-specific styling exception.
Bordered Card/shared SectionHeader, native scrollable Table, tabular numbers and native empty row
follow the actual mounted homepage. Localized columns and named keyboard region remain accessible.
Zero statistics now render `0`; incomplete null/undefined pairs render `-`.
Static class tokens drop 137 to 15; two inline color overrides removed; no new stylesheets or dependencies.
Final app/home/tournament Nx lint/test/build passes: 16 suites / 196 tests, library production builds,
app development browser/SSR build and 27 prerequisites. Existing warnings remain.
Four isolated real light/dark 390/1440px cases preserve all input cells/order, three rows and six game Cards.
Twenty safe synthetic cases pass, including long names, zero/missing pairs, identity fallbacks and empty feedback.
Actual narrow ArrowRight scrolling and four visible native keyboard focus cases pass.
Sampled title/header/count/player/zero/empty contrast passes; public SSR is HTTP 200 with shared heading/table/players.
Integrated hidden-browser attempts were unreliable; isolated headless checks supersede them.
Monitored isolated browser checks have zero page errors or GraphQL mutation attempts.
Screen-reader, exhaustive accessibility/contrast/focus-ring contrast/hydration, browser alternative locales
and authenticated workflows remain unverified; accepted limits stay unchecked, not claimed as passed.
On 2026-11-07 user requested "use the homepage for reference on how to do a table"; no approval or commit.
Reuse its bordered Card, shared SectionHeader, tabular numbers and native table empty row.
Retain the named keyboard scroll region; do not copy the homepage's legacy `[dt]` or inline width styling.
Actual homepage numeric alignment is native `start`; ineffective legacy `text-right` utilities are not copied.
The homepage row `[dt]` removal is completed by the explicit shared-theme extension below;
ineffective homepage alignment cleanup remains deferred. No other local component overrides are changed.
Final revised validation above is fresh: hydrated-parent gate avoids focus on replaced SSR nodes.
Narrow ArrowRight reaches 32/35px light/dark; final 20 fixtures and eight contrast samples pass.
Fresh shared verification: 16 real light/dark 390/1440px cases cover homepage rankings (12 rows),
draw standings (3), competition poule (9) and club team roster (8). All ordinary rows compute transparent;
ordered cells/links and no document overflow are preserved. Sampled settled text contrast passes.
Four standings focus cases and real narrow ArrowRight scrolling pass; 20 new edge-case checks pass.
Native opt-in stripes, hover and selected styling remain distinct in both themes;
opaque sticky headers remain readable at 100px scroll height. Selection is a style fixture, not a workflow pass.
Final public home/draw SSR is HTTP 200. Monitored final checks have zero page errors or mutation attempts.
Other authenticated/admin, tier-popover, head-to-head/ranking-breakdown and modal table workflows are not verified.
Club tournament tab has no table on the supplied data; player/competition/tournament landing pages
do not themselves mount native tables. No consumers are added for testing.
On 2026-11-08 user selected "Approve DR-022d and shared table defaults; commit with disclosed limits"
and "Nothing else". Approval covers this slice, shared preset/homepage change, tests and handoff only.
Accepted limits include unverified screen-reader/exhaustive accessibility/contrast/focus/hydration,
browser alternative locales, all authenticated/admin/sync/modal/player/tier workflows and app production build.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects
with existing warnings and zero errors. Only the approved scope is authorized for commit; no push.
Original next action was parent reconciliation before selecting another item.
That reconciliation is completed by DR-023a on 2026-11-08; DR-022 is Done with the previously approved limits retained.

### Previous completed focus: draw games

DR-022c is Done with explicit user approval: mounted draw games aligned with the player profile.
See the [draw games brief](work-items/DR-022c-draw-games.md).
User requested game results consistent with the mounted player profile; the initial table presentation is superseded.
Use native Cards with a date rail, desktop paired teams/stacked score columns and mobile team-aligned score rows.
Reuse native success Tags for winning sets, matching the actual player-profile presentation without its legacy overrides.
Both teams share one template; keep the existing smart-page/presentation-child split and shared tier badge unchanged.
The revised template drops 244 to 117 static class tokens and 264 to 121 lines.
Final focused Nx lint/test/build passes: 14 suites / 174 tests, production library build and ten prerequisites.
Four real light/dark 390/1440px cases preserve 15 games, 28 links and 66 scores without document overflow.
Measured desktop team/score pairs share a row; mobile scores align with each team's row.
Twenty-eight safe synthetic doubles/mixed/long-name/bye/pending/partial/empty/undated cases fit.
Four keyboard cases expose visible native 1px link focus; real pointer/Enter destinations pass.
Monitored revised fixture/interaction cases record zero page errors or GraphQL mutation attempts.
Sampled player/date/score/metadata/winner/bye text contrast passes in both themes.
Public SSR is HTTP 200 with 15 Cards, 66 named scores, player content and unchanged bracket.
Screen-reader, exhaustive accessibility/contrast/focus-ring contrast/hydration and browser alternative locales remain unverified.
No new styles, exception, dependency, backend, translation-asset, service or shared/theme changes; no push.
On 2026-11-07 the user requested removal of player-link underlines and explicitly approved completion/commit.
Links now use `no-underline`; accepted screen-reader, exhaustive accessibility/contrast/focus/hydration,
browser alternative-locale and authenticated-workflow limits remain unchecked, not claimed as passed.
Bye Tags fit their content on both team positions in eight light/dark 390/1440px cases:
36.5625px matches label plus native padding; no stretched tag or document overflow.
Post-approval focused lint/test/build passes with 174 tests; all 34 repository lint projects pass.
Only this slice/tests/handoff are approved for commit. Final post-approval checks and approval are recorded in the brief.
Exact next action in a fresh invocation: confirm a real mounted round-robin standings consumer before scoping DR-022d.
DR-022 stays open; do not begin another implementation slice in this invocation.

### Previous completed focus: draw feedback

DR-022b is Done with explicit user approval: draw switching and page loading/error/empty feedback.
See the [draw feedback brief](work-items/DR-022b-draw-feedback.md).
Native pressed buttons, localized section/loading labels, Card/Skeleton loading and severity-based Messages
replace scoped custom presentation. Guarded resource selectors let actual failed requests render without exceptions.
Approved identity/actions, games, standings/bracket internals, requests, routes and translation assets are unchanged.
Static authored switcher/empty/loading/error class tokens change 9/32/20/7 to 15/12/19/5.
Final `npx nx run-many --projects=frontend-pages-tournament --targets=lint,test,build --output-style=static` passes:
13 suites / 160 tests, production library build and ten prerequisites; nine added page regressions include
pending loading, actual failure/recovery, missing-response error, both empty states, switching and three locale assets.
Twenty synthetic light/dark 390/1440px state cases fit, including human-readable and unbroken long switch labels.
Pointer/Enter/Space fixtures navigate correctly and update pressed state; no records are changed.
An intercepted real client query failure shows one alert, no hero or page exception; recovery restores
14 standings, 15 games and mounted bracket/games. Monitored failure and interaction cases attempt zero mutations.
Empty/error text contrast passes. Native light selected/secondary button text fails at 3.65/4.46:1,
retained under existing DR-033/032; dark button text passes. Native 1px keyboard focus is visible.
Screen-reader, exhaustive accessibility/focus contrast/hydration and live multi-draw/permission/sync workflows
remain unverified. Public populated SSR is HTTP 200 with hero/games/bracket and no single-draw switcher.
No new styles, exception, dependency, backend, translation-asset or shared/theme changes; no push.
On 2026-11-07 the user selected "Approve DR-022b and commit with disclosed limits" and "Nothing else".
Approval accepts the DR-032/033 Button contrast failures and unperformed screen-reader, exhaustive accessibility,
focus/hover contrast, hydration and live multi-draw/permission/sync checks; it does not claim they passed.
Unchecked criteria remain unchecked. Only this slice, tests and repository handoff are approved for commit.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects
with existing warnings and zero errors. No application code changed after the final focused lint/test/build run.
Exact next action in a fresh invocation: scope DR-022c mounted games from the confirmed public draw,
inspect its source/consumer and choose only one reviewable games slice. DR-022 remains open. Do not begin it here.

### Previous completed focus: draw identity

DR-022a is Done with explicit user approval: draw identity and actions on the mounted public knockout draw.
See the [draw identity brief](work-items/DR-022a-draw-identity.md).
Reuse approved shared hero primitives and native PrimeNG Tags/buttons; preserve breadcrumb, external URL and sync.
Exclude switching, games, standings, bracket, loading/error states, services, translations and global theme.
DR-006j already addressed the recorded bracket-sizing discovery; do not reopen its completed scope here.
Shared avatar/title, native secondary metadata Tags and an accessible native external button are implemented.
Hero class tokens drop 53 to 23; the unused 68-line page stylesheet is removed (host keeps `block`).
`npx nx run-many --projects=frontend-pages-tournament --targets=lint,test,build --output-style=static` passes:
13 suites / 151 tests, including four new draw regressions, production library build and ten prerequisites.
Four real light/dark 390/1440px layouts fit, preserve identity/actions and retain games/bracket mounts.
Four keyboard cases show external-link focus and a 2px semantic ring. Breadcrumb pointer navigation passes.
Measured title/Tag/link text contrast passes; exhaustive contrast, screen-reader, authenticated sync permissions,
alternative locales, long-name browser fixtures and exhaustive hydration remain unverified.
Public draw SSR is HTTP 200 with named hero and external label; monitored reload has zero page errors/mutation attempts.
No dependency, backend, translation, service, shared-component or global-theme changes; no new styling exception.
On 2026-11-07 the user selected "Approve DR-022a and commit with disclosed limits" and "Nothing else".
Approval accepts the unperformed screen-reader, exhaustive contrast/accessibility/hydration, authenticated sync,
alternative-locale and long-name browser checks; it does not claim unperformed checks passed.
Unchecked criteria remain unchecked. Only this slice, its tests and repository handoff are approved; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: scope DR-022b switching and loading/error/empty feedback
from the mounted page. Do not begin that implementation here; DR-022 remains open.

### Previous completed focus: enrollment ranking polish

DR-021h is Done with explicit user approval: bounded `Jouw Rankings` visual polish on general enrollment.
See the [ranking polish brief](work-items/DR-021h-enrollment-ranking-polish.md).
DR-021b is Done; the mounted page has 30 public events and the existing filter child.
The user selected a compact discipline/level grid with neutral native Tags, checkbox below and a semantic divider.
Preserve the existing smart-page/filter-child split, ranking semantics, translations and filter payloads.
Exclude other filter fields, tiles, cart, services, theme, backend, translations and enrollment mutations.
Implementation and two new component regressions are complete. Ranking-only class tokens change 22 to 38 for
responsive discipline/value alignment, checkbox shrink protection and separation; excluded field markup is unchanged.
`npx nx run-many --projects=frontend-pages-tournament --targets=lint,test,build --output-style=static` passes:
12 suites / 147 tests, production library build and ten prerequisite tasks.
Seventy-two real en/fr_BE/nl_BE light/dark 360/390/768/1440px ranked/partial/absent cases fit and retain labels.
Four keyboard/pointer cases preserve checkbox outputs, adjacent focus order and all 30 unknown-bound public events.
Four disabled native-checkbox pointer cases emit no change. Monitored layout/interaction cases record zero page errors
or GraphQL mutation attempts. Text/Tag/focus contrast passes; native unchecked border fails under existing DR-032.
Public Dutch SSR is HTTP 200 with enrollment fields and no ranking section; exhaustive hydration is not verified.
Screen-reader, exhaustive accessibility/hydration and authenticated registration/outage checks remain unverified.
No new styling exception, dependency, backend, translation, service or shared-theme changes.
On 2026-11-07 the user selected "Approve DR-021h and commit with disclosed limits" and "Nothing else".
Approval accepts DR-032 and the unperformed screen-reader/accessibility/hydration/authenticated-workflow limits;
it does not claim failed or unperformed checks passed. Unchecked criteria remain unchecked.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: scope DR-022 tournament draw detail from its recorded route and discoveries,
confirm a real mounted consumer and choose one child view. Check bracket-sizing dependency with DR-006 if applicable.
DR-021 remains open; DR-021i remains deferred. Do not restore retired pages or begin another slice.

### Previous completed focus: obsolete enrollment retirement

DR-021f is Done with explicit user approval: retirement of obsolete enrollment pages.
See the [active retirement brief](work-items/DR-021f-sub-event-enrollment.md).
On 2026-11-07 the user clarified that `/tournament/:tournamentId/enroll` is the only enrollment page;
the incomplete sub-event and my-enrollments pages can be removed. A new overview will be made later.
Both obsolete pages, page-only services/styles, exports, route entries and detail overview action are removed.
General enrollment and its children/services, admin enrollment, backend/data, translations and theme remain unchanged.
Unapproved DR-021f1 chrome work is discarded; DR-021f1-f4 and DR-021g are withdrawn with retirement,
not approved styling migrations. New DR-021i retains a future my-enrollments overview without implementing it.
Final retirement lint/build and 12 suites / 145 tests pass, including direct Router rejection of both old URLs.
Four light/dark 390/1440px detail pointer cases navigate to general enrollment with 30 events/three children.
No retired detail button/link, no monitored page errors or mutation attempts. HTTP dev fallback is 200 shells,
not a promised 404; no redirect is added.
General enrollment's existing screen-reader/contrast/hydration and live workflow limits remain unchanged.
On 2026-11-07 the user selected "Approve retirement and commit with disclosed limits" and "Nothing else".
Approval accepts unchanged general-enrollment verification limits and dev-server SPA-shell behavior;
it does not claim unperformed live registration/accessibility/hydration checks passed.
Only this retirement, its tests and handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: scope DR-021h ranking polish using its brief and real general-page consumer.
DR-021i overview remains deferred until separately requested/scoped; do not restore retired pages.
DR-021 remains open; do not start the future overview or another design slice here.

### Previous completed focus: partner dialog

DR-021e is Done with explicit user approval: partner-selection dialog on the confirmed general enrollment route.
See the [active brief](work-items/DR-021e-partner-dialog.md).
Scope: native fields, associated labels/descriptions, responsive actions and dialog sizing.
Preserve search, optional partner/notes and parent-controlled cart integration.
Exclude filters, tiles, cart internals, services, backend, translations and shared theme.
Native fluid fields, localized dropdown/empty feedback, associated helpers and wrapping actions are implemented.
The meaningful page/dialog split remains; native suggestion templates wrap long names without custom CSS.
Static class tokens drop 30 to 20, plus one layout class on the native overlay pass-through.
Focused lint, 12 suites / 141 tests, production library build and ten prerequisite tasks pass.
Forty-eight English/French/Dutch light/dark 360/390/768/1440px loaded/empty fixture cases fit.
Four final keyboard cases pass selection, field order, focus wrapping/reversal, validation and exact results.
Four pointer cases pass selection, Cancel and optional Continue; native disabled targets emit nothing.
Monitored final layout/keyboard checks have zero page errors or GraphQL mutation attempts.
Public route SSR is HTTP 200 without a dialog before interaction; exhaustive hydration remains unverified.
Semantic text passes; native field/secondary borders fail DR-032 and light primary Continue text fails
at 3.65:1 under DR-033. No page overrides. DR-037 retains native English listbox/status feedback.
New DR-048 retains inherited partner-search failure feedback and request-lifecycle investigation.
Screen-reader, exhaustive contrast/hydration, live search/outages and authenticated cart operations remain unverified.
No styling exceptions, dependencies, backend, translation or shared-theme changes.
On 2026-11-04 the user selected "Approve DR-021e and commit with disclosed limits" and "Nothing else".
Approval accepts the shared contrast/native accessibility localization and unperformed workflow/hydration limits;
it does not claim failed or unperformed checks passed. Only this slice, its tests and handoff are approved; no push.
Unchecked criteria remain unchecked.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: confirm and scope DR-021f's real sub-event-specific enrollment consumer.
Do not assume use from a route export or add a consumer solely for visual testing. DR-021f is not started here.
DR-021 remains open.

### Previous completed focus: enrollment cart

DR-021d is Done with explicit user approval: general enrollment cart on the confirmed
`/tournament/8658b541-702a-408e-8114-2858a9428069/enroll` route.
See the [active brief](work-items/DR-021d-enrollment-cart.md).
Scope: native cart Card, readable ordered items, localized accessible actions, empty and submitting states.
Preserve parent-controlled items, partner indication, counts, outputs and parent success/error feedback.
Exclude filters, rankings, event tiles, dialog, services, shared theme, backend and translations.
Native bordered Card, semantic heading/list/empty text, wrapping names and localized remove actions are implemented.
The existing smart-page/presentational-cart split remains. All actions now lock during submission, including remove.
Static class tokens drop 90 to 42, plus two semantic Card root pass-through classes.
Focused lint, all 126 tests, production library build and ten prerequisites pass.
Seventy-two English/French/Dutch light/dark 360/390/768/1440px loaded/submitting/empty fixtures fit.
Four final keyboard and four pointer cases pass; disabled visible targets emit nothing.
Dutch empty-cart SSR/client copy matches. Monitored interaction checks have zero page errors or mutation attempts.
Semantic text passes. Native secondary border/dark focus and light success Submit text/focus fail contrast;
retain shared DR-032/033, without page overrides.
New DR-047 records the inherited desktop sticky sidebar under the fixed app header; page chrome stays unchanged.
Screen-reader, exhaustive hydration/contrast and real authenticated cart/partner/submission/outage operations
remain unverified. No styling exceptions, services, backend, translations or shared-theme changes.
On 2026-11-04 the user selected "Approve DR-021d and commit with disclosed limits" and "Nothing else".
Approval includes submission locking, shared DR-032/033 contrast limits and inherited DR-047 sticky overlap;
it does not claim failed or unperformed checks passed. Only this slice, its tests and handoff are approved;
no push. Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors. Failed/unperformed criteria remain unchecked.
Exact next action in a fresh invocation: confirm and scope DR-021e partner-selection dialog.
DR-021e is the next candidate, not an implementation started here. DR-021 remains open.

### Previous completed focus: enrollment selection tiles

DR-021c is Done with explicit user approval: general enrollment selection tiles on the confirmed
`/tournament/8658b541-702a-408e-8114-2858a9428069/enroll` route, with 30 public events.
See the [active brief](work-items/DR-021c-enrollment-selection.md).
Scope: native event Cards, semantic metadata/capacity and explicit accessible selection actions.
Preserve eligibility, selected IDs, waiting-list/capacity states and parent outputs.
Exclude filters, rankings, cart, dialog, services, shared theme, backend and translations.
Keep the existing smart-page/presentational-grid split; do not add a styling-only wrapper.
Native bordered Cards, wrapping headings, semantic capacity Tags and event-named native Buttons are implemented.
The existing smart-page/presentational-grid split remains. Whole-card pointer selection intentionally becomes
explicit Button selection; keyboard, pointer, output payloads, eligibility and parent-controlled selection pass.
Static class attributes drop 91 to 29 tokens, plus three semantic/native root pass-through classes.
Focused lint, all 118 tests, production library build and ten prerequisites pass.
Eight light/dark 360/390/768/1440px fixture cases fit; four 390/1440px keyboard/pointer cases pass.
Four additional cases verify actual visible disabled targets do not emit. Dutch SSR/client titles match
for 30 public native Cards. Monitored browser checks have zero page errors or GraphQL mutation attempts.
Scoped normal/hover text passes. Secondary outline contrast fails 1.23:1 light / 1.40:1 dark;
dark focus outline also fails 1.40:1. Keep the shared DR-032 audit open; no page overrides.
New DR-046 records the existing missing already-enrolled translation and literal `Any` fallback.
Screen-reader, exhaustive contrast/hydration, mounted English/French and real authenticated cart/dialog
operations remain unverified. No styling exceptions, backend, service, translation or shared-theme changes.
On 2026-11-04 the user selected "Approve DR-021c and commit with disclosed limits" and "Nothing else".
Approval includes explicit Button-only selection; it does not claim unperformed or failed checks passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Unchecked contrast/localization/workflow/accessibility criteria remain unchecked.
Exact next action in a fresh invocation: confirm and scope DR-021d general enrollment cart.
DR-021d is the next candidate, not an implementation started here.
DR-021 remains open; do not start another child in this invocation.

### Previous completed focus: enrollment filters

DR-021b is Done with explicit user approval after feedback: general enrollment filters/rankings on the confirmed
`/tournament/8658b541-702a-408e-8114-2858a9428069/enroll` route.
See the [active brief](work-items/DR-021b-enrollment-filters.md).
Scope: ranking summary, native filter fields and accessible persistent labels.
Preserve defaults, reset values, inclusive level filtering and parent output.
Exclude page chrome, tiles, cart, dialog, unrelated service behavior, shared theme, backend and translations.
Semantic ranking summary, fluid native fields and persistent labels are implemented.
Keyboard/native-input range changes now update the actual filter; pointer changes still apply on release.
The existing smart page/presentational child split remains; no shared/theme/backend/translation changes.
Authored class tokens drop 70 to 49. Focused lint, all 106 tests, library build and ten prerequisites pass.
Sixteen light/dark 360/390/768/1440px ranked/unranked cases and four 390/1440px keyboard cases pass.
Actual pointer-release semantics and four maximum-chip/overlay/disabled cases pass.
Dutch SSR/client field labels match; English copy is unit-tested. Monitored checks record no errors/mutations.
Scoped text contrast passes; native unchecked Checkbox border fails 1.48:1 light / 1.40:1 dark (DR-032).
New DR-045 retains native focusable-but-aria-hidden chip Remove and literal English accessible-label evidence.
Screen-reader, exhaustive control/focus/overlay contrast/hydration, mounted English/French and real authenticated
operations/outages remain unverified. No styling exceptions. Unchecked criteria remain unchecked.
User feedback requires the ranking summary's visual polish to stay open as DR-021h and actual list-level
slider verification. The user clarified that unknown event level bounds must remain visible regardless
of the slider; only events with both known bounds are filtered. Do not infer levels from display names.
The narrow service predicate now retains unknown/partial bounds without parsing names or changing eligibility.
Four light/dark 390/1440px real mounted-list keyboard cases and four actual pointer cases verify removal of
non-overlapping known events while retaining unknown bounds. Three integration regressions cover the actual grid.
All 30 public events have unknown bounds and intentionally stay visible at 5/6 under the clarified requirement.
On 2026-11-04 the user selected "Approve DR-021b and commit with disclosed limits" and "Nothing else".
Only this slice, its tests and repository handoff, including the requested open DR-021h follow-up, are approved
for commit; no push. Approval does not claim unperformed checks passed or close ranking visual polish.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors. Unrelated staged changes are excluded from the approved commit.
Exact next action in a fresh invocation: confirm and scope DR-021c selection tiles;
do not start it in this invocation.
DR-021 remains open; DR-021c selection tiles are the next candidate, not an implementation started here.

### Previous completed focus: enrollment chrome

DR-021a is Done with explicit user approval: general enrollment page chrome on the confirmed
`/tournament/8658b541-702a-408e-8114-2858a9428069/enroll` route.
Scope: compact heading, native filter Card, outer responsive layout and loading/empty feedback.
Exclude filters, event tiles, cart internals, partner dialog, services, shared theme, backend and translations.
See the [active brief](work-items/DR-021a-enrollment-chrome.md) and
[parent/child scope](work-items/DR-021-tournament-enrollment.md).
Compact semantic heading, native filter Card, named loading and native no-results Message are implemented.
The existing smart page and presentational children remain; no styling-only extraction or shared changes.
Static class tokens drop 90 to 45. Lint, all 93 tests, production library build and ten prerequisites pass.
Eight light/dark 360/390/768/1440px loaded and settled loading/no-results cases pass fit and expected content.
Four light/dark 390/1440px keyboard cases pass Back/Tab/Shift+Tab and visible native focus.
Enter navigates to the original tournament; browser Back restores enrollment. Monitored checks have no page
errors or GraphQL mutations. Dutch SSR/client heading/subtitle match; unit tests cover English chrome.
Semantic page text and native info Message contrast pass; native light Back text fails (shared DR-032).
Screen-reader, exhaustive focus/control contrast/hydration, mounted English/French, actual authenticated
enrollment/cart operations and outages remain unverified. No styling exceptions.
The user selected "Approve DR-021a and commit with disclosed limits" on 2026-11-02, with nothing else requested.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Unchecked contrast/workflow/accessibility criteria remain unchecked; approval is not evidence that they passed.
DR-021 remains open. Exact next action in a fresh invocation: confirm and scope DR-021b filters/rankings
on the existing general enrollment route. Do not start another child in this invocation.

### Previous completed focus: editing settings

DR-020e is Done with explicit user approval: editing settings-tab presentation on the confirmed
`/tournament/8658b541-702a-408e-8114-2858a9428069/edit` route.
Scope: three semantic sections, native associated checkbox labels and named saving feedback.
Preserve permissions, three booleans, save payloads and feedback. Exclude chrome, information, backend and shared theme.
See the [active brief](work-items/DR-020e-editing-settings.md).
Three semantic sections, native checkbox labels and named busy/saving feedback are implemented.
The existing smart child is retained; no styling-only extraction or shared changes.
Authored template class tokens drop 56 to 49; palette headings, redundant wrappers and inline progress height are removed.
Six new mock-only regressions pass; focused lint, all 87 tests and production library build plus ten prerequisites pass.
Eight light/dark 360/390/768/1440px cases pass fit, labels, disabled values and local saving/error fixtures.
Four light/dark 390/1440px keyboard cases pass all checkbox label/Space toggles, Tab/Shift+Tab and focus-visible state.
Monitored matrices/reload/tab-switch checks have zero page errors or GraphQL mutations; Dutch SSR/client content matches.
Scoped description/heading/label/help/saving contrast passes; settled sampled native focus outline passes.
Enabled unchecked borders fail 1.48:1 light / 1.40:1 dark (DR-032); native error Message fails
4.44:1 / 4.40:1 (DR-034). No page overrides or styling exceptions.
Actual screen-reader, exhaustive control contrast/hydration, mounted English/French, null-data responses
and real authenticated saves/outages/retries remain unverified. Local fixtures are reset by final reload.
Port 3000 serves final source; no temporary server was needed.
The user selected "Approve DR-020e and commit with disclosed limits" on 2026-11-02.
Only this slice, its tests and repository handoff are approved for commit; no push.
Unchecked contrast/workflow criteria remain unchecked; acceptance is not evidence that they passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
DR-020 is Done: all five bounded creation/editing children have user approval with their recorded limits.
Shared audits and unperformed operational/accessibility checks remain open in the briefs/backlog.
Exact next action in a fresh invocation: confirm a real DR-021 enrollment consumer, split the broad parent
into bounded children and select only one. Do not start DR-021 in this invocation.

### Previous completed focus: editing information

DR-020d is Done with explicit user approval: editing information-tab presentation on the confirmed
`/tournament/8658b541-702a-408e-8114-2858a9428069/edit` route.
Scope: native fluid fields, semantic section headings, date labels, required-name feedback and named saving indicator.
Preserve permissions, six controls, save payloads and feedback. Exclude settings, chrome, backend and shared theme.
See the [active brief](work-items/DR-020d-editing-information.md).
Native fluid fields, three semantic sections, five date-label associations, required-name feedback and named saving
ProgressBar are implemented. The existing smart child is retained; no styling-only wrapper extraction.
Template class tokens drop 65 to 63; palette-paired headings, red validation utility and inline progress height are removed.
Six new mock-only regressions pass; focused lint, all 81 tests and production library build plus ten prerequisites pass.
Eight light/dark 360/390/768/1440px cases pass fit, labels, disabled controls and local feedback fixtures.
Four light/dark 390/1440px keyboard cases pass all five date selections/overlays, Escape focus return and Tab movement.
Monitored matrices/reload/tab-switch checks have zero page errors or mutations; Dutch SSR/client content matches.
Scoped description/heading/label/name/validation/saving text contrast passes. Native error Message fails
at 4.44:1 light / 4.40:1 dark (DR-034); native English DatePicker names on Dutch remain DR-043.
Actual screen-reader, exhaustive control/overlay/focus contrast and hydration, mounted English/French,
null-data responses and real authenticated save/outage/retry workflows remain unverified. No styling exceptions.
Port 3000 serves stale source; isolated port 3001 verifies final source without touching that process.
The temporary server is stopped after verification.
The user selected "Approve DR-020d and commit with disclosed limits" on 2026-11-02.
Only this slice, its tests and repository handoff are approved for commit; no push.
Unchecked contrast/workflow criteria remain unchecked; acceptance is not evidence that they passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: confirm and scope DR-020e editing settings-tab presentation.
Do not begin DR-020e here. DR-020 stays open; settings is the next candidate, not an implementation started here.

### Previous completed focus: editing chrome

DR-020c is Done with explicit user approval: compact editing heading/real context, native Card, Messages,
tabs and native button labels.
The supplied editing route mounts anonymously with permission-disabled child controls.
Child forms, save payloads, permissions, shared theme, backend, translations and creation slices are unchanged.
Native tab value changes now update the existing signal so Save current follows the visible tab.
Ten new regressions pass; final focused lint, all 75 tests, production library build and ten prerequisites pass.
Authored template class tokens drop 59 to 25; two inline-colored banners and fixed loading widths are removed.
Eight final light/dark 360/390/768/1440px cases pass loaded/fixture fit, both tabs and native feedback.
Four final keyboard cases pass Tab/Arrow/Enter/Space and tabpanel naming references.
Monitored final matrix has zero page errors and GraphQL mutations. Dutch HTTP SSR/client heading/context match.
Heading/context/subtitle contrast passes; native light Cancel/Save-current/selected-tab/warning/error text
and dark Cancel outline fail. DR-032/033/034 and new DR-044 retain those shared audits, not page overrides.
Actual screen-reader, real authenticated saves/outages, mounted English/French, null-data/empty responses
and exhaustive focus/contrast/overlays/hydration remain unverified. No styling exceptions.
Port 3000 served stale chrome; an isolated port-3001 Nx server verified final source without touching that process.
The temporary server is stopped after verification.
See the [active brief](work-items/DR-020c-editing-chrome.md).
The user selected "Approve DR-020c and commit with disclosed limits" on 2026-11-02.
Only this slice, its tests and repository handoff are approved for commit; no push.
Unchecked contrast/workflow criteria remain unchecked; acceptance is not evidence that they passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects from cache,
with existing warnings and zero errors.
Exact next action in a fresh invocation: scope DR-020d editing information-tab presentation on the confirmed route.
Do not begin DR-020d/e here. DR-020 remains open; DR-020d is the next candidate, not an implementation started here.

### Previous completed focus: creation fields

DR-020b is Done with explicit user approval after feedback: never use `[pt]` or `[dt]`.
The range control now uses native `ariaLabelledBy` for its label and help, with neither binding present.
The corrected template passes lint, all 65 tests, production library build and ten prerequisites.
Eight additional light/dark width cases pass the full accessible name, references, Tab/Arrow/Escape and fit,
with zero monitored page errors or mutation requests.
Creation fields use native fluid controls, responsive registration dates,
associated required/invalid/name feedback and translated date-input labels.
Mutation errors use native Message; three inline colors and custom banner/icon are removed.
Whole-template class tokens drop 66 to 46, plus three removed fixed-width DatePicker tokens.
The real Smash For Fun form is mounted without submitting; completed DR-020a Card/actions remain unchanged.
Five new regressions preserve pending/error/retry, exact payloads, dates/toggle and navigation with mocks only.
All 65 tournament tests, focused lint, production library build and ten prerequisites pass.
Eight light/dark 360/390/768/1440px cases pass fit, native controls, real range selection and local error/busy fixtures.
Four narrow/wide keyboard cases pass date Tab/Arrow/Escape and checkbox Space, with zero monitored errors/mutations.
Dutch HTTP SSR returns 200 with matching heading/club context. Label/help/simple validation and settled name focus pass
contrast; native mutation error fails at 4.44:1 light / 4.40:1 dark and remains DR-034.
DR-043 records existing English native date dialog/button/day names on the Dutch route.
Actual screen-reader, exhaustive control/overlay contrast/focus/hydration, mounted English/French,
authenticated/create/cancel and real server-error/retry workflows remain unverified. No styling exceptions.
Editing, component/service logic, shared styles, backend and translation assets are unchanged.
See the [active brief](work-items/DR-020b-creation-fields.md).
The user selected "Approve corrected DR-020b and commit with disclosed limits" on 2026-11-02.
Only this slice, its tests and repository handoff are approved for commit; no push.
Unchecked contrast/workflow criteria remain unchecked; acceptance is not evidence that they passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: confirm a real mounted editing consumer and scope DR-020c editing chrome.
DR-020 stays open; DR-020c is the next candidate, not an implementation started here.
Do not begin another child in this invocation.

### Previous completed focus: creation chrome

DR-020a is Done with explicit user approval after follow-up feedback: the loaded form uses native `p-card`;
its two actions use modern `button[pButton]`/`pButtonLabel` syntax without changing behavior.
The user approved completion/commit with disclosed limits, then requested this correction before committing.
Creation heading and native Card/Skeleton/info/error read feedback are implemented.
The real club tournaments action links to `/tournament/create?clubId=...`; isolated Chrome mounted the supplied
club's creation form on 2026-11-02 without submitting. Fields, mutation feedback, action logic and editing are excluded.
The club resource read is guarded on error so the native failure branch can render.
Scoped class tokens drop from 44 to 10 after the form Card correction; two inline-colored read banners are removed.
All 60 tournament tests, focused lint, production library build and ten prerequisites pass.
Eight settled light/dark 360/390/768/1440px cases pass scoped fit, real club content, normal Tab movement,
native read-state semantics and browser-local loading/error fixtures; no page errors or GraphQL mutations.
Dutch SSR/client heading/context match. Heading/context contrast is 18.20:1 light / 16.64:1 dark;
info Message is 4.75:1 / 4.59:1. Native error text fails light at 4.41:1, passes dark at 4.64:1; DR-034 retains it.
Actual screen-reader, exhaustive focus/hydration, mounted English/French, authenticated/create/cancel,
real outage/retry and excluded form/date-picker workflows remain unverified. No styling exceptions.
See the [parent scope](work-items/DR-020-tournament-forms.md) and [active brief](work-items/DR-020a-creation-chrome.md).
The user restored port 3000; the completed final matrix verifies native Card/body and two native button labels,
invalid/busy gating, decorative spinner and Dutch SSR in all eight cases. No connectivity blocker remains.
Component tests verify cancel and form-submit contracts without invoking mutations.
The user selected "Approve corrected DR-020a and commit with disclosed limits" on 2026-11-02.
Only this slice and its handoff are approved for commit; no push. Unchecked criteria stay unchecked.
Final repository-wide lint passes all 34 projects with existing warnings and zero errors.
Exact next action in a fresh invocation: scope DR-020b creation fields/mutation feedback,
preserving the completed native Card and action syntax. Do not start another child here.
DR-020 stays open.
DR-020b is the next candidate; creation/save logic remains unchanged.

### Previous completed focus: draw external-link repair

DR-042 is Done with explicit user approval: tournament detail requests draw `visualCode`, restoring 95 external actions.
The exact-path executed-query regression fails before the repair and passes after; all 53 tournament tests,
focused lint, production library build and ten prerequisites pass.
Anonymous before/after API comparison confirms all other response data unchanged.
Eight light/dark 360/390/768/1440px cases pass all three tabs (33/33/29 external links), fit and settled keyboard focus.
Minimum settled focus-ring contrast is 3.65:1 light / 10.22:1 dark; hover icon contrast is 4.66:1 / 6.28:1.
Loaded Dutch SSR/client heading, all 95 internal routes and all 95 external link contracts match.
No styling, shared component extraction, backend, translation or destination-page changes; no exceptions.
See the [repair brief](work-items/DR-042-draw-external-link-repair.md).
Actual screen-reader, authenticated workflows, mounted English/French and exhaustive hydration remain unverified.
Missing-code/fallback states are fixture-covered, not mounted-data passes. No external site was opened.
The user selected "Approve DR-042 and commit with disclosed verification limits" on 2026-11-02.
Only the repair, regression tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors. Unchecked criteria remain unchecked; approval is not a performed check.
Exact next action in a fresh invocation: confirm a real DR-020 creation/editing consumer, split the broad
form area into children and scope one mounted route/tab. Do not start it here. DR-019 remains Done.

### Previous completed focus: draw external-link query investigation

DR-019g is Done with explicit user approval: the tournament-detail draw external-link query mismatch is reproduced.
The mounted supplied route contains 95 internal draw links, 30 external sub-event links and zero external draw links.
The actual detail query omits draw `visualCode`; adding only that selection in a read-only comparison returns codes
for all 95 draws, with all other response data unchanged. The backend already exposes the field anonymously.
Existing mocked component tests supply codes independently of the query, so they cannot catch this omission.
This investigation changes documentation only; the user-visible bug is not fixed.
See the [query-contract brief](work-items/DR-019g-draw-external-link-contract.md).
The user selected "Approve DR-019g and commit the investigation" on 2026-11-02.
Only the documentation-only investigation and backlog handoff are approved for commit; no push.
Formatting, whitespace and all 11 brief evidence links pass. No application validation is claimed.
Exact next action: scope DR-042's one-field detail-query repair and query-contract regression tests,
then verify the newly reachable native external actions.
Do not start that repair or another design slice in this invocation. DR-019 remains Done.

### Previous completed focus: obsolete club tournament page retirement

DR-019e is Done with explicit user approval of retirement and the disclosed verification limits.
The user confirmed `/tournament/club/:clubId` should not exist and requested removal of the page, routes and links.
Its component/template/SCSS/service/barrel and lazy route are removed; the feature barrel no longer exports it.
No inbound application links were found. The real `/clubs/:clubId` tournaments tab is intentionally preserved.
See the [retirement brief](work-items/DR-019e-club-tournament-chrome.md).
DR-019h and DR-041 are closed as withdrawn by this scope decision, not as implemented redesigns or repaired queries.
Focused lint, 45 tests, production library build and ten prerequisites pass.
The retired URL mounts no obsolete component and issues none of its four query operations.
It reaches the application's existing unmatched-route behavior: Angular logs NG04002 and the browser ends at `/`.
No custom redirect/404 behavior was added. Tournament detail and the real club's Toernooien tab still load.
The user selected "Approve DR-019e and commit with disclosed limits" on 2026-11-02.
This accepts unmatched-route behavior and the unperformed checks; it does not claim repaired queries or full regressions.
Only this retirement, route tests, dependency cleanup and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
DR-019 is Done: required children are approved complete and obsolete club tab/repair proposals are withdrawn.
Each child's unchecked criteria and disclosed limits remain authoritative; closure is not a new parent-wide test pass.
Exact next action in a fresh invocation: scope DR-019g's draw external-link query-contract investigation.
It is a separate discovery, not another required browsing child. Do not start it here.

### Previous completed focus: detail loading/error feedback

DR-019f is Done with explicit user approval: tournament detail uses competition-aligned native ProgressBar/error Message.
A reproduced resource-read exception is fixed with a guarded selector so failures render instead of leaving a blank page.
Completed hero/live/events, query, error mapping, routes, localization and gates remain unchanged.
Forty-three tests, focused lint, production library build and ten prerequisite tasks pass.
Eight isolated light/dark 360/390/768/1440px cases pass named progress, mapped failure, recovery, native semantics,
fit, restored content/132 anchors and normal Tab movement, with zero page errors/console errors/mutations.
Loaded Dutch SSR/client content matches; a real missing-tournament GET returns native SSR error feedback.
Native light error-text contrast is 4.41:1 (fails 4.5:1) and progress value/track 2.97:1 (fails 3:1);
dark passes at 4.63:1/8.81:1. DR-034/DR-038 retain those cross-consumer audits, without scoped styling overrides.
Actual screen-reader, mounted English/French, authenticated workflows, real network failure/retry and exhaustive hydration
remain unverified. Asset tests and browser-local read fixtures do not stand in for those checks.
Source-only discovery DR-040 records competition detail's similar unguarded resource read for separate investigation.
See the [feedback brief](work-items/DR-019f-tournament-feedback.md).
The user selected "Approve DR-019f and commit with disclosed verification limits".
This accepts the listed limits without claiming failed or unperformed checks passed.
Only DR-019f implementation, tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects with existing warnings,
zero errors. Unchecked criteria remain unchecked.
Exact next action in a fresh invocation: confirm a real DR-019e club-browsing consumer and scope one child.
Do not begin it here. DR-019 remains open.

### Previous completed focus: event/draw presentation

DR-019d is Done with explicit user approval: tournament sub-events use competition-aligned native Cards, semantic headings,
outlined draw anchors, named external text actions and localized fallback/empty feedback.
Native type Tabs, grouping/order/counts, slug-based routes, metadata and sync gates remain intact.
Thirty-five tests, focused tournament/translation lint and the production library build plus ten prerequisites pass.
Eight isolated light/dark 360/390/768/1440px browser cases pass all three tabs, fit, responsive columns,
95 actual draw routes, keyboard activation, synthetic long-name wrapping and settled text/focus contrast.
Minimum hover/focus text contrast is 4.66:1 light / 6.28:1 dark; draw/external ring contrast is
3.65:1 light / 10.22:1 dark. Four paired competition cases confirm Card classes and heading typography.
Loaded Dutch SSR content matches client headings; keyboard Enter reaches the first draw and Back restores 95 links.
Final isolated cases have zero page errors/mutations. Actual screen-reader, mounted English/French,
exhaustive hydration and mounted authenticated workflows remain unverified.
Empty/fallback states and draw-external-code branches are fixture-covered, not mounted-data passes.
Hero, live navigation, destination pages, shared/global styling and loading/error feedback remain excluded.
The existing missing draw `visualCode` query contract is recorded separately as DR-019g, not changed here.
The user selected "Approve DR-019d and commit with disclosed verification limits".
Only its implementation/tests/translations/generated types and repository handoff are approved for commit. No push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors. Unchecked criteria remain unchecked; acceptance is not a performed check.
Exact next action in a fresh invocation: confirm and scope DR-019f detail loading/error feedback.
See the [event/draw brief](work-items/DR-019d-tournament-events.md).
Do not begin another child here. DR-019 remains open.

### Previous completed focus: live navigation

DR-019c is Done with explicit user approval: the four mounted tournament live-navigation links use secondary outlined anchors,
a semantic heading, wrapping localized descriptions and one native Card matching competition content surfaces.
Routes, order and public availability remain unchanged; hero, events, feedback and live destination pages are excluded.
Twenty-eight tests, focused lint, production library build and ten prerequisites pass.
Eight isolated light/dark 360/390/768/1440px browser cases pass fit, responsive columns, routes, keyboard order,
2px focus rings and settled text/ring contrast. Minimum text contrast is 4.66:1 light / 6.28:1 dark;
ring contrast is 3.65:1 light / 10.22:1 dark. A first bare-canvas attempt failed light description contrast;
the native Card resolves it without new styling rules or theme changes.
Dutch loaded SSR/client content matches with HTTP 200; keyboard Enter opens courts and Back restores the links.
Zero page errors/mutations occur. Actual screen-reader, mounted English/French, exhaustive hydration and authenticated
live workflows remain unverified; asset/gate tests do not stand in for these checks.
The user selected "Approve DR-019c and commit with disclosed verification limits".
Only this child implementation/tests and repository handoff are approved for commit; no push is requested.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects with existing warnings
and zero errors.
Unchecked criteria remain unchecked; acceptance does not turn unperformed checks into passes.
Exact next action in a fresh invocation: confirm and scope one mounted DR-019d sub-event/draw presentation child.
Do not begin it here.
See the [live-navigation brief](work-items/DR-019c-tournament-live-navigation.md). DR-019 remains open.

### Previous completed focus: tournament hero parity

DR-019a is Done with explicit user approval after correcting identity-only presentation to complete hero parity.
The competition reference now also drives summary typography, normal-case labels, stacked counts/type copy,
registration/phase text, emphasized calendar metadata, number Tag and native external Button presentation.
Tournament totals, dates, routes, admin/enrollment/sync gates and adjacent page content remain intact.
New tournament-scoped English/Dutch/French summary keys and generated translation types are included.
Twenty-four tests, focused lint, translation lint, library production build and ten prerequisites pass.
Eight isolated paired competition/tournament cases at light/dark 390/1440px pass actual shared classes,
computed typography, fit, native actions and the absence of legacy hero decoration.
Four Dutch loaded SSR/client comparisons pass with HTTP 200; no page errors or mutations occur.
Keyboard Tab reaches the named external action with a measured near-2px focus ring.
Summary/identity/external-link contrast passes after finite theme transitions finish.
An initial in-transition external-text sample was misleading; settled native label contrast is
4.87:1 light / 6.65:1 dark on the reference. No extra label-color utility or theme override is needed.
The API is ready and the user-supplied `/api/v1/translate/i18n/nl_BE` endpoint serves the new copy.
Actual screen-reader, mounted English/French, authenticated mounted workflows, quantitative focus-ring
contrast and exhaustive hydration remain unverified. The user selected
"Approve corrected DR-019a and commit with disclosed limits", accepting those limits without claiming they passed.
Only the approved hero implementation, tests, translations/generated types and repository handoff are approved
for commit; no push is requested.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects,
with existing warnings and zero errors.
DR-019b is reserved history: its summaries/actions scope is absorbed into this same DR-019a review,
not another required child or a later implementation candidate. DR-019 remains open.
Exact next action in a fresh invocation: confirm and scope DR-019c live-navigation presentation; do not start it here.
See the [hero parity brief](work-items/DR-019a-tournament-identity.md).

### Superseded identity-only review

The initial DR-019a review on 2026-10-31 matched only the shared Avatar/title/official Tag.
Twelve tests, lint, build and four identity browser cases passed, but the user rejected the resulting
whole-card difference when switching routes. The current review includes the originally deferred summary/action
scope; the brief retains that initial evidence as history, not proof of whole-hero acceptance.

### Previous completed focus: assembly parent reconciliation

DR-017 parent reconciliation is Done with explicit user approval on 2026-10-31.
All eighteen required DR-017a-r children are Done
with recorded approval; current source and four fresh isolated light/dark 390/1440px browser cases confirm
the mounted responsive scope, shared search templates, native search Cards and anonymous Save/Edit gates.
Mobile has fourteen Cards and thirteen lineup Selects; desktop has fifteen Cards, nine slot headings and
two generator Selects (not lineup pickers). Both named search inputs are unique and Card-contained;
three summary headings and viewport fit pass in all cases, with zero page errors or GraphQL mutations.
The first audit incorrectly counted desktop generator Selects as lineup pickers; the corrected scoped
assertion passes without changing application code. This is a consumer audit, not new pixel, contrast,
keyboard, screen-reader, authenticated workflow, alternate-locale or exhaustive hydration validation.
DR-017r is complete, not deferred. Only DR-017s authenticated Save presentation remains deferred;
its literal English Save copy and the handlerless Edit/PDF integration contracts remain unchanged.
Existing native contrast failures and all child verification limits remain disclosed, not resolved.
Only the parent brief and backlog change; no application restyle, extraction or styling exception.
The user selected "Approve parent completion and commit with disclosed limits", explicitly accepting
DR-017s deferral and preserved child limits. Unchecked criteria remain unchecked; approval is not a pass.
Only this parent handoff is approved for commit; no push.
Exact next action: DR-019, confirm the supplied mounted tournament detail route and scope one child
in the next invocation. Do not begin that UI slice here. DR-017s remains separately deferred.
See the [parent reconciliation evidence](work-items/DR-017-competition-assembly.md#parent-closure-reconciliation).

### Previous completed focus: search Card parity

DR-017r is Done with explicit user approval on 2026-10-31 following the requested visual corrections.
The supplied mounted-element evidence confirms the permission-only change-team guidance below the desktop
player list. Refresh that custom surface with a native Card and make mobile captain/add-player searches
use the existing desktop Card presentation. Preserve permissions, search behavior, responsive order and
the currently handlerless Edit button; implementing its missing action is not approved by visual feedback.
All required DR-017a-r children are now Done. DR-017 remains in Review for separate parent closure approval.
The authenticated Save popup remains separately deferred as DR-017s, not part of DR-017r.
The guidance now uses a named native Card with associated existing copy and unchanged outlined Edit.
The captain Card lives in its shared template; mobile add-player gains the desktop player Card/title
without adding a mobile player list. Search behavior, responsive order and permissions are preserved.
Seventy-four tests in five affected suites pass (four new permission regressions); focused lint passes
with 41 existing warnings and zero errors; production library build and ten prerequisites pass.
Eight isolated light/dark 360/390/768/1440px cases pass named Card/native-style parity, fit, unique inputs,
search ArrowDown/Escape focus, responsive counts and anonymous gates, with zero page errors/mutations.
Six scoped captain/mobile-add screenshots were inspected; real Dutch loaded SSR and fresh client rendering pass.
Permitted post-change guidance pixels/focus/contrast remain unavailable in the anonymous browser; the
user's before-element confirms the consumer, and component tests cover the permitted gate/presentation.
No simulated browser permissions, backend/translation/style changes, dependencies or new action are introduced.
Existing native FloatLabel contrast remains DR-031; actual screen-reader, mounted English/French,
quantitative new-surface contrast, authenticated/save and exhaustive hydration remain unchecked.
The user selected "Approve completion and commit with disclosed verification limits".
Approval accepts the unavailable permitted guidance/contrast and other unchecked checks; it does not claim
they passed. Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects
with existing warnings and zero errors. Only this child implementation/tests and related handoff are approved
for commit; no push. Exact next action in a fresh invocation: reconcile DR-017 parent closure and obtain
explicit acceptance of DR-017s Save deferral and preserved child limits. Do not begin another UI slice here.
See the [DR-017r brief](work-items/DR-017r-assembly-search-card-parity.md).

### Previous focus: parent audit, superseded by user evidence

DR-017 parent reconciliation is Review on 2026-10-31. All 17 required confirmed-consumer children,
DR-017a-q, are Done with recorded approval; no further anonymous assembly restyle is warranted.
The parent brief now maps current source and mounted responsive surfaces to those children.
Four isolated Chrome cases (390/1440px, actual light/dark theme class) confirm loaded surface counts,
two searches, three summaries and preserved anonymous permission gates, with no page errors or mutations.
The first matrix sampled transient SSR/loading DOM; the corrected matrix waits for Angular's real
loaded/responsive branch before collecting evidence. This is a consumer audit, not new pixel, contrast,
screen-reader, authenticated workflow or exhaustive hydration validation.
DR-017r explicitly defers the unconfirmed authenticated Save menu and permission-only change-team block.
The Save menu still contains literal English copy; the Edit button still has no handler.
Neither is globally unused. Do not simulate permissions, create a consumer or perform mutations to redesign them.
Existing CDK SCSS is retained; no component extraction, application, translation or global-theme change.
Child contrast failures and unchecked limits remain unchanged, including DR-031 through DR-039 follow-ups.
Only the [parent brief](work-items/DR-017-competition-assembly.md) and this backlog changed.
Exact next action: obtain parent approval of the completed confirmed scope, DR-017r deferral and preserved
verification limits before marking DR-017 Done or committing. No approval or push is assumed.
After approval, the next candidate is DR-019: confirm the supplied mounted tournament detail route and scope
one child; do not start it in this invocation. A later permitted assembly route can unblock DR-017r separately.

### Previous completed focus: initial/error feedback

DR-017q is Done with explicit user approval on 2026-10-31: the mounted assembly now has native localized initial/error feedback and
a read-only retry action. Real English/Dutch/French copy and 14 new tests pass; all 319 competition tests
in 20 suites, focused lint (41 existing warnings, zero errors), library build and 10 prerequisites pass.
Eight light/dark 360/390/768/1440px cases pass layout, naming, keyboard dispatch and loading/loaded priority.
Separate 390px theme checks pass intercepted query failure/retry, real-team recovery and focus preservation:
failed retry refocuses the new button, successful retry focuses the named result region, and user-moved focus
is not stolen. Native Message leave animations required retaining the previous focused-button identity.
Dutch initial/loaded SSR and fresh hydration pass; no page errors or mutations occur in the final matrices.
Initial text contrast passes at 7.74:1 light / 9.51:1 dark. Native error text is 4.41:1 light (fails 4.5:1)
and 4.63:1 dark (passes); DR-034 retains that audit without page/global color overrides.
Four added feedback utility tokens provide spacing/action alignment; no new wrapper, SCSS or shared/theme change.
The named loaded-section focus target is a tightly coupled accessibility change, not a lineup restyle.
New locale keys and their automatically generated translation types are included.
Actual screen-reader output, mounted English/French, quantitative retry focus/icon contrast,
forced error/loading SSR, authenticated/save workflows and exhaustive hydration remain unchecked.
DR-039 records the pre-existing club/season selection-to-service mismatch; this slice preserves those gates.
See the [DR-017q brief](work-items/DR-017q-assembly-load-feedback.md).
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts the native light error contrast failure and unchecked limits; it does not claim they passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes all 34 projects
with existing warnings and zero errors. Only this slice/tests/handoff are approved for commit; no push.
Exact next action: inspect remaining confirmed consumers and reconcile DR-017 parent scope; do not start that here.
Keep DR-017 open. The permission-only change-team block still lacks a confirmed permitted consumer.

### Previous completed focus: loading feedback

DR-017p is Done with explicit user approval on 2026-10-31: the confirmed mounted loading branch has
readable existing localized status text,
polite/atomic semantics and a named native indeterminate ProgressBar.
All 305 competition tests in 19 suites (8 new), focused lint (41 existing warnings, zero errors),
library build and 10 prerequisites pass after the semantic text-contrast correction.
Eight fresh isolated Chrome light/dark 360/390/768/1440px cases pass naming, fit, loading priority,
focus preservation, Tab-to-Club and loaded branch restoration; all eight scoped screenshots were inspected.
The final matrix has zero page errors, hydration diagnostics or mutations.
Status text contrast passes at 18.20:1 light / 16.64:1 dark.
The preserved native light progress value/track contrast is 2.97:1, below 3:1; DR-038 retains the separate audit.
No services, translation assets, shared/global styles, new wrappers or completed DR-017a-o changed.
Loading utilities increase from zero to five for one shared spacing row and readable semantic text.
The real SSR response is correctly loaded with no stale loading element; forced server-loading SSR,
actual screen-reader announcements, mounted English/French, authenticated/save workflows and exhaustive
hydration remain unverified.
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts the recorded native contrast failure and unchecked limits; it does not claim they passed.
Only this slice/tests/handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes across all 34 projects
with existing warnings and zero errors.
See the [DR-017p brief](work-items/DR-017p-assembly-loading-feedback.md).
Exact next action in a fresh invocation: confirm and scope DR-017q's load-error/unselected feedback
using the mounted assembly route and real service gates.
Do not start DR-017q here.
The permission-only change-team block has no click handler and was not mounted for the supplied anonymous route.
Do not redesign it without confirming an actual permitted consumer. Keep DR-017 open.

### Previous completed focus: confirmation dialog

DR-017o is Done with explicit user approval on 2026-10-31: the mounted confirmation dialog has a translated title,
named header dismissal, responsive gutters and visible native Cancel/Agree actions via PrimeNG's named footer.
The previously missing footer was an obsolete template-query usage, not a missing application consumer.
All 297 competition tests in 18 suites (11 new), focused lint (41 existing warnings, zero errors),
library build and 10 prerequisites pass. Eight fresh light/dark 360/390/768/1440px cases pass naming,
fit, initial cancellation focus, Escape and focus return, with zero page errors or mutations.
Separate 390px theme checks pass Tab containment, Space/Enter, header/footer cancellation,
browser-local no-network pending-action dispatch, warning-only content and long-message scrolling.
Dutch SSR and fresh responsive hydration pass. Scoped utility tokens increase from zero to seven for
width cap/gutters and the wrapping footer row. No new wrapper, translation asset, stylesheet or theme change.
Native light Agree normal/keyboard text contrast fails at 3.65:1; native dark Cancel focus-ring contrast
fails at 1.40:1. DR-033 retains these audits; native Message contrast remains DR-034.
Screen-reader output, header-close quantitative contrast, mounted English/French, actual authenticated/save
success/error workflows, drag/resize interaction and exhaustive hydration remain unverified.
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts the recorded native contrast failures and unchecked limits; it does not claim those checks passed.
Only this slice/tests/handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes across all 34 projects
with existing warnings and zero errors.
Exact next action in a fresh invocation: inspect remaining mounted assembly surfaces and reconcile DR-017's
remaining scope before selecting one further child. Do not reopen completed DR-017a-o or begin that child here.
See the [DR-017o brief](work-items/DR-017o-assembly-confirmation-dialog.md). Keep DR-017 open.

### Previous completed focus: mobile substitutes

DR-017n is Done with explicit user approval on 2026-10-31: the mounted mobile substitutes picker uses a named Card,
translated existing prompt, native fluid sizing and stable full-name option identities.
All 286 competition tests in 18 suites (8 new), lint (41 existing warnings, zero errors), library build
and 10 prerequisites pass. Six fresh mobile light/dark 360/390/768px cases verify names, prompt,
focus, native sizing and the mounted eight-option baseline; four 820/1440px cases retain desktop.
Placeholder contrast passes at 4.87:1 light / 6.65:1 dark. Separate fresh 390px light/dark checks pass
keyboard assignment/Delete clearing, sequential appends/form arrays, exclusion, pointer selection/clear,
Escape, Tab order, long-name option/value fit and empty/loading/unloaded gates.
Dutch SSR and fresh responsive hydration pass. The final layout matrix reports no page errors or NG0955.
Existing append-picker clearing does not remove an appended substitute; DR-036 retains functional parity work.
Existing English empty-result feedback remains DR-037. No shared/global/backend/translation changes or exceptions.
Auth/save workflows, actual screen-reader output, quantitative focus/option/selected-value contrast,
exhaustive hydration and interaction-at-every-width coverage remain unverified.
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts unchecked limits; it is not evidence that unperformed checks passed.
Post-approval `npx nx run-many --target=lint --output-style=static` passes across all 34 projects
with existing warnings and zero errors. Only this slice/tests/handoff are approved for commit; no push.
Exact next action: confirm and scope one remaining mounted assembly surface, such as confirmation
dialog chrome/actions, excluding completed DR-017a-n. Do not start that child here.
See the [DR-017n brief](work-items/DR-017n-assembly-mobile-substitutes.md). Keep DR-017 open.

### Previous completed focus: mobile doubles

DR-017m is Done with explicit user approval on 2026-10-31: the four mounted mobile doubles surfaces
use named native Cards and one repeated
Select block. After user feedback, native translated select-player placeholders are the only visible
prompts; eight distinct accessible slot/position names remain without extra visible labels.
Completed full-name templates/values,
indexed form/filtering behavior and excluded desktop/singles/substitutes remain unchanged.
All 278 competition tests in 17 suites (11 new), focused lint (41 existing warnings, no errors),
library build and 10 prerequisites pass. Six fresh mobile light/dark 360/390/768px cases verify
names, keyboard assignment/Delete clearing, partner exclusion, Escape, Tab order and long-name fit.
Four desktop 820/1440px theme cases, additional 390px pointer/empty/loading/unloaded checks and Dutch
SSR/fresh hydration pass. The complete matrix reports zero page errors, NG0955 warnings or mutations.
Final placeholders pass contrast at 4.87:1 light / 6.65:1 dark; selected values at 13.61:1 / 16.00:1.
Scoped authored utility tokens increase from three to six for necessary heading/position spacing.
All listed Nx/browser/SSR checks were rerun after removing visible labels.
Actual screen-reader output, quantitative focus/option contrast, exhaustive hydration,
mounted English/French and authenticated/save checks remain unverified. DR-037 records the existing
English native empty-result copy on the Dutch route. No styling exceptions or dependencies.
The user selected "Approve completion and commit with the disclosed verification limits" after the compact correction.
Approval accepts the unchecked limits; it is not evidence that unperformed checks passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes across all 34 projects,
with existing warnings and zero errors.
Exact next action in a fresh invocation: confirm/scope one mounted mobile substitutes surface child,
excluding completed DR-017a-m. Keep DR-017 open; do not start it here.
See the [DR-017m brief](work-items/DR-017m-assembly-mobile-doubles.md).

### Previous completed focus: mobile singles

DR-017l is Done with explicit user approval on 2026-10-31 after fixing user-reported NG0955 warnings.
The adapter now preserves each player's ID for existing native `dataKey="id"` tracking.
All 267 competition tests in 16 suites (20 new), focused lint (41 existing warnings, no errors),
library build and 10 prerequisites pass. Six fresh mobile theme/width cases open/reopen/select all 13
controls, verify nonempty unique native keys and full-name selected values, and report zero NG0955
console warnings or page errors. The real mounted eight-option baseline is also checked in every case.
The earlier scope/evidence below remains historical:
user feedback explicitly extended full-name display to all mobile lineup
selectors (singles, doubles and substitutes). One shared option/value template now names and wraps all 13.
Only naming/wrapping is extended; doubles/substitute surfaces and behavior remain unchanged.
Final verification passes all 266 competition tests in 16 suites (19 new), focused lint (41 existing warnings),
library build and 10 prerequisites. Six fresh mobile theme/width cases verify actual full-name options and
selected values in all 13 controls, original doubles/substitute values and long-name fit. Four unchanged desktop
theme/width cases, final Dutch SSR and hydration pass with no page errors or mutations.
Scoped all-mobile selector static tokens increase from five to nine; wrapping is authored only once.
The following additional interaction/contrast evidence describes the initial singles implementation:
the four mounted mobile singles selectors share named native Cards and fluid Selects.
Localized headings/placeholders and full-name options/values replace unnamed first-name-only controls.
A typed label/value adapter reuses the existing full-name callback and retains original player form values.
Existing options/filtering, standalone values, assignment/clearing and form synchronization remain unchanged.
All 260 competition tests in 16 suites (13 new), focused lint (41 existing warnings, no errors),
library build and 10 prerequisites pass. Six mobile 360/390/768px light/dark browser cases verify
keyboard selection, Delete clearing, pointer clearing, Escape, Tab order, names and long-option/selected wrapping.
Four 820/1440px theme cases retain desktop singles; final Dutch SSR and fresh hydration pass.
Selected-text contrast passes at 13.61:1 light / 16.00:1 dark; no page errors or GraphQL mutations.
Initial singles-only authored class tokens increased from one to seven before the shared-template correction.
No styling exceptions, dependencies, shared/theme/service/backend/translation changes or commits.
Screen-reader output, quantitative focus-ring/placeholder/option contrast, exhaustive hydration,
mounted English/French and authenticated/save workflows remain unverified.
DR-036 records existing mobile replacement/duplicate-rule gaps separately; no functional fix is hidden here.
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts the recorded limits; it does not establish that unchecked checks passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval `npx nx run-many --target=lint --output-style=static` passes for all 34 projects,
with existing warnings and no errors.
Exact next action in a fresh invocation: confirm/scope one mounted mobile doubles surface group,
preserving the now-completed full-name presentation in all mobile selectors and excluding completed DR-017a-l.
Keep DR-017 open.
See the [DR-017l brief](work-items/DR-017l-assembly-mobile-singles.md).

### Previous completed focus: player summaries

DR-017k is Done with explicit user approval on 2026-10-30: the mounted base/titular summaries now share one native
Card/list template. Validation-derived order, indices, rankings/sums and exemptions remain intact.
Named regions, wrapping names and localized native exemption Tags replace duplicated Fieldsets/palette icons.
Static layout/color class tokens drop from 26 to 25; mobile Cards size to content after a verified flex-basis fix.
All 247 competition tests in 15 suites (10 new), focused lint (41 existing warnings, no errors),
library build and 10 prerequisites pass. Mounted browser checks cover eight theme/width cases,
keyboard/focus/hover/Escape, long names, M/F/MX/zeroes and empty/loading/unloaded states.
Text contrast passes at 19.87:1 light / 16.00:1 dark; exemption icons pass at 4.52:1 / 9.31:1.
Final Dutch SSR and fresh mounted hydration pass with no page errors or GraphQL mutations.
This also resolves DR-017j's previously unavailable final grouping SSR recheck.
Native Tooltip association remains absent; the complete exemption is the Tag's accessible name.
DR-033 retains the shared native Tooltip audit, now including this Tag consumer.
Actual screen-reader output, exhaustive focus/hover/hydration, mounted English/French and authenticated/save
workflows remain unverified. Completed children, controls, services, shared components, theme and assets are unchanged.
No styling exceptions or dependencies. The user approved completion/commit with the disclosed verification limits.
Approval accepts those limits; it does not mean unperformed checks passed. Only this slice and its handoff
are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings and no errors.
See the [DR-017k brief](work-items/DR-017k-assembly-player-summaries.md).
Exact next action in a fresh invocation: confirm/scope one remaining mounted mobile lineup selector group (for example singles),
excluding completed DR-017a-k. Keep DR-017 open; do not start that child here.

### Previous completed focus: captain/add-player searches

DR-017j is Done with explicit user approval on 2026-10-30 after clarified visual feedback:
desktop captain has a separate native Card above
the player-pool Card, while add-player is inside the player-pool Card below its list.
This explicitly extends the slice to desktop Card content grouping;
the completed pool's heading, availability, rows, disclosure and CDK contracts remain unchanged.
The mounted captain/add-player searches reuse two native templates across mobile/desktop.
Each control is styled once without a new component wrapper; stable input IDs associate translated labels.
One full-name callback names options and selected values consistently, distinguishing identical first names.
Existing local regular/backup searching, captain ID assignment, add-player dispatch and force selection remain.
Two wrapping utilities per suggestion prevent long full names from overflowing the narrow viewport.
Scoped static class tokens increase from four to seven: four suggestion-wrapping tokens and three layout tokens
for spacing inside the player Card. Four old spacing wrappers are removed; existing outer gaps remain.
All 237 competition tests in 14 suites (22 new search tests), focused lint (41 existing warnings, no errors),
library build and 10 prerequisites pass. Isolated Chrome verifies both searches in eight 390/820/1280/1440px
light/dark cases: labels, long names, overlay fit, keyboard selection, Escape, empty results and Tab clearing.
Mounted hydration has no page errors or GraphQL mutations; pool availability and backup disclosure also pass.
Dutch SSR passed before the grouping correction. The final SSR recheck could not connect because port 3000
stopped responding after all eight browser cases; recheck it when the user-managed server is available.
Native suggestion text contrast passes at 19.87:1 light / 16.00:1 dark; focused label contrast fails in light
at 2.66:1 and passes in dark at 10.22:1. Existing DR-031 retains the shared native label audit; no overrides added.
Screen-reader output, exhaustive focus/hover/hydration, mounted English/French and authenticated/save workflows
remain unverified. Completed DR-017a-i, lineup selectors, services, shared components, theme and translation assets
remain unchanged. No dependencies or styling exceptions.
See the [DR-017j brief](work-items/DR-017j-assembly-player-searches.md).
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts these limits, including the unperformed final SSR recheck; it does not mean they passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings, no errors.
Exact next action in a fresh invocation: confirm/scope one remaining mounted DR-017 information-panel surface,
with the base-player summary as the next candidate, excluding completed DR-017a-j. Do not start it here.
DR-017 remains open. Recheck final Dutch SSR when the user-managed port 3000 is available.

### Previous completed focus: partner combinations

DR-017i is Done with explicit user approval on 2026-10-30: the mounted desktop partner-combinations disclosure
now has responsive named controls,
native icon-only `button[pButton]` refresh with busy/disabled feedback, native Table size/striping and statistic Tags.
The existing Fieldset, data visibility, range/weeks, forced refresh, filtering, sorting and pagination remain.
All 215 competition tests in 13 suites, focused lint (41 existing warnings, no errors), library build and
10 prerequisites pass. Isolated Chrome verifies six desktop theme/width cases and two unchanged mobile cases,
synthetic long names, filtering/empty/clear, paging, initial keyboard sorting/Select, refresh/busy and zero stats.
Tag contrast passes; Dutch SSR and mounted hydration have no page errors or GraphQL mutations.
Native Fieldset expansion removes Select/header tab stops: new DR-035 records this dependency-level issue.
Actual screen-reader output, exhaustive focus/contrast/hydration, mounted English/French and authenticated/save
workflows remain unchecked. Static utility tokens increase 10 to 12 for flexible control widths/wrapping;
two palette bindings and legacy Table classes are removed. No styling exceptions or dependencies.
Completed DR-017a-h, mobile selectors, services, translations, shared components and theme remain unchanged.
User review requested restoring the baseline toolbar: icon-only refresh, one search placeholder and full-width
controls rather than visible labels and a four-column grid. That correction is implemented and reverified:
12 desktop theme/width/range cases, two unchanged mobile cases, focus Tooltip/Escape, refresh/filter/busy,
accessible names and all 215 tests/lint/build pass again.
See the [DR-017i brief](work-items/DR-017i-assembly-partner-combinations.md).
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts those limits; it is not evidence that failed or unperformed checks passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings, no errors.
Exact next action in a fresh invocation: confirm/scope a remaining mounted DR-017 assembly surface, with
captain/add-player controls as the next candidate, excluding completed DR-017a-i. Do not start it here.
DR-017 remains open.

### Previous completed focus: validation overview

DR-017h is Done with explicit user approval on 2026-10-30: the mounted validation overview uses a named native Card
and error/warn/success Messages.
The existing template is reused in the confirmation dialog, without a new wrapper or duplicate heading IDs.
Repeated validation codes and refreshed parameters render correctly; rules and error-before-warning order remain.
Scoped authored class tokens drop from 14 to 9, removing three palette colors and an unnecessary wrapper.
All 197 competition tests in 12 suites, focused lint (41 existing warnings, no errors), library build and its
10 prerequisites pass. Isolated Chrome verifies 24 cases at 390/820/1280/1440px in both themes, success/mixed/warning
states, long content wrapping, diagnostic updates, dialog reuse/focus/Escape cancellation, unchanged mobile
selectors and Dutch SSR. No browser page errors or GraphQL mutations.
Native Message text fails AA: light success 3.16:1, error 4.44:1, warn 2.85:1; dark error 4.40:1.
Dark success/warn pass at 6.48:1/7.49:1. DR-034 records the separate native Message contrast audit.
Actual screen-reader output, exhaustive hydration, mounted English/French and authenticated/save workflows remain
unchecked. No styling exceptions, overrides, dependencies, backend or translation asset changes.
Completed DR-017a-g and other assembly surfaces remain unchanged.
See the [DR-017h brief](work-items/DR-017h-assembly-validation-overview.md).
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts those limits; it is not evidence that failed or unperformed checks passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings, no errors.
Exact next action in a fresh invocation: confirm/scope one remaining mounted assembly surface (for example
partner combinations), excluding completed DR-017a-h. DR-017 remains open; do not start another child here.
The unrelated generated translation change is preserved.

### Previous completed focus: generation controls

DR-017g is Done with explicit user approval on 2026-10-30 after the requested native `button[pButton]` correction.
The mounted desktop assembly generation controls use a native named Card, fluid controls
and hover/focus strategy Tooltips. Strategies, time-range values, conditional weeks, loading/disabled and local
clear/form contracts are preserved; scoped static authored class tokens drop from 26 to 12.
Ten remaining tokens cover layout/typography; native icon/spinner classes replace deprecated inputs.
All 186 competition tests in 11 suites, focused lint (41 existing warnings, no errors), library build and its
10 prerequisites pass again after correction. Isolated Chrome reverifies all six 820/1280/1440px theme cases,
native Button names, busy/spinner/disabled states, keyboard Select opening,
Tooltips/Escape/Tab, local random generation/clearing, no-player disabling and Dutch SSR without mutations/errors.
Unchanged 390px mobile retains 13 Selects and no generation controls in both themes.
Preserved native light-mode Button text fails 4.5:1 at 2.28-3.76:1; focused FloatLabel fails at 2.66:1.
DR-031 retains the label audit; new DR-033 records native Button text/focus contrast and Tooltip association.
Actual screen-reader output, exhaustive hydration, mounted English/French, authenticated/save and quantitative
focus-ring painted-area checks remain unchecked. No styling exceptions, overrides or dependencies.
Completed children, mobile selectors, validation, partner combinations, services and theme remain unchanged.
The unrelated generated translation change is preserved.
See the [DR-017g brief](work-items/DR-017g-assembly-generation-controls.md).
The user selected "Approve completion and commit with the disclosed verification limits".
Approval accepts those limits; it is not evidence that failed or unperformed checks passed.
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings, no errors.
Exact next action in a fresh invocation: confirm/scope one mounted validation-presentation child, excluding all
completed DR-017a-g surfaces. Do not start it here. DR-017 remains open.

### Previous completed focus: substitutes

DR-017f is Done with explicit user approval on 2026-10-30: the mounted desktop substitutes container uses a native Card,
localized named heading and explicit empty state. Completed chrome/rows/pool/doubles/singles, CDK sorting/drop
contracts, lineup restrictions and local forms are preserved. Scoped authored class tokens drop from 18 to 12.
All 175 competition tests in 10 suites, focused lint (41 existing warnings, no errors), library build and its
10 prerequisites pass. Isolated Chrome verifies empty/multiple synthetic substitutes and long names at
820/1280/1440px in both themes, warning hover/focus Tooltips, Escape, Tab, visible native focus, real pointer
pool copy/return and local form synchronization. Unchanged 390px retains 13 Selects and no desktop rows in both themes.
Minimum scoped text contrast is 19.87:1 light / 16.00:1 dark; warning icon contrast against its composited Tag
fill is 4.52:1 / 9.36:1. Dutch SSR returns the named Card; no browser page errors or GraphQL mutations.
Screen-reader output, exhaustive hydration, mounted English/French, authenticated/save workflows and quantitative
native focus-ring painted-area/contrast remain unchecked. No styling exceptions, overrides or dependencies.
The user selected "Approve completion and commit with the disclosed verification limits".
Approval is not evidence that unchecked checks passed. Only this slice, its tests and handoff are approved
for commit; no push. Post-approval repository-wide lint passes across all 34 projects with existing warnings,
no errors. See the [DR-017f brief](work-items/DR-017f-assembly-substitutes.md).
Exact next action in a fresh invocation: confirm/scope one mounted generation-controls child, excluding completed
chrome/rows/pool/doubles/singles/substitutes. Do not start it here. DR-017 remains open.

### Previous completed focus: singles

DR-017e is Done with explicit user approval on 2026-10-30: the four mounted desktop singles-slot containers now use
native Cards, localized named headings/empty states, and accessible success/danger statistic Tags.
Completed player rows, CDK contracts, singles rules, pool copy/return, scalar local forms and mobile selectors
are preserved. Only the singles loop changes; authored class tokens drop from 29 to 21 and two palette bindings
are removed. No token/PassThrough overrides, host classes, styles, dependencies or operational mutations.
All 165 competition tests in nine suites, focused lint (41 existing warnings, no errors), and library build
with 10 prerequisites pass. Isolated Chrome verifies 820/1280/1440px in both themes, synthetic empty/occupied
slots, long names, missing/present statistics, native focus, hover/focus Tooltips, Escape, Tab, real pointer
copy/return and scalar form synchronization. Unchanged 390px retains 13 Selects and no desktop rows/Cards.
Minimum scoped text contrast is 19.87:1 light / 16.00:1 dark; Tag text 4.57:1 / 10.07:1 and Tooltip text
13.61:1 / 9.95:1. Dutch SSR returns all four named Cards; browser reports no page errors or GraphQL mutations.
Screen-reader output, exhaustive hydration, mounted English/French, authenticated/save workflows and quantitative
native focus-ring painted-area/contrast verification remain unchecked. Approval is not evidence that they passed.
The user selected "Approve completion and commit with the disclosed verification limits".
Only this slice, its tests and repository handoff are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings and no errors.
Exact next action in a fresh invocation: confirm/scope one mounted desktop substitute-container child,
without reopening completed rows/pool/doubles/singles. DR-017 remains open; no second slice is started here.
See the [DR-017e brief](work-items/DR-017e-assembly-singles-slots.md).

### Previous completed singles prerequisite

DR-017d is Done with explicit user approval on 2026-10-30, after the requested correction restoring native
success/danger statistic Tags (success at >=50%, danger below).
The four confirmed mounted desktop doubles-slot containers use native Cards,
localized named headings/empty states, and semantic keyboard-accessible statistics.
CDK contracts, completed player rows, pool copying/return, lineup rules, and local forms are preserved.
Authored doubles-loop class tokens drop from 43 to 33; four dynamic palette bindings are removed.
All 153 competition tests, focused lint (41 existing warnings, no errors), and library build with 10 prerequisites pass.
Isolated Chrome verifies actual 820/1280/1440px in both themes, empty/one/full synthetic slots, long names,
accessible regions, hover/focus Tooltips, Escape dismissal, Tab movement, real pointer drag/return and form sync.
Final scoped plain-text contrast is 4.87:1 light / 6.65:1 dark.
Native Tag text contrast is 4.57:1 success / 5.30:1 danger light, 10.57:1 success / 8.77:1 danger dark.
Native focus contrast is 19.03:1 / 16.47:1 against the Card and at least 15.58:1 / 12.78:1 against Tag fills.
The final Tag matrix reverifies widths, themes, keyboard Tooltips, wrapping and SSR; initial neutral captures
are superseded. No styling overrides are introduced.
The unchanged 390px branch retains 13 Selects and no player rows/Cards in both themes.
Dutch SSR returns all four named Cards; browser checks have no page errors or GraphQL mutations.
Actual screen-reader output, exhaustive hydration, mounted English/French, authenticated/save workflows and
operational populated lineup records remain unchecked; approval is not evidence that they passed.
The user selected "Approve completion and commit with the disclosed verification limits".
Only DR-017d implementation, tests and repository handoff are approved for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings and no errors.
Singles/substitutes, mobile selectors, generator, validation, shared/theme/backend/assets remain unchanged.
No token/PassThrough overrides, new host classes, SCSS, styling substitutes, dependencies, or mutations are introduced.
Exact next action in a fresh invocation: confirm and scope one mounted desktop singles-slot child,
excluding completed rows, pool and doubles. DR-017 remains open.
The [DR-017d brief](work-items/DR-017d-assembly-doubles-slots.md) preserves final Tag evidence and unchecked limits.
Do not reopen DR-017a/b/c/d or begin another implementation child here.

### Previous completed focus

DR-017c is Done with explicit user approval on 2026-10-30: the mounted desktop assembly player pool uses a native Card,
named availability Checkboxes, a keyboard-operable backup Button, and an explicit localized empty state.
The eight live names/ranks match baseline; synthetic backups verify the conditional branch without mutations.
CDK IDs/data/connections, selection behavior, pool copy/return, and local form synchronization pass.
The user requested no `[dt]`, `[pt]`, or host classes; all scoped token overrides are removed.
No styling substitute or shared/theme change is introduced. Pool template class tokens drop from 40 to 23.
All 141 competition tests, focused lint (41 existing warnings), and library build with 10 prerequisites pass.
Installed Chrome verifies actual 820/1280/1440px in both themes, keyboard selection/disclosure, full names,
accessible names, native keyboard focus, pointer drag/return, explicit empty state, and Dutch SSR again after correction.
Minimum text contrast is 4.87:1 light / 6.65:1 dark; checked Checkbox border/focus is 3.65:1 / 10.22:1;
native unchecked border fails at 1.48:1 / 1.40:1. Disclosure focus is 8.46:1 light (pass), 1.40:1 dark (fail).
Those native contrast failures remain unchecked; the user accepted them as completion limits, not passing checks.
Separately scoped DR-032 work remains open.
The unchanged 390px branch retains 13 Selects and no player rows in both themes.
Actual screen-reader output, exhaustive hydration, mounted English/French, authenticated/save workflows,
and operational backup/empty records remain unchecked. Approval is not evidence that they passed.
The user selected "Approve completion and commit with the disclosed native contrast and verification limits".
Only DR-017c implementation, tests, and repository handoff are authorized for commit; no push.
Post-approval repository-wide lint passes across all 34 projects with existing warnings and no errors.
The completed player row is reused unchanged.
Slots, mobile selectors, captain/add-player controls, summaries, generator, validation, partner statistics,
theme, backend, and translation assets are excluded.
Exact next action: confirm and scope one mounted desktop game-slot container child in a fresh invocation,
excluding the completed rows and pool. DR-017 remains open.
Native Checkbox/secondary Button contrast, including the disclosed remaining pool failures, is tracked as DR-032,
not a hidden shared/theme change. The no-override correction and subsequent explicit approval are recorded separately
in the [brief](work-items/DR-017c-assembly-player-pool.md). Do not reopen DR-017c or start another child here.

### Earlier completed focus

DR-017b is Done with explicit user approval on 2026-10-30, after removing host styling and reverifying the correction.
The existing input-only assembly player row is refreshed once for its five pool/slot call sites.
Native warning Tags replace palette-colored icons, with localized names and hover/focus Tooltips.
Names wrap without truncation; ranking rules and parent CDK bindings are preserved.
Template class tokens drop from 22 to 11; the row-only SCSS rule/file is removed without host styling.
All 130 competition tests, focused lint (41 existing warnings), and library build with 10 prerequisites pass.
Headless Chrome verifies actual 820/1280/1440px in both themes, all five synthetic row consumers,
accessible names, native focus, hover/focus Tooltips, Escape dismissal, and a real CDK pool-to-double drag/form sync.
The eight live pool names/rankings match baseline; 390px retains the unchanged mobile branch with no player rows.
Final minimum ranking/name contrast exceeds 18:1 light and 15:1 dark; warning icon contrast exceeds 4.5:1/8.6:1.
Initial muted ranking contrast was 4.46:1 on the pool, fixed locally with semantic normal text color.
Populated Dutch SSR returns eight rows; the browser matrix has no page errors.
The user selected "Approve completion and commit with the recorded verification limits".
Actual screen-reader output, mounted English/French switching, exhaustive hydration, and full lineup/save workflows
remain unchecked; approval is not evidence that they passed.
Post-approval repository-wide lint passes across all 34 projects with existing warnings, no errors.
Pool/slot containers, mobile selectors, generator, validation, partner statistics, theme, backend, and translation
assets are unchanged. DR-017a remains Done.
Only [DR-017b](work-items/DR-017b-assembly-player-row.md) and its handoff are approved for commit; no push is authorized.
Exact next action in a fresh invocation: confirm and scope one mounted DR-017 player-pool/slot container child,
excluding the completed row component. Do not reopen DR-017b or begin another implementation slice here.
DR-017 remains open.

DR-017a is Done with explicit user approval on 2026-10-30: the mounted `/competition/assembly` heading/filter chrome
and the user's requested desktop time-range translation correction.
The decorative English eyebrow and hand-built filter surface are replaced by a localized heading, native Card,
responsive fluid controls, persistent semantic labels, and explicit accessible Select names.
The authenticated save-menu trigger uses the existing localized Save name.
Authored chrome class tokens drop from 41 to 33; two local SCSS rules are retired without new styles.
All 112 competition tests, focused lint (41 existing warnings), repository-wide lint across 34 projects,
and app build with 29 prerequisites pass.
Headless Chrome verifies actual 390/1280/1440px, both themes, and unselected/populated query-restored filter Cards.
Minimum measured text contrast is 4.87:1 light and at least 5.69:1 dark; club focus border is 3.65:1/10.22:1.
Native season keyboard selection, live club/team/encounter reads, three component-tested locales, and Dutch SSR pass.
Actual authenticated workflows, operational download/save, screen-reader output, mounted English/French switching,
and exhaustive hydration remain unchecked; approval is not evidence that they passed.
The user approved commit after fixing the desktop translations.
Both mounted time-range Selects now use native named templates and localized accessible names;
three real-locale component tests and mounted Dutch 1440px light/dark option-selection checks pass.
Generation heading/buttons already use the correct translations. Translation assets and backend remain unchanged.
Only DR-017a, the requested template correction, tests and handoff are authorized for commit; no push.
The native FloatLabel focused label failed light contrast at 2.66:1 before persistent labels replaced it here;
shared consumer auditing is deferred as DR-031.
Except for that named-template correction, player pools/slots, generator and partner statistics, service logic,
validation dialog, shared components,
theme, backend, and translations are excluded.
The historical next action to scope one mounted player-pool/slot child is fulfilled by DR-017b above.
Do not reopen DR-017a.
DR-017 remains open until its required children are scoped and complete.
See the [parent](work-items/DR-017-competition-assembly.md) and [child brief](work-items/DR-017a-assembly-page-chrome.md).

DR-016 is Done with explicit user approval on 2026-10-30 after a documentation-only consumer audit.
DR-016a through DR-016g remain Done and are not reopened.
The supplied competition mounts 12 sub-events and 26 draw links, all POULE; qualification has conditional route wiring
but no confirmed live instance in that competition. Defer qualification styling without adding a consumer or fixture.
This does not establish that qualification is globally unused.
Parent reconciliation, formatting, whitespace, and 76 inline local-link checks pass.
The user selected "Approve parent completion and commit with the recorded verification limits".
Qualification deferral and all unchecked parent criteria remain unverified; approval is not evidence that they passed.
Only the parent brief and backlog are authorized for this commit; no push is authorized.
Exact next action: confirm and scope one mounted DR-017 assembly child in a fresh invocation, not here.
If a real qualification URL is later supplied, inspect it before scoping a separate child; do not restart completed work.
See the [parent brief](work-items/DR-016-competition-draws.md).

DR-016g is Done with explicit user approval on 2026-10-30: the table uses league standings terminology,
not a generic classification.
Dutch uses Stand/Plaats; French uses Classement/Rang; aligned empty copy names the teams and series.
English Standings/Position and numeric ordering remain unchanged.
All 101 competition tests and focused lint pass (41 existing warnings).
The correct API endpoint `/api/v1/translate/i18n/:locale` returns updated Dutch/French copy and unchanged English.
The mounted Dutch page exposes Stand as heading/region, Plaats as first column, and positions 1 through 9.
Mounted French/English switching via browser cookie assignment did not change the Dutch page; do not claim it passed.
The user selected "Approve and commit with the recorded verification limits".
Unchecked criteria remain unverified; approval is not evidence that they passed.
Only DR-016g and its handoff are authorized for commit; no push is authorized.
Post-approval repository-wide lint passes across all 34 projects (29 cached results, existing warnings).
DR-016f remains Done at its approved commit.
Exact next action for a fresh invocation: confirm a mounted qualification consumer before scoping another DR-016
child; otherwise record its deferral and reconcile remaining parent acceptance.
See the [brief](work-items/DR-016g-standings-terminology.md).

DR-016f is Done with explicit user approval on 2026-10-30: the mounted poule standings section has one localized h2,
without the duplicate English eyebrow or decorative rule. Outer utility tokens drop from nine to one.
All 101 competition tests, focused lint (41 existing warnings), and app build with 29 prerequisites pass.
All nine ordered rows, 158 ordered links, 72 encounter cards, and 72/20/52/9 totals match baseline.
Populated and synthetic-empty light/dark checks fit at narrow/wide widths; heading contrast, accessible names,
keyboard scrolling, three component-tested locales, and populated Dutch SSR pass.
The integrated browser's requested 1280px width sometimes resets to 1180px; actual widths are disclosed in the brief.
Actual screen-reader output, operational empty records, exhaustive hydration, and role/sync workflows remain unchecked.
The existing input-only PouleDrawComponent has one application consumer; no abstraction was added.
Qualification, shared components, theme, translations, and backend are unchanged.
The user selected "Approve completion and commit with the recorded verification limits".
Unchecked criteria remain unverified; approval is not evidence that they passed.
Post-approval repository-wide lint passes across all 34 projects (34 cached results, existing warnings).
Only DR-016f and its handoff are authorized for commit; no push is authorized.
The next invocation should confirm a mounted qualification consumer before scoping another DR-016
child; if none exists, record its deferral and reconcile remaining parent acceptance rather than adding a consumer.
See the [brief](work-items/DR-016f-standings-section-chrome.md).

DR-016e is Done with explicit user approval on 2026-10-30: the mounted competition draw loading, error,
and overall-empty states use native PrimeNG.
Guarded resource reads allow the existing load error to render; a browser-intercepted failure and recovery pass.
All 95 competition tests, focused lint (41 existing warnings), and app build with 29 prerequisites pass.
After approval, repository-wide lint passes across all 34 projects (34 cached results, existing warnings).
Synthetic states fit at 390px/1280px in both themes; error and empty text contrast, accessible names,
and populated SSR checks pass. At 320px the unchanged shared header overflows; follow-up DR-030 is in Backlog.
Actual screen-reader output, operational empty records, exhaustive hydration, and role/sync workflows remain unchecked.
The user selected "Approve completion and commit with the recorded verification limits"; unchecked criteria remain
unverified. Only this slice and its handoff are authorized for commit; no push is authorized.
The historical next action to scope standings outer-section chrome is fulfilled by DR-016f above.
Do not restart DR-016e.
See the [brief](work-items/DR-016e-draw-states.md) for precise evidence and remaining checks.

DR-016d is Done with explicit user approval on 2026-10-28: the mounted competition draw's played/upcoming chrome
uses native Cards
and single localized semantic headings/counts. Authored shell/header utilities drop from 44 to 24.
All 88 competition tests, focused lint (41 existing warnings), and app build with 29 prerequisites pass.
All 158 ordered links, nine standings, 20/52 encounter cards, and 72/20/52/9 statistics match baseline.
Light/dark at 390px/1280px, six inspected header screenshots, header/count contrast, accessible headings,
three mounted locales, and localized populated SSR pass on the isolated port-3001 app preview.
The original port-3000 watcher retained an earlier corrected template error; it was preserved, not restarted.
The validation helper is stopped after checks. No shared source, translation asset, backend, or theme changed.
Adjacent shared expansion Button keyboard reachability passes, but its unchanged dark focus outline is only 1.40:1.
Actual screen-reader output, operational empty records, role/sync workflows, and exhaustive hydration remain unverified.
The user selected "Approve completion and commit with the recorded verification limits".
Unchecked criteria remain unverified; approval is not evidence that they passed.
Repository-required lint passes across all 34 projects (34 cached results, existing warnings, no errors).
Only the scoped implementation/tests/handoff commit is authorized; no push is authorized.
The stale port-3000 watcher may still need restarting under user control for local inspection.
The historical next action to scope a mounted loading/error/overall-empty child is fulfilled by DR-016e above.
Do not restart DR-016d.
DR-016a/b/c remain Done; DR-016 remains open.
See the [brief](work-items/DR-016d-encounter-section-chrome.md) for exact evidence and remaining checks.

DR-016c is Done with explicit user approval on 2026-10-28: the four mounted competition draw hero statistics
use restrained div/span totals
and existing translations, preserving counts/order/team fallback.
All 80 competition tests, focused lint (41 existing warnings), and app build with 29 prerequisites pass.
Rendered utility tokens drop from 66 to 44. All 157 current ordered links, nine standings,
and 72/20/52/9 totals match the invocation's baseline.
Light/dark at 390px/1280px fit; all four hero screenshots were inspected.
Contrast, accessible text, adjacent keyboard focus, three mounted locales, and localized populated SSR pass.
Actual screen-reader output, operational empty records, role/sync workflows, and exhaustive hydration remain unverified.
No shared components, translation assets, backend, or theme changed.
The user selected "Approve completion and commit with the recorded verification limits".
Unchecked criteria remain unverified; approval is not evidence that they passed.
After approval, repository-required lint passes across all 34 projects with existing warnings and no errors.
Only the scoped implementation/tests/handoff commit is authorized; no push is authorized.
The historical next action to scope one mounted section-chrome child is fulfilled by DR-016d above.
Do not restart DR-016c.
See the [brief](work-items/DR-016c-draw-statistics.md) for precise commands and evidence.
Do not begin another implementation slice in this invocation; DR-016 remains open.

DR-016b is Done with explicit user approval on 2026-10-28: the mounted competition draw hero identity/actions use
native secondary Tags and an
external-link Button, preserving the title/fallback, optional metadata, destination, and sync configuration.
All 74 competition tests, focused lint (41 existing warnings), and app build with 29 prerequisites pass.
Identity/action utility tokens drop from 57 to 17. All 158 ordered page links, nine standings, and statistics
match baseline. Light/dark 390px/1280px fit, keyboard focus/intercepted Enter, accessible naming, contrast,
three localized mounted reloads, and populated SSR pass. Four screenshots were inspected.
Actual screen-reader output, operational missing metadata, sync/role workflows, exhaustive hydration, and
every hover/active state remain unverified. No backend, translation assets, shared components, or theme changed.
The user selected "Approve completion and commit with the recorded verification limits".
Unchecked criteria remain unverified; approval is not evidence that they passed.
Repository-required lint passes across all 34 projects with existing warnings and no errors.
Only the scoped implementation/tests/handoff commit is authorized; no push is authorized.
The historical next action to scope a separate draw-statistics child is fulfilled by DR-016c above.
Do not restart DR-016b.
See the [brief](work-items/DR-016b-draw-hero.md) for precise commands and evidence.
Do not restart DR-016a or begin a second implementation slice. DR-016 remains open.

DR-016a is Done with explicit user approval on 2026-10-28: the mounted competition poule standings use native Table/Card,
named success/danger direction Tags, and a neutral secondary empty Message.
All nine rows and club links match baseline. All 63 competition tests, focused lint (41 existing warnings),
and app build with 29 prerequisites pass. Utility tokens drop from 96 to 16.
The user's "don't use [pt]" correction is applied: accessible naming and keyboard scrolling live on a semantic
outer region; the native Table has no pass-through options. Corrected four-case geometry/focus, row/link equality,
screenshots, and SSR pass. Native table semantics and column headers remain inside the named region.
Light/dark at 390px/1280px fit with keyboard-scrollable local overflow; populated and French empty screenshots
were inspected. Three mounted locales and twelve synthetic empty theme/width/locale combinations pass.
The native info Message failed dark contrast (4.32:1); secondary now passes at 7.74:1 light / 9.51:1 dark.
Populated text/status contrast, named accessibility-tree content, keyboard focus, and populated SSR pass.
Actual screen-reader output, operational missing/empty records, exhaustive hydration, and every hover/active state
remain unverified. No backend records, translations, shared components, or theme were changed.
The user selected "Approve completion and commit with the recorded verification limits" after the no-[pt] correction.
Unchecked criteria remain unverified; approval is not evidence that they passed.
Repository-required lint passes across all 34 projects (34 cached results, existing warnings).
The scoped implementation/tests/handoff commit is authorized; no push is authorized.
The historical next action to scope a separate mounted draw-chrome child is fulfilled by DR-016b above.
Do not restart DR-016a.
Qualification still requires confirming a mounted live consumer.
DR-016 remains open pending remaining children and parent acceptance. No second implementation slice was started.
See the [brief](work-items/DR-016a-poule-standings.md) for precise evidence and limits.

DR-015g is Done with explicit approval of the numbered-label correction on 2026-10-28.
The originally approved localization was committed as `7382cbb8`. The user then rejected GUID fragments
and selected "Localized numbered label, such as Poule 1". Use each draw's one-based displayed position
within its sub-event for unnamed labels and matching accessible names; preserve real names and URLs.
The corrected version passes 49/49 component tests, focused competition/translation lint, and app build.
Repository-required lint after correction approval passes across all 34 projects with existing warnings.
Mounted synthetic fixtures confirm localized numbering/reset in all three locales, light/dark 390px/1280px
fit, keyboard focus, and inspected narrow screenshots. All 52 populated link records retain their fingerprint;
restored populated SSR responds HTTP 200. No backend records were changed.
The user selected "Approve correction and commit with the recorded verification limits".
Operational unnamed records, screen-reader output, exhaustive hydration, and screenshot-size limits remain
unverified/disclosed; approval is not evidence that these passed. A separate follow-up commit is authorized.
The historical next action to scope one mounted DR-016 child is now fulfilled by DR-016a above.
Do not restart DR-015g.
Parent DR-015 remains open pending parent-level acceptance. No second implementation slice was started.
See the [brief](work-items/DR-015g-competition-draw-copy.md). No push is authorized.

Historical initial-version completion: DR-015g was approved on 2026-10-28; competition detail's unnamed-draw labels,
matching external-link accessible names,
and empty Card copy now use two real competition keys in all three locales.
The supplied route retains 12 Cards, 26 internal/external pairs, and the exact ordered link/name fingerprint.
All 46 component tests, focused competition/translation lint, and app build with 29 prerequisites pass.
After approval, repository-required lint across all 34 projects passes with existing warnings.
Synthetic Angular-resource edge fixtures render the real localized fallback and Message without backend writes.
Measured light/dark 390px/1280px geometry, keyboard focus, contrast, mounted locale reloads, and populated SSR pass.
French synthetic narrow screenshots were inspected; full-page screenshot sizing limits are recorded in the brief.
Operational unnamed/empty records, screen-reader output, and exhaustive hydration remain unverified.
The user selected "Approve completion and commit with the disclosed verification limits";
unchecked criteria remain unchecked. This authorizes only the scoped implementation/tests/handoff commit.
No class, shared terminology, tournament value, permission, global theme, or application TypeScript changed.
See the [brief](work-items/DR-015g-competition-draw-copy.md).
The historical next candidate was one bounded mounted DR-016 child; DR-016a now records that scope and evidence.
Parent DR-015 remains open pending parent-level acceptance. No second implementation slice was started.
No push is authorized.

DR-015f is Done with explicit user approval on 2026-10-28: "mark as done and commit".
Statistics retain the existing div/span vocabulary, restrained totals, readable dates, and localized context.
The user confirmed keeping concurrent competition metadata edits and updating the affected tests.
Info Tags, removed redundant Card labels/`Idx`, ASCII separators/fallbacks, and competition terminology edits
are retained. The unrelated `gladman.babel` edit is excluded from the scoped commit.
Final 34/34 tests, focused competition/translation lint, app build with 29 prerequisites,
and repository-wide lint across all 34 projects pass (existing warnings remain).
Corrected light/dark at 390px/1280px fit; all four corrected screenshots were inspected.
Summary contrast remains at least 4.87:1 light / 6.65:1 dark; adjacent keyboard access and SSR markup pass.
No list markup was added to statistics. DatePipe's English month formatting remains unchanged.
Live absent-date/zero-count data, screen-reader output, exhaustive hydration, and cross-consumer visual checks
of retained shared terminology remain unverified; applicable component coverage and historical locale checks
are recorded in the brief. Unchecked criteria stay unchecked despite explicit completion approval.
See the [brief](work-items/DR-015f-competition-statistics.md) for exact evidence and limits.
Its competition draw fallback-name/empty-copy localization follow-up is now scoped as DR-015g above.
Do not restart DR-015f.
Parent DR-015 remains open. The scoped commit is approved; no push is authorized.

DR-015e is Done with explicit user approval on 2026-10-28: the mounted competition hero's toernooi.nl
anchor now uses a native PrimeNG
secondary text Button with a competition-specific accessible name. Visibility, destination, new-tab safety,
action order, and edit/sync behavior are preserved. All 55 ordered page links and hero text match the baseline.
Twenty-four component tests, library lint (41 existing warnings), and app build with 29 prerequisites pass.
Light/dark at 390px/1280px fit; keyboard access, safely intercepted Enter activation, and SSR markup pass.
The user approved completion/commit, then requested no `[dt]` on 2026-10-28 before any commit.
The local token override is removed and a regression assertion requires undefined `dt`.
The user then requested no button outline and no underlining on any toernooi.nl icons on the page.
All 27 external anchors use `no-underline`; the hero's native outline is replaced only for keyboard focus
by a semantic primary 2px ring (3.65:1 light / 10.22:1 dark). No resting border/ring is visible.
Two focused important utilities are documented in the brief because native unlayered rules otherwise win.
One native contrast limit remains: light active text 4.46:1 fails 4.5:1.
Normal/hover text passes (minimum 4.66:1 light / 6.28:1 dark); no replacement styling was introduced.
Final tests, lint, build, and four-case geometry/focus pass apart from the light active-text contrast failure.
Four final screenshots were inspected; earlier screenshots with the removed override remain historical.
Mounted alternate locale, authenticated edit interaction, live missing-code data, exhaustive hydration,
screen-reader output, and operational sync remain unverified; relevant presentation branches have component coverage.
See the [brief](work-items/DR-015e-competition-hero-link.md) for exact evidence and limits.
The user selected "Approve completion and commit" after reviewing the outline/underline corrections and
disclosed light active-text contrast failure and other verification limits. Unchecked criteria remain unverified
or failed; approval is not evidence that they passed. The scoped implementation/tests/handoff commit is authorized.
Its competition hero statistics follow-up is now scoped as DR-015f above.
Keep parent DR-015 open. No push is authorized.

DR-015d is Done with explicit user approval on 2026-10-23: the mounted competition sub-event metadata row
now uses native secondary PrimeNG Tags.
Maximum level, index bounds/separator, event type, truthy visibility conditions, translations,
ordering, and draw destinations are preserved; sync behavior is unchanged.
All 12 Cards retain identical normalized metadata and all 52 ordered draw destinations.
Nineteen component tests, library lint (41 existing warnings), and app build with 29 prerequisites pass.
Light/dark at 390px/1280px fit without overflow; all four final screenshots were inspected.
Minimum metadata contrast is 7.74:1 light / 9.50:1 dark. Static semantics, existing keyboard focus,
and SSR markup pass. Mounted alternate locale, live absent/zero metadata, exhaustive hydration,
screen-reader output, and operational sync actions remain unverified; edge cases/locale are component-tested.
See the [brief](work-items/DR-015d-competition-metadata.md).
The user selected "Approve completion and commit", accepting the disclosed verification limits;
unchecked checks remain unverified. Its scoped implementation/tests/handoff commit is authorized.
The competition hero external-link follow-up is now scoped as DR-015e above, preserving mounted behavior.
Keep parent DR-015 open. No push is authorized.

DR-015c is Done with explicit user approval on 2026-10-23: competition draw lists use native PrimeNG
anchor Buttons and a native empty Message. The user selected "Approve completion and commit",
accepting the disclosed verification limits; unchecked checks remain unverified.
Draw metadata remains visible, external links have draw-specific accessible names, and long names wrap.
One Card `min-w-0` utility prevents unbroken names from widening the mobile grid; no custom CSS was added.
All 26 internal and 26 external destinations retain the same ordered SHA-256 fingerprint.
Eleven component tests, library lint (41 existing warnings), and app build pass.
Light/dark at 390px/1280px, a browser-only 240-character name stress check, keyboard activation/focus,
SSR markup, and final screenshot inspection pass. Normal/hover text contrast is at least 4.66:1 light
and 6.28:1 dark. Mounted alternate locale, live empty data, exhaustive hydration, and screen-reader
output remain unverified; empty/fallback/locale behavior has component-test coverage.
See the [brief](work-items/DR-015c-competition-draw-links.md) for approval and verification details.
Its metadata-chip follow-up is now scoped as DR-015d above, preserving values and conditionals.
Keep parent DR-015 open. The scoped implementation/tests/handoff commit is approved; no push is authorized.

DR-015b is Done with explicit user approval on 2026-10-23 following the formatting/SCSS-removal request.
The user confirmed "we are done. mark it so and commit", accepting the disclosed verification limits.
The entire competition detail
template is formatted; its local SCSS and reference are deleted. The hero uses existing shared avatar/title
components, totals/headings use Tailwind and semantic classes, official/type statuses use native Tags,
and the existing error presentation uses a native Message. No custom CSS replacement was introduced.
The competition detail's group shortcuts use native PrimeNG buttons,
translated names/counts, associated targets, and semantic section/group/event headings.
Eight component tests, library lint (41 existing warnings), app build, and Prettier HTML check pass.
Light/dark 390px/1280px document/hero/Card/navigation geometry, keyboard activation, settled text contrast
(4.57:1 light / 6.65:1 dark minimum across the expanded styling scope), and SSR markup pass.
Final light-mobile hero/Card and dark-desktop hero screenshots were inspected.
Alternate-locale coverage is a component test, not a mounted locale pass;
exhaustive hydration and screen-reader output remain unverified. See the
[brief](work-items/DR-015b-competition-group-navigation.md).
Its draw-link follow-up is now scoped and implemented as DR-015c above.
Parent DR-015 remains open. No push is authorized.

DR-006j is Done with explicit user approval on 2026-10-23.
The routed host now shrinks to the content width while the existing bracket canvas remains horizontally scrollable.
Focused layout tests and relevant library/app lint/build checks pass. The full bracket-tree suite retains six
pre-existing failures unrelated to this change. Light/dark 390px/1280px geometry and keyboard link focus pass;
pixel contrast remains unverified. The user approved completion with this limit disclosed. See the
[brief](work-items/DR-006j-bracket-tree-responsive.md).
Parent DR-015 remains open for the remaining competition-detail presentation work.

DR-015a is Done with explicit user approval on 2026-10-23 after replacing the mounted competition detail's custom
sub-event article surface with native PrimeNG Cards. Existing grouping, draw links, metadata, sync controls, and
responsive grid behavior are preserved. The supplied competition route was inspected after the app rebuild;
narrow/light pixel review and keyboard, SSR, locale, and screen-reader checks remain pending and were accepted as
disclosed limits. See the [brief](work-items/DR-015a-competition-event-cards.md).

The mounted DR-006 consumer inventory found no production callers for the legacy `match-row` or `upcoming-match`
components. No redesign child was created for unused components; adding a consumer only for verification would
violate the consumer-first scope rule. The next mounted slice is [DR-008a](work-items/DR-008a-player-hero-actions.md),
which gives the player detail hero's icon-only actions a localized accessible name without changing its behavior.
DR-008a is Done with explicit user approval on 2026-10-23; mounted light/dark narrow/wide geometry and keyboard
menu activation pass. No pixel-contrast measurement or alternate-locale browser pass is claimed.

DR-006i is Done with explicit user approval on 2026-10-23 after the inline-style removal request.
Summaries and expanded games
use native Cards, Tailwind layout, and semantic text; all component CSS is removed, with no SCSS or inline-style
replacement. Plain encounter scores retain their large format and centered separator. Player groups, routes,
levels, game order/results, played-set pairs, loading, and expansion are preserved. Upcoming markup, services,
and global styling are unchanged. All 20 focused tests, component lint/build, and app build pass
(31 existing lint warnings). Final expanded eight-game lists fit at 390px/1280px in light/dark on team detail,
club schedule, and the user's current draw. Four expanded screenshots were inspected; final collapsed SSR passes.
Earlier keyboard checks passed; the named native button still intentionally replaces mouse-only whole-row activation.
Available live games lack player memberships/set scores: populated names, badges, result labels, and set pairs have
focused-test coverage, not mounted pixel verification. Alternate locales, exhaustive hydration, and screen-reader
output remain unverified.
The user requested "commit and push", accepting completion with the disclosed verification limits;
unchecked criteria remain unverified. The scoped commit and branch push are authorized.
Exact next action: inspect mounted shared match/bracket consumers and scope the next DR-006 child.
Do not start another implementation here. Parent DR-006 stays open.
See the [brief](work-items/DR-006i-played-encounter-cards.md).

DR-006h is Done with explicit user approval on 2026-10-21: shared upcoming encounter cards use native
PrimeNG Cards and the compact date-rail
direction from the user's `/players/axelle-de-prest` reference. Team links, home/away context, time, and
non-expandable behavior are preserved; dates include the month and an accessible full-date label. Played
cards, expanded games, services, and global styling are unchanged. Seven focused tests, component lint/build,
and app build pass (31 existing lint warnings). Team detail (11 cards), club schedule (37), and competition
draw (60) fit at 390px/1280px in light/dark without card overflow; all four team-card screenshots were inspected.
Muted-text contrast is 4.87:1 light / 6.65:1 dark. Keyboard team-link navigation and settled SSR pass.
Alternate locales, exhaustive hydration, and screen-reader output remain unverified.
The user approved completion and its scoped commit with these verification limits disclosed; unchecked
criteria are not claimed as passed. Next action: inspect and scope a separate mounted played-encounter-card
child under DR-006, preserving expansion and services. Do not start it in this invocation.
See the [brief](work-items/DR-006h-upcoming-encounter-cards.md). Parent DR-006 stays open. No push is authorized.

DR-006g is Done with explicit user approval on 2026-10-21: the mounted player upcoming heading is semantic, loading
placeholders use native Cards/Skeletons, the settled empty state uses a native Card, populated dates group
weekday/day/month separately from the hour, and the assembly action uses native `button pButton` with its translated
name and destinations preserved. Translations and service behavior remain unchanged. Three placeholder cards, 21
decorative skeletons, and no focus targets are covered by the focused spec. Seven tests, component lint/build, and app
build pass; 31 existing lint warnings remain. Earlier light/dark narrow/wide screenshots predate the final date/time
refinement; the user reviewed the latest version on their port-3000 instance and requested completion. SSR/hydration
and alternate locales remain unverified. Parent DR-006 remains open. Next action: inspect mounted consumers and scope
the next DR-006 child before implementation.
See the [brief](work-items/DR-006g-upcoming-game-states.md).

DR-006f is Done with explicit user approval on 2026-10-21: populated player upcoming-game cards use native
PrimeNG Cards and a wrapping layout. Three upcoming cards are shown initially; outlined View All/View Less
buttons expand and collapse the fetched encounters. Dates, draw/team destinations, home/away labels, and
assembly query parameters are preserved. Seven focused component tests and library lint/build pass (32 existing
lint warnings); the broader library test target still reports six unrelated bracket-tree failures. The earlier
layout check showed ten real encounters fitting at 390px/1280px in light/dark; ordinary card text contrast is at
least 4.87:1 and keyboard focus is visible. The earlier settled SSR check returned ten Cards before the
three-card initial display limit was added. Dark desktop and light mobile screenshots were inspected, and the
user reviewed the current player route and approved completion with the limits disclosed. Loading/empty markup,
header, services, and global styling are unchanged; real assembly navigation, alternate locales, exhaustive
hydration, and screen-reader output remain unverified. The six unrelated bracket-tree test failures also remain
an accepted limit, not a passing check. The original player route, dark class, and 1487x1252 viewport were restored;
no fixtures or backend mutations were needed. The next child is scoped as DR-006g; its implementation has not started.
Keep DR-006 open.
See the [brief](work-items/DR-006f-upcoming-game-cards.md).

DR-006e is Done with explicit user approval on 2026-10-17: mounted player recent-games initial/loading-more
placeholders now share a local native
PrimeNG Card/Skeleton template with a named busy section. Six initial/three appended placeholders and existing
services, filters, and pagination are preserved. All 26 focused tests and library lint/build pass (32 existing
lint warnings). Both states fit at 390px/1280px in light/dark, without overflow or focusable placeholders.
Dark desktop pixels were inspected; light/mobile capture returned the stale dark desktop frame, so that pixel
check remains unverified. Settled player SSR returns HTTP 200 with ten games; loading SSR and exhaustive hydration
were not verified. Browser fixtures are removed and the original player route, dark class, 1487x1252 viewport,
and ten games restored. The user requested "Approve and commit" with these limits disclosed; acceptance is not
a light/mobile pixel pass. The workflow now limits redesign to components with real application consumers and
treats DR approval as authorization for a scoped commit. Its proposed populated upcoming-game follow-up is now
DR-006f above; DR-006e remains complete and is not reopened. Keep DR-006 open.
See the [brief](work-items/DR-006e-recent-game-loading.md).

DR-006d is Done with explicit user approval on 2026-10-17: the mounted player recent-games header is a semantic
heading and labels its native compact,
wrapping SelectButton. Native item templating with semantic text fixes measured inactive light-label contrast
from 4.46:1 to 18.2:1, without global changes. All 24 focused tests, library lint (32 existing warnings), and
library build pass. Final 390px/1280px light/dark geometry and contrast pass; SSR returns 200 with all four named
options. Programmatic native clicks preserve filtering, but browser key attempts did not activate options, and
the screenshot showed unrelated chrome. No keyboard-selection or visual/pixel pass is claimed.
The user requested "Approved, commit" after these limits were disclosed; approval accepts completion with those
limits, not an unperformed keyboard or pixel pass. See the [brief](work-items/DR-006d-recent-game-filters.md).
Keep DR-006 open and prioritize used components. Its proposed mounted initial/loading-more skeleton follow-up
is now DR-006e above, preserving services and pagination; DR-006d's completed scope remains unchanged.

DR-006c is Done with explicit user approval on 2026-10-17 after revision: the user rejected won/lost Tags
widening the points column and requested
distinct light card surfaces. Results now use compact metadata icons with translated hidden text/title;
the points column contains only points again. Native PrimeNG Cards are white against the light canvas and
distinct from the dark canvas; no global theme changes. Fifteen focused tests, final library lint
(32 existing warnings), and build pass. Icons/scores fit at 390px/1280px in light/dark; result-icon contrast is
4.87:1 light / 6.65:1 dark. Keyboard focus and HTTP 200 SSR with ten Cards/result labels pass.
Dark desktop pixels show the compact `+452` column correctly. Light/mobile screenshot capture remains stale;
no light/mobile pixel pass or mounted unknown-state pass is claimed. The original player route, dark class,
1487x1252 viewport, and ten games are restored; no fixtures, persistence, or backend mutations.
The user explicitly requested "Approve & commit" with those verification limits disclosed; this is not a
light/mobile pixel pass. Next candidate: scope the mounted player recent-games header/filter presentation as
a separate DR-006 child, preserving filtering, services, and pagination. Do not start that next slice here.
See the [brief](work-items/DR-006c-recent-game-results.md); keep DR-006 open and prioritize used components.

DR-006b is Done with explicit user approval on 2026-10-17: mounted player recent-game set scores use success/secondary Tags,
with a check icon for winning scores. Nine focused tests, shared-library lint (32 existing warnings), and build pass.
All 50 score Tags fit at 390px/1280px in light/dark; contrast is at least 4.57:1. Keyboard link focus and HTTP 200
SSR with 50 scores/25 winner icons pass. The dark desktop screenshot was inspected; the light/mobile capture was
stale, so no light/mobile pixel pass is claimed. Cards, result bands, filters, points, and services are unchanged.
Original route, dark class, 1487x1252 viewport, and ten articles are restored after a read-only reload; no fixtures,
persistence changes, or backend mutations. The user approved completion and requested a commit with the screenshot
limit disclosed; this is not an unperformed light/mobile pixel pass. Its result-band follow-up is now DR-006c above,
keeping the parent open and preferring production consumers over unused match-row.
See the [brief](work-items/DR-006b-recent-game-scores.md).

DR-006a is Done with explicit user approval on 2026-10-17 and the screenshot limit retained:
the mounted player recent-games ranking-point chips now use native PrimeNG success/danger Tags.
Four focused tests, shared-library lint (32 existing warnings), and shared-library build pass. Positive and temporary
negative values fit at 390px/1280px in light/dark, with contrast at least 4.57:1. SSR returns 200 with the native Tag;
keyboard link focus remains visible. Dark desktop Tag pixels were inspected, but the light/mobile screenshot captured
unrelated content, so no light/mobile pixel pass is claimed. The temporary method fixture is removed; real points,
the original player route, dark class, and 1487x1252 viewport are restored. No persistence or backend mutation occurred.
The user approved completion with the light/mobile screenshot coverage limit disclosed, not a light/mobile pixel pass.
The subsequent score slice is now DR-006b above; the completed point scope is unchanged.
Keep DR-006 open. Cards, filters, and services remain unmigrated.
See the [brief](work-items/DR-006a-recent-game-points.md) for exact commands and coverage limits.

DR-005e (shared ranking progress) is Done with explicit user visual approval on 2026-10-17. The user preferred the
revised header layout, then requested bigger level numbers with no underline. Native large outlined secondary
PrimeNG button-links now show the level beside its discipline; point tags share a row and the visible points label
is removed. Actual level font is 15.75px instead of the interim 12.25px, with a 42px-high native target and no underline.
Its two existing consumers are the homepage and player detail route. Calculations, relative destinations, inputs,
translations, and projection are preserved; no tier-badge or global theme changes were made.
Nine focused component tests, 12 homepage tests, shared-library lint, and shared-library build pass. Both mounted
consumers pass 390px/1280px light/dark geometry and contrast checks; homepage authenticated presentation uses a
disposable browser-memory fixture, not a real login. Player SSR HTML returns 200 with all three links and six tags.
Final dark desktop and light mobile screenshots were inspected; no authenticated SSR or exhaustive hydration pass
is claimed. The fixture is removed and the original player route, dark class, and 1487x1252 viewport are restored.
The next component slice is now scoped as DR-006a above, without reopening completed DR-005 children.
See the [brief](work-items/DR-005e-ranking-progress.md) for evidence and limits. Keep DR-005 open.

DR-005d (shared stat-card) is Done at the user's explicit request on 2026-10-17 with coverage limits retained.
Native PrimeNG Card/Tag replace its custom surface, oversized typography,
and legacy delta colors; inputs and projected content are preserved, and local SCSS is removed. Eight focused
tests and shared-library lint/build pass. Synthetic layout checks pass at 390px/1280px in light/dark; text
contrast is at least 4.57:1. One dark desktop fixture screenshot captured correctly, but the mobile/light
attempt returned that stale dark desktop frame. No mobile/light pixel pass or mounted-consumer/SSR pass is claimed.
The user approved completion with those limits, not a successful mobile/light pixel or routed/SSR pass; see the
[brief](work-items/DR-005d-stat-card.md). The temporary fixture is removed; the original player route, dark class,
and 1487x1252 viewport are restored. Keep DR-005 open.
Ranking progress is now scoped separately as DR-005e; the completed stat-card scope remains unchanged.

DR-005c (shared sparkline) is Done at the user's explicit request on 2026-10-17 after the verification limits
were presented. The component now uses SVG geometry, native semantic result colors with
semantic fallbacks, and a translated accessible description; its local SCSS was removed. Six focused tests and
shared-library lint/build pass. Synthetic geometry/contrast checks pass at 390px/1280px in light/dark, including
without Tag variables. There is no production caller, so routed/SSR verification is unavailable. Screenshot
attempts captured the underlying page instead of the temporary preview; no visual/pixel pass is claimed.
The user accepted completion with those limits retained; see the [brief](work-items/DR-005c-sparkline.md).
The fixture is removed, the player route and dark class are unchanged, and the viewport is 1487x1252.
The next child is now scoped as DR-005d below. DR-005 remains open.

DR-005b is Done at the user's explicit request on 2026-10-17 after the verification limits were presented.
The shared form sequence uses native success/danger tags; four focused tests and shared-library lint/build pass.
There is no production caller, so no routed/SSR visual pass is claimed. The light screenshot/computed-color
discrepancy remains a documented coverage limit, not a resolved technical finding. The temporary preview was removed
and the original player route, dark theme, and 1487x1252 viewport restored.
DR-005c and DR-005d are also complete. DR-005 remains open for its other components;
shared stat-card also has no production caller.

DR-001 through DR-005a are Done. The shared badge's theme-aware styling, focused tests, lint/build, player-route
contrast checks, and user-requested completion are recorded in its brief. Some consumer routes lack populated badge
data or a production caller; those remain documented coverage limits, not verified visual passes. Do not reopen
completed work or expand DR-005 without separately scoping the next child.
DR-004's long-name, keyboard, theme/viewport, SSR, and user-review evidence is reconciled in its brief. Browser
fixtures were removed and the homepage's original selection and dark preference restored; no dependency or backend
data changed. DR-008/DR-014/DR-022/DR-006 discoveries remain deferred.

Follow the [design rules and workflow](README.md) for every item. This file is the authoritative status registry. Keep
it updated in the same change as the implementation.

## Work registry

Each row is a trackable area, not a promise to migrate that entire area in one change. Split multi-route or multi-tab
areas into child items before starting them. Briefs are created on demand from the [template](work-item-template.md)
and linked from their registry rows.

| ID                                                                    | Area                                                                         | Status      |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------- |
| [DR-001][baseline]                                                    | Theme and design baseline                                                    | Done        |
| [DR-002][pilot]                                                       | Home page pilot                                                              | Done        |
| [DR-003][shell-work-item]                                             | App shell, navigation, search, and layouts                                   | Done        |
| [DR-004][heading-work-item]                                           | Shared headings, hero, and breadcrumb                                        | Done        |
| [DR-005](work-items/DR-005-ranking-statistics.md)                     | Shared ranking, statistics, and status patterns                              | Done        |
| [DR-005a][tier-badge-work-item]                                       | Shared tier badge                                                            | Done        |
| [DR-005b][form-sequence-work-item]                                    | Shared form sequence                                                         | Done        |
| [DR-005c](work-items/DR-005c-sparkline.md)                            | Shared sparkline                                                             | Done        |
| [DR-005d](work-items/DR-005d-stat-card.md)                            | Shared stat-card                                                             | Done        |
| [DR-005e](work-items/DR-005e-ranking-progress.md)                     | Shared ranking progress                                                      | Done        |
| [DR-006](work-items/DR-006-games-matches-brackets.md)                 | Shared games, matches, and brackets                                          | Done        |
| [DR-006a](work-items/DR-006a-recent-game-points.md)                   | Mounted player recent-game point indicators                                  | Done        |
| [DR-006b](work-items/DR-006b-recent-game-scores.md)                   | Mounted player recent-game set scores                                        | Done        |
| [DR-006c](work-items/DR-006c-recent-game-results.md)                  | Mounted player recent-game result indicator                                  | Done        |
| [DR-006d](work-items/DR-006d-recent-game-filters.md)                  | Mounted player recent-game heading and filters                               | Done        |
| [DR-006e](work-items/DR-006e-recent-game-loading.md)                  | Mounted player recent-game loading presentation                              | Done        |
| [DR-006f](work-items/DR-006f-upcoming-game-cards.md)                  | Mounted player populated upcoming-game cards                                 | Done        |
| [DR-006g](work-items/DR-006g-upcoming-game-states.md)                 | Mounted player upcoming-games presentation                                   | Done        |
| [DR-006h](work-items/DR-006h-upcoming-encounter-cards.md)             | Shared upcoming encounter cards                                              | Done        |
| [DR-006i](work-items/DR-006i-played-encounter-cards.md)               | Shared played encounter cards and expanded presentation                      | Done        |
| [DR-006j](work-items/DR-006j-bracket-tree-responsive.md)              | Shared bracket responsive layout                                             | Done        |
| [DR-006k](work-items/DR-006k-bracket-semantic-presentation.md)        | Shared bracket semantic heading and completed-border presentation            | Done        |
| [DR-006l](work-items/DR-006l-expanded-encounter-games.md)             | Expanded encounter game surfaces; shared divided rows                        | Done        |
| [DR-006m](work-items/DR-006m-recent-game-evidence.md)                 | Recent-game result meaning and current-score evidence reconciliation         | Done        |
| [DR-006n](work-items/DR-006n-bracket-contrast.md)                     | Bracket score and connector contrast                                         | Done        |
| [DR-007](work-items/DR-007-shared-controls.md)                        | Shared form controls and sync feedback                                       | Done        |
| [DR-007a](work-items/DR-007a-sync-status-presentation.md)             | Compact semantic sync-status presentation                                    | Done        |
| [DR-007b](work-items/DR-007b-sync-action-feedback.md)                 | Localized mounted sync-action and cache notifications                        | Done        |
| [DR-008](work-items/DR-008-player-detail.md)                          | Player detail                                                                | Done        |
| [DR-008a](work-items/DR-008a-player-hero-actions.md)                  | Player hero actions                                                          | Done        |
| [DR-008b](work-items/DR-008b-player-sidebar-cards.md)                 | Player detail sidebar cards (form, record, match-ups, teams)                 | Done        |
| [DR-008c](work-items/DR-008c-player-page-chrome.md)                   | Player detail page chrome (hero identity, actions copy, loading/error)       | Done        |
| [DR-009](work-items/DR-009-player-head-to-head.md)                    | Player head-to-head                                                          | Done        |
| [DR-009a](work-items/DR-009a-head-to-head-filters.md)                 | Head-to-head filters                                                         | Done        |
| [DR-009b](work-items/DR-009b-head-to-head-guidance.md)                | Head-to-head guidance and page states                                        | Done        |
| [DR-009c](work-items/DR-009c-head-to-head-grid.md)                    | Head-to-head matchup grid                                                    | Done        |
| [DR-009d](work-items/DR-009d-head-to-head-table-name.md)              | Head-to-head table name without pass-through                                 | Done        |
| [DR-010](work-items/DR-010-ranking-breakdown.md)                      | Player ranking breakdown                                                     | Done        |
| [DR-010a](work-items/DR-010a-ranking-breakdown-header.md)             | Ranking breakdown header                                                     | Done        |
| [DR-010b](work-items/DR-010b-ranking-breakdown-period.md)             | Ranking breakdown period selection                                           | Done        |
| [DR-010c](work-items/DR-010c-ranking-breakdown-filters.md)            | Ranking breakdown filters and view toggles                                   | Done        |
| [DR-010d](work-items/DR-010d-ranking-breakdown-games-table.md)        | Ranking breakdown games table                                                | Done        |
| [DR-010e](work-items/DR-010e-ranking-breakdown-add-simulated-game.md) | Add simulated game dialog                                                    | Done        |
| [DR-010f](work-items/DR-010f-ranking-breakdown-simulation-toolbar.md) | Simulation toolbar and settings                                              | Done        |
| [DR-010g](work-items/DR-010g-ranking-breakdown-row-actions.md)        | Simulation row actions                                                       | Done        |
| [DR-011](work-items/DR-011-player-editing.md)                         | Player editing                                                               | Done        |
| [DR-011a](work-items/DR-011a-player-profile.md)                       | Player profile form                                                          | Done        |
| [DR-011b](work-items/DR-011b-player-editor-chrome.md)                 | Player editor chrome, tab state and feedback                                 | Done        |
| [DR-011c](work-items/DR-011c-player-claims.md)                        | Player claims form                                                           | Done        |
| [DR-011d](work-items/DR-011d-player-ranking.md)                       | Player ranking editor                                                        | Done        |
| [DR-011d1](work-items/DR-011d1-ranking-history.md)                    | Ranking history and read states                                              | Done        |
| [DR-011d2](work-items/DR-011d2-ranking-dialog.md)                     | Ranking dialog, validation and mutation feedback                             | Done        |
| DR-011e                                                               | Admin identifiers: editability/persistence (optional functional follow-up)   | Backlog     |
| DR-012                                                                | Club detail and browsing tabs                                                | Done        |
| [DR-012a](work-items/DR-012a-club-page-chrome.md)                     | Club detail page chrome (hero identity, actions copy, loading/error)         | Done        |
| [DR-012b](work-items/DR-012b-club-hero-stats.md)                      | Club hero stats strip (teams, season record, ranking, next home match)       | Done        |
| [DR-012c](work-items/DR-012c-club-sidebar-cards.md)                   | Club sidebar cards (upcoming fixtures, top performers)                       | Done        |
| [DR-012d](work-items/DR-012d-club-teams-tab.md)                       | Club teams tab (`app-team-card`, filter bar)                                 | Done        |
| [DR-012e](work-items/DR-012e-club-player-roster-tab.md)               | Club player roster tab                                                       | Done        |
| [DR-012f](work-items/DR-012f-club-schedule-tab.md)                    | Club schedule tab                                                            | Done        |
| [DR-012g](work-items/DR-012g-club-tournaments-tab.md)                 | Club tournaments tab                                                         | Done        |
| [DR-013](work-items/DR-013-club-team-builder.md)                      | Club team builder                                                            | Done        |
| [DR-013a](work-items/DR-013a-builder-settings.md)                     | Team-builder settings dialog                                                 | Done        |
| [DR-013b](work-items/DR-013b-builder-layout-pools.md)                 | Builder toolbar, layout and player pools                                     | Done        |
| [DR-013c](work-items/DR-013c-builder-team-cards.md)                   | Builder team cards                                                           | Done        |
| [DR-013d](work-items/DR-013d-builder-player-chips.md)                 | Builder player chips                                                         | Done        |
| [DR-013e](work-items/DR-013e-builder-survey-import.md)                | Survey import dialog                                                         | Done        |
| [DR-013f](work-items/DR-013f-builder-survey-edit.md)                  | Survey edit dialog                                                           | Done        |
| [DR-013g](work-items/DR-013g-builder-sub-event.md)                    | Sub-event dialog                                                             | Done        |
| [DR-013h](work-items/DR-013h-builder-feedback.md)                     | Builder validation, notification and confirmation localization               | Done        |
| [DR-014](work-items/DR-014-club-team-detail.md)                       | Club team detail                                                             | Done        |
| [DR-014a](work-items/DR-014a-team-page-chrome.md)                     | Team-detail identity, contacts and main loading/error                        | Done        |
| [DR-014b](work-items/DR-014b-team-hero-statistics.md)                 | Team-detail hero statistics and copy (depends on DR-014a)                    | Done        |
| [DR-014c](work-items/DR-014c-team-roster.md)                          | Team-detail roster, actions and empty state (depends on DR-014a)             | Done        |
| [DR-014d](work-items/DR-014d-team-encounter-chrome.md)                | Team-detail encounter section chrome (depends on DR-014a)                    | Done        |
| [DR-015](work-items/DR-015-competition-detail.md)                     | Competition detail and sub-event presentation                                | Done        |
| [DR-015a](work-items/DR-015a-competition-event-cards.md)              | Competition sub-event Cards                                                  | Done        |
| [DR-015b](work-items/DR-015b-competition-group-navigation.md)         | Competition navigation and local-style retirement                            | Done        |
| [DR-015c](work-items/DR-015c-competition-draw-links.md)               | Competition draw links and empty presentation                                | Done        |
| [DR-015d](work-items/DR-015d-competition-metadata.md)                 | Competition sub-event metadata Tags                                          | Done        |
| [DR-015e](work-items/DR-015e-competition-hero-link.md)                | Competition hero external link                                               | Done        |
| [DR-015f](work-items/DR-015f-competition-statistics.md)               | Competition hero statistics and localization                                 | Done        |
| [DR-015g](work-items/DR-015g-competition-draw-copy.md)                | Competition draw fallback and empty copy                                     | Done        |
| [DR-016](work-items/DR-016-competition-draws.md)                      | Competition draws                                                            | Done        |
| [DR-016a](work-items/DR-016a-poule-standings.md)                      | Competition poule standings                                                  | Done        |
| [DR-016b](work-items/DR-016b-draw-hero.md)                            | Competition draw hero identity and actions                                   | Done        |
| [DR-016c](work-items/DR-016c-draw-statistics.md)                      | Competition draw hero statistics                                             | Done        |
| [DR-016d](work-items/DR-016d-encounter-section-chrome.md)             | Competition draw encounter section chrome                                    | Done        |
| [DR-016e](work-items/DR-016e-draw-states.md)                          | Competition draw loading, error, and overall-empty                           | Done        |
| [DR-016f](work-items/DR-016f-standings-section-chrome.md)             | Competition poule standings section chrome                                   | Done        |
| [DR-016g](work-items/DR-016g-standings-terminology.md)                | Competition league standings terminology                                     | Done        |
| [DR-017](work-items/DR-017-competition-assembly.md)                   | Competition assembly                                                         | Done        |
| [DR-017a](work-items/DR-017a-assembly-page-chrome.md)                 | Assembly page heading and filter chrome                                      | Done        |
| [DR-017b](work-items/DR-017b-assembly-player-row.md)                  | Reusable assembly player row                                                 | Done        |
| [DR-017c](work-items/DR-017c-assembly-player-pool.md)                 | Desktop assembly player-pool container                                       | Done        |
| [DR-017d](work-items/DR-017d-assembly-doubles-slots.md)               | Desktop assembly doubles-slot containers                                     | Done        |
| [DR-017e](work-items/DR-017e-assembly-singles-slots.md)               | Desktop assembly singles-slot containers                                     | Done        |
| [DR-017f](work-items/DR-017f-assembly-substitutes.md)                 | Desktop assembly substitutes container                                       | Done        |
| [DR-017g](work-items/DR-017g-assembly-generation-controls.md)         | Desktop assembly generation controls                                         | Done        |
| [DR-017h](work-items/DR-017h-assembly-validation-overview.md)         | Assembly validation overview and reused message content                      | Done        |
| [DR-017i][dr-017i]                                                    | Desktop assembly partner combinations                                        | Done        |
| [DR-017j][dr-017j]                                                    | Responsive assembly captain/add-player searches                              | Done        |
| [DR-017k][dr-017k]                                                    | Reused assembly base/titular information summaries                           | Done        |
| [DR-017l](work-items/DR-017l-assembly-mobile-singles.md)              | Mobile assembly singles selectors                                            | Done        |
| [DR-017m](work-items/DR-017m-assembly-mobile-doubles.md)              | Mobile assembly doubles surfaces                                             | Done        |
| [DR-017n](work-items/DR-017n-assembly-mobile-substitutes.md)          | Mobile assembly substitutes picker                                           | Done        |
| [DR-017o](work-items/DR-017o-assembly-confirmation-dialog.md)         | Assembly confirmation dialog chrome/actions                                  | Done        |
| [DR-017p](work-items/DR-017p-assembly-loading-feedback.md)            | Assembly loading feedback                                                    | Done        |
| [DR-017q](work-items/DR-017q-assembly-load-feedback.md)               | Assembly load-error and unselected feedback                                  | Done        |
| [DR-017r](work-items/DR-017r-assembly-search-card-parity.md)          | Assembly change-team Card and responsive search parity                       | Done        |
| DR-017s                                                               | Deferred authenticated assembly Save popup                                   | Backlog     |
| [DR-018](work-items/DR-018-competition-editing.md)                    | Competition editing                                                          | Done        |
| [DR-018a](work-items/DR-018a-basic-information.md)                    | Basic competition information                                                | Done        |
| [DR-018b](work-items/DR-018b-location-contact.md)                     | Location/contact information and tab feedback                                | Done        |
| [DR-018b1](work-items/DR-018b1-country-state-selectors.md)            | Shared country/state selector integration                                    | Done        |
| [DR-018b2][location-contact-presentation]                             | Location/contact presentation and tab feedback (depends on DR-018b1)         | Done        |
| [DR-018c](work-items/DR-018c-competition-dates.md)                    | Competition editing dates                                                    | Done        |
| [DR-018d](work-items/DR-018d-competition-settings.md)                 | Competition editing settings                                                 | Done        |
| [DR-018e](work-items/DR-018e-competition-editor-chrome.md)            | Competition editing page chrome and actions                                  | Done        |
| [DR-019](work-items/DR-019-tournament-browsing.md)                    | Tournament detail and retired club tournaments                               | Done        |
| [DR-019a](work-items/DR-019a-tournament-identity.md)                  | Tournament complete hero parity                                              | Done        |
| DR-019b                                                               | Reserved history: summaries/actions absorbed into DR-019a                    | Backlog     |
| [DR-019c](work-items/DR-019c-tournament-live-navigation.md)           | Tournament detail live-navigation links                                      | Done        |
| [DR-019d](work-items/DR-019d-tournament-events.md)                    | Tournament detail sub-events and draw-link presentation                      | Done        |
| [DR-019e](work-items/DR-019e-club-tournament-chrome.md)               | Retire obsolete tournament club page                                         | Done        |
| [DR-019f](work-items/DR-019f-tournament-feedback.md)                  | Tournament detail loading/error feedback                                     | Done        |
| [DR-019g](work-items/DR-019g-draw-external-link-contract.md)          | Investigate draw external-link visualCode query contract                     | Done        |
| DR-019h                                                               | Club tournament tabs; withdrawn with page retirement                         | Done        |
| [DR-020](work-items/DR-020-tournament-forms.md)                       | Tournament creation and editing                                              | Done        |
| [DR-020a](work-items/DR-020a-creation-chrome.md)                      | Creation chrome and native form Card                                         | Done        |
| [DR-020b](work-items/DR-020b-creation-fields.md)                      | Creation fields and mutation feedback                                        | Done        |
| [DR-020c](work-items/DR-020c-editing-chrome.md)                       | Editing chrome and actions                                                   | Done        |
| [DR-020d](work-items/DR-020d-editing-information.md)                  | Editing information tab                                                      | Done        |
| [DR-020e](work-items/DR-020e-editing-settings.md)                     | Editing settings tab                                                         | Done        |
| [DR-021](work-items/DR-021-tournament-enrollment.md)                  | Tournament enrollment workflows                                              | Done        |
| [DR-021a](work-items/DR-021a-enrollment-chrome.md)                    | General enrollment page chrome                                               | Done        |
| [DR-021b](work-items/DR-021b-enrollment-filters.md)                   | General enrollment filters and rankings                                      | Done        |
| [DR-021c](work-items/DR-021c-enrollment-selection.md)                 | General enrollment selection tiles                                           | Done        |
| [DR-021d](work-items/DR-021d-enrollment-cart.md)                      | General enrollment cart                                                      | Done        |
| [DR-021e](work-items/DR-021e-partner-dialog.md)                       | Partner-selection dialog                                                     | Done        |
| [DR-021f](work-items/DR-021f-sub-event-enrollment.md)                 | Retire obsolete sub-event and my-enrollments pages                           | Done        |
| [DR-021f1](work-items/DR-021f1-enrollment-chrome.md)                  | Sub-event chrome; withdrawn with page retirement                             | Done        |
| DR-021f2                                                              | Sub-event forms/info; withdrawn with page retirement                         | Done        |
| DR-021f3                                                              | Sub-event lists; withdrawn with page retirement                              | Done        |
| DR-021f4                                                              | Guest dialog; withdrawn with page retirement                                 | Done        |
| DR-021g                                                               | Incomplete my-enrollments page; withdrawn with retirement                    | Done        |
| [DR-021h](work-items/DR-021h-enrollment-ranking-polish.md)            | Jouw Rankings visual polish; retained after DR-021b review                   | Done        |
| DR-021i                                                               | Future my-enrollments overview; separately scope later                       | Backlog     |
| DR-022                                                                | Tournament draw detail                                                       | Done        |
| [DR-022a](work-items/DR-022a-draw-identity.md)                        | Draw identity and actions                                                    | Done        |
| [DR-022b](work-items/DR-022b-draw-feedback.md)                        | Draw switching and page loading/error/empty feedback                         | Done        |
| [DR-022c](work-items/DR-022c-draw-games.md)                           | Mounted draw games                                                           | Done        |
| [DR-022d](work-items/DR-022d-draw-standings.md)                       | Mounted round-robin draw standings                                           | Done        |
| [DR-023](work-items/DR-023-admin-acceptance.md)                       | Tournament admin: enrollments and check-in aggregate acceptance              | Done        |
| [DR-023a](work-items/DR-023a-admin-chrome.md)                         | Shared tournament administration chrome and feedback                         | Done        |
| [DR-023b](work-items/DR-023b-admin-enrollments.md)                    | Enrollment management; aggregate approved with disclosed limits              | Done        |
| [DR-023b1](work-items/DR-023b1-enrollment-summary.md)                 | Enrollment-management five-count summary                                     | Done        |
| [DR-023b2](work-items/DR-023b2-enrollment-filters.md)                 | Enrollment filters/selection; shared Card border and nested Panels           | Done        |
| [DR-023b3](work-items/DR-023b3-enrollment-table.md)                   | Enrollment table and feedback; explicit query errors                         | Done        |
| [DR-023b4](work-items/DR-023b4-manual-enrollment.md)                  | Manual enrollment dialog and functional authorized creation                  | Done        |
| [DR-023b5](work-items/DR-023b5-enrollment-locales.md)                 | Mounted enrollment locale completeness; descriptions, statuses and feedback  | Done        |
| [DR-023c](work-items/DR-023c-admin-checkin.md)                        | Check-in aggregate acceptance across four approved children                  | Done        |
| [DR-023c1](work-items/DR-023c1-checkin-summary.md)                    | Check-in five-count summary and approved read-API prerequisite               | Done        |
| [DR-023c2](work-items/DR-023c2-checkin-filters.md)                    | Reactive check-in filters/search and refresh consolidation                   | Done        |
| [DR-023c3](work-items/DR-023c3-checkin-table.md)                      | Check-in table/feedback and operational action presentation                  | Done        |
| [DR-023c4](work-items/DR-023c4-checkin-locales.md)                    | Remaining mounted check-in locale completeness                               | Done        |
| [DR-024](work-items/DR-024-admin-draws-scheduling.md)                 | Tournament admin: draws and scheduling; approved with disclosed child limits | Done        |
| [DR-024a](work-items/DR-024a-admin-draws.md)                          | Draw management aggregate; approved with disclosed verification limits       | Done        |
| [DR-024a1](work-items/DR-024a1-draw-read.md)                          | Reactive draw selection and explicit read feedback prerequisite              | Done        |
| [DR-024a2](work-items/DR-024a2-draw-summary.md)                       | Draw summary presentation                                                    | Done        |
| [DR-024a3](work-items/DR-024a3-draw-presentation.md)                  | Draw filters, assignment and draw-list presentation aggregate                | Done        |
| [DR-024a3a](work-items/DR-024a3a-draw-filters.md)                     | Draw sub-event filter and top-level actions                                  | Done        |
| [DR-024a3b](work-items/DR-024a3b-unassigned-entries.md)               | Unassigned entry selection and assignment                                    | Done        |
| [DR-024a3c](work-items/DR-024a3c-draw-lists.md)                       | Draw lists, draw actions and empty/no-selection panels                       | Done        |
| [DR-024a4](work-items/DR-024a4-draw-dialogs-locales.md)               | Draw dialogs and mounted locale completeness aggregate                       | Done        |
| [DR-024a4a](work-items/DR-024a4a-seeding-dialog.md)                   | Seeding dialog, scoped locale options and operation states                   | Done        |
| [DR-024a4b](work-items/DR-024a4b-creation-dialog.md)                  | Creation dialog; remove ignored controls with explicit scope approval        | Done        |
| [DR-024a4c](work-items/DR-024a4c-draw-locales.md)                     | Remaining mounted draw locale completeness                                   | Done        |
| [DR-024b](work-items/DR-024b-admin-scheduling.md)                     | Scheduling; all children done, approved with disclosed limits                | Done        |
| [DR-024b1](work-items/DR-024b1-schedule-read.md)                      | Scheduling reads/error feedback; approved with disclosed verification limits | Done        |
| [DR-024b2](work-items/DR-024b2-schedule-summary.md)                   | Scheduling summary and mounted count labels; approved with disclosed limits  | Done        |
| [DR-024b3](work-items/DR-024b3-schedule-controls.md)                  | Scheduling controls and labels; approved with disclosed verification limits  | Done        |
| [DR-024b4](work-items/DR-024b4-schedule-grid.md)                      | Scheduling grid/game panel; approved with disclosed verification limits      | Done        |
| [DR-024b5](work-items/DR-024b5-schedule-dialogs.md)                   | Scheduling Generate/Auto-schedule dialogs; approved with disclosed limits    | Done        |
| [DR-024b6](work-items/DR-024b6-schedule-copy.md)                      | Scheduling confirmations and localized game names                            | Done        |
| [DR-025](work-items/DR-025-admin-settings.md)                         | Tournament admin: settings; all children done, approved with limits          | Done        |
| [DR-025a](work-items/DR-025a-settings-phase-general.md)               | Settings phase stepper and general settings                                  | Done        |
| [DR-025b](work-items/DR-025b-settings-sub-events.md)                  | Settings sub-events table and dialog                                         | Done        |
| [DR-025c](work-items/DR-025c-settings-confirmations.md)               | Settings confirmations and shared error feedback                             | Done        |
| [DR-026](work-items/DR-026a-live-courts.md)                           | Tournament live displays and kiosk; children a-d Done with limits            | Done        |
| [DR-026a](work-items/DR-026a-live-courts.md)                          | Live courts display and shared live header                                   | Done        |
| [DR-026b](work-items/DR-026b-live-results.md)                         | Live results display                                                         | Done        |
| [DR-026c](work-items/DR-026c-live-upcoming.md)                        | Live upcoming display                                                        | Done        |
| [DR-026d](work-items/DR-026d-live-kiosk.md)                           | Live kiosk display                                                           | Done        |
| DR-027                                                                | Global admin and search indexing; only child a, parent tabs unchanged        | Done        |
| [DR-027a](work-items/DR-027a-admin-search-indexing.md)                | Admin search-indexing tab Cards and form                                     | Done        |
| DR-028                                                                | Sync administration; children a-d Done, team matching deferred (unmounted)   | Done        |
| [DR-028a](work-items/DR-028a-sync-overview.md)                        | Sync overview section Cards and progress bar                                 | Done        |
| [DR-028b](work-items/DR-028b-sync-ranking-tab.md)                     | Sync ranking systems tab Card                                                | Done        |
| [DR-028c](work-items/DR-028c-sync-plans-tab.md)                       | Sync plans tab Cards                                                         | Done        |
| [DR-028d](work-items/DR-028d-cron-jobs-tab.md)                        | Sync cron jobs tab Card                                                      | Done        |
| DR-029                                                                | Legacy styling retirement and final regression                               | Backlog     |
| [DR-029a](work-items/DR-029a-legacy-typography.md)                    | Legacy typography consumer inventory                                         | Done        |
| [DR-029b](work-items/DR-029b-unused-typography.md)                    | Retire four unused typography helpers and three private size tokens          | Done        |
| [DR-029c](work-items/DR-029c-unused-chip-tag-modifiers.md)            | Retire unused global Chip/Tag modifiers and their private pulse animation    | Done        |
| [DR-029d](work-items/DR-029d-unused-palette-tokens.md)                | Retire four unreferenced global palette/gradient tokens                      | Done        |
| [DR-029e](work-items/DR-029e-spacing-radius-inventory.md)             | Inventory global spacing/radius token consumers                              | Done        |
| [DR-029f](work-items/DR-029f-unused-spacing-radius-tokens.md)         | Retire eight unused spacing tokens; preserve Tailwind radius overrides       | Done        |
| [DR-029g](work-items/DR-029g-radius-consumers-cascade.md)             | Investigate radius utility consumers and cascade before any retirement       | Done        |
| [DR-029h](work-items/DR-029h-form-width-inventory.md)                 | Inventory remaining global form-width overrides before any retirement        | Done        |
| [DR-029i](work-items/DR-029i-autocomplete-child-width.md)             | Verify AutoComplete variants and retire its old direct-child width rule      | Done        |
| [DR-029j](work-items/DR-029j-error-required-hint-inventory.md)        | Inventory global error/required/hint selectors before any retirement         | Done        |
| [DR-029k](work-items/DR-029k-unused-feedback-selectors.md)            | Recheck and retire only unused error/required/hint selectors after DR-029j   | Done        |
| [DR-029l](work-items/DR-029l-global-layout-inventory.md)              | Inventory remaining pair-value, Toolbar-region and Card-flush global rules   | Done        |
| [DR-029m](work-items/DR-029m-unused-pair-value.md)                    | Recheck and retire only unmatched global pair-value rule after DR-029l       | Done        |
| [DR-029n](work-items/DR-029n-toolbar-region-verification.md)          | Verify unmatched Toolbar center/end consumers after DR-029m                  | Done        |
| [DR-029o](work-items/DR-029o-unused-toolbar-regions.md)               | Retire only unmatched Toolbar center/end overrides after approved DR-029n    | Done        |
| [DR-030](work-items/DR-030-header-overflow.md)                        | Shared header overflow at 320px                                              | Done        |
| [DR-031](work-items/DR-031-floatlabel-contrast.md)                    | Native FloatLabel focused-label contrast audit                               | Done        |
| DR-032                                                                | Native Checkbox and secondary Button contrast audit; children a-b Done       | In progress |
| [DR-032a](work-items/DR-032a-checkbox-boundaries.md)                  | Unchecked native Checkbox boundaries                                         | Done        |
| [DR-032b](work-items/DR-032b-outlined-secondary-buttons.md)           | Native outlined secondary Button text, boundaries and focus                  | Done        |
| DR-033                                                                | Native Button contrast and Tooltip association audit                         | Backlog     |
| DR-034                                                                | Native Message severity text contrast audit                                  | Backlog     |
| DR-035                                                                | Native Fieldset descendant tab-stop restoration audit                        | Backlog     |
| DR-036                                                                | Mobile assembly replacement and duplicate-rule parity                        | Backlog     |
| DR-037                                                                | Native Select default feedback localization audit                            | Backlog     |
| DR-038                                                                | Native ProgressBar value/track contrast audit                                | Backlog     |
| DR-039                                                                | Assembly filter/service selection synchronization                            | Backlog     |
| DR-040                                                                | Investigate competition detail resource error rendering                      | Backlog     |
| DR-041                                                                | Club tournament repairs; withdrawn with page retirement                      | Done        |
| [DR-042](work-items/DR-042-draw-external-link-repair.md)              | Restore tournament detail draw external-link query field                     | Done        |
| DR-043                                                                | Native DatePicker accessibility-label localization audit                     | Backlog     |
| DR-044                                                                | Native Tabs selected-text contrast audit                                     | Backlog     |
| DR-045                                                                | Native MultiSelect chip accessibility and locale audit                       | Backlog     |
| DR-046                                                                | Enrollment tile localization gaps                                            | Backlog     |
| DR-047                                                                | Enrollment desktop sticky sidebar/header overlap                             | Backlog     |
| DR-048                                                                | Partner search failure feedback and request lifecycle                        | Backlog     |
| DR-049                                                                | Sub-event localization; withdrawn with page retirement                       | Done        |
| DR-050                                                                | Shared GraphQL nested AND/OR conversion loses predicates                     | Backlog     |
| DR-051                                                                | Check-in operational result feedback, stale selection and post-write focus   | Backlog     |
| DR-052                                                                | Shared French action and tournament-administration tab terminology           | Backlog     |
| DR-053                                                                | Draw operational result feedback, selection and post-write focus             | Backlog     |
| DR-054                                                                | Scheduling date-option stability and focus across read-state remounts        | Backlog     |
| [DR-055](work-items/DR-055-indexing-localization.md)                  | Admin indexing localization parent                                           | Done        |
| [DR-055a](work-items/DR-055a-indexing-static-copy.md)                 | Mounted indexing static instructions and type descriptions                   | Done        |
| [DR-055b](work-items/DR-055b-indexing-feedback.md)                    | Indexing pending and operational feedback localization; depends on DR-055a   | Done        |
| DR-056                                                                | Admin page dead `@if (false)` access-denied branch                           | Backlog     |
| DR-057                                                                | Native PrimeNG paginator aria-labels stay English in nl/fr                   | Backlog     |
| DR-058                                                                | Native InputNumber spinner icon contrast audit                               | Backlog     |
| [DR-059](work-items/DR-059-club-zoneless-test-setup.md)               | Club default Jest zoneless bootstrap                                         | Done        |
| [DR-060](work-items/DR-060-club-aside-layout.md)                      | Club aside layout rework                                                     | Done        |
| DR-061                                                                | Club aside sticky offset beneath fixed header                                | Backlog     |
| DR-062                                                                | Native Tooltip description association audit                                 | Backlog     |
| DR-063                                                                | Native Popover keyboard and trigger association audit                        | Backlog     |
| DR-064                                                                | Native ConfirmDialog breakpoint and close-label input audit                  | Backlog     |
| DR-065                                                                | Builder survey import creation-failure feedback                              | Backlog     |
| DR-066                                                                | Narrow topbar horizontal overflow                                            | Backlog     |
| [DR-067](work-items/DR-067-sync-dropdown-name.md)                     | Shared sync SplitButton dropdown accessible name                             | Done        |
| DR-068                                                                | Competition editor option and save-message localization                      | Backlog     |
| DR-069                                                                | Competition editor save-all invalid-form result handling                     | Backlog     |
| [DR-070](work-items/DR-070-ranking-details.md)                        | Keyboard and touch access to ranking game details and average explanations   | Done        |
| [DR-070a](work-items/DR-070a-ranking-game-date-details.md)            | Ranking game date details                                                    | Done        |
| [DR-070b](work-items/DR-070b-ranking-average-explanations.md)         | Ranking table average explanations                                           | Done        |
| [DR-071](work-items/DR-071-simulation-level-stepper.md)               | Native simulation level stepper accessibility reconciliation                 | Done        |
| [DR-072](work-items/DR-072-tier-badge-native-styling.md)              | Shared tier badge styling without scoped token bindings                      | Done        |
| [DR-073](work-items/DR-073-sync-menu-focus.md)                        | Shared sync menu Escape focus restoration                                    | Done        |
| [DR-074](work-items/DR-074-toast-contrast.md)                         | Native Toast dark detail-text contrast audit                                 | Done        |
| [DR-075](work-items/DR-075-toast-light-summary-contrast.md)           | Native Toast light summary-text contrast                                     | Done        |
| [DR-076](work-items/DR-076-page-header-subtitle-contrast.md)          | Shared page-header subtitle contrast on the app canvas                       | Done        |
| [DR-077](work-items/DR-077-add-member-control-names.md)               | Mounted club team-edit add-member dialog control names                       | Done        |
| [DR-078](work-items/DR-078-planning-narrow-overflow.md)               | Tournament admin Planning narrow content overflow                            | Done        |
| [DR-079](work-items/DR-079-add-member-footer.md)                      | Mounted club add-member dialog missing footer actions                        | Done        |
| [DR-080](work-items/DR-080-add-member-feedback.md)                    | Mounted club add-member pending and error feedback                           | Done        |
| [DR-081](work-items/DR-081-add-member-player-labels.md)               | Mounted club add-member player option and selection labels                   | Done        |
| [DR-082](work-items/DR-082-captain-option-labels.md)                  | Mounted club captain option-label API verification                           | Done        |
| [DR-083](work-items/DR-083-captain-label-association.md)              | Mounted club captain visible-label association                               | Done        |
| [DR-084](work-items/DR-084-admin-test-resources.md)                   | Admin source Jest unresolved template/style resources with zoneless setup    | Done        |
| [DR-085](work-items/DR-085-admin-indexing-test-isolation.md)          | Admin indexing rendered-copy fixture isolation from sync child               | Done        |
| [DR-086](work-items/DR-086-club-builder-model-import-isolation.md)    | Club builder model-import test isolation; depends on DR-059                  | Done        |
| [DR-086a](work-items/DR-086a-calculator-fixture-isolation.md)         | Builder calculator fixture isolation; child of DR-086                        | Done        |
| [DR-086b](work-items/DR-086b-player-chip-fixture-isolation.md)        | Builder player-chip fixture isolation; child of DR-086                       | Done        |
| [DR-086c](work-items/DR-086c-team-card-fixture-isolation.md)          | Builder team-card fixture isolation; child of DR-086                         | Done        |
| [DR-086d](work-items/DR-086d-import-survey-fixture-isolation.md)      | Import-survey fixtures; approach corrected by DR-086f                        | Done        |
| [DR-086e](work-items/DR-086e-edit-survey-data-boundary.md)            | Edit-survey fixtures; approach corrected by DR-086f                          | Done        |
| [DR-086f](work-items/DR-086f-sub-event-data-boundary.md)              | Model-backed sub-event and survey tests; child of DR-086                     | Done        |
| DR-087                                                                | Reproduce tournament creation Cancel club-route mismatch                     | Backlog     |

[dr-017i]: work-items/DR-017i-assembly-partner-combinations.md
[dr-017j]: work-items/DR-017j-assembly-player-searches.md
[dr-017k]: work-items/DR-017k-assembly-player-summaries.md

## App and shared surfaces

### DR-087: Tournament creation Cancel club-route mismatch

- DR-032b source inspection confirms the mounted creation form's Cancel handler navigates to `/club/:clubId`;
  root routes mount the club feature at `/clubs`, not `/club`.
- Reproduce navigation with safe synthetic reads before diagnosing or changing the route.
  No Cancel navigation was activated in DR-032b; no runtime-failure claim is made from source alone.
- Scope separately to preserving the intended return destination and focused regression coverage.
  Do not submit a tournament, alter unrelated routes or expand the shared contrast slice.

### DR-079: Mounted club add-member dialog missing footer actions

- Fresh DR-077 before/after samples confirm the nested Lid toevoegen dialog on `/clubs/smash-for-fun`
  has no rendered Save/Cancel footer in light/dark at 390px/1440px.
- Team bewerken opens TeamEditComponent; Lid toevoegen mounts the nested native Dialog.
  Its existing template uses `pTemplate="footer"`; confirm the installed API before choosing a fix.
- Scope separately to native footer projection and safe fixture action/gate verification.
  Preserve immediate member-mutation behavior and outer team save; do not submit live member operations.
- Scoped in [the brief](work-items/DR-079-add-member-footer.md) with fresh mounted consumer and installed API evidence.
- Native direct `#footer` projection is restored; existing handlers and all outer styling are preserved.
- Club lint/build and four focused tests pass; light/dark 390px/1440px footer and cancellation checks pass.
- User approved completion/commit with the brief's limits; unperformed checks remain unchecked.
- No live member operations or second slice; next invocation separately scopes DR-080.
- Default club Jest setup remains the separate existing DR-059 blocker; DR-077 used the existing
  tournament zoneless setup override without changing infrastructure or dependencies.

### DR-080: Mounted club add-member pending and error feedback

- DR-079 source inspection confirms `TeamEditComponent.addMember` has no in-flight gate;
  its failure handler logs an error and retains a TODO for user notification.
- Mounted consumer is the club overview Team bewerken > Lid toevoegen dialog; footer projection is restored in DR-079.
- Scope separately after DR-079 review: safe mocked pending/failure/retry checks, native loading/disabled and explicit
  localized feedback. Preserve immediate membership persistence and outer team save semantics.
- Do not submit live member operations, redesign the outer editor or modify global styling/dependencies.
- Scoped in [the brief](work-items/DR-080-add-member-feedback.md) with fresh mounted consumer and native API checks.
- Implemented on existing `main`; user selected keeping the dialog open until the pending request finishes.
- Reuse localized roster failure feedback; verify only synthetic/intercepted operations, never live membership changes.
- Native pending/error gates and scoped Escape guard verified by eight tests and settled light/dark 390px/1440px samples.
- Club lint/build pass; default Jest still requires missing zone.js (DR-059).
- Done by explicit approval with disclosed limits; workspace lint retains twelve dependency-check failures.
- Next invocation separately scopes DR-081; commit only the approved slice/handoff on existing `main`, no push.

### DR-081: Mounted club add-member player option and selection labels

- Fresh DR-080 synthetic search shows readable item text but accessible options and selected input say `[object Object]`.
- Mounted consumer: `/clubs/smash-for-fun` > Team bewerken > Lid toevoegen; existing AutoComplete uses `field="fullName"`.
- Scope separately after DR-080 review: confirm installed option-label API, preserve search/filter/selection/mutation gates,
  and verify native option names and selected text with synthetic data.
- Scoped in [the brief](work-items/DR-081-add-member-player-labels.md); current mounted consumer confirmed fresh.
- Implemented on existing `main`: native `optionLabel` only, with two focused pointer/keyboard regression cases.
- Ten focused tests and club lint/build pass; default Jest reproduces DR-059.
- Settled light/dark narrow/wide geometry, names, selection, Cancel, Escape and short-query checks pass.
- Done by explicit approval with disclosed limits; workspace lint retains twelve dependency-check failures.
- No live membership operations or second slice. See brief for exact commands and unchecked limits.

### DR-082: Mounted club captain option-label API verification

- DR-081 source inspection shows the outer TeamEditComponent captain AutoComplete also uses `field="fullName"`;
  the installed native input is `optionLabel`. Mounted consumer is the same club overview Team bewerken dialog.
- Current selected captain is supplied as display text; no broken captain option name has been reproduced here.
- Separately scope synthetic search/option-name verification after DR-081 review.
  Preserve captain ID assignment, clear behavior, dirty form, gender filtering and mutation semantics.
- Scoped in [the brief](work-items/DR-082-captain-option-labels.md) on 2026-11-29 with fresh mounted consumer checks.
  Native option-name correction and synthetic verification are complete; user approved with disclosed limits.
- Twelve focused zoneless tests and club lint/build pass; default Jest reproduces DR-059.
  Four before/after matrices confirm names and unchanged dimensions with no live mutations.
- Do not redesign the outer editor or submit live team operations for verification.

### DR-083: Mounted club captain visible-label association

- DR-082 freshly confirms `/clubs/smash-for-fun` > Team bewerken mounts the captain AutoComplete.
  The visible Teamkapitein label points to the host `id="captain"`, not the native input.
- Native input has empty ID, zero associated labels and no aria-label/aria-labelledby.
  The observed combobox name comes from its placeholder rather than the visible field label.
- Separately scope native input label association after DR-082 approval, preserving layout, selection/clear,
  search/gender filtering, dirty form, permissions and mutation semantics.
- Native clear SVG has no role; treat further keyboard-clear investigation separately rather than assume it passed.
- Scoped in [the brief](work-items/DR-083-captain-label-association.md) on 2026-11-29 with fresh mounted consumer evidence.
  Native `inputId` now associates the visible label and restores label-click focus without styling changes.
- Thirteen focused zoneless tests and club lint/build pass; default Jest reproduces DR-059.
  Light/dark 390px/1440px names, dimensions and safe keyboard interactions pass.
- Done by explicit user approval with disclosed limits; unperformed checks remain unchecked.
  Required workspace lint retains twelve dependency-check failures; no live operations or second slice.

### DR-078: Tournament admin Planning narrow content overflow

- Scoped in [the brief](work-items/DR-078-planning-narrow-overflow.md), with fresh root-cause evidence and
  a native outer Card instead of a complex Panel-internals selector; all five tabs sharing it are sampled.
- DR-029n observed the enabled Planning tab of
  `/tournament/759e0526-8440-4108-bba3-55a7d8b94e72/admin?tab=schedule` without data mutations.
- At 390px, the Toolbar is 585.453125px wide and the document scroll width is 663px.
  Both settled themes produce the same Toolbar geometry; the dark crop confirms clipping.
  At 1440px, Toolbar width is 1215px and document width is 1425px, with no page overflow.
- No generated start/center/end regions in any sample; this is separate from unmatched global region rules
  and the topbar-specific DR-066 issue. Source cause not investigated in DR-029n.
- Scope a separate route/tab investigation preserving native Toolbar, schedule gates, disabled controls,
  localization and safe read-only verification. Do not generate, schedule or publish data to reproduce it.

### DR-075: Native Toast light summary-text contrast

- DR-074 measured 120 safe native Toast fixtures across competition/tournament details and both draw routes.
  Light success/warn/error summaries at 390px/1440px resolve to approximately 3.16:1 / 2.85:1 / 4.44:1.
  Draw-route summaries are ordinary text (14px, weight 500), requiring 4.5:1.
- Detail text and dark summaries pass the available matrix; this is separate from the already corrected dark detail.
- Scoped in [the brief](work-items/DR-075-toast-light-summary-contrast.md), checking real consumers and preserving severities,
  announcements, close names and focus. No page-specific workaround, operations or new wrapper.
- See [DR-074 evidence](work-items/DR-074-toast-contrast.md) for sRGB/alpha measurement limits and the
  initially blocked and subsequently completed authenticated tournament-detail verification.
  The correction and 120 settled native/four shell checks pass; user approved completion with the brief's limits.

### DR-074: Native Toast dark detail-text contrast audit

- Scoped as a documentation-only current-theme verification in [the brief](work-items/DR-074-toast-contrast.md),
  2026-11-25. Do not repeat the committed styling fix or run operational commands.
- Historical DR-007b safe native error Toast fixtures exposed nearly invisible detail text in dark mode, before and after
  notification localization; light text is readable. This is not caused by changed message content.
- At that baseline, mounted competition error detail resolved to `oklch(0.14 0.02 250)` over a translucent error background
  `color(srgb 0.937255 0.266667 0.266667 / 0.16)` on the dark application canvas.
  Baseline and settled after images confirm the issue; no precise contrast ratio is claimed.
- Reconciled 2026-11-25: later committed theme work `7959f2d9` / `8af9f4ff` adds dark Toast semantic overrides.
  `8af9f4ff` maps info/success/warn/error details to semantic text and mixes their backgrounds with content.
  This addresses the source cause; old colors are not current evidence, and no fresh contrast/browser pass is claimed.
  Before proposing further changes, scope verification of the current preset and actual native Toast consumers.
- Audit native Toast semantic tokens across severities and actual shared consumers in its own bounded slice.
  Preserve native announcements, queue/result semantics, close names and focus behavior.
  Do not fix this via per-page styles or as a hidden side effect of DR-007b; no operational mutation is needed.
- Not a prerequisite for localization or DR-007 parent review. Completion approval must disclose the outstanding
  verification of the subsequent theme correction, not claim the historical failure still reproduces.

### DR-073: Shared sync menu Escape focus restoration

- DR-067 settled native tournament-draw checks in light/dark at 390px/1440px confirm Enter opening,
  post-motion menu focus, ArrowDown navigation and correct `aria-controls` overlay-wrapper association.
- Escape dismisses the menu but leaves focus on `body`, not its dropdown trigger, in all four cases.
  Early probes before enter motion finishes are invalid and must not be used as evidence of working focus return.
- Scope a separate DR-007 follow-up against all mounted competition/tournament detail/draw consumers.
  Preserve main/menu actions, translated names and permission/loading behavior. Use native capabilities first;
  do not trigger sync/cache operations for tests. DR-067 changes only naming, not native focus behavior.
- Scoped in [the brief](work-items/DR-073-sync-menu-focus.md); DR-067 remains approved Done with its original
  verification limits preserved.

### DR-069: Competition editor save-all invalid-form result handling

- Source inspection during DR-018e found the
  [information form](../../libs/frontend/pages/competition/src/pages/edit/components/competition-info/competition-info.component.ts)
  returns a resolved async result when validation fails, after displaying its error.
  The [editor](../../libs/frontend/pages/competition/src/pages/edit/page-edit.component.ts) awaits `Promise.all`
  and then shows success/navigates, without distinguishing that early return from a completed save.
- Scope a separate persistence-result correction covering invalid dirty forms, partial failure, no changes and
  successful saves. Preserve field-level feedback and payloads; use mocked mutations/navigation for verification.
  This is source evidence only, not a reproduced live save. No operational save was activated during DR-018e.

### DR-068: Competition editor option and save-message localization

- DR-018d confirms native ranking unit options still read Months/Weeks/Days on the Dutch settings tab.
  The [settings component](../../libs/frontend/pages/competition/src/pages/edit/components/competition-settings/competition-settings.component.ts)
  also retains hard-coded English save/error toast messages. DR-018's baseline records English competition type options.
- Scope a separate localization change using existing translation conventions; preserve option values, permission
  behavior and mutation payloads. Verify nl/fr/en without live saves or operational mutations.
- DR-018d reuses the already translated official label for its heading; no translation/backend changes are needed there.

### DR-067: Shared sync SplitButton dropdown accessible name

- During DR-015 parent review, the mounted competition page exposes 13 icon-only sync dropdown buttons without
  accessible names in the browser snapshot. Their rendered buttons have no `aria-label` or `aria-labelledby`;
  the adjacent primary sync action has visible text.
- Audit the shared [sync button](../../libs/frontend/components/sync/src/sync-button.component.html), native
  SplitButton options and all mounted consumers before choosing a localized, accessible fix. Do not activate
  sync or cache operations merely to test presentation.
- Scoped under DR-007 in [the brief](work-items/DR-067-sync-dropdown-name.md). The previous DR-007/DR-007a
  handoff's DR-065 reference was mistaken; DR-065 is unrelated builder feedback.

### DR-066: Narrow topbar horizontal overflow

- During DR-014d checks at a 390px viewport, the document width was 375px and scroll width 424px.
  The shared `.g-topbar__tools` ended at x=424px; the encounter sections remained within x=28..347px.
- Investigate the mounted shell and responsive behavior separately before changing shared styling. This observation
  was made after viewport resizing in the shared browser; reproduce on a fresh narrow load before diagnosing.

### DR-064: Native ConfirmDialog input audit

- DR-013h source inspection finds installed PrimeNG 22 ConfirmDialog iterates the `breakpoints` signal itself
  instead of its value, does not forward `closeAriaLabel` to the inner Dialog, and does not restore trigger focus.
- DR-013h uses two layout width utilities, documented close-button passthrough and scoped onHide focus restoration.
  Named close and focus return pass component/browser checks.
  Audit other mounted consumers separately before deciding on a shared/upstream repair.

### DR-065: Builder survey import creation-failure feedback

- Existing `processImportResults` catches/logs player-creation failure and continues; the caller subsequently reports
  success and computes createdCount from requested rows, not confirmed creation.
- DR-013h only localizes that existing contract. Scope failure propagation and accurate notifications separately,
  preserving partial-import handling and adding focused failure regressions without live player creation.

### DR-063: Native Popover keyboard and trigger association

- DR-013d checks find that installed PrimeNG 22 Popover source has a modal dialog role and document Escape
  handling, but no focus trap, trigger expanded/controls association or automatic trigger-focus restoration.
  Its initial-focus helper only selects an explicit `[autofocus]` element. The generated documentation
  describes broader automatic behavior; verify the installed implementation and real browser, not docs alone.
- DR-013d supplies native FocusTrap, explicit initial focus, trigger expanded/haspopup and Escape return within
  the player chip. Those paths pass browser checks. No global or unrelated Popover changes are included.
- Audit other mounted consumers separately, including trigger relationships and keyboard dismissal.
  Do not assume their behavior is broken merely because they share the native component.

### DR-013h: Builder validation, notification and confirmation localization

- Implemented in [the brief](work-items/DR-013h-builder-feedback.md): typed validation descriptors and localized
  service/caller-owned feedback replace English strings without translating by string matching.
- Preserve calculations, severities and mutation behavior. The API asset blocker is resolved; scoped Dutch
  light/dark narrow/wide and dismissal/focus checks pass. Approved with disclosed limits in the brief.

### DR-032/034 additional evidence: builder team cards

- DR-013c on `/clubs/smash-for-fun` -> Ploegopstelling (2026-11-13): native warning Message text measures 2.85:1
  in light / 7.49:1 dark; error Message text 4.44:1 light / 4.40:1 dark. Retain the shared DR-034 audit.
- The native secondary text sub-event Button has a visible keyboard outline, but its dark outline measures
  1.40:1 against the Card. Include secondary-button focus indicators in DR-032; no page overrides added.
- Sampled heading/metadata/Button text, success/warning Tags and removal icon pass their normal-state targets.

### DR-062: Native Tooltip description association

- DR-060 browser checks on PrimeNG 22 find that a visible native Tooltip has no generated `id` and its target
  has no `aria-describedby`, despite the documented accessibility contract.
- DR-060 uses the documented `pTooltipPT.root.id` plus a matching target `aria-describedby` and verifies the
  description resolves on keyboard focus. No dependency or global changes.
- Audit other mounted Tooltip consumers separately before deciding on a shared/upstream repair.

### DR-061: Club aside sticky offset

- DR-060 wide browser captures expose the inherited `min-[1100px]:sticky min-[1100px]:top-4` club aside:
  scrolling it to the viewport top can place the first Card title behind the fixed application header.
- Scope and verify a page-chrome offset repair separately; preserve the independently implemented sidebar toggle
  and animation. DR-060 changes only the contents of its two Cards.

### DR-058: Native InputNumber spinner contrast

- DR-013a browser checks on `/clubs/smash-for-fun` → Ploegopstelling → Instellingen find enabled native spinner
  icons at 2.67:1 against their field background in light and 2.26:1 in dark, below the 3:1 non-text target.
- The SVG icons inherit the native button color; no page overrides were added. Audit the shared preset/component
  tokens and other InputNumber consumers in a separate slice; do not repair global styling in a dialog-only task.
- The existing primary Save text also fails at 3.65:1 in light; that remains under DR-033.

### DR-059: Club Jest setup alignment

- DR-013a's focused test cannot start with `libs/frontend/pages/club/src/test-setup.ts`: it imports
  `setupZoneTestEnv`, which requires the absent `zone.js`.
- The existing tournament setup uses `setupZonelessTestEnv` and runs the new settings accessibility test successfully
  when selected through a temporary config override. No dependency or shared test-setup changes were made.
- Scope a separate club test-setup alignment and run the existing player-matcher tests as well as component tests.
  Do not describe the temporary-override pass as a default-target pass.

### DR-054: Scheduling date-option stability and read focus

- DR-024b3 source inspection confirms `availableDates` derives from already date-filtered slots in
  `schedule-tab.service.ts`; choosing one day narrows the available days until the filter is cleared.
- The existing top-level loading branch unmounts successful controls on every read. A refreshed date filter
  is a new element; focus restoration across filter/refetch is not implemented or claimed.
- Scope read-option ownership and stable keyboard focus separately, preserving local-midnight serialization,
  explicit loading/errors and existing permission gates. No service behavior change is hidden in controls styling.
- Complete keyboard-only date selection also needs a settled browser recheck after DR-024b3's fixture timeout.

### DR-052: adjacent French action and administration tab terminology

- DR-024a4c browser checks observe global `all.button.create` as "Création", and tournament administration
  tab labels "Entrées"/"Dessiner"/"Enregistrement" rather than domain-consistent action/entry/draw/check-in terms.
- Scope shared dictionary changes separately, inventory their mounted consumers and verify all affected surfaces.
  Draw-child copy is corrected, but its locale-only slice does not silently change shared/global labels.
- Native English option-list and dropdown-trigger labels remain under DR-037.

### DR-053: draw operational reliability

- DR-024a4c source inspection confirms mounted generate/delete/assign/remove/clear operations can return false
  without explicit feedback for absent mutation data; partial-result and post-refetch selection/focus need scoping.
- Keep operational behavior separate from the locale-only child. Inventory response contracts and intended
  partial-success/permission semantics, then use mocked tests rather than tournament-data mutations for design checks.
- Creation/seeding children already handle their own missing/malformed results; do not regress those paths.

### DR-051: check-in operational reliability

- Separately scope the existing smart tab/service's operational result handling, rather than hiding business changes
  inside DR-023c3 presentation.
- Missing mutation data currently returns false/null without explicit feedback; bulk partial results clear the entire
  selection without surfacing failed IDs. Selection can outlive filtering, refetch or a tournament context change.
- Native row controls are replaced during successful refetch; preserving post-write focus needs an explicit target.
- Confirm intended partial-success/selection semantics and permission/phase/concurrency requirements before changing
  contracts. Use mocked tests; do not mutate tournament data merely to verify design.
- DR-023c3 only names/disables existing controls, excludes missing-ID pending records from Select pending and fixes
  template variable shadowing of `checkIn()`. It does not claim complete operational workflow verification.

### DR-050: nested GraphQL filter conversion

Discovered during DR-023b4 live manual-player search on 2026-11-08.
[GraphQLWhereConverter](../../libs/backend/graphql/src/utils/queryFixer.ts) converts each AND child's OR to
only its first member, then Object.assign overwrites earlier matching-field conditions.
The generic players query for a surname/first-name pair consequently returned unrelated first-name matches.
DR-023b4 uses a bounded enrollment-specific parameterized search; shared converter behavior is unchanged.
Separately inventory confirmed consumers and test logical predicates before repairing shared query semantics.
Do not broaden the dialog slice into a global filtering rewrite.

### DR-049: sub-event enrollment localization gaps

Withdrawn on 2026-11-07 with user-directed page retirement. No dictionary changes are made for a removed consumer.
The following records historical evidence, not a current application issue:

DR-021f1 confirms the real sub-event enrollment consumer. Existing `all.enrollment.fullWithWaitingList`
is absent from English/French/Dutch dictionaries and now appears as a raw key in the native full Message.
Existing Card/list labels such as `info`, `type`, `confirmedEntries`, `noConfirmed` and `waitingList`
also render raw keys; service errors and literal Singles/Doubles/Guest copy need a separately scoped audit.
Historical source: removed sub-event template and the
[translation dictionaries](../../libs/backend/translate/assets/i18n).
Preserve semantics and supported languages; do not hide missing labels with success-shaped English fallbacks.
Scope translation/error-copy work separately; DR-021f1 adds no dictionary or service changes.

### DR-033 additional evidence: administration draw filters

- [DR-024a3a](work-items/DR-024a3a-draw-filters.md), mounted authorized Draws filter Panel on 2026-11-09:
  native primary Create text fails light normal-state contrast at 3.65:1; dark passes at 10.63:1.
- Native secondary Generate/Refresh normal text passes at 4.87:1 light and 6.65:1 dark on the native Panel.
  Header/label/selector normal text also passes. Exhaustive hover/focus/border contrast remains unverified.
- Preserve native styling here; any shared theme correction belongs to DR-033 with cross-consumer validation.
- [DR-024a3b](work-items/DR-024a3b-unassigned-entries.md), same mounted consumer on 2026-11-09:
  synthetic-populated native Assign normal text also fails light at 3.65:1 and passes dark at 10.63:1.
  Selection text passes at 4.67:1 light / 10.30:1 dark; badge text passes at 7.74:1 / 9.51:1.
  Retain this additional consumer in the shared audit, without page-specific color workarounds.

### DR-033 additional evidence: player ranking dialog

- [DR-011d2](work-items/DR-011d2-ranking-dialog.md), mounted `/players/glenn-latomme/edit`, 2026-11-27:
  settled native light Save/Delete text fails at 3.65/3.76:1; dark passes at 10.10/6.27:1.
- Label/Close text passes in both themes. Early transition color readings are not evidence.
  No page/global styling workaround; include this surviving dialog in the shared audit.

### DR-032/034 historical evidence: withdrawn sub-event enrollment chrome

The sub-event consumer is removed on 2026-11-07. These measurements do not require page fixes or restarting
DR-021f1; shared audits remain open for other surviving consumers.

DR-021f1 native Back text measures 4.46:1 light / 6.91:1 dark; light fails 4.5:1 (DR-032).
Native closed warning text measures 2.83:1 light / 7.98:1 dark; error text 4.41:1 light / 4.63:1 dark.
Light warning/error text fails 4.5:1; retain the shared native Message audit (DR-034).
Info text passes sampled 4.75:1 light / 4.57:1 dark but lacks localization (DR-049).
Semantic heading/subtitle passes 18.20:1 light / 16.64:1 dark.
No page overrides; exhaustive focus and screen-reader contrast remains unverified.
See the [DR-021f1 brief](work-items/DR-021f1-enrollment-chrome.md) for exact fixture and verification limits.

### DR-048: partner search failure feedback and request lifecycle

DR-021e preserves the existing dialog-owned GraphQL query and two-character trimmed threshold.
Its regression confirms that a failed query logs `Partner search error:` and clears suggestions;
the template has no distinct page-visible error/retry feedback. Empty results must not masquerade as an outage.
Source: [partner dialog](../../libs/frontend/pages/tournament/src/pages/general-enrollment/components/partner-selection-dialog/partner-selection-dialog.component.ts).
Scope a separate functional follow-up with localized pending/error/retry feedback and existing observable conventions.
Investigate stale-response ordering and subscriptions after dialog destruction; these risks are not independently
reproduced by the design slice. Do not claim a request-lifecycle repair from the mocked layout checks.
Real search availability, permissions and outage recovery remain unverified; do not mutate enrollment data to test them.

### DR-032/033/037 additional evidence: enrollment partner dialog

DR-021e confirms native unfocused field borders at 1.48:1 light / 1.40:1 dark and secondary Cancel borders
at 1.23:1 / 1.40:1 against the dialog. Shared DR-032 remains open.
Native primary Continue text fails light at 3.65:1 and passes dark at 10.63:1; retain DR-033 without page overrides.
Semantic labels/helpers and settled secondary Cancel text pass in both themes.
The dropdown has an explicit localized name and visible empty results reuse `all.search.noResults`.
Native AutoComplete still announces English `Option List` and `1 items selected` in Dutch;
include its shared PrimeNG locale configuration in DR-037 rather than adding a second page translation system.
See the [dialog brief](work-items/DR-021e-partner-dialog.md) for verified scope and unperformed checks.

### DR-047: enrollment desktop sticky sidebar/header overlap

DR-021d confirms the existing general enrollment sidebar uses `xl:sticky xl:top-6`.
After scrolling at 1440px, its Card pins at 21px under the app banner ending at 57px;
the heading spans 39.5-64px and is partly obscured. Baseline cart screenshots show the same issue.
Source: [general enrollment template](../../libs/frontend/pages/tournament/src/pages/general-enrollment/page-general-enrollment.component.html).
Scope a separate page-chrome repair after DR-021d review; preserve the sidebar's responsive behavior and shared header.
Verify initial/scrolled positions, keyboard-focused controls and narrow/wide light/dark layouts.
DR-021d changes only cart internals; it does not claim this inherited visibility failure is fixed.

### DR-032/033 additional evidence: general enrollment cart

DR-021d's native secondary Clear border fails at 1.23:1 light / 1.40:1 dark against the Card;
dark focus also fails at 1.40:1. Secondary label normal/hover text passes in both themes.
The existing success-severity Submit Button fails normal/hover light text at 2.28/3.30:1 and light focus at 2.28:1.
Dark Submit text/focus passes. Native danger remove icon normal/hover/focus passes the non-text threshold.
Keep DR-032/033 open, with no scoped or shared palette overrides.
See the [cart brief](work-items/DR-021d-enrollment-cart.md) for semantic copy checks and exact state evidence.

### DR-042: tournament detail draw external-link repair

The [DR-019g investigation](work-items/DR-019g-draw-external-link-contract.md) reproduces the missing draw
`visualCode` selection against the actual anonymous local API and mounted tournament detail route.
DR-019g is approved complete. The [repair brief](work-items/DR-042-draw-external-link-repair.md) records the field only under detail's
`tournamentSubEvents.drawTournaments`, and assert that exact nested selection in the executed query.
Retain native link styling, accessible names, `target`/`rel`, missing-code gates and all internal draw routes.
Check both missing tournament code and missing draw code, including localized unnamed-draw labels.
Run focused Nx lint/tests/build, then verify mounted links in light/dark and narrow/wide layouts,
all type tabs, keyboard/focus and SSR. External-site availability is not an application acceptance dependency.
No backend, translations, shared abstraction, global styling or draw-destination redesign is needed.
This is a separate functional discovery, not a required child reopening completed DR-019.

### DR-017r: user-confirmed change-team guidance and search Card parity

On 2026-10-31 the user supplied mounted element/route evidence for the permission-only change-team
guidance and requested native visual refresh, plus desktop Card presentation for mobile captain/add-player.
This supersedes the earlier consumer deferral for that block and the parent's closure proposal.
The [DR-017r brief](work-items/DR-017r-assembly-search-card-parity.md) scopes those adjacent presentation
corrections only. The Edit button's missing action remains functional follow-up, not a styling permission.

### DR-017s: deferred authenticated assembly Save popup

The 2026-10-31 DR-017 parent audit confirms that the supplied assembly route is anonymous at both
390px and 1440px: `loggedIn()` and `hasEditPermission()` are false, and the Save menu is not mounted.
The [page template](../../libs/frontend/pages/competition/src/pages/assembly/page-assembly.component.html)
conditionally mounts a Save popup for authenticated users;
its [menu model](../../libs/frontend/pages/competition/src/pages/assembly/page-assembly.component.ts)
still has a literal English `Save` label. The
[assembly template](../../libs/frontend/pages/competition/src/pages/assembly/components/assembly/assembly.component.html)
conditionally displays change-team guidance and a handlerless Edit button for club edit permissions.
The user's later element evidence confirms change-team for DR-017r, but does not confirm the Save popup.
The Save popup remains a real conditional call site, not a globally unused component.

Before promoting DR-017s, obtain a real authenticated mounted Save popup without operational mutations,
then scope one small child from the work-item template.
Preserve save dispatch, validation dialog, permissions, translations and completed DR-017a-q.
Do not silently implement missing Edit functionality as a styling task.

### DR-039: assembly filter/service selection synchronization

Source inspection during DR-017q finds that `onClubSelect`, `onClubClear` and `onSeasonChange` reset
`selectedTeamId`/`selectedEncounterId` but leave the service form's team/encounter and loaded lineup intact.
Investigate stale lineup/query/retry state after changing or clearing filters in a separate functional slice.
Preserve URL restoration, valid selection and real read consumers; do not use admin/save mutations for testing.
DR-017q only reflects existing loading/loaded/error gates; it does not claim this mismatch is corrected.

### DR-032/033/034/044: editing chrome contrast evidence

DR-020c's final mounted editing route measures settled native Cancel text at 4.46:1 light / 6.91:1 dark,
and its outline against the canvas at 7.74:1 / 1.46:1 (DR-032). Save-current text is 3.35:1 / 10.63:1
(DR-033). Native warning Message text is 2.83:1 / 7.98:1; native error text is 4.41:1 / 4.63:1
(DR-034). Light normal-text and dark secondary-outline failures remain open.
Native selected tab text is 3.65:1 / 10.22:1; unselected text is 4.87:1 / 6.65:1.
New DR-044 must audit selected Tabs text across confirmed consumers before any shared token change.
Use the 4.5:1 normal-text threshold, not the 3:1 large-text/non-text threshold, for these small tab labels.
Heading/context/subtitle use semantic text and pass at 18.20:1 / 16.64:1.
No shared or scoped palette override is introduced. See the [brief](work-items/DR-020c-editing-chrome.md).

DR-023a confirms the same native administration-shell limits on 2026-11-08:
Back text 4.46:1 / 6.91:1 (DR-032), selected Tabs text 3.65:1 / 10.22:1 (DR-044),
permission warning 2.83:1 / 7.98:1 and read error 4.41:1 / 4.63:1 (DR-034).
Heading/context pass at 18.20:1 / 16.64:1. Disabled tab text is not claimed to meet normal-text contrast.
Keep shared audits open; no new palette workaround or shared preset change is hidden in this shell slice.

### DR-032/034 additional evidence: editing settings

DR-020e measures enabled unchecked native Checkbox borders against the Card at 1.48:1 light / 1.40:1 dark,
failing the 3:1 non-text threshold. Settled sampled native focus outlines pass at 3.65:1 / 10.22:1.
Native mutation-error Message text fails normal text at 4.44:1 / 4.40:1.
Semantic description/heading/label/help/saving text passes at 19.87:1 / 16.00:1.
See the [settings-tab brief](work-items/DR-020e-editing-settings.md); retain contrast acceptance unchecked.
Shared DR-032/034 remain open; no page override, token change or styling exception is introduced.

### DR-032 additional evidence: general enrollment Back

DR-021a's native outlined secondary Back label measures 4.15:1 light after navigation and 4.41:1 in an
earlier unfocused sample, failing the 4.5:1 normal-text threshold. Dark samples at 6.33:1 / 6.89:1 pass.
Page subtitle/count/loading use semantic normal text after initial muted text failed at 4.46:1.
Final page text passes at 18.20:1 / 16.64:1; native no-results info Message passes at 4.75:1 / 4.57:1.
Keep the shared control audit open; no preset or page-specific palette overrides were introduced.
See the [enrollment chrome brief](work-items/DR-021a-enrollment-chrome.md).

### DR-034 additional evidence: administration draw no-selection Message

[DR-024a3c](work-items/DR-024a3c-draw-lists.md) measures the native informational no-selection Message over
the actual administration Card: 4.77:1 light passes, 4.32:1 dark fails the 4.5:1 normal-text threshold.
Four safe no-sub-event read fixtures at 390/1440px fit with all operational controls disabled.
Preserve native styling and leave this criterion unchecked; any correction belongs to the shared Message audit.
No page workaround, shared token change or styling exception is introduced.

### DR-034 additional evidence: creation read-error Message

DR-020d adds mounted editing-information evidence: native mutation-error Message text measures 4.44:1 light
and 4.40:1 dark over the actual Card, failing normal text. Native simple name validation passes at 4.83:1 / 5.08:1.
See the [information-tab brief](work-items/DR-020d-editing-information.md); retain the contrast criterion unchecked.
No shared token or page-specific override is added.

DR-020b adds creation mutation-error feedback evidence: native error Message text measures 4.44:1 light
and 4.40:1 dark, failing the 4.5:1 normal-text threshold over composited ancestor backgrounds.
Native simple validation text passes at 4.83:1 / 5.08:1. No page-specific or shared theme override is added.
See the [creation-fields brief](work-items/DR-020b-creation-fields.md); retain failed criteria unchecked.

DR-020a's native error Message measures 4.41:1 in light mode (fails AA normal text) and 4.64:1 in dark
(passes), with alpha background colors composited over ancestors. Info passes at 4.75:1 / 4.59:1.
Eight settled light/dark 360/390/768/1440px cases use browser-local read fixtures, not real outages.
No page-specific override or shared theme change is introduced; keep the failed light check open.
See the [creation brief](work-items/DR-020a-creation-chrome.md).

### DR-034 additional evidence: assembly load-error Message

DR-017q measures native error Message text over its actual composited background at 4.41:1 light,
below the 4.5:1 normal-text threshold, and 4.63:1 dark, passing. Native secondary initial guidance is
7.74:1 light / 9.51:1 dark. All measurements use settled browser canvas sRGB luminance at four widths.
Keep the existing cross-consumer Message audit open; do not introduce scoped colors or theme changes here.

DR-019f confirms the same native error Message failure on tournament detail: 4.41:1 light / 4.63:1 dark,
at 360/390/768/1440px. The error branch is now reachable after its guarded resource read.
Keep this consumer in the shared audit; no tournament-specific token/color workaround was introduced.

### DR-038: native ProgressBar contrast

DR-017p measures the unchanged native indeterminate ProgressBar on the real assembly route:
light value/track is 2.97:1, below the 3:1 graphic threshold; value/canvas is 3.35:1.
Dark value/track is 8.81:1 and value/canvas is 10.63:1.
The added semantic status text independently explains loading and passes at 18.20:1 light / 16.64:1 dark.
Audit the native preset/component across confirmed consumers separately; do not add page-scoped tokens or colors.
These are browser sRGB canvas measurements after theme/layout settling, not a complete accessibility certification.

DR-019f adds the tournament detail native indeterminate ProgressBar as a confirmed consumer:
light value/track 2.97:1, dark 8.81:1 at 360/390/768/1440px.
Its existing localized accessible name identifies loading; that is not proof of graphic-contrast compliance.

### DR-040: competition detail resource error rendering

Source inspection during DR-019f finds competition detail's public selector still reads `competitionResource.value()`
without checking `hasValue()`, the same pattern reproduced as an exception in tournament detail.
Investigate the actual competition error state separately, including SEO/template readers and recovery.
This is source evidence, not a reproduced competition-route failure or permission to expand DR-019f.

### DR-037: native Select feedback localization

On 2026-10-31, the confirmed mounted mobile doubles Select on the Dutch `/competition/assembly` route
shows English `No results found` when its browser-local player options are empty, in both themes.
The native empty feedback remains usable; DR-017m reuses existing defaults and does not change shared configuration.
Audit existing PrimeNG locale configuration and real consumers before scoping a separate locale fix.
Do not add page-specific overrides or translation assets as a hidden side effect of a surface refresh.

### DR-043: native DatePicker accessibility-label localization

DR-018c confirms English calendar dialog/month/day/time names on the mounted Dutch competition dates tab.
Its seven icon buttons now reuse their translated field labels; shared calendar locale behavior remains unchanged.

DR-020d confirms the same English native button/dialog/full-date names on the mounted Dutch editing-information tab.
All five visible date labels now correctly associate with native inputs; the shared native locale audit stays open.

DR-020b confirms translated field labels on the mounted Dutch club tournament-creation route,
but native dialog/icon buttons still say `Choose Date` and date cells have English full-date names.
Investigate the shared PrimeNG locale configuration and affected real DatePicker consumers before a bounded fix.
Coordinate with DR-037's Select locale audit; do not duplicate or silently change global locale behavior.
No page-specific override, translation asset or dependency is added during the creation-field refresh.

### DR-036: mobile assembly rule parity

- Discovered during DR-017l source inspection; this functional follow-up is not a styling exception.
- In [AssemblyService](../../libs/frontend/pages/competition/src/pages/assembly/page-assembly.service.ts),
  `getAvailablePlayersForSlot(slotId, 0)` preserves the selected player but calls capacity-limited `canDrop`
  for alternatives. A filled singles slot therefore offers only its current player until cleared.
- `setSlotPlayer` directly assigns/synchronizes/validates; it does not apply the cross-slot duplicate check
  used by `movePlayer`. This behavior predates the refresh and remains unchanged.
- Confirm expected mobile replacement and duplicate/capacity behavior, then scope a functional fix with
  service/component regression tests and safe mounted interaction checks. Do not modify validation rules
  or desktop drag/drop as an incidental design-refresh change.

### DR-001 and DR-002: establish the direction

- DR-001 covers the [preset][preset], [PrimeNG configuration][app-config], [global styles][styles], [theme
  styles][theme-styles], and [theme service][theme-service]. Capture and verify; do not reset the theme.
- DR-002 covers `/`, implemented by the [home page][home]. Preserve ranking data and authenticated content.
- DR-002 covers the homepage query, loading, failure, and recovery behavior with focused tests.
- DR-002 editor advisory discovered during DR-004: the existing loading wrapper's `role="status"` is flagged in favor
  of native `output`. Homepage Nx lint passes; review loading announcements in the remaining functional checks.
- DR-002 depends on DR-001. Other items should record their concrete dependencies when promoted to `Ready`.
- DR-029 is the final cleanup, after relevant legacy consumers have migrated and shared/global regression checks pass.

### DR-003: app chrome and layouts

- [Shell][shell]: desktop/mobile navigation, search, account menu, login, theme switch, and update notification.
- [Layouts][layouts]: centered and full-width content, page width, and responsive spacing.
- [Language selection][language-selection]: preserve the existing locale selection component and behavior.
- Consider native menus, buttons, avatars, toolbar, and drawer before retaining custom navigation mechanics.
- Check all routed pages, popup overlays, anonymous/authenticated states, and theme preference persistence.
- Split navigation, search, and notification changes if they cannot be reviewed together.

### DR-004 to DR-007: shared patterns

- DR-004: [hero][hero], [page header][page-header], [section header][section-header], and [breadcrumb][breadcrumb].
  Simplify hierarchy and decoration without forcing every page into a hero.
- DR-005: [stat card][stat-card], [tier badge][tier-badge], [form sequence][form-sequence], [sparkline][sparkline], and
  [ranking progress][ranking-progress]. Keep useful domain meaning; prefer native severity and semantic text over a
  custom color system.
- DR-005 parent reconciliation is recorded in its [brief](work-items/DR-005-ranking-statistics.md).
  All five children are complete; parent completion is approved with their disclosed limits.
  No new implementation is needed to reconcile them. DR-072 tracks the remaining tier-badge token-binding concern
  separately; sparkline/stat-card remain unused and must not gain consumers solely for redesign verification.
- DR-005a scopes only the shared tier badge and its five consumer groups; other patterns have separate child scopes.
  Keep the global rank-gradient token because other components still consume it. Its `match-row` call site has no
  production import; the inspected club/team and tournament poule routes did not render level badges with available
  safe data. See the [DR-005a brief][tier-badge-work-item] for exact test, browser, and review status.
- DR-005b scopes the form sequence only. It initially had no production caller; focused Angular tests cover its rendering
  contract and isolated native-tag markup supplies limited theme/viewport evidence. See its
  [brief][form-sequence-work-item] for user approval and the retained screenshot limitation.
  Current mounted consumers are the player current-form card (DR-008b) and club team rosters (DR-012d);
  their verification limits remain in those briefs. Stat-card and ranking progress are complete as DR-005d/e.
  Do not add a consumer solely for verification.
- DR-005c retains the miniature chart using SVG attributes and PrimeNG semantic tokens, with primary/text fallbacks
  when Tag-specific variables have not been injected. Its accessible title exposes translated outcomes as well as
  numeric heights. Six tests and isolated four-case geometry/contrast checks pass; no production caller exists.
  Screenshot capture did not include the fixture; the user accepted completion with that limit recorded in its
  [brief](work-items/DR-005c-sparkline.md). Global legacy result tokens remain for unmigrated consumers.
- DR-005d scopes stat-card only: native Card/Tag, wrapping text, directional icons, and preserved projection/inputs.
  Eight focused tests and shared-library lint/build pass. It has no production caller; isolated markup checks are
  not mounted Angular/SSR checks. The user explicitly approved completion with the stale mobile/light screenshot
  and consumer coverage limits retained in its [brief](work-items/DR-005d-stat-card.md).
  Ranking progress is complete separately as DR-005e with two existing production consumers.
- DR-005e replaces ranking-progress decoration only, with focused and mounted-consumer evidence in its
  [brief](work-items/DR-005e-ranking-progress.md). Its calculations and relative links remain unchanged.
- DR-006: [games][games], [match row][match-row], [upcoming match][upcoming-match], and [bracket tree][bracket-tree].
  Keep score readability, result meaning, and responsive draw behavior.
- DR-006 parent reconciliation, 2026-11-21: all ten approved children remain Done; current source and mounted
  evidence are recorded in the [parent brief](work-items/DR-006-games-matches-brackets.md).
  Parent stays open for the newly identified concerns. Unused match-row/upcoming-match and dispatcher team
  branches have no production callers; skip them without inventing consumers.
- DR-006k scopes only bracket numbered-palette presentation, not the completed responsive/algorithm scope.
- DR-006n: isolated mounted KO checks after settled theme transitions measured unchanged winner-score text
  at 2.90:1 light / 8.16:1 dark (13 scores, 12.25px bold), and 28 unchanged connectors at 1.00:1 / 1.10:1.
  These were not changed by DR-006k. The [contrast-only follow-up](work-items/DR-006n-bracket-contrast.md)
  now addresses both: scores 16.30:1 / 14.45:1, connectors 4.46:1 / 6.91:1.
  Four real theme/width comparisons preserve content, geometry and links; no theme infrastructure changes.
  Explicit approval on 2026-11-23 completes the child with the brief's unchecked verification limits retained.
- DR-006l: expanded shared encounter games now use divided semantic rows, without nested Cards.
  All three mounted consumers pass twelve before/after layout/content cases and native Enter/Space expansion.
  The [brief](work-items/DR-006l-expanded-encounter-games.md) records the approved alignment revision, Done and limits.
  Approval on 2026-11-23 accepts unchecked limits; this does not reopen approved DR-006i/k or complete DR-006.
- DR-006m: [reconciliation](work-items/DR-006m-recent-game-evidence.md) is Done, 2026-11-23.
  Later commit `a78b0401`, the current guide and tests deliberately remove result icons/hidden labels;
  losing/tied set values remain plain muted text. Numeric comparisons communicate sets, not an explicit
  authoritative overall result. All 29 existing tests and four mounted DOM theme/width cases pass;
  current contrast, screen-reader/keyboard/touch, locales, SSR and nonstandard-result verification remain open.
  Explicit approval (`Approve DR-006m with documented limits and commit`) accepts those limits without
  claiming unperformed checks passed. Do not silently restore historic markup or reuse old evidence.
- DR-006i started with the shared played summary. At the user's request it also removes all inline component CSS,
  migrating expanded games to native Cards with wrapping player names, semantic winner emphasis, translated
  perspective results, and paired plain-text set scores. Native Button replaces mouse-only expansion.
  Populated expanded-game pixels remain unverified because the available live games omit membership/set data.
- DR-006b discovery: resizing the mounted player list to mobile refreshes its page size; returning to desktop
  retained five articles for at least ten seconds. Reloading at desktop restores ten. Investigate breakpoint/page-size
  behavior separately before claiming responsive pagination coverage; score-only tests do not validate that workflow.
  Services, breakpoint logic, and pagination were unchanged in DR-006b.
- DR-007: [country/state controls][country-state] and [sync controls][sync-controls]. Preserve validation,
  disabled/loading states, and operation feedback. The [club-search area][club-search] currently contains service logic,
  not a visual component to redesign.
  Country/state integration is already approved Done under DR-018b1, with its recorded limits.
  DR-007a completes mounted shared status indicators; DR-067 and DR-073 complete native dropdown naming/Escape focus
  with their accepted limits. Parent reconciliation confirms only event/sub-event/draw action consumers.
  [DR-007b](work-items/DR-007b-sync-action-feedback.md) is approved Done for native action-notification localization.
  All required children and DR-007 parent reconciliation are approved Done with disclosed limits.
  Historical verification limits and the separate DR-074 current-theme audit remain disclosed.
  Defer the game-only dialog because it has no current application consumer; do not add one for redesign validation.
  The dormant shared ConfirmDialog has no action caller. DR-065 is unrelated builder feedback.
- DR-015e discovery for shared-control/theme follow-up: native secondary text Button active text measured
  4.46:1 in light mode, and its default dark focus ring measured 1.40:1 against the content surface.
  At the user's request DR-015e uses no `[dt]`. Its hero-only keyboard ring addresses focus without an outline;
  the light active-text contrast limit remains.
  Scope and check any shared correction separately; sync controls and draw links remain unchanged.
- DR-016d discovery for shared-control/theme follow-up: the unchanged played encounter expansion Button is
  keyboard-reachable with a named focus-visible state, but its settled native 1px outline is 1.40:1
  against its own dark encounter Card (8.46:1 light). Scope any correction with the shared encounter consumers
  and theme checks; no shared-control CSS or token was changed by the page-chrome slice.
- DR-006d discovery for later shared-control work: native inactive SelectButton labels measured 4.46:1 in light
  mode against this preset's canvas. DR-006d fixes only its own label template with semantic `text-color`.
  Check other mounted SelectButton consumers when scoped; do not alter global theme tokens implicitly.
- DR-006g completed the player upcoming-list header/loading/empty follow-up, removed legacy `.upcoming*` SCSS,
  and replaced the assembly `p-button` host with native `button pButton`. Its approved scope stays complete.
- DR-006h refreshes only the shared encounter card's upcoming variant across club schedule, team detail, and
  competition draw. DR-006i subsequently completed played summaries and expanded rows with disclosed limits.
  Preserve that approval; DR-006l is only a new surface-rule follow-up, not a restart of the completed child.
- Each shared component can become its own child task. Inventory consumers before changing an API or appearance.
- Preserve legitimate visualization behavior; do not replace charts or brackets with a table solely to avoid styling.

## Feature areas and routes

Routes below are based on the [root route configuration][root-routes] and each linked feature route file. Tabs and
embedded workflows are tracked even where they do not have their own URL.

### Players

Project: `frontend-pages-player`. Source: [player feature][players]; [routes][player-routes].

- DR-008: `/players/:playerId`. Include current form, season record, strongest matchups, teams, and ranking summaries.
- DR-008 parent reconciliation confirms DR-008a-c and shared DR-004/DR-005/DR-006 cover current mounted presentation;
  see the [parent brief](work-items/DR-008-player-detail.md) for fresh aggregate evidence and retained review limits.
- DR-004's earlier unnamed-overflow discovery is resolved by approved DR-008a; current markup retains its translated
  name/title and existing Edit menu. Do not restart completed hero work.
- Legacy `rank-spark` and `show-level` components have no application caller in current TS/HTML search and no mounted
  hosts. Defer redesign; the page's active `ShowLevelService` is not a component consumer.
- Existing UI-only Follow, three independent stats-service instances and untranslated W/L letters remain deferred
  functional/data/localization concerns, not missing native styling. No consolidation or new wrapper was added.
- Fresh DR-008 evidence observes Dutch content with document `lang="en"`; language accessibility remains unverified.
- The user explicitly deferred the logged-in homepage ranking header to player/profile work; leave it unchanged in
  DR-004's table-surface correction.
- DR-005e discovery for DR-008/DR-002 follow-up: the shared ranking strip's existing relative links resolve to
  `/ranking/single`, `/ranking/double`, and `/ranking/mix` on the homepage. Root routes do not mount `ranking`;
  player-detail links resolve correctly and keyboard activation passes. Scope a separate destination fix using the
  player identity; do not treat preserving these existing links as a passing homepage navigation check.
- DR-009: `/players/:playerId/head-to-head`. Include comparison selection and the matchup grid.
- DR-009a migrates only its native filter Panel; completion is approved with recorded limits.
  DR-009b guidance/page states and DR-009c grid are approved Done with recorded limits.
  Parent reconciliation is approved Done with disclosed limits; follow-up DR-009d remains Ready and unimplemented.
  The existing table-name `[pt]` binding conflicts with the user's rule; remove it without losing the accessible name.
  Existing page/grid boundaries provide reuse without another single-consumer wrapper.
- DR-009 follow-up: native Select no-match/status messages remain English beside Dutch field names. Investigate
  shared PrimeNG locale feedback separately, without changing global settings as a page-only side effect.
  One-time option translations and the existing partner-club field's opponent-club caption also remain outside DR-009a.
- DR-009 follow-up: service load-failure/status messages remain English. DR-009b preserves meaningful failures and
  ensures they render, but does not localize backend/HTTP messages or redesign service error translation.
- DR-010: `/players/:playerId/ranking/:type`. DR-010a covers the header and DR-010b covers period selection.
  DR-010c covers filters and view toggles; DR-010d covers the games table. DR-010e covers only the Add simulated
  game dialog. DR-010f covers the simulation toolbar and settings popover. DR-010g covers simulation row actions.
  The parent reconciliation records the mounted route and approval limits; DR-010a-g are Done.
  DR-070a preserves hover and adds an activation path for date details, without changing ranking or simulation.
  DR-070b adds named average explanations using the same local popover interactions.
  Both children and the DR-070 parent reconciliation are approved with their recorded limits.
  DR-071 reconciles the dialog's native InputNumber arrows: they are hidden from assistive technology and tab order,
  while the labeled spinbutton supports keyboard stepping. Native behavior is retained; documentation-only closure
  is approved with the recorded verification limits.
  Neither follow-up is a parent closure dependency. The shared preview still reports an aborted view transition
  on navigation, but the route renders; do not treat this smoke check as SSR/hydration verification.
- DR-011: `/players/:playerId/edit`. Include profile, claims, and ranking forms; split by form when needed.
- Preserve player identity links, filters, calculations, permissions, and translated labels.

### Clubs

Project: `frontend-pages-club`. Source: [club feature][clubs]; [routes][club-routes].

- DR-012: `/clubs/:clubId`. Cover club information, players, teams, schedule, tournaments, and their filters/cards.
  Start with one tab; do not migrate every tab in a single patch.
- DR-013: the team-builder tab and its dialogs, survey import/editing, player chips, settings, and sub-event selection.
  Include relevant team-edit interactions; split the builder and individual dialogs into child tasks.
- DR-014: `/clubs/:clubId/teams/:teamId`. Cover team information, players table, encounters, and relevant edit actions.
- DR-014 discovery from DR-004 verification: the consumer's existing `text-4xl`/`truncate` team title clips at 390px
  in both themes. Shared hero and action bounds pass. Address title wrapping when migrating the team page.
- Preserve team selection, survey handling, drag/drop or equivalent interactions, and data-editing behavior.

### Competition

Project: `frontend-pages-competition`. Source: [competition feature][competitions]; [routes][competition-routes].

- DR-015: `/competition/:competitionId`. Cover metadata, actions, grouped sub-events, and draw links. The [standalone
  sub-events page][sub-events] exists in source but is not mounted by the current feature routes. Verify whether it has
  consumers before including migration or retirement; do not add a new route.
- DR-016: `/competition/:competitionId/sub-events/:subEventId/draws/:drawId`. Cover poule/qualification presentations
  and encounter cards.
  DR-016a covers standings; DR-016b covers only hero identity/actions; DR-016c covers hero statistics.
  DR-016d covers only played/upcoming panel surfaces and localized headings/counts.
  DR-016e covers loading, error, and overall-empty states. DR-016f covers poule standings outer section chrome.
  DR-016g covers league standings terminology. The 2026-10-30 parent audit found 26 POULE links and no qualification
  instance in the supplied competition; qualification is deferred, not declared globally unused.
  Its routed conditional consumer remains unchanged. See the [parent reconciliation](work-items/DR-016-competition-draws.md)
  for remaining acceptance and review; no new consumer may be added solely for redesign verification.
- DR-017: `/competition/assembly`. Cover player assembly and partner combinations.
  DR-017p covers only the naturally mounted loading indicator and its localized accessible feedback.
  DR-017q completes native localized load-error/initial guidance and a read-only retry with explicit approval.
  Its failure/success focus recovery uses a named programmatic result target without restyling loaded content.
  The parent remains open: DR-017r now covers user-confirmed change-team guidance and mobile search Card parity.
  DR-017s defers the unconfirmed authenticated Save popup. The earlier parent audit is superseded by this
  user evidence. DR-017r is now approved with disclosed limits; separate parent closure review remains.
  Pre-existing filter/service synchronization is separately tracked as DR-039.
  The permission-only change-team block is unconfirmed on the supplied anonymous route and has no action handler.
  Do not add a consumer or invoke administrative mutations to justify refreshing it.
  DR-017a completes the mounted heading/filter chrome and the approved desktop time-range template correction.
  DR-017b covers only the existing player row reused in regular/backup pools and doubles/singles/substitutes.
  DR-017c covers only the desktop pool surface, availability controls, and disclosure, without token overrides.
  DR-017d completes only the four desktop doubles containers and accessible native statistic Tags,
  with explicit user approval and recorded verification limits.
  DR-017e covers only the four desktop singles containers, reusing the completed rows and native statistic pattern.
  DR-017f covers only the desktop substitutes container, reusing completed rows and preserving CDK sorting.
  DR-017g covers only the desktop generation-controls Card, fluid controls and hover/focus Tooltips.
  DR-017h covers only the validation overview Card and existing template reused in the confirmation dialog.
  DR-017i covers only the desktop partner-combinations disclosure, responsive named controls and native
  table/statistic presentation; completion is explicitly approved with native Fieldset restoration tracked in DR-035.
  DR-017j covers only responsive captain/add-player searches with reused templates, native associated labels
  and full-name options/values. Completion is explicitly approved with disclosed verification limits;
  native focused light-label contrast remains DR-031.
  DR-031 retains focused FloatLabel contrast; DR-033 records native outlined Button accessibility:
  generation-control light text 2.28-3.76:1, strategy focus below 3:1 and missing native Button
  `aria-describedby` while Tooltips display. DR-017k also confirms no native Tooltip ID/association on its
  exemption Tags; their complete translated `aria-label` still names the exemption independently.
  Audit affected consumers separately; no page-level token workaround.
  DR-032 tracks unchecked Checkbox/secondary Button focus contrast, including the pool's disclosed native failures.
  The parent records pre-existing populated-lineup NG01354 form-registration warnings and unimplemented PDF
  generation as functional follow-up, not completed visual scope.
- DR-018: `/competition/:competitionId/edit`. Cover information, dates, and settings; split by form section.
- Preserve calculations, draw/encounter navigation, synchronization controls, and permission-dependent actions.
- DR-015e confirms an existing missing-visual-code sync-status exception in the detail component.
  Its external-link visibility tests isolate that unrelated validation; a missing-code live route is not claimed
  to work. Review missing-code sync behavior separately before changing its contract.

### Tournament browsing and editing

Project: `frontend-pages-tournament`. Source: [tournament feature][tournaments]; [routes][tournament-routes].

- DR-019: `/tournament/:tournamentId`. The obsolete `/tournament/club/:clubId` page is retired by user request
  under DR-019e; its tab redesign (DR-019h) and query repairs (DR-041) are withdrawn, not implementation candidates.
  The separate `/clubs/:clubId` tournaments tab remains intact.
- DR-020: `/tournament/create` and `/tournament/:tournamentId/edit`. Cover information and settings forms; do not change
  creation or save semantics.

### Tournament enrollment

Parent: DR-021. Project: `frontend-pages-tournament`. Child scopes:

See the [parent brief](work-items/DR-021-tournament-enrollment.md).
DR-021a-e have user approval with disclosed limits. General enrollment is the only enrollment page.
DR-021f retires the obsolete sub-event and incomplete my-enrollments pages at the user's request.
DR-021f1-f4 and DR-021g are withdrawn, not design migrations; DR-021i retains the future overview.

- `/tournament/:tournamentId/enroll`: filters, sub-event selection, cart, and partner-selection dialog.
- Former sub-event/my-enrollments routes are removed; do not restore consumers solely for redesign verification.
- Preserve general eligibility, validation, selections/cart state, partner handling and submission behavior.
- New my-enrollments overview (DR-021i) needs separate scope; no replacement or cancellation UI is added here.
- Existing [enrollment documentation][enrollment-docs] is context, not a reason to change the workflow during styling.

### DR-021i: future my-enrollments overview

On 2026-11-07 the user said a new overview will be made later, replacing the incomplete retired page.
Keep this Backlog until its real consumer, route, data, permissions, interactions and acceptance checks are scoped.
Do not restore the old implementation or assume its route/cancellation workflow is the requirement.
DR-021f retired obsolete UI; no overview is implemented. The overview is independent future scope and does
not block the approved closure of the existing enrollment refresh.

### Tournament draws

Parent: DR-022. Project: `frontend-pages-tournament`.

- `/tournament/:tournamentId/sub-events/:subEventId/draws/:drawId`.
- Cover the draw page, games, knockout tree, and standings table, splitting each view if needed.
- Preserve the full-width layout, score/result meaning, navigation, and any pan/zoom interaction.
- DR-022 discovery from DR-004: the existing bracket-tree body overflows at 390px and 1280px while the shared hero
  and its actions fit. At 1280px the bracket host was 1302px wide and extended to x=1284.
  DR-006j subsequently corrected the mounted bracket's bounded scroll sizing; preserve that completed work.
- DR-022a scopes identity/actions only. DR-022b retains page switching and loading/error/empty feedback;
  DR-022c retains games; DR-022d confirms the mounted `MD 1-2 - Poule A` round-robin standings consumer.
- DR-022b implements native page feedback and switching; approved completion retains native light selected Button text
  at 3.65:1 (DR-033) and outlined secondary Button text at 4.46:1 (DR-032). Dark text is 10.63/6.91:1.
  Four keyboard cases expose native 1px focus; exhaustive focus-ring contrast remains unverified.
  Empty Message text is 7.74:1 light / 9.51:1 dark; semantic error text is 18.29:1 / 14.63:1.
  No page-level palette overrides are added. Keep the shared audits open.
- On 2026-11-08 parent reconciliation confirms completed DR-022a/b/c/d cover identity, feedback, games and standings.
  The mounted KO child still delegates to shared BracketTree; DR-006j already completed its responsive scope.
  Parent is Done with the children's previously approved limits retained; no completed implementation is restarted.

### Tournament administration

Projects: `frontend-pages-tournament`, with shared controls where already used. All three areas live under
`/tournament/:tournamentId/admin`.

- DR-023: enrollment management and check-in tabs, split into independently reviewable children.
- DR-023a: shared administration chrome/feedback prerequisite for DR-023b/c and DR-024/DR-025 tab work.
  The original supplied tournament disabled operational tabs; later authorized evidence confirms enrollment and check-in
  consumers on the imported finished tournament. DR-023b is approved Done with disclosed limits.
  The initial missing-check-in-query blocker is resolved by the approved DR-023c1 resolver repair and API restart.
  All four DR-023c children are approved Done and committed; source, fresh empty-tab checks and final 288-test suite
  are reconciled in the parent brief. DR-023c is approved Done with disclosed limits.
  [DR-023 aggregate reconciliation](work-items/DR-023-admin-acceptance.md) is approved Done with disclosed limits:
  fresh 24-case empty-tab layouts/overlays, safe keyboard/refresh/Dialog checks and cached scoped Nx checks pass.
  User approval retains native contrast, exhaustive accessibility/live-operation/API/hydration limits unchecked.
  Do not restart completed children. Next invocation scopes one DR-024 draw-management child on its real consumer.
  Never treat swallowed query failures as a successful empty dataset or mutate phase/records for testing.
- DR-024: draw management and scheduling tabs, one child task per tab.
  Split into DR-024a draw-management aggregate and DR-024b scheduling; no whole-tab rewrite.
  All required DR-024a children and draw-management aggregate reconciliation are approved Done
  with retained verification limits. Do not restart the approved selector/read, presentation or dialog/locale children.
  Initial DR-024b prerequisite check confirms `ENROLLMENT_CLOSED`, a disabled tab and three missing schema fields.
  The user subsequently approves the bounded DR-024b1 read/error repair; its 20 tests and scoped builds/lints pass.
  Corrected source reads return HTTP 200 against the running API; dormant mutations remain unexposed.
  The supplied event is subsequently observed in `DRAWS_MADE` and Scheduling mounts without assistant data writes.
  After the user's frontend restart, the mounted browser emits the corrected query and receives HTTP 200.
  Client-only pending/error fixture DOM is confirmed, but hidden-browser Message entry animation prevents
  completion of the theme/width/keyboard/retry matrix. Routes and synthetic data are removed; real empty reads restored.
  DR-024b1 is explicitly approved Done with those limits; its parents remain open.
  DR-024b2 summary/count labels are approved Done with disclosed limits: 15 focused tests and scoped lint/build pass.
  Four Dutch theme/width browser cases and summary contrast pass; unperformed checks remain unchecked.
  [DR-024b3 filters/actions](work-items/DR-024b3-schedule-controls.md) is approved Done with disclosed limits:
  native Toolbar/names/date templates, 20 passing focused tests and scoped lint/build.
  Four Dutch theme/width cases and enabled control contrast pass; date fixture and keyboard limits are in its brief.
  User approval leaves unperformed checks unchecked and parents open.
  Next action in a fresh invocation is scoping DR-024b5 Generate/Auto-schedule dialogs; DR-024b4 grid is Done with disclosed limits.
  Grid/game panel/dialog presentation remains unstarted; preserve all parent and prerequisite limits.
  Do not enable gated tabs, mutate phase/permissions or repair this independent tab during draw-management work.
- DR-025: settings, general settings, sub-events, and phase controls.
- Treat any shared admin tab shell change as an explicit cross-tab dependency.
- Preserve permissions, confirmations, validation, live state, and destructive-action safeguards.

### Tournament live displays

Parent: DR-026. Project: `frontend-pages-tournament`. Use one child task per display:

- `/tournament/:tournamentId/live/courts`.
- `/tournament/:tournamentId/live/results`.
- `/tournament/:tournamentId/live/upcoming`.
- `/tournament/:tournamentId/live/kiosk`.
- `/tournament/:tournamentId/live` currently redirects to `courts`; keep that behavior.
- Preserve public access, refresh/update behavior, kiosk cycling, and readability at display distances. Check
  large-screen use as well as mobile/desktop layouts.

### Global administration and synchronization

Projects: `frontend-pages-admin` and `sync-admin`. Source: [admin feature][admin], [sync feature][sync-admin]; [admin
routes][admin-routes] and [sync routes][sync-routes].

- DR-027: `/admin`, its search-indexing form, operation feedback, information, and the parent tab layout.
- DR-028: the sync dashboard embedded in `/admin`, including overview, cron jobs, sync plans, and ranking systems.
- Team matching exists in the sync library. Its own `dashboard` and `team-matching` routes are not mounted in the
  current root routes, and the admin team-matching tab is commented out. Record this as a deferred surface, not
  permission to expose it.
- Split sync tabs and team matching into child tasks. Preserve operational controls and live progress feedback.
- Do not run indexing, sync, cron, or other administrative mutations as part of visual verification.

## Remaining project coverage

- `app`: bootstrap, global theming, and route integration; covered by DR-001, DR-003, and DR-029.
- `frontend-components`: all existing visual areas are assigned to DR-003 through DR-007.
- `frontend-modules-theme`: covered by DR-001 and DR-029, with switching checked in each relevant slice.
- `frontend-modules-translation`: selection UI is covered by DR-003; preserve localization throughout.
- `frontend-modules-auth`: no standalone redesign screen identified; preserve login and permission behavior.
- `frontend-modules-graphql`, `frontend-modules-seo`, and `frontend-utils`: no independent visual redesign target.
  Preserve their data, metadata, SSR, and utility behavior; do not refactor them for visual cleanup.
- `app-e2e`: grow focused regression checks alongside implementation; final cross-area coverage is part of DR-029.
- Shared models, translations, backend/API/worker projects, and infrastructure are outside this visual redesign, except
  directly necessary localized UI copy or a separately scoped prerequisite.

## DR-029: final cleanup

- Search all consumers before removing old gradients, `g-*`/`t-*` styling, custom tokens, or component overrides.
- DR-029a inventories only global typography. DR-010a removes the player usage; retain `.t-eyebrow` for the
  deferred DR-016 qualification branch. DR-029b removes the four unmatched helpers after fresh exact tracked checks;
  its bounded app/browser checks do not complete the rest of the global stylesheet or the final regression matrix.
- DR-029c retires only unmatched global Chip/Tag modifiers and their private animation after fresh tracked searches.
  Keep palette, gradient, spacing and radius tokens unchanged; do not redesign unused components.
- DR-029d separately retires only four unreferenced palette/gradient tokens after fresh tracked checks.
  Preserve referenced win/loss/rank-gradient tokens, typography, spacing/radius and unused component sources.
- DR-029e inventories twelve spacing/radius properties: definitions only, no tracked readers found.
  Its literal-source search missed generated Tailwind radius readers, corrected during DR-029f.
- DR-029f removes only eight unused spacing properties; preserve all four radius overrides.
  DR-029g confirms winning unlayered overrides, generated readers and a mounted KO bracket consumer.
  Retain all four values: lg is mounted/conditional; xl preserves unused legacy templates; sm/md are not
  authorized for deletion by this inventory. Unused team dispatch/encounters/matching/match-row/upcoming-match
  remain unchanged. Inventory approved with disclosed limits; bounded cascade samples do not complete final regression.
  DR-029h inventories both global form-width rules and confirms mounted consumers and native fluid alternatives.
  Retain the grouped rule; sampled AutoComplete hosts have no direct-child div. Inventory approved with limits.
  DR-029i verifies installed branches and eleven declarations, retiring only the unused direct-child rule.
  Bounded search/dropdown before/after and app lint/build pass; user approved with disclosed limits.
  Broader regression and existing workspace lint failures remain unresolved; unchecked criteria stay unchecked.
  DR-029j inventories error/required/hint selectors: three definitions, no tracked class consumers.
  Served rules confirmed; mounted editor hint samples are ordinary semantic `small`, not `.hint`.
  Inventory approved with disclosed limits; application styles were unchanged in DR-029j.
  DR-029k retires only these three rules/comments after fresh consumer checks; generic `small` and all other rules remain.
  App lint/build and bounded before/after checks pass; user approved with disclosed limits; broader regression remains open.
  Do not touch PrimeNG/Tailwind infrastructure or other global rules; final regression remains separate.
- Revisit the inverted dark palette only as an explicit, separately reviewable theme change with consumer coverage.
- Remove only unused global rules and stylesheets. Do not delete compatibility styling still used by deferred screens.
- Check all migrated routes, shared overlays, translations, theme persistence, and SSR/hydration.
- Record any remaining justified styling exceptions and remaining unmigrated surfaces.
- DR-012e discovery: `apps/app/src/styles.scss` sets an unlayered `p-multiselect { width: 100% }` (with other inputs)
  that overrides Tailwind width utilities on the host; the roster tab uses a sizing wrapper. Retire after a consumer check.

## Progress, evidence, and discoveries

- DR-029i (2026-11-27): mounted club detail team-edit/add-member dialog has unnamed player combobox, dropdown
  and nested close controls before and after dead-width-rule removal. Plain player label has no `for`; input has
  no ID/ARIA name and dropdown has no `dropdownAriaLabel`. Track a separately scoped DR-077 accessibility slice.
  Source consumer: club detail overview's Team bewerken opens TeamEditComponent; Lid toevoegen opens the nested
  dialog. No live member operation submitted. Do not expand this cleanup or claim those labels pass.
- DR-011c (2026-11-25): native grouped claims, late-loaded permission controls and dirty/save lifecycle refreshed.
  Two missing claims-state locale keys restored; no unrelated/shared style or auth-policy change.
  Ten claims tests plus eighteen editor/profile regressions pass; final player lint/build pass.
  Four safe-fixture theme/width keyboard/geometry checks pass; remaining visual/state/locale checks need responsive
  frontend/API. User explicitly approved completion with those limits; see the [brief](work-items/DR-011c-player-claims.md).
- DR-011b (2026-11-25): native player-editor light Save all text is 3.65:1 (existing DR-033);
  native unsaved warn Message is 2.83:1 (existing DR-034). Dark samples pass at 10.10:1 and 7.65:1.
  New DR-076 records shared page-header subtitle text at 4.46:1 on the light app canvas, below 4.5:1;
  dark passes at 8.74:1. Confirm all mounted shared-header consumers before any theme/shared change.
  No page-local color overrides or shared/global changes were introduced.
  The player-claims permission predicate is false in a focused page test while asynchronously added claim controls
  remain enabled; DR-011c now fixes initialization with focused regression tests and is approved with documented limits.
- DR-072 (DR-005 reconciliation, 2026-11-21): [tier badge][tier-badge] was identified supplying scoped `[dt]`
  tokens to its native Tag. DR-072 now replaces them with an explicitly user-approved semantic custom badge;
  it is Done with explicit completion approval and the documented limits. Native contrast Tags were rejected during review.
  The current user direction forbids `[pt]`/`[dt]` bindings.
  Its historical DR-005a approval remains valid history, not guidance to propagate that pattern.
  Confirmed player detail mounts 31 badge hosts; source also identifies a later ranking-games consumer.
  Its [shared-component brief](work-items/DR-072-tier-badge-native-styling.md) records the rejected native attempt,
  custom exception, preserved input API, user-directed content widths, measured contrast, and completion approval.
  No badge, consumer or theme source changed during DR-005 reconciliation; DR-072 changes only the shared badge.
- DR-033 (additional mounted consumer during DR-017o): the native dialog Agree Button has light normal/keyboard
  text contrast 3.65:1, below 4.5:1; its settled hover passes at 4.64:1. The native outlined Cancel Button's
  dark keyboard focus ring is 1.40:1 against the dialog surface, below 3:1. Other measured title/action text
  and focus combinations pass; quantitative header-close contrast remains unchecked.
  Preserve native styling and audit shared preset/confirmed consumers separately, not with page-local overrides.
- DR-035 (discovered during DR-017i): native Fieldset collapse/re-expansion removes the existing Select span
  and sortable-header `tabindex="0"`, preventing their subsequent keyboard access. Reproduced in isolated Chrome;
  installed PrimeNG `Fieldset.updateTabIndex()` removes rather than restores descendant tabindex on expansion.
  Audit confirmed Fieldset consumers and a native/upstream fix separately; do not add page-local focus hacks,
  silently remove disclosure behavior or broaden a page slice into a dependency upgrade.
  DR-017i preserves the existing native Fieldset and leaves full keyboard/focus acceptance unchecked.
- DR-034 (discovered during DR-017h): native styled Messages on the mounted assembly Card fail 4.5:1 text
  contrast in light success (3.16:1), error (4.44:1), warn (2.85:1), and dark error (4.40:1).
  Dark success/warn pass (6.48:1/7.49:1). Measurements composite native translucent fills over the actual Card.
  Audit the shared preset and confirmed Message consumers separately; do not add page-local styling overrides.
  DR-017h preserves the native presentation and leaves contrast checks unchecked with explicit completion approval.
- DR-030 (discovered during DR-016e): at a 320px viewport, the unchanged shared topbar tools and login Button
  extend to x=338px while the document client width is 305px. At 390px they fit. Investigate the mounted shared
  shell and all affected consumers in a separate slice; no header, theme, or global changes were made in DR-016e.
- DR-015c (2026-10-23): native anchor Buttons are appropriate for draw navigation; retain anchor semantics,
  semantic label colors, wrapping text, and a shrinking Card/grid item. No shared abstraction is needed.
- DR-003 follow-up observation during DR-015c keyboard navigation: immediate return navigation emitted
  `AbortError: Transition was skipped. New ViewTransition started`. The intended route and return both succeeded;
  the detail page had no errors after reload. Recheck rapid route transitions in a separate shell/router slice;
  no router/theme changes were made here.

DR-005e navigation also logged `InvalidStateError: Transition was aborted because of invalid state` while routes
still loaded. No global transition change was made; investigate only if reproducible in the relevant route/shell
follow-up. This is not a claimed clean-console or exhaustive hydration pass.
The DR-021 parent smoke on 2026-11-20 also logged that message while general enrollment rendered successfully.

DR-001 established the baseline; DR-002 and DR-003 implemented the homepage and shell. [DR-004][heading-work-item]
records the approved shared layout, native homepage table composition, and explicitly requested neutral canvas.
Its implementation evidence records passing focused tests, lint, application build, and live light/dark narrow/wide
checks. This continuation reproduced the focused tests (Nx cache hit), the homepage's four theme/viewport cases,
and seven hero consumers' four-case geometry checks in the integrated browser. Homepage contrast, table scrolling,
drawer keyboard/focus return, and dark preference after reload pass. Two safe homepage screenshots were reviewed;
no feature-data screenshots were committed. A later SSR timeout/HTTP 500 was resolved before this resume; the three
mounted page-header consumers now pass all 12 theme/viewport cases. The user then supplied a tournament URL, and its
detail and linked draw heroes passed eight more shared-boundary checks. A homepage-local row token resolves the
requested table/card background mismatch; five homepage tests, homepage lint, and the library build pass. The user
approved the final canvas/table treatment on 2026-10-16; whole feature bodies are not claimed as migrated. Broader
shared-library ranking-progress/bracket-tree test failures remain outside this slice.

### DR-004 verification prerequisites discovered on 2026-10-16

- Resolved: the user enabled integrated-browser tools. Successful checks followed the shared player route and its
  existing links; do not repeat anonymous broad collection discovery or resume terminal-driven browser automation.
- Resolved: the earlier SSR timeout/HTTP 500 did not recur during resumed player, editing, head-to-head, admin, and
  homepage navigation. Its cause remains uninvestigated; no server or backend changes were needed for this pass.
- Resolved: the user supplied an approved tournament detail URL. Its existing links supplied a draw URL, and both
  heroes passed their four-case checks. No collection discovery or operational mutations were needed.

The homepage template and existing test now contain the scoped row-token correction and its assertion. The global
table preset, logged-in ranking header, feature bodies, dependencies, and operational state remain unchanged.
No styling exception was introduced. DR-004's final user visual approval remains recorded independently.

That statement completes DR-004 only. DR-002 is also complete; its focused tests and visual review are recorded in
the [home pilot brief][pilot].

Reuse rounded native card surfaces with semantic borders, readable shared headings, and a flat preset-owned canvas.
Do not reintroduce ambient gradients or custom table styling. Keep sensitive data out of committed screenshots/logs.

When splitting an item, add child rows to the registry with their own status and brief. Keep the parent row and mark it
done only after its required children pass review. Add new routes or newly discovered UI surfaces here rather than
silently expanding the active task.

[location-contact-presentation]: work-items/DR-018b2-location-contact-presentation.md
[baseline]: work-items/DR-001-design-baseline.md
[pilot]: work-items/DR-002-home-pilot.md
[shell-work-item]: work-items/DR-003-app-shell.md
[heading-work-item]: work-items/DR-004-shared-headings.md
[tier-badge-work-item]: work-items/DR-005a-tier-badge.md
[form-sequence-work-item]: work-items/DR-005b-form-sequence.md
[preset]: ../../apps/app/config/theme.preset.ts
[app-config]: ../../apps/app/config/app.config.ts
[styles]: ../../apps/app/src/styles.scss
[theme-styles]: ../../apps/app/src/styles/theme.scss
[theme-service]: ../../libs/frontend/modules/theme/src/theme.service.ts
[root-routes]: ../../apps/app/config/app.routes.ts
[home]: ../../libs/frontend/pages/home/src/pages/home
[shell]: ../../libs/frontend/components/shell
[layouts]: ../../libs/frontend/components/layout
[language-selection]: ../../libs/frontend/modules/translation/selection
[hero]: ../../libs/frontend/components/hero
[page-header]: ../../libs/frontend/components/page-header
[section-header]: ../../libs/frontend/components/section-header
[breadcrumb]: ../../libs/frontend/components/breadcrumb
[stat-card]: ../../libs/frontend/components/stat-card
[tier-badge]: ../../libs/frontend/components/tier-badge
[form-sequence]: ../../libs/frontend/components/form-sequence
[sparkline]: ../../libs/frontend/components/sparkline
[ranking-progress]: ../../libs/frontend/components/player-ranking-progress
[games]: ../../libs/frontend/components/games
[match-row]: ../../libs/frontend/components/match-row
[upcoming-match]: ../../libs/frontend/components/upcoming-match
[bracket-tree]: ../../libs/frontend/components/bracket-tree
[country-state]: ../../libs/frontend/components/country-state
[sync-controls]: ../../libs/frontend/components/sync
[club-search]: ../../libs/frontend/components/club-search
[players]: ../../libs/frontend/pages/player/src
[player-routes]: ../../libs/frontend/pages/player/src/lib.routes.ts
[clubs]: ../../libs/frontend/pages/club/src
[club-routes]: ../../libs/frontend/pages/club/src/lib.routes.ts
[competitions]: ../../libs/frontend/pages/competition/src
[competition-routes]: ../../libs/frontend/pages/competition/src/lib.routes.ts
[sub-events]: ../../libs/frontend/pages/competition/src/pages/sub-events
[tournaments]: ../../libs/frontend/pages/tournament/src
[tournament-routes]: ../../libs/frontend/pages/tournament/src/lib.routes.ts
[enrollment-docs]: ../enrollment-frontend-architecture.md
[admin]: ../../libs/frontend/pages/admin/src
[admin-routes]: ../../libs/frontend/pages/admin/src/lib.routes.ts
[sync-admin]: ../../libs/frontend/pages/sync-admin/src/lib
[sync-routes]: ../../libs/frontend/pages/sync-admin/src/lib/lib.routes.ts
