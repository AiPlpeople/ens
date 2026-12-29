import SubPageLayout from '@/components/feature/SubPageLayout';
import Esg from '@/pages/home/components/Esg';
import { esgGoals } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

const principles = [
  '환경 영향이 큰 자재와 공정을 먼저 바꿉니다.',
  '안전과 품질 지표를 같은 비중으로 관리합니다.',
  '인증과 시험 결과로 성과를 확인받습니다.',
  '협력사에도 같은 기준을 안내하고 함께 개선합니다.',
];

export default function EsgPolicy() {
  return (
    <SubPageLayout
      groupLabel="ESG경영"
      pageLabel="ESG 방침"
      eyebrow="ESG Policy"
      title="세 가지 기준으로 관리합니다"
      desc="환경(E), 사회(S), 지배구조(G)를 따로 보지 않고 같은 수준으로 관리합니다. 방침과 운영 기준을 공개합니다."
      image="https://readdy.ai/api/search-image?query=Green%20field%20with%20a%20modern%20electrical%20substation%20building%20and%20young%20trees%20in%20soft%20morning%20light%2C%20calm%20sustainable%20industrial%20landscape%2C%20professional%20editorial%20photography&width=1600&height=900&seq=ens-esg-policy-hero&orientation=landscape"
      documentTitle="ESG 방침 | ESG경영 | 이엔에스일렉트릭"
      cta={{
        title: 'ESG 관련 자료가 필요하신가요?',
        desc: '친환경 제품 자료와 인증서, 환경·안전 성과 요약본을 담당자가 확인 후 제공해 드립니다.',
      }}
    >
      <Esg />

      <section className="bg-background-50 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-8 md:mb-10">
            <p className="font-label text-accent-600 text-sm mb-3">Our Direction</p>
            <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand">
              E · S · G 운영 기준
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {esgGoals.map((g) => (
              <article key={g.title} className="reveal bg-background-100 border border-background-200 rounded-lg p-6">
                <span className="w-11 h-11 rounded-md bg-accent-50 border border-accent-100 text-accent-600 flex items-center justify-center text-xl">
                  <i className={g.icon} />
                </span>
                <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950">{g.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-foreground-600 break-keep">{g.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="reveal lg:col-span-5">
              <p className="font-label text-accent-600 text-sm mb-3">Principles</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                지키기로 한 네 가지
              </h2>
              <p className="mt-4 text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep"><Lines text="ESG를 보고서로만 남기지 않기 위해, 제품 개발과 생산, 협력사 관리 단계에서 확인할 수 있는 항목으로 정리했습니다." /></p>
            </div>
            <div className="reveal lg:col-span-7 bg-background-50 border border-background-200 rounded-lg p-6 md:p-7">
              <ul className="space-y-4">
                {principles.map((t, i) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="font-heading text-[12px] font-bold text-accent-600 pt-0.5">
                      0{i + 1}
                    </span>
                    <span className="text-[13px] text-foreground-800 leading-relaxed break-keep">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 pt-5 border-t border-background-200 text-[11px] text-foreground-500 leading-relaxed break-keep">
                ESG 운영 기준은 ISO 9001 · 14001 · 45001 경영시스템 문서와 함께 관리하며, 매년 내부 점검으로 이행 상태를 확인합니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}