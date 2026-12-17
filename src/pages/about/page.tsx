import CategoryHub from '@/components/feature/CategoryHub';
import { hubContents } from '@/mocks/pages';

export default function About() {
  return <CategoryHub {...hubContents['회사소개']} />;
}