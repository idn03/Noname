# Four-player lint repair

Branch: fix/four-player-game-minimum

Plan: fix the reported iterable callback error and assignment icon warning, validate, review, commit, and push. Scope follows the existing session-management and team-assignment specifications; gameplay behavior and contracts are unchanged.

Changes: cleanup callback now returns void; the browser test validates baseURL instead of asserting it is present; the assignment icon uses Next.js Image with explicit 96 by 96 dimensions and its existing styling and decorative alternative text.

Validation: PASS.

- Biome 2.5.11 lint over web-game, game-engine, backend, shared, and tests: exit 0, no errors; 15 existing warnings and 2 infos remain in other files. Both changed files have no diagnostics.
- pnpm test: exit 0, 74 tests pass across 17 files.
- pnpm typecheck: exit 0, including a final run after the baseURL guard change.
- pnpm build: exit 0.
- pnpm test:e2e tests/e2e/four-player-start.spec.ts: exit 0, 1 test passes; screenshots and trace retained under test-results/.
- git diff --check: exit 0.

Reviewed the complete diff: socket disconnect still runs for every guest, a missing test URL fails clearly, and the icon retains its rendered size. No new tests are needed for these lint repairs. No generated files, dependency changes, or specification changes are included.
