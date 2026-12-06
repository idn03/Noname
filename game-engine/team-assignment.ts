import { MIN_JOINING_PLAYERS } from '../shared/game-limits';
import { gameError } from './game-error';
import type { GamePlayer } from './game-types';
import { shuffled } from './randomness';
import type { PreparedGame, TeamPreparation } from './game-engine';

export const prepareBalancedTeams: TeamPreparation = (players, random) => {
  const participants = players.filter((player) => !player.isHost);
  if (participants.length < MIN_JOINING_PLAYERS || participants.length > 10) {
    return gameError<PreparedGame>('INVALID_INPUT', `A game requires ${MIN_JOINING_PLAYERS}–10 connected players.`);
  }

  const randomized = shuffled(participants, random);
  const extraTeam = participants.length % 2 === 0
    ? undefined
    : random.nextInt(2) === 0 ? 'wolf' : 'sheep';
  const wolfCount = Math.floor(participants.length / 2) + (extraTeam === 'wolf' ? 1 : 0);
  const teamById = new Map(randomized.map((player, index) => [
    player.id,
    index < wolfCount ? 'wolf' as const : 'sheep' as const,
  ]));
  const wolfSize = [...teamById.values()].filter((team) => team === 'wolf').length;
  const sheepSize = participants.length - wolfSize;
  const largerTeam = wolfSize > sheepSize ? 'wolf' : wolfSize < sheepSize ? 'sheep' : undefined;
  const slotlessPlayerId = largerTeam && randomized.findLast((player) => teamById.get(player.id) === largerTeam)?.id;

  return {
    ok: true,
    value: {
      players: players.map((player) => player.isHost
        ? withoutTeam(player)
        : { ...player, team: teamById.get(player.id), hasCardSlot: player.id !== slotlessPlayerId }),
      rounds: Math.floor(participants.length / 2),
    },
  };
};

function withoutTeam(player: GamePlayer): GamePlayer {
  const { team: _team, hasCardSlot: _hasCardSlot, ...observer } = player;
  return observer;
}
