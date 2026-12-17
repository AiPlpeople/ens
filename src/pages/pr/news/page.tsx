import { useState } from 'react';
import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { newsList } from '@/mocks/pages';

const categories = ['전체', '공지', '보도', '실적'];

export default function PrNews() {
  const [active, setActive] = useState('전체');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const list = active === '전체' ? newsList : newsList.filter((n) => n.category === active);

  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="공지 · 보도자료"
      eyebrow="Newsroom"
      title="공지 · 보도자료"
      desc="조달 소식과 인증 취득, 납품 실적, 운영 공지를 공지·보도·실적으로 나눠 제공합니다."
      image="https://readdy.ai/api/search-image?query=Modern%20press%20conference%20microphone%20on%20a%20clean%20table%20in%20front%20of%20a%20softly%20blurred%20corporate%20backdrop%2C%20neutral%20tones%20with%20warm%20accent%20light%2C%20professional%20editorial%20photography&width=1600&height=900&seq=ens-pr-news-hero&orientation=landscape"
      documentTitle="공지 · 보도자료 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '취재 · 자료 요청이 있으신가요?',
        desc: '보도자료와 회사 소개 자료, 이미지 원본을 담당 부서에서 제공해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-wrap items-center gap-1.5 mb-6">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setActive(c);
                  setOpenIdx(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[12px] whitespace-nowrap cursor-pointer transition-colors ${
                  active === c
                    ? 'bg-accent-500 text-background-50'
                    : 'bg-background-100 border border-background-200 text-foreground-700 hover:border-accent-300 hover:text-accent-700'
                }`}
              >
                {c}
                <span className={`ml-1.5 text-[11px] ${active === c ? 'text-background-50/70' : 'text-foreground-500'}`}>
                  {c === '전체' ? newsList.length : newsList.filter((n) => n.category === c).length}
                </span>
              </button>
            ))}
          </div>

          <div className="reveal bg-background-50 border border-background-200 rounded-lg overflow-hidden">
            <div className="hidden sm:grid grid-cols-[100px_90px_1fr] gap-4 px-5 py-3 bg-secondary-100 text-[12px] font-medium text-secondary-900">
              <span>날짜</span>
              <span>구분</span>
              <span>제목</span>
            </div>
            <ul>
              {list.map((n, i) => (
                <li key={`${n.date}-${n.title}`} className={i > 0 ? 'border-t border-background-200' : ''}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(openIdx === i ? null : i)}
                    aria-expanded={openIdx === i}
                    className="w-full px-5 py-4 text-left hover:bg-background-100 transition-colors cursor-pointer sm:grid sm:grid-cols-[100px_90px_1fr_24px] sm:items-center sm:gap-4"
                  >
                    <span className="flex items-center gap-2 sm:block">
                      <span className="text-[11.5px] sm:text-[12px] text-foreground-500 whitespace-nowrap">{n.date}</span>
                      <span
                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] whitespace-nowrap ${
                          n.category === '보도'
                            ? 'bg-accent-100 text-accent-800'
                            : n.category === '실적'
                              ? 'bg-secondary-100 text-secondary-900'
                              : 'bg-background-200 text-foreground-700'
                        }`}
                      >
                        {n.category}
                      </span>
                      <span className="ml-auto sm:hidden w-5 h-5 flex items-center justify-center text-foreground-400">
                        <i className={openIdx === i ? 'ri-subtract-line' : 'ri-add-line'} />
                      </span>
                    </span>
                    <span className="mt-1.5 block sm:mt-0 text-[13.5px] sm:text-[13px] font-medium text-foreground-900 leading-snug break-keep">
                      {n.title}
                    </span>
                    <span className="hidden sm:flex w-5 h-5 items-center justify-center text-foreground-400">
                      <i className={openIdx === i ? 'ri-subtract-line' : 'ri-add-line'} />
                    </span>
                  </button>
                  {openIdx === i && (
                    <div className="px-5 pb-5 sm:pl-[194px]">
                      <p className="text-[12px] md:text-[13px] text-foreground-600 leading-relaxed break-keep">
                        {n.summary}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-secondary-100 border border-secondary-200 rounded-lg px-5 py-4">
            <p className="text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">
              보도자료 원문과 이미지 원본이 필요하시면 담당 부서로 요청해 주세요.
            </p>
            <Link
              to="/support/contact"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-foreground-900 text-background-50 text-[12px] font-medium whitespace-nowrap cursor-pointer hover:bg-foreground-800 transition-colors"
            >
              자료 요청
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
            </Link>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}