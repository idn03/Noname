# README Docker Walkthrough Plan

## Scope

Rewrite the Docker setup guide in both READMEs as matching steps from Docker
Desktop download through starting the game with `./game-start`. Inspect
`web-game/tsconfig.json` and report relevant configuration findings.

## Stages

1. **Document Docker setup** — Add the translated step-by-step guides, Git and
   ZIP download options, and platform notes. Depends on: none.
2. **Inspect TypeScript config** — Compare the app config with the repository
   config and report inconsistencies. Depends on: Stage 1.

## Gate record

- Plan: complete; branch `docs/readme-docker-walkthrough`.
- Stage 1: updated both README guides with Docker installation, Git/ZIP source
  download, startup, joining, and stopping steps. The ZIP option links directly
  to the `main` branch archive.
- Stage 2: reviewed `web-game/tsconfig.json`; no config edit made.
- Finding: the app config uses `strict: false` and `moduleResolution: node`,
  while root `tsconfig.json` uses `strict: true` and `moduleResolution: bundler`.
  Root `pnpm typecheck` is therefore stricter than the Next build's app config.
- Review/validation: README steps match `game-start`; `git diff --check` passed.
- Tests: not run; changes are documentation-only.
