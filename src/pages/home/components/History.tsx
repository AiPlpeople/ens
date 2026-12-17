import { history, historyHighlights } from '@/mocks/home';

export default function History() {
  return (
    <section id="history" className="bg-background-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="reveal lg:col-span-4 lg:sticky lg:top-24 self-start">
            <p className="font-label text-accent-600 text-sm mb-3">History</p>
            <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-foreground-950">
              1998년부터<br />전력 설비만 만들어 왔습니다
            </h2>
            <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep">
              27년 동안 배전반과 개폐장치 한 분야에 집중했습니다. 품질·환경·안전보건 인증과
              친환경 제품 개발, 수출까지 단계별로 쌓아온 기록을 정리했습니다.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {historyHighlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-900 text-[11px] whitespace-nowrap"
                >
                  <span className="w-3 h-3 flex items-center justify-center"><i className="ri-check-line" /></span>
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-6 bg-accent-50 border border-accent-100 rounded-lg px-5 py-4">
              <p className="text-[12px] font-medium text-foreground-950">2026년 주요 성과</p>
              <p className="mt-1.5 text-[12px] text-foreground-700 leading-relaxed break-keep">
                ISO 45001 안전보건경영 인증, ESG 평가등급, 가족친화기업 인증까지
                경영 전반의 기준을 함께 갖추었습니다.
              </p>
            </div>
          </div>

          <div className="reveal lg:col-span-8 min-w-0">
            <div className="bg-background-100 border border-background-200 rounded-lg px-5 md:px-8 py-7 md:py-9">
              {history.map((group, idx) => (
                <div
                  key={group.year}
                  className={`relative pl-6 md:pl-8 border-l border-background-300/70 ${
                    idx === history.length - 1 ? '' : 'pb-7'
                  }`}
                >
                  <span
                    className={`absolute -left-[6px] top-1.5 w-3 h-3 rounded-full ring-4 ring-background-100 ${
                      group.isCurrent ? 'bg-accent-500' : idx === 0 ? 'bg-primary-800' : 'bg-primary-300'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-lg md:text-xl font-bold text-primary-900 leading-none">{group.year}</p>
                    {group.isCurrent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-medium text-background-50 whitespace-nowrap">
                        <span className="w-3 h-3 flex items-center justify-center"><i className="ri-flashlight-line" /></span>
                        최신
                      </span>
                    )}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li key={`${group.year}-${item.month}-${item.text}`} className="flex items-start gap-2.5">
                        <span className="mt-0.5 w-9 shrink-0 font-label text-[11px] text-foreground-500">{item.month}</span>
                        <span className="text-[13px] leading-relaxed text-foreground-800 break-keep">{item.text}</span>
                        {item.isNew && (
                          <span className="mt-0.5 ml-0.5 shrink-0 rounded-full bg-accent-100 px-1.5 py-0.5 text-[10px] font-medium text-accent-800">
                            NEW
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-foreground-500 leading-relaxed break-keep">
              연혁은 인증서·시험성적서 등 증빙 자료를 기준으로 정리하며, 인증 유효기간이 지난 항목은 취득 연도로만 표기합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}