import { Link } from 'react-router-dom';
import { aboutParagraphs, numbers } from '@/mocks/home';
import SectionHead from './SectionHead';

const introLinks = [
  { label: '대표이사 인사말', to: '/about/greeting' },
  { label: '기업 성장 연혁', to: '/about/history' },
  { label: '본사·생산공장 오시는 길', to: '/about/location' },
];

export default function Intro() {
  return (
    <section className="bg-background-50 pt-14 md:pt-20 pb-14 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHead
          index="01"
          eyebrow="ABOUT E&S ELECTRIC"
          title={
            <>
              1998년부터 산업의 전력을 책임지는
              <br className="hidden md:block" /> 전력설비 제조기업
            </>
          }
          desc="설계·제조·시공부터 안전관리까지, 현장에 전기가 안정적으로 전달되도록 책임집니다."
          link={{ label: '회사소개', to: '/about' }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12">
          <div className="reveal lg:col-span-5">
            <div className="relative w-full h-[280px] md:h-[420px] overflow-hidden rounded-lg bg-background-200">
              <img
                src={`${import.meta.env.BASE_URL}images/switchgear-factory.webp`}
                alt="이엔에스일렉트릭 수배전반 생산 현장"
                title="이엔에스일렉트릭 생산 현장"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute left-3 right-3 bottom-3 rounded-md bg-background-50/95 backdrop-blur-sm px-4 py-2.5 flex items-center justify-between gap-3">
                <span className="text-[9.5px] uppercase tracking-[0.18em] text-foreground-600">
                  Ansan Plant · Assembly
                </span>
                <span className="text-[9.5px] tracking-[0.12em] text-accent-700">KR-ANSAN</span>
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-7 flex flex-col">
            <div className="space-y-4 md:space-y-5">
              {aboutParagraphs.map((p) => (
                <p key={p} className="text-[13px] md:text-[13.5px] leading-[2] text-foreground-700 break-keep">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {introLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="group inline-flex items-center gap-1.5 text-[11.5px] md:text-[12px] text-foreground-600 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span className="w-3.5 h-px bg-accent-500 group-hover:w-5 transition-all" />
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 md:mt-auto md:pt-10 grid grid-cols-2 gap-x-6 gap-y-7">
              {numbers.map((n) => {
                const body = (
                  <>
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-display text-[34px] md:text-[44px] leading-none font-semibold tracking-[-0.02em] text-foreground-950">
                        {n.value}
                      </span>
                      <span className="font-heading text-[10.5px] md:text-[11px] text-accent-600">{n.unit}</span>
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-[12px] md:text-[12.5px] font-medium text-foreground-900 group-hover:text-accent-700 transition-colors">
                      {n.label}
                      {n.href && (
                        <span className="w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                          <i className="ri-arrow-right-line" />
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-[10.5px] md:text-[11px] leading-[1.7] text-foreground-500 break-keep">
                      {n.desc}
                    </p>
                  </>
                );
                return n.href ? (
                  <Link
                    key={n.label}
                    to={n.href}
                    aria-label={`${n.label} 바로가기`}
                    className="group block border-t-2 border-foreground-200 hover:border-accent-500 pt-3.5 cursor-pointer transition-colors"
                  >
                    {body}
                  </Link>
                ) : (
                  <div key={n.label} className="border-t-2 border-foreground-200 pt-3.5">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}