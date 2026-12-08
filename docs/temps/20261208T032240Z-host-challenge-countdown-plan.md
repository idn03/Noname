# Host Challenge Countdown Plan

## Scope

Continue `feat/host-challenge-timer`: place the Host timer inline at the
bottom-left without a container background or border, and add a `Bắt đầu đếm`
action that counts down the selected duration once per second to zero.

## Stages

1. **Update timer contract** — Specify bottom-left placement and countdown
   behavior, including zero and running states. Depends on: none.
2. **Implement and verify countdown** — Place the control inline and implement
   start, tick, completion, and adjustment states with focused coverage.
   Depends on: Stage 1.

## Gate record

- Plan: complete; resume the existing task branch.
- Implementation/review/test/validation: pending.
