import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { greenFacts, sf6Compare } from '@/mocks/pages';
import { businessCategories } from '@/mocks/home';

const gis = businessCategories.find((c) => c.slug === 'gis');

export default function EsgGreen() {
  return (
    <SubPageLayout
      groupLabel="ESG경영"
      pageLabel="친환경 제품"
      eyebrow="Green Product"
      title="SF6를 Dry Air로 바꾼 25.8kV EGIS"
      desc="온실가스 배출이 큰 SF6 가스를 건조공기로 대체했습니다. 절연 성능은 유지하면서 부피를 크게 줄인 친환경 개폐장치입니다."
      image="https://readdy.ai/api/search-image?query=Modern%20medium%20voltage%20switchgear%20cubicles%20in%20a%20bright%20electrical%20room%20with%20subtle%20green%20accent%20lighting%20and%20clean%20metallic%20surfaces%2C%20eco%20friendly%20industrial%20technology%20concept%2C%20professional%20equipment%20photography&width=1600&height=900&seq=ens-esg-green-hero&orientation=landscape"
      documentTitle="친환경 제품 | ESG경영 | 이엔에스일렉트릭"
      cta={{
        title: '친환경 GIS 사양서가 필요하신가요?',
        desc: '적용 전압과 설치 공간을 알려주시면 반 구성과 함께 사양서를 보내드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="reveal lg:col-span-6">
              <p className="font-label text-accent-600 text-sm mb-3">Why Dry Air</p>
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-foreground-950 break-keep">
                가스를 빼면, 관리할 것도 줄어듭니다
              </h2>
              <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep">
                SF6는 절연 성능이 뛰어나지만 지구온난화지수가 CO2의 23,500배에 이르고, 누설을 관리하기 위한
                감시와 보충 작업이 계속 필요합니다. Dry Air 절연은 이 두 가지 부담을 동시에 줄입니다.
              </p>
              <div className="mt-6 space-y-3">
                {greenFacts.map((f) => (
                  <div key={f.title} className="flex items-start gap-3.5 bg-background-100 border border-background-200 rounded-lg px-4 py-4">
                    <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-md bg-accent-100 text-accent-700 text-lg">
                      <i className={f.icon} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-foreground-900">{f.title}</p>
                      <p className="mt-1 text-[12px] text-foreground-600 leading-relaxed break-keep">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal lg:col-span-6 min-w-0">
              <div className="rounded-lg overflow-hidden border border-background-200 bg-background-100">
                <div className="w-full h-56 md:h-64 overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=Close%20up%20of%20compact%20gas%20insulated%20switchgear%20panels%20with%20pressure%20gauges%20and%20indicator%20lights%20in%20a%20clean%20industrial%20room%2C%20metallic%20silver%20and%20cool%20steel%20tones%2C%20professional%20equipment%20photography&width=900&height=600&seq=ens-esg-green-gis&orientation=landscape"
                    alt="친환경 Dry Air GIS"
                    title="친환경 Dry Air 절연 가스절연개폐장치"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="bg-background-50 p-5">
                  <h3 className="font-heading text-[15px] font-bold text-foreground-950">SF6 방식과 비교</h3>
                  <div className="mt-3 overflow-hidden rounded-md border border-background-200">
                    <div className="grid grid-cols-[1fr_1fr_1fr] bg-secondary-100 text-[11px] font-medium text-secondary-900">
                      <span className="px-3 py-2">항목</span>
                      <span className="px-3 py-2">SF6</span>
                      <span className="px-3 py-2 text-accent-800">Dry Air</span>
                    </div>
                    {sf6Compare.map((r) => (
                      <div
                        key={r.label}
                        className="grid grid-cols-[1fr_1fr_1fr] text-[11px] border-t border-background-200"
                      >
                        <span className="px-3 py-2.5 text-foreground-600 leading-snug break-keep">{r.label}</span>
                        <span className="px-3 py-2.5 text-foreground-500 leading-snug break-keep">{r.sf6}</span>
                        <span className="px-3 py-2.5 text-foreground-900 font-medium leading-snug break-keep">{r.dry}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-accent-50 border border-accent-100 rounded-lg p-5 md:p-6">
                <p className="text-[13px] font-medium text-foreground-950">제품 상세 사양 보기</p>
                <p className="mt-1.5 text-[12px] text-foreground-700 leading-relaxed break-keep">
                  정격전압 25.8kV, 절연방식 Dry Air, 적용 규격과 반 구성을 제품 페이지에서 확인하세요.
                </p>
                <Link
                  to="/business/gis"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-[12px] font-medium whitespace-nowrap cursor-pointer transition-colors"
                >
                  가스절연개폐장치 제품 정보
                  <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {gis && (
        <section className="bg-background-100 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="reveal mb-7">
              <p className="font-label text-accent-600 text-sm mb-3">Specification</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-foreground-950">
                적용 사양과 용도
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="reveal lg:col-span-7 bg-background-50 border border-background-200 rounded-lg overflow-hidden">
                <ul>
                  {gis.specs.map((s, i) => (
                    <li
                      key={s.label}
                      className={`grid grid-cols-[130px_1fr] gap-3 px-5 py-3.5 ${i > 0 ? 'border-t border-background-200' : ''}`}
                    >
                      <span className="text-[12px] text-foreground-500">{s.label}</span>
                      <span className="text-[13px] font-medium text-foreground-900 break-keep">{s.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal lg:col-span-5 flex flex-col gap-4">
                <div className="bg-background-50 border border-background-200 rounded-lg p-5">
                  <h3 className="font-heading text-[14px] font-bold text-foreground-950">적용 분야</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {gis.applications.map((a) => (
                      <span key={a} className="px-2.5 py-1 rounded-md bg-secondary-100 text-secondary-900 text-[11px] whitespace-nowrap">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-background-50 border border-background-200 rounded-lg p-5">
                  <h3 className="font-heading text-[14px] font-bold text-foreground-950">관련 인증</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {gis.certifications.map((a) => (
                      <span key={a} className="px-2.5 py-1 rounded-md bg-accent-100 text-accent-900 text-[11px] whitespace-nowrap">
                        {a}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/about/certifications"
                    className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-accent-700 hover:text-accent-600 whitespace-nowrap cursor-pointer"
                  >
                    인증현황 전체 보기
                    <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </SubPageLayout>
  );
}