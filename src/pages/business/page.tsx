import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PageHero from '@/components/feature/PageHero';
import PageCta from '@/components/feature/PageCta';
import SubNav from '@/components/feature/SubNav';
import useReveal from '@/hooks/useReveal';
import useScrollToSection from '@/hooks/useScrollToSection';
import usePageTitle from '@/hooks/usePageTitle';
import Applications from '@/pages/home/components/Applications';
import BusinessCards from './components/BusinessCards';
import { businessCategories, navGroups } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

const businessNavItems = navGroups.find((g) => g.href === '/business')?.items ?? [];

export default function Business() {
  useReveal();
  useScrollToSection();
  usePageTitle('사업분야 | 이엔에스일렉트릭');

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Business"
          title="배전부터 시공·모니터링까지 한 회사가 맡습니다"
          desc="친환경 Dry Air GIS, 스마트 수배전반, 철도 전력 제어설비, 부스덕트, 태양광 발전장치 및 ESS, 전력설비 통합 솔루션까지 6개 분야로 공급합니다. 카테고리를 선택하면 제품 사양과 적용 분야를 확인하실 수 있습니다."
          image="https://readdy.ai/api/search-image?query=Wide%20interior%20of%20a%20modern%20electrical%20substation%20hall%20with%20rows%20of%20steel%20switchgear%20cabinets%2C%20cool%20navy%20and%20steel%20blue%20tones%2C%20dramatic%20directional%20lighting%2C%20professional%20industrial%20photography&width=1600&height=900&seq=ens-business-hero&orientation=landscape"
          breadcrumb={[{ label: '홈', href: '/' }, { label: '사업분야' }]}
        />
        <SubNav items={businessNavItems} />

        <section className="bg-background-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 md:mb-12">
              <div>
                <p className="font-label text-accent-600 text-sm mb-3">Product Category</p>
                <h2 className="font-heading text-[26px] leading-[1.34] md:text-[38px] font-bold text-brand break-keep">
                  제품 카테고리
                </h2>
                <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep"><Lines text={`총 ${businessCategories.length}개 분야의 설비를 자체 설계·제조합니다. 각 카테고리에서 기본 사양과 보유 인증을 확인하세요.`} /></p>
              </div>
              <div className="self-start md:self-auto flex flex-wrap gap-1.5">
                {businessCategories.map((c) => (
                  <span key={c.slug} className="px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-900 text-[11px] whitespace-nowrap">
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
            <BusinessCards />
          </div>
        </section>

        <Applications />
        <PageCta
          title="현장 조건에 맞는 반 구성을 제안합니다"
          desc="수전 용량과 설치 공간, 납기 일정을 알려주시면 담당 엔지니어가 계통을 검토해 견적을 드립니다."
        />
      </main>
      <Footer />
    </div>
  );
}