import SubPageLayout from '@/components/feature/SubPageLayout';
import { focusProjects } from '@/mocks/pages';
import { rndFocus } from '@/mocks/home';

export default function RndFocus() {
  return (
    <SubPageLayout
      groupLabel="R&D분야"
      pageLabel="연구 분야"
      eyebrow="Focus Area"
      title="네 가지 축으로 연구합니다"
      desc="친환경 절연, 스마트 진단, 재생에너지 연계, 안전·신뢰성 시험. 네 가지 축을 중심으로 과제를 수행합니다."
      image="https://readdy.ai/api/search-image?query=R&width=1600&height=900&seq=ens-rnd-focus-hero&orientation=landscape"
      documentTitle="연구 분야 | R&D분야 | 이엔에스일렉트릭"
      cta={{
        title: '기술 검토가 필요하신가요?',
        desc: '절연 방식, 계통 구성, 모니터링 연계 등 기술적인 사항은 연구소 담당자가 함께 검토합니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-8">
            <p className="font-label text-accent-600 text-sm mb-3">Focus</p>
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-foreground-950">
              연구 분야
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rndFocus.map((f) => (
              <article key={f.title} className="reveal flex items-start gap-4 bg-background-100 border border-background-200 rounded-lg p-5 md:p-6">
                <span className="w-11 h-11 shrink-0 rounded-md bg-accent-50 border border-accent-100 text-accent-600 flex items-center justify-center text-xl">
                  <i className={f.icon} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[15px] font-bold text-foreground-950">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground-600 break-keep">{f.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Project</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-foreground-950">
                진행 · 완료 과제
              </h2>
            </div>
            <p className="text-[13px] text-foreground-600 max-w-md leading-relaxed break-keep">
              과제는 현장 요구에서 출발합니다. 완료된 과제는 제품 사양이나 소프트웨어 기능으로 반영됩니다.
            </p>
          </div>

          <div className="reveal overflow-hidden rounded-lg border border-background-200 bg-background-50">
            <div className="hidden sm:grid grid-cols-[140px_1fr_1.4fr] gap-4 px-5 py-3 bg-secondary-100 text-[12px] font-medium text-secondary-900">
              <span>기간</span>
              <span>과제명</span>
              <span>내용</span>
            </div>
            <ul>
              {focusProjects.map((p, i) => (
                <li
                  key={p.title}
                  className={`grid grid-cols-1 sm:grid-cols-[140px_1fr_1.4fr] gap-1.5 sm:gap-4 px-5 py-4 hover:bg-background-100 transition-colors ${
                    i > 0 ? 'border-t border-background-200' : ''
                  }`}
                >
                  <span className="text-[12px] text-foreground-500 whitespace-nowrap">{p.period}</span>
                  <span className="text-[13px] font-medium text-foreground-900 leading-snug break-keep">{p.title}</span>
                  <span className="text-[12px] text-foreground-600 leading-relaxed break-keep">{p.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-[11px] text-foreground-500 leading-relaxed break-keep">
            과제명과 기간은 연구노트 기준으로 정리하며, 계약상 비공개 항목은 표기하지 않습니다.
          </p>
        </div>
      </section>
    </SubPageLayout>
  );
}