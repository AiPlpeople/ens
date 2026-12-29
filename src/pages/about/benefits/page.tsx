import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { benefits } from '@/mocks/pages';

const hiringSteps = [
  { no: '01', title: '서류 접수', desc: '직무 기술서 중심으로 경력과 수행 프로젝트를 확인합니다.' },
  { no: '02', title: '실무 면담', desc: '담당 업무와 현장 이해도를 확인하는 기술 면담을 진행합니다.' },
  { no: '03', title: '최종 면담', desc: '근무 조건과 성장 계획을 함께 이야기합니다.' },
  { no: '04', title: '입사 · 온보딩', desc: '안전 교육과 제품 교육을 마친 뒤 현장에 배치합니다.' },
];

export default function AboutBenefits() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="복리후생"
      eyebrow="Benefits"
      title="오래 일할 수 있는 회사를 만듭니다"
      desc="가족친화기업 인증을 기준으로 근무 제도와 안전, 성장 지원을 운영합니다. 구성원이 오래 일할 수 있어야 제품의 품질도 오래갑니다."
      image="https://readdy.ai/api/search-image?query=Bright%20modern%20office%20space%20with%20employees%20in%20casual%20business%20attire%20collaborating%20around%20a%20large%20table%20with%20laptops%20and%20drawings%2C%20warm%20daylight%20through%20wide%20windows%2C%20professional%20workplace%20photography&width=1600&height=900&seq=ens-benefits-hero&orientation=landscape"
      documentTitle="복리후생 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '채용 · 복리후생 문의가 있으신가요?',
        desc: '채용 절차와 근무 조건은 경영지원 부서에서 안내합니다. 문의 폼으로 접수해 주세요.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 md:mb-12">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Welfare</p>
              <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand">
                제도와 환경
              </h2>
            </div>
            <p className="text-[13px] md:text-sm text-foreground-600 max-w-md leading-relaxed break-keep">
              제조 현장과 사무직의 근무 형태가 다르기 때문에, 제도는 직군별로 적용 기준을 나눠 운영합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((b) => (
              <article
                key={b.title}
                className="reveal flex flex-col bg-background-50 border border-background-200 rounded-lg p-5 hover:border-accent-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 flex items-center justify-center rounded-md bg-accent-100 text-accent-700 text-lg">
                    <i className={b.icon} />
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-100 text-secondary-900 text-[10px] whitespace-nowrap">
                    {b.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950 leading-snug break-keep">
                  {b.title}
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-foreground-600 break-keep">{b.desc}</p>
              </article>
            ))}
          </div>

          <div className="reveal mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-accent-50 border border-accent-100 rounded-lg p-6 md:p-8">
              <p className="font-label text-accent-700 text-xs tracking-[0.16em] mb-3">FAMILY FRIENDLY</p>
              <h3 className="font-heading text-lg md:text-xl font-bold text-foreground-950 leading-snug break-keep">
                가족친화기업 인증 (2026 ~ 2029)
              </h3>
              <p className="mt-3 text-[13px] text-foreground-700 leading-relaxed break-keep">
                출산·육아 휴가, 자녀 돌봄 지원, 유연 근무 운영 실적을 인정받아 가족친화기업 인증을 받았습니다.
                인증 기간 동안 제도를 유지하고 매년 운영 실적을 점검합니다.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['출산 · 육아 휴가', '자녀 돌봄 지원', '유연 근무', '가족 초청 행사'].map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-background-50 border border-accent-200 text-accent-800 text-[11px] whitespace-nowrap"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 bg-background-100 border border-background-200 rounded-lg p-6 md:p-7 flex flex-col">
              <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">안전 · 건강 기준</h3>
              <ul className="mt-4 space-y-3">
                {[
                  'ISO 45001 기준 위험성 평가 상시 운영',
                  '작업 전 안전 점검 · 안전용품 전원 지급',
                  '연 1회 종합건강검진 지원',
                  '야간 · 휴일 작업 시 대체 휴무 보장',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[12px] text-foreground-700 leading-relaxed">
                    <span className="w-4 h-4 shrink-0 flex items-center justify-center text-accent-600">
                      <i className="ri-check-line" />
                    </span>
                    <span className="break-keep">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Recruiting</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                채용 절차
              </h2>
            </div>
            <Link
              to="/support/contact"
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
              채용 문의
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hiringSteps.map((s) => (
              <div key={s.no} className="reveal bg-background-50 border border-background-200 rounded-lg px-5 py-5">
                <p className="font-heading text-[13px] font-bold text-accent-600">{s.no}</p>
                <p className="mt-2 text-base md:text-lg font-bold text-foreground-900">{s.title}</p>
                <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}