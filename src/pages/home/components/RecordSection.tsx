import { records, clients, caseStudies } from '@/mocks/home';

export default function RecordSection() {
  return (
    <section id="record" className="px-4 md:px-6 py-16 md:py-24 bg-background-50">
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-10 md:mb-14 max-w-2xl">
          <p className="font-label text-accent-600 text-sm mb-3">Reference</p>
          <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
            납품 사례
          </h2>
          <p className="mt-4 text-sm text-foreground-600 leading-relaxed break-keep">
            고객이 저희를 믿는 근거는 실적입니다. 대표 사례와 연도·발주처 유형·적용 제품을 함께 공개합니다.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-5">
          {caseStudies.map((c) => (
            <article key={c.title} className="group bg-background-50 border border-background-200 rounded-lg overflow-hidden hover:border-accent-300 transition-colors">
              <div className="relative w-full h-40 md:h-44 overflow-hidden bg-secondary-100">
                <img
                  src={c.image}
                  alt={c.title}
                  title={`${c.title} 납품 사례`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-foreground-900/85 text-background-50 text-[11px] whitespace-nowrap">{c.sector}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-[11px] text-foreground-500">
                  <span>{c.year}</span>
                  <span className="w-px h-3 bg-background-300" />
                  <span className="whitespace-nowrap">납품 완료</span>
                </div>
                <h3 className="mt-2 font-heading text-base md:text-lg font-bold text-foreground-950 leading-snug break-keep">{c.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-1.5 text-[12px] text-foreground-600">
                      <span className="w-3.5 h-3.5 shrink-0 flex items-center justify-center text-accent-600"><i className="ri-check-line" /></span>
                      <span className="break-keep">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          <div className="reveal lg:col-span-2 overflow-hidden rounded-lg border border-background-200">
            <div className="hidden sm:grid grid-cols-[80px_1fr_120px_150px] bg-secondary-100 text-[12px] font-medium text-secondary-900 px-4 py-3">
              <span>연도</span>
              <span>사업 내용</span>
              <span>구분</span>
              <span className="text-right">적용 제품</span>
            </div>
            <ul className="bg-background-50">
              {records.map((r) => (
                <li key={`${r.year}-${r.name}`} className="grid grid-cols-1 sm:grid-cols-[80px_1fr_120px_150px] gap-1.5 sm:gap-0 px-4 py-4 border-t border-background-200 text-sm hover:bg-background-100 transition-colors">
                  <span className="text-foreground-500 text-xs sm:text-sm">{r.year}</span>
                  <span className="text-foreground-900 font-medium leading-snug">{r.name}</span>
                  <span className="text-foreground-600 text-xs sm:text-[13px]">{r.scope}</span>
                  <span className="text-foreground-600 text-xs sm:text-[13px] sm:text-right">{r.product}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal relative overflow-hidden rounded-lg bg-foreground-900 min-h-[280px]">
            <img
              src="https://readdy.ai/api/search-image?query=Cargo%20containers%20and%20shipping%20port%20cranes%20at%20dusk%20with%20deep%20navy%20sky%2C%20export%20logistics%20concept%2C%20professional%20industrial%20photography&width=800&height=900&seq=ens-export-1&orientation=portrait"
              alt="해외 수출 실적"
              title="이엔에스일렉트릭 해외 수출"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground-950 via-foreground-950/70 to-foreground-950/20" />
            <div className="relative h-full flex flex-col justify-end p-6">
              <span className="inline-flex items-center gap-1.5 w-fit px-2.5 py-1 rounded bg-accent-500 text-background-50 text-[11px] mb-3 whitespace-nowrap">
                <span className="w-3 h-3 flex items-center justify-center"><i className="ri-trophy-line" /></span>
                300만불 수출의 탑
              </span>
              <h3 className="font-heading text-xl font-bold text-background-50 leading-snug">브라질 산업단지<br />Smart MCC 수출</h3>
              <p className="mt-2 text-[13px] text-background-200">해외 프로젝트도 동일한 품질 기준으로 납품합니다.</p>
            </div>
          </div>
        </div>

        <div className="reveal mt-8 bg-background-100 border border-background-200 rounded-lg px-5 md:px-8 py-7">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950 whitespace-nowrap">고객사</h3>
            <div className="flex flex-wrap gap-2.5">
              {clients.map((c) => (
                <span key={c} className="px-4 py-2 rounded-md bg-background-50 border border-background-200 text-[13px] text-foreground-800 whitespace-nowrap">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}