import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroProducts } from '@/mocks/home';
import { heroSlides } from '@/mocks/showcase';

const SLIDE_INTERVAL = 6000;
const TOTAL = heroSlides.length;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [restart, setRestart] = useState(0);

  const goTo = useCallback((next: number) => {
    setIndex((next + TOTAL) % TOTAL);
    setRestart((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TOTAL);
    }, SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [restart]);

  const slide = heroSlides[index];

  return (
    <section id="top" className="relative w-full overflow-hidden bg-background-50 pt-16 md:pt-20 pb-12 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="pt-10 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-foreground-500">
              <span className="inline-flex items-center gap-2 text-accent-700 font-semibold">
                <span className="w-6 h-px bg-accent-500" />
                POWER DISTRIBUTION &amp; CONTROL
              </span>
              <span className="text-foreground-300">·</span>
              <span>Since 1998</span>
              <span className="text-foreground-300">·</span>
              <span>Ansan, Korea</span>
            </p>

            <h1
              className="animate-fade-up mt-5 md:mt-6 font-heading text-[27px] leading-[1.36] sm:text-[34px] md:text-[44px] md:leading-[1.28] font-bold tracking-[-0.035em] text-foreground-950 break-keep"
              style={{ animationDelay: '0.08s' }}
            >
              전기가 필요한 곳에,
              <br className="hidden sm:block" />{' '}
              <span className="text-primary-800">안전하고 정확하게 전달하는 설비</span>를 만듭니다.
            </h1>

            <p
              className="animate-fade-up mt-4 md:mt-5 max-w-xl text-[13px] md:text-[14px] leading-[1.9] text-foreground-600 break-keep"
              style={{ animationDelay: '0.14s' }}
            >
              이엔에스일렉트릭은 공장·건물·철도·데이터센터에 전기를 나누고, 연결·차단하고, 실어 나르는
              수배전반·친환경 개폐장치·부스덕트를 직접 설계하고 제조합니다.
            </p>
          </div>

          <div
            className="animate-fade-up lg:col-span-4 flex flex-col sm:flex-row lg:flex-col lg:items-end gap-3 sm:gap-3 lg:gap-4"
            style={{ animationDelay: '0.2s' }}
          >
            <Link
              to="/support/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-accent-600 hover:bg-accent-500 text-background-50 text-[13px] font-medium tracking-wide whitespace-nowrap cursor-pointer transition-colors"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
              견적 문의하기
            </Link>
            <Link
              to="/business"
              className="group inline-flex items-center justify-center gap-1.5 px-1 py-1 text-[12.5px] text-foreground-700 hover:text-accent-700 tracking-wide whitespace-nowrap cursor-pointer transition-colors"
            >
              사업분야 살펴보기
              <span className="w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <i className="ri-arrow-right-line" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-8 md:mt-11">
        <div className="animate-fade-up relative w-full h-[248px] sm:h-[340px] md:h-[430px] lg:h-[500px] overflow-hidden rounded-lg bg-background-200">
          {heroSlides.map((s, i) => (
            <img
              key={`hero-img-${s.label}`}
              src={s.image}
              alt={`이엔에스일렉트릭 ${s.alt}`}
              title={`이엔에스일렉트릭 ${s.label} 설비`}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1400ms] ease-out ${
                i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'
              }`}
              fetchPriority={i === 0 ? 'high' : undefined}
            />
          ))}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-foreground-950/75 via-foreground-950/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 px-4 py-4 md:px-8 md:py-7 flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[9.5px] md:text-[10px] uppercase tracking-[0.22em] text-background-50/80">
                <span className="font-display font-semibold text-accent-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="w-5 h-px bg-background-50/50" />
                Main Product
              </p>
              <p className="mt-2 md:mt-3 text-[15px] md:text-[22px] font-semibold tracking-[-0.02em] text-background-50 break-keep">
                {slide.label}
              </p>
              <p className="mt-1 md:mt-1.5 text-[11px] md:text-[12.5px] text-background-50/80 break-keep">
                {slide.caption}
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 md:gap-6 shrink-0">
              <div className="flex items-center gap-2">
                {heroSlides.map((s, i) => (
                  <button
                    key={`hero-dot-${s.label}`}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`${s.label} 보기`}
                    aria-current={i === index}
                    className="group py-2 cursor-pointer"
                  >
                    <span
                      className={`block h-[3px] rounded-full overflow-hidden transition-all duration-500 ${
                        i === index ? 'w-10 md:w-14 bg-background-50/30' : 'w-5 md:w-6 bg-background-50/35 group-hover:bg-background-50/70'
                      }`}
                    >
                      {i === index && (
                        <span
                          key={`bar-${index}-${restart}`}
                          className="block h-full w-full origin-left bg-accent-400 animate-hero-progress"
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(index - 1)}
                  aria-label="이전 이미지"
                  className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-background-50/40 text-background-50 hover:bg-background-50 hover:text-foreground-950 cursor-pointer transition-colors"
                >
                  <i className="ri-arrow-left-s-line" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index + 1)}
                  aria-label="다음 이미지"
                  className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-background-50/40 text-background-50 hover:bg-background-50 hover:text-foreground-950 cursor-pointer transition-colors"
                >
                  <i className="ri-arrow-right-s-line" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <ul className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-background-300/70">
          {heroProducts.map((p, i) => (
            <li key={p.name} className="border-b border-background-300/70 lg:border-b-0 lg:border-r last:border-r-0">
              <Link
                to={p.href}
                className={`group flex items-center gap-3 px-1 py-4 md:py-5 cursor-pointer transition-colors ${i === 0 ? 'md:pl-0 md:pr-5' : 'md:px-5'}`}
              >
                <span className="font-display text-[9.5px] font-semibold tracking-[0.12em] text-foreground-400 group-hover:text-accent-600 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-col min-w-0 flex-1">
                  <span className="text-[12.5px] md:text-[13px] font-semibold text-foreground-900 tracking-[-0.01em] truncate group-hover:text-accent-700 transition-colors">
                    {p.name}
                  </span>
                  <span className="mt-0.5 text-[10.5px] text-foreground-500 truncate">{p.tag}</span>
                </span>
                <span className="w-4 h-4 shrink-0 flex items-center justify-center text-foreground-300 group-hover:text-accent-600 group-hover:translate-x-0.5 transition-all">
                  <i className="ri-arrow-right-line" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}