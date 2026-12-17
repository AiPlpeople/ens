import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supportItems, faqs } from '@/mocks/home';

export default function Support() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="support" className="bg-background-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal mb-9 md:mb-12">
          <p className="font-label text-accent-600 text-sm mb-3">Support</p>
          <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-foreground-950">
            납품 후에도 계속 관리합니다
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="reveal lg:col-span-4">
            <div className="grid grid-cols-1 gap-3">
              {supportItems.map((s) => (
                <div key={s.title} className="flex items-start gap-3.5 bg-background-100 border border-background-200 rounded-lg px-4 py-4">
                  <span className="w-9 h-9 shrink-0 rounded-md bg-accent-50 border border-accent-100 text-accent-600 flex items-center justify-center text-lg">
                    <i className={s.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-foreground-900">{s.title}</p>
                    <p className="mt-1 text-[12px] text-foreground-600 leading-relaxed break-keep">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-secondary-100 border border-secondary-200 rounded-lg px-4 py-4">
              <p className="text-[13px] font-medium text-foreground-900">카탈로그 · 자료실</p>
              <p className="mt-1 text-[12px] text-foreground-600 leading-relaxed break-keep">
                회사소개서·제품 카탈로그·인증 자료를 자료실에서 바로 확인하고 요청하실 수 있습니다.
              </p>
              <Link to="/support/downloads" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent-700 hover:text-accent-600 whitespace-nowrap cursor-pointer">
                자료실로 이동
                <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
              </Link>
            </div>
            <p className="mt-4 text-[12px] text-foreground-500 leading-relaxed">
              A/S 대표전화 <a href="tel:0314818611" className="text-foreground-900 font-medium cursor-pointer">031-481-8611</a>
            </p>
          </div>

          <div className="reveal lg:col-span-8">
            <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950 mb-3">제품 선택 FAQ</h3>
            <div className="border-t border-background-200">
              {faqs.map((f, i) => (
                <div key={f.q} className="border-b border-background-200">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(openIdx === i ? null : i)}
                    aria-expanded={openIdx === i}
                    className="w-full flex items-start justify-between gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <span className="font-heading text-[13px] font-bold text-accent-600 shrink-0 pt-0.5">Q</span>
                      <span className="text-[13px] md:text-sm font-medium text-foreground-900 leading-snug break-keep">{f.q}</span>
                    </span>
                    <span className="w-5 h-5 shrink-0 flex items-center justify-center text-foreground-400">
                      <i className={openIdx === i ? 'ri-subtract-line' : 'ri-add-line'} />
                    </span>
                  </button>
                  {openIdx === i && (
                    <div className="pb-5 pl-6 pr-8">
                      <p className="text-[13px] text-foreground-600 leading-relaxed break-keep">{f.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}