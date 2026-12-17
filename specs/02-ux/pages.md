# Pages and UI States

Visual frame links and shared presentation guidance are in
[Figma Interface References](figma-references.md).

## Cards

The Card icon on player Home and Lobby opens CardsScreen. Use the same rounded player background frame as Home and Lobby. Place the uppercase THẺ BÀI title and its subtitle at the top, without an on-screen back link. Show the bundled card categories in the same carousel and artwork style as card selection. Pressing a card opens a bottom sheet with that category's challenge list for reading only. The catalog is informational and does not expose a live session subset or selection state.

## Join

Provide a display-name field and a clear join action. Include a concise overview of the game rules and two clearly labeled options to open the Wolf rules and Sheep rules. Each team rules page explains that team's objective, actions, and relevant scoring at a player-friendly level, without exposing session-specific private game information. Browser back returns to Join from either rules page. Explain validation errors inline or in an accessible status message. A returning player with a valid session proceeds to their current game view without joining twice.

After one second on Home, introduce the title from the left. On player Join, reveal the prompt, form and navigation from the right in order. Reduced motion shows the final presentation immediately.

## Host Setup

On the server machine's local browser page, let the Host press TẠO to create the room; no Host display-name entry is required. A three-second press-and-hold on TẠO creates a Sandbox room. LAN clients cannot see or use Host session-creation controls.

On Host Home, reveal the rule headings and then their descriptions from below after the title. Reveal the create button from its disabled ghost appearance over one second, then bounce once when enabled. Reduced motion skips the introduction. Connection and pending state still govern availability.

## Lobby

Show the session status, joined-player list, and joined-player count against the 4–10 range, excluding the Host. Identify the Host separately and distinguish disconnected participants where relevant. In the Host view, show CHƠI and explain that starting below ten joined players requires confirmation; at least four joined players are required. Show “Xóa phòng này” for the Host to discard and recreate a room. Provide Host match-history and cancel-match actions in the shared footer. Keep Host footer actions raised clear of the viewport edge and browser safe area, reserving content space so they remain visible without scrolling at the target screen size. Reuse this placement on subsequent Host screens.

## Team Assignment and Card Selection

After the Host starts, show the team assignment for 10 seconds before opening card selection. Animate the Host roster into the two teams; show Wolf member names in black in the Host's split-team view. Players see their assigned team, the names of all its members and a preparation countdown. The team heading and roster fade in once on a live assignment. Reduced motion and restored sessions show them immediately. Refresh or reconnection restores the remaining countdown.

Show the player's team and card slot when assigned. A member of the larger team without a slot sees that they do not select a card. Provide category choices, selection submission status, and overall readiness for players with slots. Let players edit their own selection only while the Selection Phase is active. Show the timer and explain that selection remains open after expiry until all slots are submitted. Wolf views include challenge text; Sheep views show only the number of available challenges per category and do not expose challenge text or Wolf selections.

Keep the Player card-selection controls and team footer within the viewport on common phone heights, avoiding vertical scrolling for the selection flow.

The Host view shows both team rosters, selected-card counts, and remaining time. The Host observes the full selection state but has no team or card slot. In Sandbox, player selections are populated automatically.

## Host Match Management

ManageGameScreen is Host-only. Show the current round, each team score above its title, a black Wolf sticker and title, a white Sheep sticker and title, and the Wolf attack card for that round. The Wolf column is left-aligned and the Sheep column is right-aligned; team titles use 48px text. Provide match history, cancel-match, and replay actions in the shared footer; do not use a floating X control. Keep the footer raised clear of the viewport edge and browser safe area, reserving content space so Host actions remain visible without scrolling at the target screen size. Reuse this placement on subsequent Host screens. History is a concise, text-based report grouped by round and team, showing score changes and attack, defense, and challenge outcomes. Replay clears team assignments and match state and returns everyone to the lobby. Cancel ends the match and returns everyone to HomeScreen.

While a Sheep player handles the active challenge, place the Host's timer at the bottom-right, aligned along the bottom row with the shared Host footer actions at the left. Use absolute positioning and no background or border on the timer container. Show a duration control as plus, `m:ss`, and minus, with a `Bắt đầu đếm` button below it. It starts at `0:00`; each press changes the duration by 30 seconds, and it cannot go below zero. Starting a nonzero duration counts down once per second to zero; disable duration adjustment while counting and disable the start button at zero or while counting. This Host-side countdown does not change player or server game state.

## Sandbox

Sandbox rooms support Playwright Test interface and feature testing. They contain 6–10 simulated players in addition to the Host and allow the Host to start team assignment. During selection, automatically choose Music for every Wolf slot and a random challenge; choose two Music cards and one Travel card for Sheep. After selections are complete, keep the Host on the selection screen for 10 seconds before showing match management. Sandbox rooms reject real players joining through a link.

## Screens and Shared Components

Screens: HomeScreen (Host and player), LobbyScreen (Host and player), CardsScreen (player), SelectCardScreen (Host and player), ManageGameScreen (Host), GameScreen (player), SheepTeamScreen (player), WolfTeamScreen (player), EndGameScreen (Host and player). Shared components: Button, CardFrame, PlayerNameTag, CardTag.

## Gameplay

Keep the current round, team scores, active attack or waiting state, and available action visible. Only the owner of an eligible unused Wolf card can reveal it. Sheep can defend only with their own eligible matching card. During an active challenge, show its text and make the Host's outcome-recording control available only to the Host. Clearly indicate when an attack is undefended or resolved and when play advances.

When a Sheep player is handling a challenge, the Host sees the active challenge and can record its outcome using the Thành Công and Thất Bại buttons. Only one outcome may be recorded for an active challenge.

For each newly confirmed completed round, Host and players see the attack card fade into the awarded points at 120px with the scoring team identified. After the points float upward, update the displayed team total and release the next round or results transition. Keep incoming state current during playback. Reduced motion uses a brief static award. Restored sessions display current totals immediately.

## Results

Show both final team scores and team rosters, the winning team or draw, and that the session is complete. Highlight and celebrate the winning team consistently for all connected players.

## Shared States

When a user action starts a page transition, process the request immediately and show LoadingPage while it runs. Show the server-confirmed destination after at least one second from the action; if processing takes longer than one second, show the destination as soon as confirmation arrives. Keep LoadingPage for no more than three seconds while awaiting confirmation. On timeout or rejection, keep the last confirmed screen and show a recoverable error; apply any later authoritative update when it arrives, and never show an unconfirmed phase. For server phase updates without a local action, show LoadingPage for at least one second before the destination. Reduced motion disables rune and fade movement but keeps the one-second LoadingPage minimum and does not skip server confirmation. Refresh and reconnection restore the current authorized screen without replaying earlier phase transitions.

- **Connecting or reconnecting:** Indicate that the client is restoring its authorized session view.
- **Waiting:** Explain which player action or phase gate is pending without exposing private information.
- **Action pending:** Prevent duplicate submission where practical and wait for server confirmation.
- **Error:** Use a concise, safe message; preserve the last confirmed game state and provide a recovery action when available.
- **Disconnected:** Make connection loss clear and offer reconnection. Do not imply that authoritative gameplay state has been lost.

Do not present client-side guesses as confirmed teams, card selections, scores, phase transitions, or challenge outcomes.
