import { applications } from '@/mocks/home';

export default function Applications() {
  return (
    <section id="applications" className="bg-background-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal mb-9 md:mb-12">
          <p className="font-label text-accent-600 text-sm mb-3">Applications</p>
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-[21px]">
            <h2 className="shrink-0 font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
              적용 분야
            </h2>
            <p className="md:relative md:top-[3px] text-sm text-foreground-700 leading-[21px] break-keep">
              같은 제품도 설치 환경에 따라 구성이 달라집니다.
              <br />
              현장 조건에 맞춰 설계합니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {applications.map((a, i) => (
            <article
              key={a.title}
              className="reveal group relative h-72 md:h-80 rounded-lg overflow-hidden"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <img
                src={a.image}
                alt={a.title}
                title={`${a.title} 적용 사례`}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground-950 via-foreground-900/45 to-foreground-900/5" />
              <div className="absolute top-4 left-4 text-accent-400 font-heading text-sm font-bold tracking-wider">{a.no}</div>
              <div className="absolute bottom-0 left-0 w-full p-5">
                <h3 className="font-heading text-lg font-bold text-background-50">{a.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-background-200 break-keep">{a.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {a.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-background-50/15 text-background-50 text-[11px] whitespace-nowrap">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}