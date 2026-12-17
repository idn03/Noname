'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { CardCategoryView } from '@shared/card-selection-contract';
import { PlayerCardCarousel } from '@/features/game/ui/components/PlayerCardCarousel';
import { RuneField } from '@/components/shared/RuneField';

interface CardsScreenProps {
  categories: readonly CardCategoryView[];
}

export function CardsScreen({ categories }: CardsScreenProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id ?? '');

  return <div className="relative isolate mx-auto min-h-dvh w-[min(100%,402px)] overflow-hidden bg-[linear-gradient(180deg,#722f37_0%,#57272d_54%,#080607_100%)] text-white">
    <RuneField density="player" />
    <main className="relative z-[1] flex min-h-dvh flex-col justify-center py-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]" aria-labelledby="cards-title">
      <header className="px-5">
        <Link href="/" className="inline-flex min-h-11 items-center text-content font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2">← Quay lại</Link>
        <h1 id="cards-title" className="mt-5 mb-0 font-type-page-title text-heading4 font-bold leading-none">Thẻ bài</h1>
        <p className="mt-3 mb-0 font-type-body text-subtitle leading-snug text-white/85">Vuốt để xem thẻ. Chạm vào thẻ để xem danh sách thử thách.</p>
      </header>
      <div className="mt-10">
        <PlayerCardCarousel categories={categories} role="wolf" catalog activeCategoryId={activeCategoryId}
          locked={false} disabled={false} onFocusCategory={setActiveCategoryId} />
      </div>
      <p className="mt-7 mb-0 px-5 text-center font-type-body text-content text-white/75">{categories.length} danh mục thẻ bài</p>
    </main>
  </div>;
}
