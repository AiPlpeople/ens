import { Link } from 'react-router-dom';
import { sites, departments } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

export default function CtaBlock() {
  return (
    <section className="bg-background-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal flex items-center justify-between gap-4 border-b border-foreground-200 pb-3.5">
          <p className="flex items-center gap-3">
            <span className="font-tech text-[13px] tracking-[0.18em] text-accent-600">05</span>
            <span className="w-px h-3 bg-foreground-300" />
            <span className="font-tech text-[11.5px] md:text-[12px] tracking-[0.14em] sm:tracking-[0.26em] whitespace-nowrap uppercase text-foreground-500">
              Contact Us
            </span>
          </p>
          <span className="font-tech text-[10px] sm:text-[11.5px] tracking-[0.06em] sm:tracking-[0.14em] uppercase text-foreground-400 whitespace-nowrap">
            Reply within 1 business day
          </span>
        </div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-[25px] leading-[1.36] md:text-[38px] md:leading-[1.3] font-bold tracking-[-0.03em] text-brand break-keep">
              현장에 맞는 전력설비,
              <br />
              설계 단계부터 함께 검토합니다.
            </h2>
            <p className="mt-4 text-[14.5px] md:text-[15px] leading-[1.95] text-foreground-600 break-keep"><Lines text="제품 선정부터 설계, 제작, 설치까지 고객의 요구사항과 현장 환경에 맞는 전력설비를 제안합니다. 제품 및 기술에 관한 궁금한 사항을 문의해 주세요." /></p>

            <div className="mt-7 md:mt-9 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <Link
                to="/support/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 sm:py-3.5 rounded-md bg-accent-600 hover:bg-accent-500 text-background-50 text-[15px] sm:text-[15px] font-medium tracking-wide whitespace-nowrap cursor-pointer transition-colors"
              >
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
                제품 · 기술 상담
              </Link>
              <Link
                to="/support/downloads"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 sm:py-3.5 rounded-md border border-foreground-300 hover:border-accent-500 hover:text-accent-700 text-[15px] sm:text-[15px] text-foreground-800 whitespace-nowrap cursor-pointer transition-colors"
              >
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-download-2-line" /></span>
                제품 카탈로그
              </Link>
            </div>

            <div className="mt-9 md:mt-12 flex flex-wrap items-center gap-x-6 gap-y-2.5">
              <span className="font-tech text-[11.5px] uppercase tracking-[0.2em] text-foreground-400">
                Departments
              </span>
              {departments.map((d) => (
                <Link
                  key={d.name}
                  to="/support/departments"
                  className="group inline-flex items-center gap-1.5 text-[14px] text-foreground-600 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span className="w-1 h-1 rounded-full bg-foreground-400 group-hover:bg-accent-500 transition-colors" />
                  {d.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-foreground-200 bg-background-50 p-5 md:p-6">
              <p className="font-tech text-[11.5px] uppercase tracking-[0.22em] text-foreground-400">
                Offices
              </p>
              <ul className="mt-4">
                {sites.map((st) => (
                  <li key={st.key} className="flex items-start gap-3.5 border-b border-foreground-200 py-3.5 last:border-b-0">
                    <span className="w-4 h-4 mt-0.5 shrink-0 flex items-center justify-center text-brand text-[15px]">
                      <i className="ri-map-pin-line" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-base md:text-lg font-bold text-foreground-900">
                        {st.name} <span className="ml-1 font-medium text-brand">{st.tel}</span>
                      </p>
                      <p className="mt-1 text-[14.5px] md:text-[15px] text-foreground-700 leading-snug break-keep">
                        {st.address}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                to="/about/location"
                className="group mt-4 flex items-center justify-between gap-3 pt-1 text-[14px] text-foreground-700 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
              >
                오시는 길 · 지도에서 보기
                <span className="w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <i className="ri-arrow-right-line" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}