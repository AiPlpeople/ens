import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { businessCategories } from '@/mocks/home';

export default function BusinessSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [sync]);

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  const step = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-4 mb-5 md:mb-6">
        <p className="font-display-serif text-[12px] tracking-[0.16em] text-foreground-500">
          Categories
        </p>
        <div className="flex items-center gap-4">
          <span className="font-display-serif text-[11px] tracking-[0.12em] text-foreground-500">
            {String(page + 1).padStart(2, '0')} / {String(pages).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={page === 0}
              aria-label="이전 사업분야"
              className={`w-9 h-9 md:w-7 md:h-7 flex items-center justify-center transition-colors ${
                page === 0 ? 'text-foreground-300 cursor-default' : 'text-foreground-700 hover:text-accent-700 cursor-pointer'
              }`}
            >
              <i className="ri-arrow-left-line" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={page >= pages - 1}
              aria-label="다음 사업분야"
              className={`w-9 h-9 md:w-7 md:h-7 flex items-center justify-center transition-colors ${
                page >= pages - 1 ? 'text-foreground-300 cursor-default' : 'text-foreground-700 hover:text-accent-700 cursor-pointer'
              }`}
            >
              <i className="ri-arrow-right-line" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={sync}
        className="no-scrollbar flex overflow-x-auto scroll-smooth snap-x snap-mandatory -mx-3 pb-1"
      >
        {businessCategories.map((c) => (
          <div key={c.slug} className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3 snap-start">
            <Link to={`/business/${c.slug}`} className="group flex flex-col h-full cursor-pointer">
              <div className="relative w-full h-[200px] md:h-[240px] overflow-hidden rounded-xl bg-background-200">
                <img
                  src={c.image}
                  alt={`${c.name} 제품 이미지`}
                  title={`${c.name} · 이엔에스일렉트릭`}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-[900ms] ease-out"
                />
                {c.tag === '대표 제품' && (
                  <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-background-50/95 text-[9.5px] tracking-[0.16em] uppercase text-accent-700">
                    Flagship
                  </span>
                )}
              </div>

              <div className="pt-4 border-t border-foreground-200 mt-0">
                <p className="font-label text-[9.5px] tracking-[0.22em] uppercase text-accent-600">{c.tag}</p>
                <h3 className="mt-1.5 font-heading text-[16px] md:text-[18px] font-semibold tracking-[-0.015em] text-foreground-950 break-keep">{c.name}</h3>
                <p className="mt-2 text-[11.5px] md:text-[12.5px] leading-[1.85] text-foreground-500 break-keep line-clamp-2">
                  {c.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 border-b border-foreground-300 pb-0.5 text-[11px] text-foreground-700 group-hover:border-accent-500 group-hover:text-accent-700 transition-colors">
                  자세히 보기
                  <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-center gap-1.5">
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={`biz-dot-${i}`}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`사업분야 ${i + 1}번째 묶음 보기`}
            className={`h-px cursor-pointer transition-all duration-300 ${
              i === page ? 'w-8 bg-accent-600' : 'w-4 bg-background-400 hover:bg-background-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}