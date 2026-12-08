'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/Button';
import { adjustChallengeDuration, formatChallengeDuration } from './challenge-duration';

export function HostChallengeTimer() {
  const [durationSeconds, setDurationSeconds] = useState(0);
  const adjust = (steps: number) => setDurationSeconds((seconds) => adjustChallengeDuration(seconds, steps));

  return <div role="group" aria-label="Thời lượng thử thách" className="mt-4 flex items-center justify-center gap-3 text-title1">
    <Button variant="mobile" className="min-h-12 min-w-12 px-3 py-2 text-title1" type="button" aria-label="Tăng thời lượng thử thách" onClick={() => adjust(1)}>+</Button>
    <output className="min-w-[4.5rem] text-center font-bold tabular-nums" aria-live="polite">{formatChallengeDuration(durationSeconds)}</output>
    <Button variant="mobile" className="min-h-12 min-w-12 px-3 py-2 text-title1" type="button" aria-label="Giảm thời lượng thử thách" disabled={durationSeconds === 0} onClick={() => adjust(-1)}>−</Button>
  </div>;
}
