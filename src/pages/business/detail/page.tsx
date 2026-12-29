import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PageHero from '@/components/feature/PageHero';
import PageCta from '@/components/feature/PageCta';
import SubNav from '@/components/feature/SubNav';
import MobileActionBar from '@/components/feature/MobileActionBar';
import useReveal from '@/hooks/useReveal';
import useScrollToSection from '@/hooks/useScrollToSection';
import usePageTitle from '@/hooks/usePageTitle';
import { businessCategories, navGroups } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

const businessNavItems = navGroups.find((g) => g.href === '/business')?.items ?? [];

export default function BusinessDetail() {
  useReveal();
  useScrollToSection();

  const { slug } = useParams<{ slug: string }>();
  const category = businessCategories.find((c) => c.slug === slug);

  usePageTitle(category ? `${category.name} | 이엔에스일렉트릭` : '사업분야 | 이엔에스일렉트릭');

  if (!category) {
    return <Navigate to="/business" replace />;
  }

  const others = businessCategories.filter((c) => c.slug !== category.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow={category.tag}
          title={category.headline}
          desc={category.summary}
          image={category.heroImage ?? category.image}
          breadcrumb={[
            { label: '홈', href: '/' },
            { label: '사업분야', href: '/business' },
            { label: category.name },
          ]}
        />
        <SubNav items={businessNavItems} />

        <section className="bg-background-50 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="reveal lg:col-span-7">
                <p className="font-label text-accent-600 text-sm mb-3">Overview</p>
                <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-brand break-keep">
                  {category.name}
                </h2>
                <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep"><Lines text={category.summary} /></p>

                <div className="mt-7">
                  <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">적용 분야</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.applications.map((a) => (
                      <span key={a} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary-100 text-secondary-900 text-[14px] whitespace-nowrap">
                        <span className="w-3.5 h-3.5 flex items-center justify-center text-accent-700"><i className="ri-check-line" /></span>
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/support/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
                  >
                    이 제품 견적 문의
                    <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
                  </Link>
                  <Link
                    to="/support/downloads"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-md border border-foreground-300 text-sm text-foreground-800 hover:border-accent-500 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    카탈로그 요청
                  </Link>
                </div>
              </div>

              <div className="reveal lg:col-span-5">
                <div className="w-full h-56 md:h-72 rounded-lg overflow-hidden border border-background-200 bg-secondary-100">
                  <img
                    src={category.image}
                    alt={`${category.name} 설비`}
                    title={`${category.name} · 이엔에스일렉트릭`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 bg-background-100 border border-background-200 rounded-lg p-5">
                  <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950 mb-3">관련 인증 · 자격</h3>
                  <ul className="space-y-2">
                    {category.certifications.map((cert) => (
                      <li key={cert} className="flex items-start gap-2 text-[14px] text-foreground-700">
                        <span className="w-4 h-4 shrink-0 flex items-center justify-center text-accent-600"><i className="ri-award-line" /></span>
                        <span className="break-keep">{cert}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/about/certifications" className="mt-3.5 inline-flex items-center gap-1 text-[14px] font-medium text-accent-700 hover:text-accent-600 whitespace-nowrap cursor-pointer">
                    인증서 원본 보기
                    <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="reveal mt-12 md:mt-16">
              <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground-950">주요 특징</h3>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {category.points.map((p) => (
                  <article key={p.title} className="bg-background-100 border border-background-200 rounded-lg p-5">
                    <span className="w-10 h-10 rounded-md bg-accent-50 border border-accent-100 text-accent-600 flex items-center justify-center text-lg">
                      <i className={p.icon} />
                    </span>
                    <h4 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950">{p.title}</h4>
                    <p className="mt-2 text-[14px] md:text-[15px] leading-relaxed text-foreground-600 break-keep">{p.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="reveal mt-10 md:mt-14">
              <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground-950">기본 사양</h3>
              <div className="mt-4 bg-background-50 border border-background-200 rounded-lg overflow-hidden">
                <dl>
                  {category.specs.map((s, i) => (
                    <div
                      key={s.label}
                      className={`grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-5 py-3.5 ${i > 0 ? 'border-t border-background-200' : ''}`}
                    >
                      <dt className="text-[14px] md:text-[15px] font-medium text-foreground-600">{s.label}</dt>
                      <dd className="text-[14px] md:text-[15px] text-foreground-900 break-keep">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="mt-3 text-[13px] text-foreground-600 leading-relaxed break-keep">
                표기된 사양은 대표 기준이며, 현장 조건과 계통 검토 결과에 따라 반 구성과 사양이 달라질 수 있습니다.
              </p>
            </div>

            <div className="reveal mt-12 md:mt-16 border-t border-background-200 pt-8">
              <h3 className="font-heading text-lg md:text-[22px] font-bold text-foreground-950">다른 사업분야</h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    to={`/business/${o.slug}`}
                    className="group flex items-center justify-between gap-2 bg-background-100 border border-background-200 rounded-lg px-4 py-4 md:px-5 md:py-5 hover:border-brand cursor-pointer transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-base md:text-lg font-bold leading-snug tracking-[-0.02em] text-foreground-950 break-keep group-hover:text-brand transition-colors">{o.name}</span>
                      <span className="mt-1 block text-[14px] md:text-[15px] text-foreground-600 group-hover:text-brand transition-colors">{o.tag}</span>
                    </span>
                    <span className="shrink-0 w-6 h-6 flex items-center justify-center text-[20px] text-accent-700 group-hover:text-brand group-hover:translate-x-1 transition-all">
                      <i className="ri-arrow-right-s-line" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PageCta
          title={`${category.slug === 'switchgear' ? '수배전반' : category.name} 담당자에게 바로 문의하세요`}
          desc="현장 조건과 필요한 수량을 알려주시면 담당 엔지니어가 사양 검토 후 견적과 납기를 안내드립니다."
        />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}