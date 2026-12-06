# Browser room isolation

Branch: fix/four-player-game-minimum

Plan: investigate CI home-heading failure, reproduce concurrent browser interference, enforce the shared-room execution constraint, run lint/types/tests/build and browser checks, review and push.

Evidence: all browser files share one Playwright webServer and backend/server.ts owns one activeLobby. lobby-client-handlers.ts sends active-room state to unauthenticated connections, and broadcastLobby sends room updates to every connected browser. LobbyScreen hides local Host Home when lobby state exists. The four-player test creates a room while the foundation and entrance tests expect no room.

Change: configure one Playwright worker and document sequential shared-server browser execution in the testing strategy. Parallel tests require isolated server instances. Keep existing UI assertions and timeouts.

## Review and validation

Result: PASS after one scoped repair cycle.

- Reproduction: `pnpm run test:e2e --workers=2 --repeat-each=2` exited 1: 9 passed, foundation test failed because its TẠO button disappeared. This confirms concurrent shared-room interference; CI reported the same test losing its heading.
- Repair verification: `pnpm run test:e2e --repeat-each=3` exited 0: all 15 executions passed using 1 worker, in 55.6 seconds. Existing assertions, timeouts, and browser interactions were retained. Screenshots and traces are under test-results/.
- Biome 2.5.11 lint over all configured source/test directories exited 0; 15 existing warnings and 2 infos remain.
- `pnpm test` exited 0: 74 tests in 17 files.
- `pnpm typecheck` exited 0.
- `pnpm build` exited 0. Reverted its generated next-env.d.ts change.
- `git diff --check` exited 0.

Reviewed the config and testing-strategy diff against the single-session invariant. No application behavior, provider contracts, retry counts, or dependencies changed. The existing development-server cross-origin warning remains informational and was not the failing assertion.
