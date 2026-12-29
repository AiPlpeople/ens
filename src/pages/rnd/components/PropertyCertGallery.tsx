import { useEffect, useState } from 'react';
import type { PropertyCert } from '@/mocks/pages';

type Props = { items: PropertyCert[]; certLabel?: string; emptyLabel?: string };

export default function PropertyCertGallery({
  items,
  certLabel = '상표등록증',
  emptyLabel = '등록증',
}: Props) {
  const [active, setActive] = useState<PropertyCert | null>(null);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-background-300 bg-background-100 px-6 py-12 text-center">
        <span className="mx-auto w-10 h-10 flex items-center justify-center text-foreground-400">
          <i className="ri-file-image-line text-xl" />
        </span>
        <p className="mt-3 text-[13px] font-medium text-foreground-800">{emptyLabel} 이미지 준비 중</p>
        <p className="mt-1.5 text-[12px] text-foreground-600 break-keep">
          {emptyLabel} 사본 이미지를 보내주시면 이 자리에 표시됩니다.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {items.map((cert) => (
          <button
            key={cert.regNo}
            type="button"
            onClick={() => setActive(cert)}
            className="group text-left bg-background-50 border border-background-200 rounded-lg p-3 md:p-4 hover:border-accent-400 hover:bg-background-100 transition-colors cursor-pointer"
          >
            <div className="w-full aspect-[3/4] bg-background-100 border border-background-200 rounded-md overflow-hidden">
              <img
                src={cert.image}
                alt={`${cert.name} ${certLabel}`}
                title={`${cert.name} ${certLabel}`}
                className="w-full h-full object-contain object-top"
              />
            </div>
            <div className="mt-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[14px] md:text-[15px] font-bold text-foreground-950 leading-snug break-keep">{cert.name}</p>
                <span className="shrink-0 w-6 h-6 flex items-center justify-center rounded-md bg-secondary-100 text-secondary-900 opacity-0 group-hover:opacity-100 transition-opacity">
                  <i className="ri-zoom-in-line text-[13px]" />
                </span>
              </div>
              <p className="mt-1 text-[11px] md:text-[12px] text-foreground-600">{cert.regNo}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-foreground-700">
                <span className="px-1.5 py-0.5 rounded bg-accent-100 text-accent-900 font-medium">{cert.category}</span>
                <span className="text-foreground-500">{cert.date}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-foreground-950/80 flex items-center justify-center p-4 md:p-8"
          role="button"
          tabIndex={-1}
          aria-label="등록증 닫기"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-[640px] max-h-[88vh] bg-background-50 rounded-lg overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-4 md:px-5 py-3.5 border-b border-background-200">
              <div>
                <p className="text-[13px] md:text-sm font-semibold text-foreground-950 leading-snug break-keep">
                  {active.name} {certLabel}
                </p>
                <p className="mt-0.5 text-[11px] md:text-[12px] text-foreground-600">
                  {active.regNo} · {active.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-background-100 text-foreground-700 hover:bg-background-200 hover:text-foreground-950 cursor-pointer transition-colors"
                aria-label="닫기"
              >
                <i className="ri-close-line text-base" />
              </button>
            </div>
            <div className="flex-1 min-h-0 bg-background-100 p-3 md:p-4 overflow-auto">
              <img
                src={active.image}
                alt={`${active.name} ${certLabel} 원본`}
                title={`${active.name} ${certLabel} 원본`}
                className="w-full h-auto object-contain object-top rounded-md bg-background-50"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}