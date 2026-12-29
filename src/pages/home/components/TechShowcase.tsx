import { useState } from 'react';
import { Link } from 'react-router-dom';
import { showcasePanels } from '@/mocks/showcase';
import SectionHead from './SectionHead';

export default function TechShowcase() {
  const [active, setActive] = useState(0);
  const current = showcasePanels[active];

  return (
    <section className="bg-background-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHead
          index="03"
          eyebrow="CORE TECHNOLOGY"
          title={
            '전기를 안전하고 정확하게 전달하기 위한 기술'
          }
          desc={['친환경 절연 기술부터 실시간 안전진단, 철도 전력 제어, 전력설비 구축까지', '산업 현장의 안전성과 운영 효율을 높이는 기술을 제공합니다.']}
          link={{ label: '기술 자료', to: '/support/downloads' }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="reveal lg:col-span-5 order-2 lg:order-1">
            <ul className="border-t border-foreground-200">
              {showcasePanels.map((p, i) => {
                const isActive = active === i;
                return (
                  <li key={p.no} className="border-b border-foreground-200">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-pressed={isActive}
                      className="group w-full text-left cursor-pointer py-4 md:py-5 flex items-start gap-4"
                    >
                      <span
                        className={`font-display text-[12px] font-semibold leading-6 tracking-[0.12em] shrink-0 transition-colors ${
                          isActive ? 'text-accent-600' : 'text-foreground-300'
                        }`}
                      >
                        {p.no}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-3">
                          <span
                            className={`font-heading text-base md:text-lg font-semibold tracking-[-0.015em] transition-colors ${
                              isActive ? 'text-foreground-950' : 'text-foreground-600 group-hover:text-foreground-900'
                            }`}
                          >
                            {p.title}
                          </span>
                          <span
                            className={`w-4 h-4 shrink-0 flex items-center justify-center transition-all ${
                              isActive ? 'text-accent-600 translate-x-0' : 'text-foreground-300 group-hover:translate-x-0.5'
                            }`}
                          >
                            <i className={isActive ? 'ri-arrow-right-up-line' : 'ri-arrow-right-line'} />
                          </span>
                        </span>
                        <span className="mt-1 block font-tech text-[11px] uppercase tracking-[0.2em] text-foreground-400">
                          {p.eyebrow}
                        </span>
                        <span
                          className={`block overflow-hidden transition-all duration-500 ${
                            isActive ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0'
                          }`}
                        >
                          <span className="block text-[14px] md:text-[14.5px] leading-[1.85] text-foreground-500 break-keep">
                            {p.desc}
                          </span>
                          <span className="mt-1.5 block text-[13px] md:text-[13.5px] leading-[1.7] text-foreground-600 break-keep">
                            <span className="font-semibold text-foreground-700">핵심 가치:</span> {p.coreValue}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <Link
              to={current.href}
              className="group mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-md border border-foreground-300 hover:border-accent-500 hover:text-accent-700 text-[14px] text-foreground-800 whitespace-nowrap cursor-pointer transition-colors"
            >
              {current.title} 자세히 보기
              <span className="w-3.5 h-3.5 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <i className="ri-arrow-right-line" />
              </span>
            </Link>
          </div>

          <div className="reveal lg:col-span-7 order-1 lg:order-2">
            <div className="relative w-full h-[232px] sm:h-[320px] md:h-[460px] overflow-hidden rounded-lg bg-background-200">
              {showcasePanels.map((p, i) => (
                <img
                  key={p.no}
                  src={p.image}
                  alt={`이엔에스일렉트릭 ${p.title}`}
                  title={`이엔에스일렉트릭 ${p.title} - 전력 설비 기술`}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ease-out ${
                    active === i ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                <div className="rounded-md bg-background-50/95 backdrop-blur-sm px-4 py-3 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11.5px] uppercase tracking-[0.2em] text-accent-700">
                      {current.no} · {current.eyebrow}
                    </p>
                    <h3 className="mt-1 font-heading text-[17px] md:text-[22px] font-bold text-foreground-950 break-keep">
                      {current.title}
                    </h3>
                  </div>
                  <span className="font-display text-[12px] font-semibold tracking-[0.1em] text-foreground-500 shrink-0 hidden sm:block">
                    {String(active + 1).padStart(2, '0')} / {String(showcasePanels.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}