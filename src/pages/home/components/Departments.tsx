import { Link } from 'react-router-dom';
import { departments } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

export default function Departments() {
  return (
    <section id="departments" className="bg-background-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 md:mb-12">
          <div>
            <p className="font-label text-accent-600 text-sm mb-3">Contact by Department</p>
            <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
              부서별 담당 안내
            </h2>
            <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep"><Lines text="문의 내용에 따라 담당 부서가 다릅니다. 자료 요청도 아래 담당 부서에서 처리하니, 맞는 부서를 먼저 확인하시면 더 빠르게 답변드립니다." /></p>
          </div>
          <Link to="/support/contact" className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-foreground-300 text-sm text-foreground-800 hover:border-accent-500 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors">
            통합 문의 폼으로 접수
            <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {departments.map((d) => (
            <article key={d.name} className="reveal flex flex-col bg-background-50 border border-background-200 rounded-lg p-5 md:p-6 hover:border-accent-300 transition-colors">
              <span className="w-11 h-11 flex items-center justify-center rounded-md bg-accent-50 border border-accent-100 text-accent-600 text-xl">
                <i className={d.icon} />
              </span>
              <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950">{d.name}</h3>
              <p className="mt-1.5 text-[13px] font-medium text-accent-700 break-keep">{d.duty}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground-600 break-keep min-h-[3rem]">{d.detail}</p>
              <div className="mt-4 pt-4 border-t border-background-200 space-y-1.5">
                <a href={`tel:${d.contact.replace(/-/g, '')}`} className="flex items-center gap-1.5 text-[13px] text-foreground-800 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors">
                  <span className="w-3.5 h-3.5 flex items-center justify-center text-foreground-400"><i className="ri-phone-line" /></span>
                  {d.contact}
                </a>
                <a href={`mailto:${d.email}`} className="flex items-center gap-1.5 text-[13px] text-foreground-600 hover:text-accent-700 cursor-pointer transition-colors min-w-0">
                  <span className="w-3.5 h-3.5 shrink-0 flex items-center justify-center text-foreground-400"><i className="ri-mail-line" /></span>
                  <span className="truncate">{d.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-secondary-100 border border-secondary-200 rounded-lg px-5 py-4">
          <p className="text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">
            담당자를 바로 알 수 없는 경우 대표전화 <a href="tel:0314818611" className="font-medium text-foreground-950 cursor-pointer">031-481-8611</a>로 연락 주시면 담당 부서로 연결해 드립니다.
          </p>
          <Link to="/support/contact" className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-foreground-900 text-background-50 text-[12px] font-medium whitespace-nowrap cursor-pointer hover:bg-foreground-800 transition-colors">
            문의 접수하기
            <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}