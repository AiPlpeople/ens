import { useState } from 'react';
import { Link } from 'react-router-dom';
import { downloads, downloadCategories, downloadPrinciples } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

export default function Downloads() {
  const [active, setActive] = useState('전체');
  const list = active === '전체' ? downloads : downloads.filter((d) => d.category === active);

  return (
    <section id="downloads" className="bg-background-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 md:mb-12">
          <div>
            <p className="font-label text-accent-600 text-sm mb-3">Download Center</p>
            <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
              자료실 · 다운로드 센터
            </h2>
            <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep"><Lines text="회사소개서, 제품 카탈로그, 기본 사양, 인증·시험성적서, CAD 도면까지 한곳에 모았습니다. 자료마다 공개 범위를 미리 표시해 두었습니다." /></p>
          </div>
          <Link to="/support/contact" className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors">
            <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
            자료 요청하기
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="reveal lg:col-span-4 flex flex-col gap-3">
            <div className="bg-background-50 border border-background-200 rounded-lg p-5">
              <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">자료 구성 원칙</h3>
              <ul className="mt-3.5 space-y-2.5">
                {downloadPrinciples.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[12px] text-foreground-600 leading-relaxed">
                    <span className="w-4 h-4 shrink-0 flex items-center justify-center text-accent-600"><i className="ri-check-line" /></span>
                    <span className="break-keep">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-accent-50 border border-accent-100 rounded-lg p-5">
              <p className="text-base md:text-lg font-bold text-foreground-950">바로 필요한 자료가 있으신가요?</p>
              <p className="mt-1.5 text-[12px] text-foreground-700 leading-relaxed break-keep">
                문의 폼에서 부서를 &lsquo;영업 · 견적 문의&rsquo;로 선택하고 필요한 자료명을 적어 주시면
                담당자가 확인 후 이메일로 보내드립니다.
              </p>
              <Link to="/support/contact" className="mt-3.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-accent-700 hover:text-accent-600 whitespace-nowrap cursor-pointer">
                자료 요청 접수
                <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
              </Link>
            </div>
          </div>

          <div className="reveal lg:col-span-8 min-w-0">
            <div className="flex flex-wrap gap-1.5 mb-4">
              {downloadCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActive(c)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] whitespace-nowrap cursor-pointer transition-colors ${
                    active === c
                      ? 'bg-accent-500 text-background-50'
                      : 'bg-background-50 border border-background-200 text-foreground-700 hover:border-accent-300 hover:text-accent-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="bg-background-50 border border-background-200 rounded-lg overflow-hidden">
              <div className="hidden sm:grid grid-cols-[1fr_90px_1fr_76px] gap-3 px-5 py-3 bg-secondary-100 text-[12px] font-medium text-secondary-900">
                <span>자료명</span>
                <span>형식</span>
                <span>공개 방식</span>
                <span className="text-right">요청</span>
              </div>
              <ul>
                {list.map((d) => (
                  <li
                    key={d.name}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_90px_1fr_76px] gap-1 sm:gap-3 items-start sm:items-center px-5 py-4 border-t border-background-200 first:border-t-0 hover:bg-background-100 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-foreground-900 leading-snug break-keep">{d.name}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] text-secondary-900 whitespace-nowrap">
                          <span className="w-3 h-3 flex items-center justify-center"><i className="ri-user-star-line" /></span>
                          {d.owner}
                        </span>
                        <span className="sm:hidden text-[10px] text-foreground-500">{d.format}</span>
                      </div>
                    </div>
                    <span className="hidden sm:block text-[12px] text-foreground-600 whitespace-nowrap">{d.format}</span>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-4 h-4 shrink-0 flex items-center justify-center ${d.isPublic ? 'text-accent-600' : 'text-foreground-400'}`}>
                        <i className={d.isPublic ? 'ri-lock-unlock-line' : 'ri-lock-line'} />
                      </span>
                      <span className={`text-[12px] leading-snug break-keep ${d.isPublic ? 'text-foreground-700' : 'text-foreground-500'}`}>{d.access}</span>
                    </div>
                    <Link
                      to="/support/contact"
                      className="mt-1 sm:mt-0 sm:justify-self-end inline-flex items-center gap-1 text-[11px] font-medium text-accent-700 hover:text-accent-600 whitespace-nowrap cursor-pointer"
                    >
                      요청
                      <span className="w-3 h-3 flex items-center justify-center"><i className="ri-arrow-right-up-line" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 space-y-1.5">
              <p className="text-[11px] text-foreground-500 leading-relaxed break-keep">
                자료마다 담당 부서가 표시되어 있어, 요청 시 담당자가 바로 확인합니다. 파일 다운로드는 요청 접수 후 담당자
                확인을 거쳐 이메일로 발송됩니다.
              </p>
              <p className="text-[11px] text-foreground-500 leading-relaxed break-keep">
                개별 프로젝트 자료와 납품실적 사진은 발주처 확인 후 제공하며, 모든 자료는 (주)이엔에스일렉트릭 명의로 된
                것만 사용합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}