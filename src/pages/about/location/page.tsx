import SubPageLayout from '@/components/feature/SubPageLayout';
import { offices, directions } from '@/mocks/pages';
import { officeInfo, contactInfo } from '@/mocks/home';

export default function AboutLocation() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="사업장 소개"
      eyebrow="Location"
      title="안산 본사 · 공장과 시험동"
      desc="설계와 연구개발, 생산, 출하 시험을 한 부지에서 수행합니다. 방문 전 연락 주시면 담당자가 안내해 드립니다."
      image="https://readdy.ai/api/search-image?query=Aerial%20view%20of%20a%20clean%20industrial%20complex%20with%20low%20rise%20factory%20buildings%2C%20loading%20docks%20and%20parking%20areas%20in%20daylight%2C%20cool%20neutral%20tones%2C%20professional%20architectural%20photography&width=1600&height=900&seq=ens-location-hero&orientation=landscape"
      documentTitle="사업장 소개 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '공장 방문 · 검수를 계획 중이신가요?',
        desc: '출하 시험 참관과 공장 검수를 원하시면 일정을 협의해 드립니다. 담당자에게 문의해 주세요.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 md:mb-12">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Our Sites</p>
              <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-foreground-950">
                한 부지에서 설계부터 시험까지
              </h2>
            </div>
            <p className="text-[13px] md:text-sm text-foreground-600 max-w-md leading-relaxed break-keep">
              본사·연구소, 생산동, 출하 시험동이 같은 주소에 있어 설계 변경과 품질 확인이 빠르게 이루어집니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {offices.map((o) => (
              <article
                key={o.name}
                className="reveal flex flex-col bg-background-50 border border-background-200 rounded-lg overflow-hidden hover:border-accent-300 transition-colors"
              >
                <div className="w-full h-44 bg-background-100 overflow-hidden">
                  <img
                    src={o.image}
                    alt={`이엔에스일렉트릭 ${o.name}`}
                    title={`이엔에스일렉트릭 ${o.name}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-[15px] font-bold text-foreground-950">{o.name}</h3>
                  <p className="mt-2 text-[12px] text-foreground-600 leading-relaxed break-keep">{o.desc}</p>
                  <dl className="mt-3.5 pt-3.5 border-t border-background-200 space-y-1.5">
                    <div className="flex items-start gap-1.5">
                      <dt className="w-3.5 h-3.5 shrink-0 mt-0.5 flex items-center justify-center text-foreground-400">
                        <i className="ri-map-pin-line" />
                      </dt>
                      <dd className="text-[11px] text-foreground-600 leading-snug break-keep">{o.address}</dd>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <dt className="w-3.5 h-3.5 flex items-center justify-center text-foreground-400">
                        <i className="ri-phone-line" />
                      </dt>
                      <dd className="text-[11px] text-foreground-600">{o.tel}</dd>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <dt className="w-3.5 h-3.5 flex items-center justify-center text-foreground-400">
                        <i className="ri-layout-grid-line" />
                      </dt>
                      <dd className="text-[11px] text-foreground-600 break-keep">{o.area}</dd>
                    </div>
                  </dl>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {o.roles.map((r) => (
                      <span
                        key={r}
                        className="px-2 py-0.5 rounded bg-secondary-100 text-secondary-900 text-[10px] whitespace-nowrap"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <div className="reveal lg:col-span-7">
              <p className="font-label text-accent-600 text-sm mb-3">Direction</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-foreground-950 mb-5">
                오시는 길
              </h2>
              <div className="rounded-lg overflow-hidden border border-background-200 bg-background-50 h-72 md:h-80">
                <iframe
                  title="이엔에스일렉트릭 위치 안내"
                  src="https://maps.google.com/maps?q=경기 안산시 단원구 범지기로 13&z=16&output=embed"
                  className="w-full h-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {directions.map((d) => (
                  <div key={d.title} className="bg-background-50 border border-background-200 rounded-lg px-4 py-4">
                    <span className="w-8 h-8 flex items-center justify-center rounded-md bg-accent-100 text-accent-700 text-base">
                      <i className={d.icon} />
                    </span>
                    <p className="mt-2.5 text-[12px] font-medium text-foreground-900">{d.title}</p>
                    <p className="mt-1 text-[11px] text-foreground-600 leading-relaxed break-keep">{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal lg:col-span-5">
              <div className="bg-background-50 border border-background-200 rounded-lg p-6 md:p-7 h-full">
                <h3 className="font-heading text-base font-bold text-foreground-950">사업장 정보</h3>
                <dl className="mt-4 space-y-3">
                  <div>
                    <dt className="text-[11px] text-foreground-500">상호</dt>
                    <dd className="text-[13px] text-foreground-900">{officeInfo.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-foreground-500">대표이사</dt>
                    <dd className="text-[13px] text-foreground-900">{officeInfo.ceo}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-foreground-500">주소</dt>
                    <dd className="text-[13px] text-foreground-900 leading-snug break-keep">{officeInfo.address}</dd>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <dt className="text-[11px] text-foreground-500">대표전화</dt>
                      <dd className="text-[13px] text-foreground-900">{officeInfo.tel}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-foreground-500">팩스</dt>
                      <dd className="text-[13px] text-foreground-900">{officeInfo.fax}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 pt-5 border-t border-background-200 space-y-2.5">
                  {contactInfo.map((c) => (
                    <div key={c.label} className="flex items-start gap-2.5">
                      <span className="w-7 h-7 shrink-0 flex items-center justify-center rounded-md bg-secondary-100 text-primary-700">
                        <i className={c.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] text-foreground-500">{c.label}</p>
                        <p className="text-[12px] text-foreground-800 leading-snug break-keep">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[11px] text-foreground-500 leading-relaxed break-keep">
                  방문 시 사전에 담당자와 일정을 확인해 주세요. 출하 시험 참관은 시험 일정에 맞춰 진행됩니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}