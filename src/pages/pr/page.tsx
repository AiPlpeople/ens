import CategoryHub from '@/components/feature/CategoryHub';
import { hubContents } from '@/mocks/pages';

export default function Pr() {
  return <CategoryHub {...hubContents['홍보센터']} />;
}