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
    <section id="top" className="relative w-full overflow-hidden bg-background-50 pt-16 md:pt-20 pb-6 md:pb-10">
      <div className="relative w-full h-[calc(100svh-4rem)] md:h-[calc(100svh-5rem)] min-h-[480px] overflow-hidden bg-foreground-950">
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

        <div className="pointer-events-none absolute inset-0 bg-foreground-950/30" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-foreground-950/70 to-transparent" />

        <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col">
          <div className="flex-1 flex flex-col justify-center">
            <p className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] md:text-[14px] uppercase tracking-[0.18em] text-background-50/85">
              <span className="inline-flex items-center gap-2 text-background-50 font-semibold">
                <span className="w-6 h-px bg-background-50/80" />
                POWER DISTRIBUTION &amp; CONTROL
              </span>
              <span className="text-background-50/50">·</span>
              <span>Since 1998</span>
              <span className="text-background-50/50">·</span>
              <span>Ansan, Korea</span>
            </p>

            <h1
              className="animate-fade-up mt-5 md:mt-7 font-heading text-[29px] leading-[1.36] sm:text-[40px] md:text-[52px] lg:text-[62px] md:leading-[1.28] font-bold tracking-[-0.035em] text-background-50 break-keep"
              style={{ animationDelay: '0.08s' }}
            >
              전기가 필요한 곳에,
              <br className="hidden sm:block" />{' '}
              <span className="text-[#8fd0ff]">안전하고 정확하게 전달하는 설비</span>를 만듭니다.
            </h1>
          </div>

          <div className="pb-24 lg:pb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[11px] md:text-[13px] uppercase tracking-[0.22em] text-background-50/80">
                <span className="font-display font-semibold text-accent-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="w-5 h-px bg-background-50/50" />
                Main Product
              </p>
              <p className="mt-2 md:mt-3 text-[17px] md:text-[24px] font-semibold tracking-[-0.02em] text-background-50 break-keep">
                {slide.label}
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
                className={`group flex items-center gap-3 px-1 py-5 md:py-6 cursor-pointer transition-colors ${i === 0 ? 'md:pl-0 md:pr-5' : 'md:px-5'}`}
              >
                <span className="font-display text-[13px] font-semibold tracking-[0.08em] text-foreground-500 group-hover:text-brand transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-col min-w-0 flex-1">
                  <span className="text-[17px] md:text-[18px] font-semibold leading-snug text-foreground-900 tracking-[-0.01em] truncate group-hover:text-brand transition-colors">
                    {p.name}
                  </span>
                  <span className="mt-1 text-[14px] md:text-[15px] text-foreground-600 truncate group-hover:text-brand transition-colors">{p.tag}</span>
                </span>
                <span className="w-5 h-5 shrink-0 flex items-center justify-center text-[18px] text-foreground-400 group-hover:text-brand group-hover:translate-x-1.5 transition-all duration-300">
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