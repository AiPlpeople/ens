import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { noticeList } from '@/mocks/notice';

/** 띄어쓰기와 대소문자, 가운뎃점 차이는 무시하고 비교합니다. */
const normalize = (text: string) => text.toLowerCase().replace(/[\s·]/g, '');

const rowGrid = 'md:grid md:grid-cols-[56px_minmax(0,1fr)_110px_100px_24px] md:items-center md:gap-4';

export default function PrNotice() {
  const [openNo, setOpenNo] = useState<number | null>(noticeList[0]?.no ?? null);
  const [query, setQuery] = useState('');
  const keyword = normalize(query);
  const list = noticeList.filter((p) => normalize(`${p.title} ${p.paragraphs.join(' ')} ${p.closing.join(' ')}`).includes(keyword));

  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="공지사항"
      eyebrow="Notice"
      title="공지사항"
      desc="(주)이엔에스일렉트릭 소식을 알려드립니다."
      image=""
      documentTitle="공지사항 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '공지 내용에 대해 문의가 있으신가요?',
        desc: '공지와 관련한 문의는 담당 부서에서 바로 안내해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[13px] text-foreground-700">
              총 <span className="font-semibold text-accent-700">{list.length}</span>건
            </p>
            <div className="relative w-full sm:w-72">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-foreground-500">
                <i className="ri-search-line" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="제목 · 내용 검색"
                aria-label="공지사항 검색"
                className="w-full box-border pl-9 pr-3 py-2.5 rounded-md border border-background-300 bg-background-50 text-[16px] md:text-[13px] text-foreground-900 placeholder:text-foreground-500 focus:outline-none focus:border-accent-500"
              />
            </div>
          </div>

          <div className="reveal bg-background-50 border border-background-200 rounded-lg overflow-hidden">
            <div className={`hidden ${rowGrid} px-5 py-3 bg-secondary-100 text-[13px] font-medium text-secondary-900`}>
              <span className="text-center">번호</span>
              <span>제목</span>
              <span className="text-center">작성자</span>
              <span className="text-center">작성일</span>
              <span />
            </div>
            {list.length === 0 && (
              <p role="status" className="py-14 text-center text-[14px] text-foreground-600 break-keep">
                검색 결과가 없습니다. 다른 검색어를 입력해 주세요.
              </p>
            )}
            <ul>
              {list.map((p, i) => {
                const isOpen = openNo === p.no;
                return (
                  <li key={p.no} className={i > 0 ? 'border-t border-background-200' : ''}>
                    <button
                      type="button"
                      onClick={() => setOpenNo(isOpen ? null : p.no)}
                      aria-expanded={isOpen}
                      className={`relative w-full pl-5 pr-12 md:pr-5 py-4 md:py-5 text-left hover:bg-background-100 transition-colors cursor-pointer ${rowGrid}`}
                    >
                      <span className="hidden md:block text-center text-[13px] text-foreground-500">{p.no}</span>
                      <span className="block text-[15px] font-medium text-foreground-900 leading-snug break-keep">{p.title}</span>
                      <span className="mt-2 mr-3 inline-block md:mt-0 md:mr-0 md:block md:text-center text-[13px] text-foreground-700">{p.author}</span>
                      <span className="inline-block md:block md:text-center text-[13px] text-foreground-500 whitespace-nowrap">{p.date}</span>
                      <span className="absolute right-5 top-4 md:static w-5 h-5 flex items-center justify-center text-foreground-500">
                        <i className={isOpen ? 'ri-subtract-line' : 'ri-add-line'} />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-6 md:pl-[92px] md:pr-[92px]">
                        <div className="space-y-4 text-[14px] text-foreground-700 leading-relaxed break-keep">
                          {p.paragraphs.map((text) => <p key={text}>{text}</p>)}
                          <div className="rounded-md border border-background-200 bg-background-100 px-5 py-4">
                            <p className="font-semibold text-foreground-950">{p.overview.title}</p>
                            <dl className="mt-3 grid grid-cols-1 sm:grid-cols-[110px_minmax(0,1fr)] gap-x-4 gap-y-1 sm:gap-y-2">
                              {p.overview.rows.map((row) => (
                                <Fragment key={row.label}>
                                  <dt className="font-medium text-foreground-950">{row.label}</dt>
                                  <dd className="mb-2 sm:mb-0">
                                    {row.values.length === 1 ? row.values[0] : (
                                      <ul className="list-disc pl-4 space-y-1">
                                        {row.values.map((v) => <li key={v}>{v}</li>)}
                                      </ul>
                                    )}
                                  </dd>
                                </Fragment>
                              ))}
                            </dl>
                          </div>
                          {p.closing.map((text) => <p key={text}>{text}</p>)}
                        </div>
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {p.images.map((img) => (
                            <img
                              key={img.src}
                              src={`${import.meta.env.BASE_URL}images/${img.src}`}
                              alt={img.alt}
                              title={img.alt}
                              loading="lazy"
                              className="w-full aspect-[1240/852] object-cover rounded-md border border-background-200"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="reveal mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-secondary-100 border border-secondary-200 rounded-lg px-5 py-4">
            <p className="text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">
              공지 내용과 관련한 문의는 담당 부서로 연락해 주세요.
            </p>
            <Link
              to="/support/contact"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-foreground-900 text-background-50 text-[12px] font-medium whitespace-nowrap cursor-pointer hover:bg-foreground-800 transition-colors"
            >
              문의하기
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
            </Link>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}
