import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { rndPatents, rndStats } from '@/mocks/home';
import { patentCerts, trademarkCerts } from '@/mocks/pages';
import PropertyCertGallery from '@/pages/rnd/components/PropertyCertGallery';
import Lines from '@/components/feature/Lines';

export default function RndPatents() {
  return (
    <SubPageLayout
      groupLabel="R&D분야"
      pageLabel="산업재산권"
      eyebrow="Intellectual Property"
      title="기술을 권리로 남깁니다"
      desc="연구 개발 결과를 특허·실용신안·프로그램 저작권으로 등록하고, 제품과 소프트웨어에 적용합니다."
      image="https://readdy.ai/api/search-image?query=Technical%20blueprints%20and%20patent%20documents%20spread%20on%20a%20dark%20desk%20with%20a%20metal%20seal%20stamp%20and%20engineering%20pen%2C%20soft%20directional%20light%2C%20professional%20editorial%20still%20life%20photography&width=1600&height=900&seq=ens-rnd-patents-hero&orientation=landscape"
      documentTitle="산업재산권 | R&D분야 | 이엔에스일렉트릭"
      cta={{
        title: '특허 · 인증 자료가 필요하신가요?',
        desc: '등록증 사본과 기술 자료는 담당 부서 확인 후 제공해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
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

          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Registered</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                등록 현황
              </h2>
            </div>
            <Link
              to="/about/certifications"
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-foreground-300 text-[12px] text-foreground-800 hover:border-accent-500 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
            >
              기업 인증현황 함께 보기
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
            </Link>
          </div>

          <div className="reveal overflow-hidden rounded-lg border border-background-200 bg-background-50">
            <div className="hidden sm:grid grid-cols-[100px_120px_1fr] gap-4 px-5 py-3 bg-secondary-100 text-[12px] font-medium text-secondary-900">
              <span>취득 연도</span>
              <span>구분</span>
              <span>명칭</span>
            </div>
            <ul>
              {rndPatents.map((p, i) => (
                <li
                  key={p.name}
                  className={`grid grid-cols-1 sm:grid-cols-[100px_120px_1fr] gap-1 sm:gap-4 px-5 py-4 hover:bg-background-100 transition-colors ${
                    i > 0 ? 'border-t border-background-200' : ''
                  }`}
                >
                  <span className="text-[12px] text-foreground-500">{p.year}</span>
                  <span className="text-[12px] text-foreground-600">{p.type}</span>
                  <span className="text-[13px] font-medium text-foreground-900 leading-snug break-keep">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal mt-4 bg-accent-50 border border-accent-100 rounded-lg px-6 py-6 md:px-8">
            <p className="text-base md:text-lg font-bold text-foreground-950">소프트웨어 저작권</p>
            <p className="mt-2 text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">
              안전진단모니터링시스템(SDMS)과 도어안전관제시스템(DCMS)은 프로그램 저작권을 등록하고
              SW 품질인증 1등급을 획득했습니다. 등록 현황은 인증현황 페이지에서 함께 확인하실 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section id="industrial-property" className="bg-background-100 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Industrial Property</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                산업재산권
              </h2>
              <p className="mt-3 text-[13px] text-foreground-700 leading-relaxed break-keep"><Lines text="특허청에 등록된 상표권과 특허 등록증을 확인하실 수 있습니다. 등록증 이미지를 누르면 원본을 크게 볼 수 있습니다." /></p>
            </div>
            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="text-[12px] px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-900 font-medium">
                상표등록증 {trademarkCerts.length}건
              </span>
              <span className="text-[12px] px-2.5 py-1 rounded-full bg-background-200 text-foreground-800 font-medium">
                특허증 {patentCerts.length}건
              </span>
            </div>
          </div>

          <div className="reveal">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 flex items-center justify-center rounded-md bg-accent-100 text-accent-700">
                <i className="ri-trademark-line text-[15px]" />
              </span>
              <h3 className="font-heading text-lg md:text-xl font-bold text-foreground-950">상표등록증</h3>
              <span className="text-[12px] text-foreground-600">에코스그리드 · PureWatt</span>
            </div>
            <PropertyCertGallery items={trademarkCerts} />
          </div>

          <div className="reveal mt-12">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 flex items-center justify-center rounded-md bg-secondary-100 text-secondary-900">
                <i className="ri-file-paper-2-line text-[15px]" />
              </span>
              <h3 className="font-heading text-lg md:text-xl font-bold text-foreground-950">특허증</h3>
              <span className="text-[12px] text-foreground-600">전동기 제어반 · 배전반 · 개폐장치</span>
            </div>
            <PropertyCertGallery items={patentCerts} certLabel="특허증" emptyLabel="특허증" />
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}