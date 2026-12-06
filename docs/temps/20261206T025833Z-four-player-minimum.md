# Four-player game minimum

Branch: fix/four-player-game-minimum

## Plan

1. Update the player-count specifications to permit four connected players plus the separate Host.
2. Share the minimum across lobby validation, team preparation, Host controls, and error text.
3. Verify four/five-player starts, balanced teams and slots, confirmation, authorization, disconnected counts, and browser behavior; run tests, typecheck, and build.
4. Review the diff, record results, commit, and push the task branch.

## Invariants

The Host remains an observer. Only connected joining players count. The maximum remains ten; starts below ten require confirmation. Team balance, atomic start, and server authority remain intact. Sandbox generation retains its existing six-to-ten-player range.

## Review and validation

Result: PASS. Reviewed the production diff against SES-003, SES-004, SES-007, SES-009, TEAM-002, and TEAM-003. A shared minimum now governs backend validation, engine preparation, Host controls, and Vietnamese error text. Updated active specifications and both READMEs; historical run records were retained.

- `pnpm test`: exit 0; 17 files, 74 tests pass. Covers all supported team sizes, both extra-team outcomes for odd counts, invalid sizes, four/five-player starts, Host authority, confirmation, and disconnected-player exclusion.
- `pnpm typecheck`: exit 0.
- `pnpm build`: exit 0; production compilation and framework lint/type validation pass. No standalone lint script is configured.
- `pnpm test:e2e tests/e2e/four-player-start.spec.ts`: exit 0; focused browser flow passes.
- `pnpm test:e2e`: exit 0; all 5 browser tests pass. Verifies disabled/enabled Host controls at the boundary, disconnect exclusion, four-player confirmation, two players per team, and cancellation. No page errors or failed requests in the focused flow.
- `git diff --check`: exit 0.

Inspected the four-player confirmation screenshot. Browser evidence is retained under `test-results/four-player-start-Host-sta-dad76-ed-players-after-confirming/`: confirmation and assignment screenshots, trace.zip, and browser-errors attachment in the test report. Existing framework development warnings did not fail checks.

The pre-existing oversized LobbySession file received only the scoped minimum change and import. Build-generated next-env.d.ts changes were reverted; no generated files or lockfiles are included. No workflow or provider contracts changed. No repair cycle was needed.
