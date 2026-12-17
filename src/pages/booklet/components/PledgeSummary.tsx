import { bookletPages } from '@/mocks/booklet';
import type { BookletPledge } from '@/mocks/booklet';

const pledges = bookletPages.filter((page): page is BookletPledge => page.kind === 'pledge');

export default function PledgeSummary() {
  return (
    <section id="pledges" className="bg-background-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="font-label text-accent-700 text-[11px] tracking-[0.24em] uppercase">Five Promises</p>
          <h2 className="mt-2.5 font-heading text-[24px] md:text-[34px] font-bold leading-snug text-foreground-950 break-keep">
            크게 다섯 가지를 약속합니다
          </h2>
          <p className="mt-3 text-[13px] md:text-[15px] leading-relaxed text-foreground-600 break-keep">
            조합원이 매일 겪는 문제부터 순서대로 정리했습니다. 항목마다 지킬 수 있는 것만 담았습니다.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {pledges.map((p) => (
            <article
              key={p.no}
              className="flex flex-col rounded-lg border border-background-200 bg-background-50 p-5 md:p-6 hover:border-secondary-400 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex w-10 h-10 shrink-0 items-center justify-center bg-primary-950 font-heading text-[13px] font-bold text-background-50"
                  style={{ boxShadow: '3px 3px 0 0 oklch(var(--accent-500))' }}
                >
                  {p.no}
                </span>
                <span className="font-label text-[10px] tracking-[0.16em] uppercase text-foreground-500 break-keep">
                  {p.tag}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-[16px] md:text-[18px] font-bold leading-snug text-foreground-950 break-keep">
                {p.title}
              </h3>
              <p className="mt-2 text-[12.5px] md:text-[13.5px] leading-[1.75] text-foreground-600 break-keep">
                {p.lead}
              </p>

              <ul className="mt-3.5 space-y-2 border-t border-background-200 pt-3.5">
                {p.items.slice(0, 2).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-[0.55em] block w-[4px] h-[4px] shrink-0 bg-primary-600" />
                    <span className="text-[12px] md:text-[13px] leading-[1.65] text-foreground-800 break-keep">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {p.highlight && (
                <div className="mt-4 flex items-baseline gap-2 border-l-[3px] border-accent-500 bg-secondary-100 px-3 py-2">
                  <span className="font-heading text-[15px] font-extrabold text-primary-900 whitespace-nowrap">
                    {p.highlight.value}
                  </span>
                  <span className="text-[11px] leading-snug text-secondary-900 break-keep">{p.highlight.label}</span>
                </div>
              )}
            </article>
          ))}

          <article className="flex flex-col justify-between rounded-lg border border-background-200 bg-secondary-100 p-5 md:p-6">
            <div>
              <p className="font-label text-[10px] tracking-[0.16em] uppercase text-secondary-800">Check</p>
              <h3 className="mt-3 font-heading text-[16px] md:text-[18px] font-bold leading-snug text-foreground-950 break-keep">
                지킨 것만 남기고 매년 공개합니다
              </h3>
              <p className="mt-2 text-[12.5px] md:text-[13.5px] leading-[1.75] text-foreground-700 break-keep">
                다섯 가지 약속의 이행 상황을 사업보고회에서 확인하고, 조합원 누구나 열람할 수 있게 하겠습니다.
              </p>
            </div>
            <a
              href="#book"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-foreground-300 bg-background-50 px-4 py-3 text-[12.5px] font-medium text-foreground-800 hover:border-primary-400 hover:text-primary-800 whitespace-nowrap cursor-pointer transition-colors"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-book-open-line" /></span>
              책자로 펼쳐 보기
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}