import { useState } from 'react';
import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { faqsExtra } from '@/mocks/pages';
import { faqs } from '@/mocks/home';

const allFaqs = [...faqs, ...faqsExtra];

export default function SupportFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <SubPageLayout
      groupLabel="고객지원"
      pageLabel="제품 선택 FAQ"
      eyebrow="FAQ"
      title="제품 선택 자주 묻는 질문"
      desc="전압과 용량 산정, 조달 절차, A/S 요청, 자료 요청까지 상담에서 가장 많이 나온 질문을 정리했습니다."
      image="https://readdy.ai/api/search-image?query=Consultation%20desk%20with%20an%20open%20binder%20of%20technical%20specifications%20and%20a%20notebook%2C%20soft%20daylight%20through%20blinds%2C%20calm%20neutral%20office%20tones%2C%20professional%20editorial%20photography&width=1600&height=900&seq=ens-support-faq-hero&orientation=landscape"
      documentTitle="제품 선택 FAQ | 고객지원 | 이엔에스일렉트릭"
      cta={{
        title: '질문이 해결되지 않으셨나요?',
        desc: '문의 폼에서 부서를 선택해 주시면 담당 엔지니어가 확인 후 답변드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="reveal lg:col-span-4 lg:sticky lg:top-32 self-start">
              <p className="font-label text-accent-600 text-sm mb-3">FAQ</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-foreground-950">
                상담 전에 확인해 보세요
              </h2>
              <p className="mt-4 text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep">
                같은 질문이 반복되는 항목을 먼저 정리했습니다. 여기에 없는 내용은 문의 폼으로 접수해 주세요.
              </p>
              <div className="mt-5 bg-background-100 border border-background-200 rounded-lg p-5">
                <p className="text-[13px] font-medium text-foreground-900">바로 상담이 필요하시면</p>
                <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">
                  대표전화 031-481-8611 (평일 09:00 ~ 18:00)
                </p>
                <Link
                  to="/support/contact"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-[12px] font-medium whitespace-nowrap cursor-pointer transition-colors"
                >
                  문의 접수하기
                  <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
                </Link>
              </div>
            </div>

            <div className="reveal lg:col-span-8 min-w-0">
              <div className="bg-background-50 border border-background-200 rounded-lg px-5 md:px-7 py-2">
                {allFaqs.map((f, i) => (
                  <div key={f.q} className="border-b border-background-200 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(openIdx === i ? null : i)}
                      aria-expanded={openIdx === i}
                      className="w-full flex items-start justify-between gap-4 py-4 text-left cursor-pointer"
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <span className="font-heading text-[13px] font-bold text-accent-600 shrink-0 pt-0.5">Q</span>
                        <span className="text-[13px] md:text-sm font-medium text-foreground-900 leading-snug break-keep">
                          {f.q}
                        </span>
                      </span>
                      <span className="w-5 h-5 shrink-0 flex items-center justify-center text-foreground-400">
                        <i className={openIdx === i ? 'ri-subtract-line' : 'ri-add-line'} />
                      </span>
                    </button>
                    {openIdx === i && (
                      <div className="pb-5 pl-6 pr-6">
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
    </SubPageLayout>
  );
}