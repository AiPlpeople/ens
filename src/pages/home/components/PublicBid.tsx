import { Link } from 'react-router-dom';
import { publicPoints, news } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

export default function PublicBid() {
  return (
    <section id="public" className="bg-background-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          <div className="reveal lg:col-span-7 bg-background-50 border border-background-200 rounded-lg p-6 md:p-9">
            <p className="font-label text-accent-700 text-sm mb-3">Public Procurement</p>
            <h2 className="font-heading text-xl md:text-3xl font-bold leading-snug text-brand">
              공공기관 구매 안내
            </h2>
            <p className="mt-4 text-[13px] md:text-sm text-foreground-700 leading-relaxed break-keep"><Lines text="조달청 혁신제품으로 지정된 스마트 안전 배전반은 수의계약으로 구매할 수 있습니다. 직접생산확인 품목도 함께 안내드립니다." /></p>
            <ul className="mt-7 space-y-4">
              {publicPoints.map((p) => (
                <li key={p.title} className="flex items-start gap-3.5">
                  <span className="w-9 h-9 shrink-0 rounded-md bg-accent-100 text-accent-700 flex items-center justify-center text-lg">
                    <i className={p.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base md:text-lg font-bold text-foreground-950">{p.title}</p>
                    <p className="mt-1 text-[12px] md:text-[13px] text-foreground-600 leading-relaxed break-keep">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/support/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors">
                조달 담당자 문의
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
              </Link>
              <Link to="/support/downloads" className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-foreground-300 bg-background-50 text-foreground-800 hover:border-accent-400 hover:text-accent-700 text-sm whitespace-nowrap cursor-pointer transition-colors">
                혁신제품 자료 받기
              </Link>
            </div>
          </div>

          <div className="reveal lg:col-span-5 bg-background-50 border border-background-200 rounded-lg p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">최신 소식</h3>
              <span className="text-[11px] text-foreground-400">공지 · 보도</span>
            </div>
            <ul className="flex-1 divide-y divide-background-200">
              {news.map((n) => (
                <li key={n.title}>
                  <a href="#public" className="group flex items-start justify-between gap-3 py-4 cursor-pointer">
                    <span className="min-w-0">
                      <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] mb-1.5 ${n.category === '보도' ? 'bg-accent-100 text-accent-800' : 'bg-secondary-100 text-secondary-800'}`}>
                        {n.category}
                      </span>
                      <span className="block text-[13px] text-foreground-900 leading-snug break-keep group-hover:text-accent-700 transition-colors">{n.title}</span>
                    </span>
                    <span className="shrink-0 text-[11px] text-foreground-400 pt-0.5">{n.date}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link to="/support/public" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent-700 hover:text-accent-600 whitespace-nowrap cursor-pointer">
              소식 전체 보기
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}