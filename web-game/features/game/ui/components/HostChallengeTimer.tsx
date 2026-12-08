'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/shared/Button';
import { adjustChallengeDuration, formatChallengeDuration, tickChallengeDuration } from './challenge-duration';

export function HostChallengeTimer() {
  const [timer, setTimer] = useState({ seconds: 0, running: false });

  useEffect(() => {
    if (!timer.running) return;
    const interval = window.setInterval(() => setTimer((current) => {
      const seconds = tickChallengeDuration(current.seconds);
      return { seconds, running: seconds > 0 };
    }), 1000);
    return () => window.clearInterval(interval);
  }, [timer.running]);

  const adjust = (steps: number) => setTimer((current) => current.running
    ? current
    : { ...current, seconds: adjustChallengeDuration(current.seconds, steps) });

  return <fieldset className="pointer-events-auto absolute bottom-[clamp(3rem,6vh,4.5rem)] right-[clamp(14px,3vw,42px)] m-0 flex w-fit min-w-0 translate-y-5 flex-col items-center border-0 p-0 text-title1 text-white max-[760px]:bottom-[max(3rem,calc(env(safe-area-inset-bottom)+2rem))]">
    <legend className="sr-only">Thời lượng thử thách</legend>
    <div className="flex items-center justify-center gap-3">
      <Button variant="mobile" className="min-h-12 min-w-12 px-3 py-2 text-title1" type="button" aria-label="Tăng thời lượng thử thách" disabled={timer.running} onClick={() => adjust(1)}>+</Button>
      <output className="min-w-[4.5rem] text-center font-bold tabular-nums" aria-live={timer.running ? 'off' : 'polite'}>{formatChallengeDuration(timer.seconds)}</output>
      <Button variant="mobile" className="min-h-12 min-w-12 px-3 py-2 text-title1" type="button" aria-label="Giảm thời lượng thử thách" disabled={timer.running || timer.seconds === 0} onClick={() => adjust(-1)}>−</Button>
    </div>
    <Button variant="mobile" className="mt-2 min-h-12 w-full px-3 py-2 text-content font-bold" type="button" disabled={timer.running || timer.seconds === 0} onClick={() => setTimer((current) => ({ ...current, running: true }))}>
      {timer.running ? 'Đang đếm…' : 'Bắt đầu đếm'}
    </Button>
  </fieldset>;
}
