import { describe, expect, it } from 'vitest';
import { adjustChallengeDuration, formatChallengeDuration, tickChallengeDuration } from '../web-game/features/game/ui/components/challenge-duration';

describe('Host challenge duration adjustment', () => {
  it('changes the duration by thirty seconds per press', () => {
    expect(adjustChallengeDuration(0, 1)).toBe(30);
    expect(adjustChallengeDuration(60, -1)).toBe(30);
  });

  it('does not allow the duration below zero', () => {
    expect(adjustChallengeDuration(0, -1)).toBe(0);
    expect(adjustChallengeDuration(30, -2)).toBe(0);
  });

  it('formats minutes without a leading zero and seconds with two digits', () => {
    expect(formatChallengeDuration(0)).toBe('0:00');
    expect(formatChallengeDuration(90)).toBe('1:30');
  });

  it('counts down by one second and stops at zero', () => {
    expect(tickChallengeDuration(60)).toBe(59);
    expect(tickChallengeDuration(1)).toBe(0);
    expect(tickChallengeDuration(0)).toBe(0);
  });
});
