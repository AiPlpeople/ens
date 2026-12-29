import { Link } from 'react-router-dom';
import { contactInfo } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

type PageCtaProps = {
  title: string;
  desc: string;
  phone?: string;
};

export default function PageCta({ title, desc, phone }: PageCtaProps) {
  const tel = phone ? { value: phone } : contactInfo.find((c) => c.icon === 'ri-phone-line');

  return (
    <section className="bg-background-100 px-4 md:px-6 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-lg bg-accent-50 border border-accent-100 px-6 py-9 md:px-12 md:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="max-w-2xl">
            <p className="font-label text-accent-700 text-xs md:text-sm tracking-[0.16em] mb-3">CONTACT</p>
            <h2 className="font-heading text-xl md:text-[30px] font-bold leading-snug text-brand break-keep">{title}</h2>
            <p className="mt-3 text-[13px] md:text-sm text-foreground-700 leading-relaxed break-keep"><Lines text={desc} /></p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/support/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
              영업 · 견적 문의
            </Link>
            <a
              href={`tel:${(tel?.value ?? '031-481-8611').replace(/-/g, '')}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-md border border-foreground-300 bg-background-50 text-foreground-800 hover:border-accent-400 hover:text-accent-700 text-sm whitespace-nowrap cursor-pointer transition-colors"
            >
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-line" /></span>
              {tel?.value ?? '031-481-8611'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}