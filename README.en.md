<h1 align="center">
  <img src="web-game/public/assets/splash-image.png" width="600" alt="Wolves and Sheep — a multiplayer card game">
</h1>

<h3 align="center">A team card game for people sharing a local network.</h3>

**Noname** is a turn-based multiplayer game for a group playing together in
person. Players join the Wolves or Sheep, choose cards by category, then take
turns attacking, defending, and completing challenges. One computer hosts and
controls the game; everyone connects from a browser over the same Wi-Fi or LAN.

## How to play

- A game needs **4–10 players**. The Host runs the game and is not included in
  the player count.
- When the Host starts the game, the server randomly balances players between
  the Wolves and Sheep teams.
- Both teams choose cards by category before play begins. Each player manages
  their own card slot.
- Wolves attack with a card. Sheep can defend only with an unused card from the
  same category; the defending player handles the related challenge.
- If Sheep cannot defend, Wolves score **2 points**. A successful defense in
  the matching category scores **1 point** for Sheep. Completing the challenge
  successfully earns Sheep **1 additional point**.
- The game ends after the scheduled rounds. The team with more points wins; a
  tie is a draw.

## Install and play

### Run with Docker

1. **Download and install Docker Desktop.** Get the installer for your
   operating system and processor from the [Docker Desktop download page](https://www.docker.com/products/docker-desktop/).
   Install it, open Docker Desktop, and wait until Docker is running. On
   Windows, enable WSL 2 and Docker Desktop integration for your Linux
   distribution; see [Docker's WSL 2 guide](https://docs.docker.com/desktop/features/wsl/).
2. **Download the game source.** Choose either option:

   - If Git is installed, open Terminal (or your WSL terminal on Windows) and
     run:

     ```sh
     git clone https://github.com/idn03/Noname.git
     cd Noname
     ```

   - If Git is not installed, [download the project ZIP directly](https://github.com/idn03/Noname/archive/refs/heads/main.zip)
     and extract it. You do not need Git for this option.

3. **Start the game.** Make sure Docker Desktop is still running, then run the
   following command from a Terminal opened in the downloaded project folder
   (the folder containing `game-start`):

   ```sh
   ./game-start
   ```

   The script checks Docker, detects the Host's LAN address, builds the image,
   and starts the server. The first build downloads the Node.js image and
   installs dependencies, so it can take a few minutes. Keep Terminal open
   while playing.
4. **Open the room and invite players.** On the Host computer, open
   `http://127.0.0.1:3000`. Other players on the same Wi-Fi/LAN can scan the QR
   code or open the LAN address printed in Terminal. If the computer has
   multiple networks and automatic detection picks the wrong address, stop the
   script and run it again with the Host's LAN address, for example
   `PLAYER_JOIN_HOST=192.168.1.20 ./game-start`. If you are running from WSL on
   Windows, get the Wi-Fi adapter's IPv4 address with `ipconfig` in PowerShell
   and use it for `PLAYER_JOIN_HOST`.
5. **Stop the server.** Press `Ctrl+C` in Terminal. Game data remains in the
   Host computer's `.data/` directory.

### Requirements

- Docker option: Docker Desktop installed and running; Windows users need WSL 2
  when running the script from WSL.
- Direct local run without Docker: Node.js 22 or later and pnpm 10.32.0.
- 4–10 players (excluding the Host) on the same Wi-Fi or LAN, each with a
  browser

### Run directly without Docker

```sh
git clone https://github.com/idn03/Noname.git
cd Noname
pnpm install
pnpm dev
```

On the Host computer, open `http://127.0.0.1:3000` to create a room. Players on the same Wi-Fi can scan the QR code in the Host terminal or open
the printed LAN address in a browser. If players cannot
connect, allow Node.js to accept connections through the local network firewall.

## Development

```sh
pnpm test             # Unit and integration tests
pnpm run typecheck    # TypeScript checks
pnpm run build        # Build the application
pnpm run test:e2e     # Browser tests
```

GitHub Actions runs these checks for pull requests targeting `main` and pushes
to `main`. See [`specs/workflow.md`](specs/workflow.md) for the development
workflow and [`specs/`](specs/) for the full product and gameplay rules.
