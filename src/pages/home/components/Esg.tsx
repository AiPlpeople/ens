import { esgPoints } from '@/mocks/home';

export default function Esg() {
  return (
    <section id="esg" className="bg-background-100 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">
          <div>
            <p className="font-label text-accent-600 text-sm mb-3">ESG</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold leading-snug text-brand">
              SF6를 빼는 것부터 시작했습니다
            </h2>
          </div>
          <p className="text-sm text-foreground-600 max-w-md leading-relaxed break-keep">
            온실가스 배출이 큰 SF6 가스를 Dry Air로 대체한 친환경 GIS를 2019년부터 공급하고 있습니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {esgPoints.map((e) => (
            <article key={e.title} className="bg-background-50 border border-background-200 rounded-lg p-5 md:p-6">
              <span className="w-10 h-10 rounded-md bg-accent-100 text-accent-700 flex items-center justify-center text-lg">
                <i className={e.icon} />
              </span>
              <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950">{e.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground-600 break-keep">{e.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}