import { Navigate, useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PageHero from '@/components/feature/PageHero';
import PageCta from '@/components/feature/PageCta';
import SubNav from '@/components/feature/SubNav';
import MobileActionBar from '@/components/feature/MobileActionBar';
import usePageTitle from '@/hooks/usePageTitle';
import { businessCategories, navGroups } from '@/mocks/home';
import { productContents } from '@/mocks/products';
import ProductSections from './ProductSections';

const businessNavItems = navGroups.find((g) => g.href === '/business')?.items ?? [];

/** 사업분야 세부 제품 페이지. 내용은 mocks/products.ts에서 관리합니다. */
export default function BusinessProduct() {
  const { slug, product } = useParams<{ slug: string; product: string }>();
  const group = businessNavItems.find((it) => it.href === `/business/${slug}`);
  const item = group?.children?.find((it) => it.href === `/business/${slug}/${product}`);
  const content = productContents[`${slug}/${product}`];
  const category = businessCategories.find((c) => c.slug === slug);

  usePageTitle(item ? `${item.label} | 이엔에스일렉트릭` : '사업분야 | 이엔에스일렉트릭');

  if (!group || !item || !category || !content) {
    return <Navigate to="/business" replace />;
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow={group.label}
          title={item.label}
          desc={content.lead}
          image={category.heroImage ?? category.image}
          breadcrumb={[
            { label: '홈', href: '/' },
            { label: '사업분야', href: '/business' },
            { label: group.label, href: group.href },
            { label: item.label },
          ]}
        />
        <SubNav items={businessNavItems} />

        <ProductSections badge={content.badge} intro={content.intro} sections={content.sections} />

        <PageCta
          title={`${item.label} 담당자에게 바로 문의하세요`}
          desc="현장 조건과 필요한 수량을 알려주시면 담당 엔지니어가 사양 검토 후 견적과 납기를 안내드립니다."
        />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
