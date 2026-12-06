import { describe, expect, it } from 'vitest';
import { prepareBalancedTeams } from '../game-engine/team-assignment';
import type { GamePlayer } from '../game-engine/game-types';

function players(count: number): GamePlayer[] {
  return [
    { id: 'host', name: 'Host', isHost: true },
    ...Array.from({ length: count }, (_, index) => ({ id: `p${index}`, name: `P${index}`, isHost: false })),
  ];
}

function assigned(count: number, oddTeamPick = 0) {
  let calls = 0;
  const result = prepareBalancedTeams(players(count), {
    nextInt: (upperBound) => ++calls === count ? oddTeamPick : 0 % upperBound,
  });
  if (!result.ok) throw new Error(result.error.message);
  return result.value.players;
}

describe('balanced team assignment', () => {
  it.each([4, 5, 6, 7, 8, 9, 10])('prepares balanced teams and rounds for %i players', (count) => {
    const result = prepareBalancedTeams(players(count), { nextInt: () => 0 });
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error(result.error.message);
    const { players: roster, rounds } = result.value;
    expect(rounds).toBe(Math.floor(count / 2));
    for (const team of ['wolf', 'sheep']) {
      const members = roster.filter((player) => player.team === team);
      expect(members.length).toBeGreaterThanOrEqual(rounds);
      expect(members.length).toBeLessThanOrEqual(Math.ceil(count / 2));
      expect(members.filter((player) => player.hasCardSlot)).toHaveLength(rounds);
    }
    expect(roster.find((player) => player.isHost)).toEqual({ id: 'host', name: 'Host', isHost: true });
  });

  it.each([0, 1, 2, 3, 11])('rejects %i joining players without counting the Host or changing input', (count) => {
    const roster = players(count);
    const original = structuredClone(roster);
    expect(prepareBalancedTeams(roster, { nextInt: () => 0 })).toMatchObject({
      ok: false, error: { code: 'INVALID_INPUT' },
    });
    expect(roster).toEqual(original);
  });

  it('splits six joining players evenly and leaves the Host unassigned', () => {
    const result = assigned(6);
    expect(result.filter((player) => player.team === 'wolf')).toHaveLength(3);
    expect(result.filter((player) => player.team === 'sheep')).toHaveLength(3);
    expect(result.find((player) => player.isHost)?.team).toBeUndefined();
  });

  it.each([5, 7, 9])('gives the extra player in a %i-player game to either team', (count) => {
    const wolfExtra = assigned(count, 0);
    const sheepExtra = assigned(count, 1);
    expect(wolfExtra.filter((player) => player.team === 'wolf')).toHaveLength(Math.ceil(count / 2));
    expect(sheepExtra.filter((player) => player.team === 'sheep')).toHaveLength(Math.ceil(count / 2));
    expect(wolfExtra.filter((player) => player.team === 'wolf' && player.hasCardSlot)).toHaveLength(Math.floor(count / 2));
    expect(sheepExtra.filter((player) => player.team === 'sheep' && player.hasCardSlot)).toHaveLength(Math.floor(count / 2));
    expect(wolfExtra.filter((player) => player.hasCardSlot === false).map((player) => player.team)).toEqual(['wolf']);
    expect(sheepExtra.filter((player) => player.hasCardSlot === false).map((player) => player.team)).toEqual(['sheep']);
  });

  it('gives nine-player matches four card slots to each team and none to the extra teammate', () => {
    const result = assigned(9, 0);
    expect(result.filter((player) => player.team === 'wolf' && player.hasCardSlot)).toHaveLength(4);
    expect(result.filter((player) => player.team === 'sheep' && player.hasCardSlot)).toHaveLength(4);
    expect(result.filter((player) => player.hasCardSlot === false)).toHaveLength(1);
  });
});
