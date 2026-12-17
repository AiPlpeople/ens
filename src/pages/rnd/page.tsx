import CategoryHub from '@/components/feature/CategoryHub';
import { hubContents } from '@/mocks/pages';

export default function Rnd() {
  return <CategoryHub {...hubContents['R&D분야']} />;
}