type LangToggleProps = {
  className?: string;
};

/** 국문/영문 전환 버튼. 영문 페이지가 완성되면 ENG에 연결합니다. */
export default function LangToggle({ className = '' }: LangToggleProps) {
  return (
    <div
      role="group"
      aria-label="언어 선택"
      className={`flex items-center rounded-full border border-background-300 bg-background-50 p-0.5 text-[11.5px] font-semibold leading-none ${className}`}
    >
      <button
        type="button"
        aria-pressed="true"
        className="px-2.5 py-1.5 rounded-full bg-brand text-white cursor-default"
      >
        KOR
      </button>
      <button
        type="button"
        aria-pressed="false"
        title="영문 페이지 준비 중"
        className="px-2.5 py-1.5 rounded-full text-foreground-600 hover:text-brand cursor-pointer transition-colors"
      >
        ENG
      </button>
    </div>
  );
}
