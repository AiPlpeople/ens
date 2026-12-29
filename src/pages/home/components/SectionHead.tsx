import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import TitleRow from '@/components/feature/TitleRow';

type SectionHeadProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  desc?: string[];
  link?: { label: string; to: string };
};

export default function SectionHead({ index, eyebrow, title, desc, link }: SectionHeadProps) {
  return (
    <div className="reveal mb-9 md:mb-14">
      <div className="flex items-center justify-between gap-4 border-b border-foreground-200 pb-3.5">
        <p className="flex items-center gap-3 min-w-0">
          <span className="font-tech text-[13px] tracking-[0.18em] text-accent-600">{index}</span>
          <span className="w-px h-3 bg-foreground-300" />
          <span className="font-tech text-[11.5px] md:text-[12px] tracking-[0.26em] uppercase text-foreground-500 truncate">
            {eyebrow}
          </span>
        </p>
        {link && (
          <Link
            to={link.to}
            className="group shrink-0 inline-flex items-center gap-1.5 font-tech text-[11.5px] md:text-[12px] tracking-[0.14em] uppercase text-foreground-600 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
          >
            {link.label}
            <span className="w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <i className="ri-arrow-right-line" />
            </span>
          </Link>
        )}
      </div>

      <div className="mt-6 md:mt-8">
        <TitleRow
          title={title}
          titleClass="text-[24px] leading-[1.36] md:text-[34px] md:leading-[1.32] tracking-[-0.025em] text-brand"
          desc={desc}
        />
      </div>
    </div>
  );
}