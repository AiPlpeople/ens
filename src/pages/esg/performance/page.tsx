import SubPageLayout from '@/components/feature/SubPageLayout';
import { envPerformances, safetyPerformances } from '@/mocks/pages';
import { esgPerformance } from '@/mocks/home';

export default function EsgPerformance() {
  return (
    <SubPageLayout
      groupLabel="ESG경영"
      pageLabel="환경 · 안전 성과"
      eyebrow="Performance"
      title="숫자로 확인하는 성과"
      desc="제품 개발 단계에서 배출과 위험을 줄이고, 인증으로 결과를 확인받습니다. 환경과 안전 성과를 함께 공개합니다."
      image="https://readdy.ai/api/search-image?query=Industrial%20control%20room%20with%20large%20monitoring%20screens%20showing%20energy%20consumption%20and%20safety%20charts%2C%20cool%20navy%20interior%20with%20soft%20green%20and%20amber%20data%20lights%2C%20professional%20technology%20photography&width=1600&height=900&seq=ens-esg-performance-hero&orientation=landscape"
      documentTitle="환경 · 안전 성과 | ESG경영 | 이엔에스일렉트릭"
      cta={{
        title: '환경 성과 자료가 필요하신가요?',
        desc: '친환경 제품의 절연 방식과 배출 저감 효과를 정리한 자료를 담당자가 보내드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-8">
            <p className="font-label text-accent-600 text-sm mb-3">Key Figures</p>
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-foreground-950">
              핵심 지표
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {esgPerformance.map((p) => (
              <div key={p.label} className="reveal bg-background-100 border border-background-200 rounded-lg px-5 py-6">
                <p className="font-heading text-2xl md:text-[30px] leading-none font-bold text-primary-900">{p.value}</p>
                <p className="mt-3 text-[12px] md:text-[13px] font-medium text-foreground-900 leading-snug break-keep">
                  {p.label}
                </p>
                <p className="mt-1 text-[11px] text-foreground-500 leading-snug break-keep">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
            <div className="reveal bg-background-50 border border-background-200 rounded-lg p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-accent-100 text-accent-700 text-lg">
                  <i className="ri-leaf-line" />
                </span>
                <h2 className="font-heading text-lg md:text-xl font-bold text-foreground-950">환경</h2>
              </div>
              <ul className="mt-5 space-y-4">
                {envPerformances.map((p) => (
                  <li key={p.title} className="pb-4 border-b border-background-200 last:pb-0 last:border-0">
                    <p className="text-[13px] font-medium text-foreground-900">{p.title}</p>
                    <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">{p.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal bg-background-50 border border-background-200 rounded-lg p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-secondary-100 text-primary-800 text-lg">
                  <i className="ri-shield-check-line" />
                </span>
                <h2 className="font-heading text-lg md:text-xl font-bold text-foreground-950">안전</h2>
              </div>
              <ul className="mt-5 space-y-4">
                {safetyPerformances.map((p) => (
                  <li key={p.title} className="pb-4 border-b border-background-200 last:pb-0 last:border-0">
                    <p className="text-[13px] font-medium text-foreground-900">{p.title}</p>
                    <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">{p.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal mt-4 bg-background-50 border border-background-200 rounded-lg px-6 py-6 md:px-8 md:py-7 flex flex-col md:flex-row md:items-center gap-5">
            <h3 className="font-heading text-base font-bold text-foreground-950 whitespace-nowrap">검증 방식</h3>
            <p className="text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">
              성과는 인증서와 시험성적서, 내부 점검 기록을 기준으로 정리합니다. ISO 14001 · 45001 심사 결과와
              연 1회 내부 점검 결과를 함께 확인합니다.
            </p>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}