import type { ReactNode } from 'react';

type TitleRowProps = {
  title: ReactNode;
  /** 제목 바로 옆에 붙는 설명. PC에서는 배열 한 칸이 한 줄이 됩니다. */
  desc?: string[];
  titleClass: string;
  as?: 'h2' | 'h3';
};

/** 제목 오른쪽에 설명을 같은 간격(21px)과 크기(14px)로 붙여 보여 줍니다. 모바일에서는 설명이 제목 아래로 내려갑니다. */
export default function TitleRow({ title, desc, titleClass, as: Tag = 'h2' }: TitleRowProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-[21px]">
      <Tag className={`lg:shrink-0 font-heading font-bold break-keep ${titleClass}`}>{title}</Tag>
      {desc && (
        <p className="lg:relative lg:top-[3px] text-sm text-foreground-700 leading-[21px] break-keep">
          {desc.map((line, i) => (
            <span key={line} className="lg:block">
              {i > 0 && ' '}
              {line}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
