'use client';

import { useState } from 'react';
import type { CardCategoryView } from '@shared/card-selection-contract';
import { PlayerCardCarousel } from '@/features/game/ui/components/PlayerCardCarousel';
import { RuneField } from '@/components/shared/RuneField';

interface CardsScreenProps {
  categories: readonly CardCategoryView[];
}

export function CardsScreen({ categories }: CardsScreenProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id ?? '');

  return <div className="relative isolate mx-auto min-h-dvh w-[min(100%,402px)] overflow-hidden rounded-[8px] bg-[linear-gradient(180deg,#722f37_0%,#57272d_54%,#080607_100%)] text-white">
    <RuneField density="player" />
    <main className="relative z-[1] flex min-h-dvh flex-col pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]" aria-labelledby="cards-title">
      <header className="px-5">
        <h1 id="cards-title" className="m-0 font-type-page-title text-heading4 font-bold leading-none">THẺ BÀI</h1>
        <p className="mt-3 mb-0 font-type-body text-subtitle leading-snug text-white/85">Vuốt để xem thẻ. Chạm vào thẻ để xem danh sách thử thách.</p>
      </header>
      <div className="flex flex-1 items-center">
        <PlayerCardCarousel categories={categories} role="wolf" catalog activeCategoryId={activeCategoryId}
          locked={false} disabled={false} onFocusCategory={setActiveCategoryId} />
      </div>
      <p className="mt-7 mb-0 px-5 text-center font-type-body text-content text-white/75">{categories.length} danh mục thẻ bài</p>
    </main>
  </div>;
}
