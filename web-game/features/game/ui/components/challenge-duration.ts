export const CHALLENGE_TIMER_STEP_SECONDS = 30;

export function adjustChallengeDuration(currentSeconds: number, steps: number): number {
  return Math.max(0, currentSeconds + steps * CHALLENGE_TIMER_STEP_SECONDS);
}

export function tickChallengeDuration(currentSeconds: number): number {
  return Math.max(0, currentSeconds - 1);
}

export function formatChallengeDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
