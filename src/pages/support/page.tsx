import CategoryHub from '@/components/feature/CategoryHub';
import { hubContents } from '@/mocks/pages';

export default function SupportPage() {
  return <CategoryHub {...hubContents['고객지원']} />;
}