import { useCallback, useEffect, useState } from 'react';
import { bookletPages } from '@/mocks/booklet';
import type { BookletPage } from '@/mocks/booklet';
import BookPage from '@/pages/booklet/components/BookPage';

const PER_SPREAD = 2;
const SPREAD_COUNT = Math.ceil(bookletPages.length / PER_SPREAD);

function pageLabel(page: BookletPage) {
  if (page.kind === 'cover') return '표지';
  if (page.kind === 'quote') return '인사말';
  if (page.kind === 'closing') return '마지막 약속';
  return page.title;
}

function spreadLabel(index: number) {
  const left = bookletPages[index * PER_SPREAD];
  const right = bookletPages[index * PER_SPREAD + 1];
  if (!left) return '';
  return right ? `${pageLabel(left)} · ${pageLabel(right)}` : pageLabel(left);
}

export default function Booklet() {
  const [spread, setSpread] = useState(0);

  const go = useCallback((next: number) => {
    setSpread(((next % SPREAD_COUNT) + SPREAD_COUNT) % SPREAD_COUNT);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(spread + 1);
      if (event.key === 'ArrowLeft') go(spread - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, spread]);

  return (
    <section id="book" className="bg-background-100 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-label text-accent-700 text-[11px] tracking-[0.24em] uppercase">Pledge Book</p>
            <h2 className="mt-2 font-heading text-[22px] md:text-[32px] font-bold leading-snug text-foreground-950 break-keep">
              8쪽 공약 책자
            </h2>
            <p className="mt-2.5 max-w-xl text-[13px] md:text-sm leading-relaxed text-foreground-600 break-keep">
              실제 책자처럼 두 쪽이 함께 펼쳐집니다. 아래 버튼이나 좌우 방향키로 쪽을 넘겨 보세요.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(spread - 1)}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-background-300 bg-background-50 px-5 py-3 text-[13px] font-medium text-foreground-800 hover:border-primary-400 hover:text-primary-800 whitespace-nowrap cursor-pointer transition-colors"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-left-s-line" /></span>
              이전 쪽
            </button>
            <button
              type="button"
              onClick={() => go(spread + 1)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-600 px-5 py-3 text-[13px] font-medium text-background-50 hover:bg-primary-700 whitespace-nowrap cursor-pointer transition-colors"
            >
              다음 쪽
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2">
          {Array.from({ length: SPREAD_COUNT }).map((_, i) => (
            <button
              key={`spread-nav-${i}`}
              type="button"
              onClick={() => go(i)}
              aria-current={spread === i}
              className={`flex items-start gap-2.5 rounded-md border px-3 py-3 text-left cursor-pointer transition-colors ${
                spread === i
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-background-200 bg-background-50 hover:border-secondary-400'
              }`}
            >
              <span
                className={`font-display text-[10.5px] tracking-[0.1em] pt-0.5 whitespace-nowrap ${
                  spread === i ? 'text-primary-700' : 'text-foreground-400'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={`text-[12px] font-medium leading-snug break-keep ${
                  spread === i ? 'text-primary-900' : 'text-foreground-700'
                }`}
              >
                {spreadLabel(i)}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-7 md:mt-10">
          <div className="book-stack relative mx-auto w-full max-w-[1180px] pb-4">
            <div key={spread} className="book-pages animate-book-turn grid grid-cols-1 md:grid-cols-2">
              {Array.from({ length: PER_SPREAD }).map((_, side) => {
                const pageIndex = spread * PER_SPREAD + side;
                const page = bookletPages[pageIndex];

                if (!page) {
                  return <div key={`blank-${side}`} className="hidden md:block bg-background-100" />;
                }

                return (
                  <div
                    key={`page-${pageIndex}`}
                    className={`bg-background-50 md:aspect-[210/297] ${
                      side === 0 ? 'md:border-r md:border-background-200/70' : 'border-t border-background-200 md:border-t-0'
                    }`}
                  >
                    <BookPage page={page} pageNo={pageIndex + 1} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: SPREAD_COUNT }).map((_, i) => (
              <button
                key={`dot-${i}`}
                type="button"
                onClick={() => go(i)}
                aria-label={`${i + 1}번째 펼침 보기`}
                aria-current={spread === i}
                className="py-2 cursor-pointer"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-300 ${
                    spread === i ? 'w-8 bg-primary-700' : 'w-4 bg-background-400 hover:bg-background-500'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="font-display text-[11px] tracking-[0.12em] text-foreground-500 whitespace-nowrap">
            {String(spread * PER_SPREAD + 1).padStart(2, '0')}
            {bookletPages[spread * PER_SPREAD + 1] ? `–${String(spread * PER_SPREAD + 2).padStart(2, '0')}` : ''} / {String(bookletPages.length).padStart(2, '0')} 쪽
          </p>
        </div>
      </div>
    </section>
  );
}