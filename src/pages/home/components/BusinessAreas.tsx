import { useState } from 'react';
import { Link } from 'react-router-dom';
import { businessCategories } from '@/mocks/home';
import SectionHead from './SectionHead';

export default function BusinessAreas() {
  const [active, setActive] = useState(0);
  const current = businessCategories[active];

  return (
    <section className="bg-background-100 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHead
          index="02"
          eyebrow="PRODUCTS & SOLUTIONS"
          title="산업을 움직이는 전력설비"
          desc={['공장, 철도, 데이터센터, 공공시설부터 신재생에너지까지 다양한 산업 현장에', '전기를 안정적으로 공급하고 정확하게 제어하는 설비를 만듭니다.']}
          link={{ label: '전체 사업분야', to: '/business' }}
        />

        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <ul className="lg:col-span-8 border-t border-background-300/90">
            {businessCategories.map((c, i) => {
              const isActive = active === i;
              return (
                <li key={c.slug} className="border-b border-background-300/90">
                  <Link
                    to={`/business/${c.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-center gap-4 md:gap-5 py-3 md:py-3.5 cursor-pointer"
                  >
                    <span
                      className={`font-display text-[12px] md:text-[13.5px] font-semibold tracking-[0.1em] shrink-0 transition-colors ${
                        isActive ? 'text-accent-600' : 'text-foreground-300'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span
                          className={`font-heading text-[15px] md:text-[18px] font-semibold tracking-[-0.025em] transition-colors ${
                            isActive ? 'text-primary-800' : 'text-foreground-900'
                          }`}
                        >
                          {c.name}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-secondary-100 px-2 py-0.5 text-[11px] md:text-[11.5px] font-medium text-secondary-900 whitespace-nowrap">
                          {c.tag}
                        </span>
                      </span>
                      <span className="mt-1 block text-[13px] md:text-[14px] leading-[1.65] text-foreground-500 break-keep line-clamp-2 lg:line-clamp-1">
                        {c.headline}
                      </span>
                    </span>

                    <span
                      className={`w-7 h-7 md:w-8 md:h-8 shrink-0 rounded-full flex items-center justify-center text-[15px] transition-colors ${
                        isActive
                          ? 'bg-primary-600 text-background-50'
                          : 'border border-background-300 text-foreground-400'
                      }`}
                    >
                      <i className="ri-arrow-right-up-line" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <Link
              to={`/business/${current.slug}`}
              aria-label={`${current.name} 상세 페이지 보기`}
              className="group relative block w-full aspect-[4/5] overflow-hidden rounded-lg bg-background-200"
            >
              {businessCategories.map((c, i) => (
                <img
                  key={c.slug}
                  src={c.image}
                  alt={`이엔에스일렉트릭 ${c.name} 설비`}
                  title={`이엔에스일렉트릭 ${c.name} - 사업분야`}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.02] ${
                    active === i ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-950/85 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-tech text-[11.5px] uppercase tracking-[0.2em] text-accent-300">
                  {String(active + 1).padStart(2, '0')} · {current.tag}
                </p>
                <p className="mt-1.5 font-heading text-[17px] font-semibold text-background-50 break-keep">
                  {current.name}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.8] text-background-50/75 break-keep line-clamp-3">
                  {current.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] text-background-50 group-hover:text-accent-300 whitespace-nowrap transition-colors">
                  자세히 보기
                  <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
                </span>
              </div>
            </Link>
          </div>
        </div>

        <Link
          to="/business"
          className="group mt-7 inline-flex items-center gap-2 rounded-md bg-primary-600 hover:bg-primary-700 px-5 py-3 text-[14px] font-medium text-background-50 whitespace-nowrap cursor-pointer transition-colors lg:hidden"
        >
          전체 사업분야 보기
          <span className="w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
            <i className="ri-arrow-right-line" />
          </span>
        </Link>
      </div>
    </section>
  );
}