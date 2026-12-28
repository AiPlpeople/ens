import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PageHero from '@/components/feature/PageHero';
import PageCta from '@/components/feature/PageCta';
import SubNav from '@/components/feature/SubNav';
import MobileActionBar from '@/components/feature/MobileActionBar';
import usePageTitle from '@/hooks/usePageTitle';
import { businessCategories, navGroups } from '@/mocks/home';

const businessNavItems = navGroups.find((g) => g.href === '/business')?.items ?? [];

/** 사업분야 세부 제품 페이지. 상세 내용은 기존 홈페이지 자료를 옮겨 채울 예정입니다. */
export default function BusinessProduct() {
  const { slug, product } = useParams<{ slug: string; product: string }>();
  const group = businessNavItems.find((it) => it.href === `/business/${slug}`);
  const item = group?.children?.find((it) => it.href === `/business/${slug}/${product}`);
  const category = businessCategories.find((c) => c.slug === slug);

  usePageTitle(item ? `${item.label} | 이엔에스일렉트릭` : '사업분야 | 이엔에스일렉트릭');

  if (!group || !item || !category) {
    return <Navigate to="/business" replace />;
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow={group.label}
          title={item.label}
          desc={`이엔에스일렉트릭 ${group.label} 분야의 ${item.label} 안내입니다.`}
          image={category.heroImage ?? category.image}
          breadcrumb={[
            { label: '홈', href: '/' },
            { label: '사업분야', href: '/business' },
            { label: group.label, href: group.href },
            { label: item.label },
          ]}
        />
        <SubNav items={businessNavItems} />

        <section className="bg-background-50 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-brand break-keep">{item.label}</h2>
            <div className="mt-6 rounded-lg border border-background-200 bg-background-100 px-6 py-10 md:px-10 md:py-14">
              <p className="text-[15px] md:text-base font-semibold text-foreground-950">상세 내용을 준비하고 있습니다.</p>
              <p className="mt-2 text-[13px] md:text-sm text-foreground-700 leading-relaxed break-keep">
                제품 개요와 사양은 기존 홈페이지에서 확인하실 수 있습니다.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium cursor-pointer transition-colors"
                >
                  기존 제품 페이지 보기
                  <i className="ri-external-link-line" />
                </a>
                <Link
                  to={group.href}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-foreground-300 text-sm text-foreground-800 hover:border-accent-500 hover:text-accent-700 cursor-pointer transition-colors"
                >
                  {group.label} 전체 보기
                </Link>
              </div>
            </div>
          </div>
        </section>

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
