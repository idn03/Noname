import bundledContent from '../../../backend/db/bundled-content.json';
import { CardsScreen } from '@/features/cards/ui/screen/CardsScreen';

export default function CardsPage() {
  const categories = bundledContent.map((category) => ({
    id: category.id,
    name: category.name,
    challengeCount: category.challenges.length,
    challenges: category.challenges.map(({ id, text }) => ({ id, text })),
  }));

  return <CardsScreen categories={categories} />;
}
