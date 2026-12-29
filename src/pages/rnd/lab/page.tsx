import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { labEquipments } from '@/mocks/pages';
import { rndStats } from '@/mocks/home';
import { localPhoto } from '@/utils/photos';

export default function RndLab() {
  return (
    <SubPageLayout
      groupLabel="R&D분야"
      pageLabel="연구소 개요"
      eyebrow="Research Institute"
      title="2013년 설립한 기업부설연구소"
      desc="절연·차단 기술과 센서 기반 상태 진단, 전력변환 제어를 연구합니다. 연구 결과는 제품 사양과 인증으로 이어집니다."
      image="https://readdy.ai/api/search-image?query=Electrical%20engineering%20laboratory%20with%20engineers%20in%20white%20coats%20testing%20a%20control%20panel%2C%20oscilloscopes%20and%20test%20benches%20in%20the%20background%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20technology%20photography&width=1600&height=900&seq=ens-rnd-lab-hero&orientation=landscape"
      documentTitle="연구소 개요 | R&D분야 | 이엔에스일렉트릭"
      cta={{
        title: '공동 개발 · 기술 검토를 원하시나요?',
        desc: '현장 요구 사양을 알려주시면 연구소 담당자가 기술 검토 후 개발 가능 여부를 안내해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="reveal lg:col-span-6">
              <p className="font-label text-accent-600 text-sm mb-3">About the Lab</p>
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-brand break-keep">
                현장 문제를 제품으로 해결합니다
              </h2>
              <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep">
                연구소는 2013년 기업부설연구소로 인가받았습니다. 시공 현장에서 확인된 문제를 연구 과제로 만들고,
                결과를 수배전반·개폐장치·인버터의 사양에 반영합니다. 연구 인력은 설계·품질 부서와 같은 부지에서
                근무하기 때문에 개발 결과를 곧바로 시제품으로 확인할 수 있습니다.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Dry Air 절연', '부분방전 진단', '전력변환 제어', '모니터링 SW'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full bg-secondary-100 text-secondary-900 text-[11px] whitespace-nowrap">
                    {t}
                  </span>
                ))}
              </div>
              <Link
                to="/rnd/history"
                className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-foreground-900 hover:bg-foreground-800 text-background-50 text-sm whitespace-nowrap cursor-pointer transition-colors"
              >
                연구소 이력 보기
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
              </Link>
            </div>
            <div className="reveal lg:col-span-6 grid grid-cols-2 gap-3">
              {rndStats.map((s) => (
                <div key={s.label} className="bg-background-100 border border-background-200 rounded-lg px-5 py-5">
                  <p className="font-heading text-2xl md:text-[28px] leading-none font-bold text-primary-900">
                    {s.value}
                    <span className="ml-1 text-xs md:text-sm text-accent-600 font-bold">{s.unit}</span>
                  </p>
                  <p className="mt-2.5 text-base md:text-lg font-bold text-foreground-900 leading-snug break-keep">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <figure className="reveal mt-10 md:mt-14 overflow-hidden rounded-lg border border-background-200 bg-background-100">
            <img
              src={localPhoto('elecs-exhibition-booth.webp')}
              alt="ELECS 전시회에 참가한 이엔에스 전시 부스"
              title="ELECS 전시회에 참가한 이엔에스 전시 부스"
              loading="lazy"
              className="w-full h-auto"
            />
            <figcaption className="px-4 py-3 text-center text-[13px] text-foreground-700 break-keep">ELECS(Electric Energy Show) 전시 부스</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Facility</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                연구 · 시험 설비
              </h2>
            </div>
            <p className="text-[13px] text-foreground-600 max-w-md leading-relaxed break-keep">
              사내 시험 설비로 절연·내전압·온도상승 시험을 상시 수행합니다. 외부 공인 시험은 KERI 등 기관과 함께 진행합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {labEquipments.map((e) => (
              <article key={e.name} className="reveal bg-background-50 border border-background-200 rounded-lg p-5">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-accent-50 border border-accent-100 text-accent-600 text-lg">
                  <i className={e.icon} />
                </span>
                <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950 leading-snug break-keep">
                  {e.name}
                </h3>
                <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">{e.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}