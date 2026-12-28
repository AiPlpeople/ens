import { useEffect } from 'react';

export interface CertificatePreviewItem {
  name: string;
  no: string;
  image: string;
}

interface CertificatePreviewProps {
  item: CertificatePreviewItem;
  onClose: () => void;
}

/** 인증서 원본을 크게 보여 주는 창입니다. 바깥쪽을 누르거나 Esc 키로 닫습니다. */
export default function CertificatePreview({ item, onClose }: CertificatePreviewProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} 원본`}
      className="fixed inset-0 z-50 bg-foreground-950/70 px-4 py-8 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-background-50 rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-background-200">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-foreground-950 truncate">{item.name}</p>
            <p className="text-[10px] text-foreground-500 truncate">{item.no}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md border border-background-200 text-foreground-700 hover:border-accent-400 hover:text-accent-700 cursor-pointer transition-colors"
            aria-label="인증서 닫기"
          >
            <i className="ri-close-line" />
          </button>
        </div>
        <div className="bg-background-100 p-3 md:p-5">
          <img
            src={item.image}
            alt={`이엔에스일렉트릭 ${item.name} 인증서 원본`}
            title={`이엔에스일렉트릭 ${item.name} 인증서`}
            className="w-full max-h-[70vh] object-contain"
          />
        </div>
      </div>
    </div>
  );
}
