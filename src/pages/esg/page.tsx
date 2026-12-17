import CategoryHub from '@/components/feature/CategoryHub';
import { hubContents } from '@/mocks/pages';

export default function EsgPage() {
  return <CategoryHub {...hubContents['ESG경영']} />;
}