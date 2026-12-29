import type { ReactNode } from 'react';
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
import { photoForContext } from '@/utils/photos';

type SubPageLayoutProps = {
  groupLabel: string;
  pageLabel: string;
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
  documentTitle: string;
  cta: { title: string; desc: string; phone?: string };
  /** 상단 메뉴에 따로 있는 페이지는 하위 메뉴 줄에 자기 항목만 보여 줍니다. */
  ownNavOnly?: boolean;
  children: ReactNode;
};

export default function SubPageLayout({
  groupLabel,
  pageLabel,
  eyebrow,
  title,
  desc,
  image,
  documentTitle,
  cta,
  ownNavOnly,
  children,
}: SubPageLayoutProps) {
  useReveal();
  useScrollToSection();
  usePageTitle(documentTitle);

  const group = navGroups.find((g) => g.label === groupLabel);
  const items = (group?.items ?? []).filter((item) => !ownNavOnly || item.label === pageLabel);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow={eyebrow}
          title={title}
          desc={desc}
          image={
            image.startsWith(`${import.meta.env.BASE_URL}images/`)
              ? image
              : photoForContext(`${groupLabel} ${pageLabel} ${title}`)
          }
          breadcrumb={[
            { label: '홈', href: '/' },
            { label: groupLabel, href: group?.href ?? '/' },
            { label: pageLabel },
          ]}
        />
        <SubNav items={items} />
        {children}
        <PageCta title={cta.title} desc={cta.desc} phone={cta.phone} />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}