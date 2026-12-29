import { Link } from 'react-router-dom';
import SmartLink from '@/components/feature/SmartLink';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import MobileActionBar from '@/components/feature/MobileActionBar';
import PageHero from '@/components/feature/PageHero';
import PageCta from '@/components/feature/PageCta';
import SubNav from '@/components/feature/SubNav';
import useReveal from '@/hooks/useReveal';
import useScrollToSection from '@/hooks/useScrollToSection';
import usePageTitle from '@/hooks/usePageTitle';
import { navGroups } from '@/mocks/home';
import type { HubContent } from '@/mocks/pages';
import Lines from '@/components/feature/Lines';

export default function CategoryHub({
  groupLabel,
  eyebrow,
  title,
  desc,
  image,
  introEyebrow,
  introTitle,
  introImage,
  introDesc,
  introParagraphs,
  cards,
  cta,
  documentTitle,
}: HubContent) {
  useReveal();
  useScrollToSection();
  usePageTitle(documentTitle);

  const group = navGroups.find((g) => g.label === groupLabel);
  const items = group?.items ?? [];
  const introBody = (
    <div className="text-[13px] md:text-sm text-foreground-600 max-w-md leading-relaxed break-keep space-y-3">
      {introParagraphs
        ? introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
        : introDesc && <p>{introDesc}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow={eyebrow}
          title={title}
          desc={desc}
          image={image}
          breadcrumb={[{ label: '홈', href: '/' }, { label: groupLabel }]}
        />
        <SubNav items={items} />

        <section className="bg-background-50 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            {introImage ? (
              <div className="reveal grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8 mb-10 md:mb-12">
                <div className="md:col-span-4">
                  <img
                    src={introImage.src}
                    alt={introImage.alt}
                    className="w-full aspect-[4/5] rounded-lg object-cover"
                  />
                </div>
                <div className="md:col-span-7 md:col-start-6 md:pl-2">
                  <p className="font-label text-accent-600 text-sm mb-3">{introEyebrow ?? groupLabel}</p>
                  <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand break-keep">
                    {introTitle}
                  </h2>
                  <div className="mt-4">{introBody}</div>
                </div>
              </div>
            ) : (
              <div className="reveal mb-9 md:mb-12">
                <p className="font-label text-accent-600 text-sm mb-3">{introEyebrow ?? groupLabel}</p>
                <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand">
                  {introTitle}
                </h2>
                <div className="mt-3 text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep space-y-3">
                  {introParagraphs
                    ? introParagraphs.map((paragraph) => <p key={paragraph}><Lines text={paragraph} /></p>)
                    : introDesc && <p><Lines text={introDesc} /></p>}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {cards.map((c) => (
                <SmartLink
                  key={c.href}
                  to={c.href}
                  className="reveal group flex flex-col bg-background-50 border border-background-200 rounded-lg p-5 md:p-6 hover:border-accent-400 cursor-pointer transition-colors"
                >
                  <span className="w-11 h-11 flex items-center justify-center rounded-md bg-accent-50 border border-accent-100 text-accent-600 text-xl">
                    <i className={c.icon} />
                  </span>
                  {c.eyebrow && (
                    <p className="mt-4 font-tech text-[9px] uppercase tracking-[0.2em] text-accent-600">
                      {c.eyebrow}
                    </p>
                  )}
                  <h3 className={`${c.eyebrow ? 'mt-2' : 'mt-4'} font-heading text-base md:text-lg font-bold text-foreground-950`}>
                    {c.label}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground-600 break-keep">
                    {c.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-[12px] font-medium text-accent-700 group-hover:text-accent-600 whitespace-nowrap">
                    자세히 보기
                    <span className="w-3.5 h-3.5 flex items-center justify-center">
                      <i className="ri-arrow-right-line" />
                    </span>
                  </span>
                </SmartLink>
              ))}
            </div>

          </div>
        </section>

        <PageCta title={cta.title} desc={cta.desc} />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}