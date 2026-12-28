import { useState } from 'react';
import { certifications, certificateImages, certificateCategories } from '@/mocks/home';

/** 띄어쓰기와 대소문자, 가운뎃점 차이는 무시하고 비교합니다. */
const normalize = (text: string) => text.toLowerCase().replace(/[\s·]/g, '');

export default function Certifications() {
  const [active, setActive] = useState('전체');
  const [preview, setPreview] = useState<null | { name: string; no: string; image: string }>(null);
  const [query, setQuery] = useState('');
  const keyword = normalize(query);
  const matched = certificateImages.filter((c) => normalize(`${c.name} ${c.no} ${c.category}`).includes(keyword));
  const list = active === '전체' ? matched : matched.filter((c) => c.category === active);

  const handleSearch = (value: string) => {
    setQuery(value);
    setActive('전체');
  };

  return (
    <section id="certifications" className="bg-background-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">
          <div>
            <p className="font-label text-accent-600 text-sm mb-3">Certification</p>
            <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
              인증서로 자격을 증명합니다
            </h2>
            <p className="mt-4 text-sm md:text-[15px] text-foreground-700 leading-relaxed max-w-xl break-keep">
              ISO 경영시스템 인증 3건, 소프트웨어 품질인증 1등급 2건, KC 인증 13건, 시공업 등록 2건,
              조달청 혁신제품·가족친화기업 지정까지 인증서 {certificateImages.length}종을 보유하고 있습니다.
              인증서를 눌러 원본을 크게 확인하실 수 있습니다.
            </p>
          </div>
          <div className="self-start md:self-auto flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent-100 text-accent-800 text-[11px] font-medium whitespace-nowrap">
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-award-line" /></span>
              조달청 혁신제품 지정
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary-100 text-secondary-900 text-[11px] whitespace-nowrap">
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-trophy-line" /></span>
              300만불 수출의 탑
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-background-100 border border-background-200 text-foreground-700 text-[11px] whitespace-nowrap">
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-home-heart-line" /></span>
              가족친화기업 인증
            </span>
          </div>
        </div>

        <div className="reveal flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-1.5">
          {certificateCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] whitespace-nowrap cursor-pointer transition-colors ${
                active === c
                  ? 'bg-accent-500 text-background-50'
                  : 'bg-background-100 border border-background-200 text-foreground-700 hover:border-accent-300 hover:text-accent-700'
              }`}
            >
              {c}
              <span className={`ml-1.5 text-[11px] ${active === c ? 'text-background-50/70' : 'text-foreground-500'}`}>
                {c === '전체' ? matched.length : matched.filter((item) => item.category === c).length}
              </span>
            </button>
          ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-foreground-500">
              <i className="ri-search-line" />
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="인증서 이름 · 번호 검색"
              aria-label="인증서 검색"
              className="w-full box-border pl-9 pr-10 py-2.5 rounded-md border border-background-300 bg-background-50 text-[16px] md:text-[13px] text-foreground-900 placeholder:text-foreground-500 focus:outline-none focus:border-accent-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleSearch('')}
                aria-label="검색어 지우기"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-accent-700 cursor-pointer"
              >
                <i className="ri-close-line" />
              </button>
            )}
          </div>
        </div>

        {list.length === 0 && (
          <p role="status" className="py-14 text-center text-[14px] text-foreground-600 bg-background-100 border border-background-200 rounded-lg break-keep">
            검색 결과가 없습니다. 다른 검색어를 입력해 주세요.
          </p>
        )}

        <div className="reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {list.map((c) => (
            <button
              key={c.image}
              type="button"
              onClick={() => setPreview(c)}
              className="group text-left bg-background-50 border border-background-200 rounded-lg overflow-hidden hover:border-accent-400 transition-colors cursor-pointer"
            >
              <div className="relative w-full h-40 md:h-44 bg-background-100 overflow-hidden">
                <img
                  src={c.image}
                  alt={`이엔에스일렉트릭 ${c.name} 인증서`}
                  title={`이엔에스일렉트릭 ${c.name} 인증서`}
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-md bg-background-50/90 text-foreground-700 text-[11px]">
                  <i className="ri-zoom-in-line" />
                </span>
              </div>
              <div className="px-3 py-3 border-t border-background-200">
                <p className="text-[12px] font-medium text-foreground-900 leading-snug break-keep">{c.name}</p>
                <p className="mt-1 text-[10px] text-foreground-500 leading-snug break-all">{c.no}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="reveal mt-8 md:mt-10 border-t border-background-200 pt-7">
          <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">그 외 인증 · 확인 사항</h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certifications.map((c) => (
              <div key={`${c.name}-${c.detail}`} className="flex items-start gap-2.5 bg-background-100 border border-background-200 rounded-lg px-4 py-3">
                <span className="w-4 h-4 mt-0.5 flex items-center justify-center text-accent-600 shrink-0"><i className="ri-checkbox-circle-fill" /></span>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-foreground-900 leading-snug break-keep">{c.name}</p>
                  <p className="text-[10px] text-foreground-500 mt-0.5 break-keep">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-foreground-500 leading-relaxed break-keep">
            인증서 원본이 필요한 경우 문의 폼에서 부서를 &lsquo;영업 · 견적 문의&rsquo;로 선택해 요청해 주시면
            용도에 맞는 사본을 보내드립니다.
          </p>
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 bg-foreground-950/70 px-4 py-8 flex items-center justify-center"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-background-50 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-background-200">
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-foreground-950 truncate">{preview.name}</p>
                <p className="text-[10px] text-foreground-500 truncate">{preview.no}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md border border-background-200 text-foreground-700 hover:border-accent-400 hover:text-accent-700 cursor-pointer transition-colors"
                aria-label="인증서 닫기"
              >
                <i className="ri-close-line" />
              </button>
            </div>
            <div className="bg-background-100 p-3 md:p-5">
              <img
                src={preview.image}
                alt={`이엔에스일렉트릭 ${preview.name} 인증서 원본`}
                title={`이엔에스일렉트릭 ${preview.name} 인증서`}
                className="w-full max-h-[70vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}