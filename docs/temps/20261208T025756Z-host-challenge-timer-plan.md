# Host Challenge Timer Plan

## Scope

Add Host controls on ManageGameScreen to set the duration for an active Sheep
challenge in 30-second steps. The value starts at 0:00 and cannot be negative.
This is a Host-side setting display; the current game contract has no
authoritative challenge deadline or player countdown.

## Stages

1. **Specify Host timer behavior** — Document visibility, initial value,
   adjustment step, and lower bound in the Host Match Management contract.
   Depends on: none. Complete when the UI contract is unambiguous.
2. **Implement and verify the Host control** — Add accessible increment and
   decrement controls to the active challenge view and focused UI coverage.
   Depends on: Stage 1. Complete when controls adjust the formatted duration in
   30-second steps, clamp at zero, and the configured validation checks pass.

## Gate record

- Plan: complete; task branch `feat/host-challenge-timer`.
- Stage 1 specification: passed in `specs/02-ux/pages.md`.
- Cycle 1: implementation and unit checks passed; browser test failed because
  its pointer-up locator disappeared after Sandbox creation navigated away.
- Cycle 2 repair: browser test used a physical mouse hold, but the create
  button was below the viewport and the room was not created.
- Cycle 3 repair: browser test dispatches the hold event directly. Feature flow
  passed and was visually inspected; no implementation defect was found.
- Review: passed. Timer is shown only while a Sheep player handles a challenge,
  uses shared controls with accessible labels, clamps at zero, and stays local
  to the Host as specified.
- Tests: `pnpm test` passed (77 tests); `pnpm test:e2e` passed (6 tests),
  including the timer increments, decrements, zero lower bound, and cleanup.
- Validation: `pnpm typecheck`, `pnpm build`, and `git diff --check` passed.
- Browser evidence: `test-results/host-challenge-timer-Host--cb98a-tion-in-thirty-second-steps/`
  contains desktop/mobile screenshots and the Playwright trace.
- Completion checkpoint: pending.
