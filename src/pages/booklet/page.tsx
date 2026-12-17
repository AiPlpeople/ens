import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import usePageTitle from '@/hooks/usePageTitle';
import useReveal from '@/hooks/useReveal';
import Booklet from '@/pages/booklet/components/Booklet';
import PledgeSummary from '@/pages/booklet/components/PledgeSummary';

export default function BookletPage() {
  usePageTitle('선거 공약 책자 | 제대로 일하는 중앙회');
  useReveal();

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-foreground-950 text-background-50">
          <div className="tech-grid-light pointer-events-none absolute inset-0 opacity-50" />
          <div className="pointer-events-none absolute -right-32 -top-24 w-[420px] h-[420px] rounded-full bg-accent-500/15" />

          <div className="relative w-full max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-14 md:pb-20">
            <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-[11px] md:text-xs text-background-50/50 mb-8">
              <Link to="/" className="hover:text-background-50 whitespace-nowrap cursor-pointer transition-colors">홈</Link>
              <span className="w-3 h-3 flex items-center justify-center text-background-50/30"><i className="ri-arrow-right-s-line" /></span>
              <span className="text-background-50/90 whitespace-nowrap">공약 책자</span>
            </nav>

            <p className="animate-fade-up font-label text-[11px] md:text-[12px] tracking-[0.26em] uppercase text-accent-300">
              2026 · 중앙회 회장 선거 공약집
            </p>

            <h1
              className="animate-fade-up mt-5 font-heading text-[34px] leading-[1.16] sm:text-[52px] md:text-[72px] md:leading-[1.08] font-extrabold tracking-[-0.045em] break-keep"
              style={{ animationDelay: '0.08s', textShadow: '5px 5px 0 oklch(var(--accent-600) / 0.85)' }}
            >
              제대로 일하는
              <br />
              중앙회
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-[13px] md:text-[15.5px] leading-[1.9] text-background-50/75 break-keep"
              style={{ animationDelay: '0.16s' }}
            >
              협동조합에 일거리가 돌아오게 만들겠습니다. 현장에서 확인한 문제를 다섯 가지 약속과 여덟 쪽 책자로 정리했습니다.
            </p>

            <div className="animate-fade-up mt-8 flex flex-col sm:flex-row gap-3" style={{ animationDelay: '0.24s' }}>
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-500 px-7 py-4 text-[13.5px] font-semibold text-primary-950 hover:bg-accent-400 whitespace-nowrap cursor-pointer transition-colors md:py-3.5"
              >
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-book-open-line" /></span>
                책 펼쳐 보기
              </a>
              <a
                href="#pledges"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-background-50/35 px-7 py-4 text-[13.5px] text-background-50 hover:border-background-50 hover:bg-background-50/10 whitespace-nowrap cursor-pointer transition-colors md:py-3.5"
              >
                약속 한눈에 보기
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-down-line" /></span>
              </a>
            </div>

            <dl className="animate-fade-up mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-background-50/20 pt-6 sm:grid-cols-4 md:mt-14" style={{ animationDelay: '0.32s' }}>
              {[
                { k: '쪽수', v: '8쪽' },
                { k: '약속', v: '5가지' },
                { k: '공개', v: '매년' },
                { k: '대상', v: '조합원' },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="text-[10.5px] tracking-[0.14em] text-background-50/45">{item.k}</dt>
                  <dd className="mt-1.5 font-heading text-[18px] md:text-[22px] font-bold text-background-50">{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Booklet />

        <PledgeSummary />

        <section className="bg-background-100 px-4 md:px-6 py-14 md:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-7 rounded-lg border border-background-200 bg-background-50 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-12 md:py-11">
              <div className="max-w-2xl">
                <p className="font-label text-accent-700 text-[11px] tracking-[0.22em] uppercase">Contact</p>
                <h2 className="mt-2.5 font-heading text-[20px] md:text-[28px] font-bold leading-snug text-foreground-950 break-keep">
                  책자를 직접 받아보시겠습니까?
                </h2>
                <p className="mt-3 text-[13px] md:text-sm leading-relaxed text-foreground-600 break-keep">
                  인쇄본 요청과 공약 관련 문의를 받고 있습니다. 조합 이름과 받으실 주소를 남겨 주시면 담당자가 연락드립니다.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/support/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-600 px-6 py-3.5 text-sm font-medium text-background-50 hover:bg-primary-700 whitespace-nowrap cursor-pointer transition-colors sm:py-3"
                >
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
                  인쇄본 요청하기
                </Link>
                <a
                  href="tel:0000000000"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-foreground-300 bg-background-50 px-6 py-3.5 text-sm text-foreground-800 hover:border-accent-400 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors sm:py-3"
                >
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-line" /></span>
                  000-0000-0000
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}