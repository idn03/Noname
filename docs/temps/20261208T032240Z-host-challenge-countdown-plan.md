# Host Challenge Countdown Plan

## Scope

Continue `feat/host-challenge-timer`: place the Host timer at the bottom-right,
aligned with the shared footer row at the bottom-left, remove the timer
container background and border, and add a `Bắt đầu đếm` action that counts
down the selected duration once per second to zero.

## Stages

1. **Update timer contract** — Specify bottom-right footer-row placement and countdown
   behavior, including zero and running states. Depends on: none.
2. **Implement and verify countdown** — Position the control in the footer row and implement
   start, tick, completion, and adjustment states with focused coverage.
   Depends on: Stage 1.

## Gate record

- Plan: complete; resume the existing task branch.
- Stage 1 contract: updated to align the transparent timer at bottom-right with
  the bottom-left Host footer row.
- Implementation: countdown control updated; the user's current server on
  port 3000 remains available for their visual review.
- UI test: intentionally not run at the user's request. The temporary test
  server started on port 3001 has been stopped.
- Lint: `npx --yes @biomejs/biome@2.5.11 lint web-game/features/game/ui/components/HostChallengeTimer.tsx` passed.
- Countdown unit checks and typecheck passed before the final placement-only
  change; rerun validation after the user finishes the requested visual review.
- Review/validation completion checkpoint: pending user browser review.
