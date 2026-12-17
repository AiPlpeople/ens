import type { BookletPage } from '@/mocks/booklet';

type BookPageProps = {
  page: BookletPage;
  pageNo: number;
};

const pad = 'p-[18px] sm:p-[22px] md:p-[clamp(20px,2.6vw,38px)]';

export default function BookPage({ page, pageNo }: BookPageProps) {
  const pageMark =
    page.kind === 'cover' ? null : (
      <span className="pointer-events-none absolute bottom-2 right-3 font-display text-[9.5px] tracking-[0.16em] text-foreground-400 md:bottom-3 md:right-4">
        {String(pageNo).padStart(2, '0')}
      </span>
    );

  if (page.kind === 'cover') {
    return (
      <div className="relative flex h-full w-full flex-col overflow-hidden bg-primary-950 text-background-50">
        <div className="pointer-events-none absolute -right-24 -top-24 w-[240px] h-[240px] rounded-full bg-accent-500/20" />
        <div className="pointer-events-none absolute -left-16 bottom-0 w-[180px] h-[180px] rounded-full border border-background-50/10" />

        <div className={`relative flex h-full flex-1 flex-col justify-between ${pad}`}>
          <div className="flex items-start justify-between gap-3">
            <p className="font-label text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-background-50/70 break-keep">
              {page.kicker}
            </p>
            <p className="font-display text-[11px] md:text-[12px] tracking-[0.16em] text-accent-300">{page.year}</p>
          </div>

          <div className="mt-6">
            <p className="font-heading text-[clamp(11px,1.3vw,16px)] font-semibold text-accent-300 break-keep">
              {page.slogan}
            </p>
            <h2
              className="mt-3 font-heading text-[clamp(28px,4.1vw,56px)] font-extrabold leading-[1.14] tracking-[-0.035em] break-keep"
              style={{ textShadow: '4px 4px 0 oklch(var(--accent-600) / 0.85)' }}
            >
              {page.title}
              <br />
              {page.titleAccent}
            </h2>
            <span className="mt-5 block h-[3px] w-16 bg-accent-500" />
            <p className="mt-4 max-w-[24ch] text-[clamp(11px,1.08vw,15px)] leading-[1.85] text-background-50/70 break-keep">
              {page.lead}
            </p>
          </div>

          <div className="mt-8 flex items-end justify-between gap-3 border-t border-background-50/20 pt-4">
            <div>
              <p className="font-heading text-[clamp(12px,1.3vw,18px)] font-bold break-keep">{page.candidate}</p>
              <p className="mt-1 text-[10px] md:text-[11px] text-background-50/55 break-keep">{page.note}</p>
            </div>
            <span className="w-9 h-9 shrink-0 flex items-center justify-center bg-accent-500 text-primary-950 text-base">
              <i className="ri-arrow-right-up-line" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (page.kind === 'quote') {
    return (
      <div className={`relative flex h-full w-full flex-col bg-background-50 ${pad}`}>
        <div className="flex items-center gap-2">
          <span className="block w-6 h-[2px] bg-accent-500" />
          <span className="font-label text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-accent-700">
            {page.label}
          </span>
        </div>

        <h2
          className="mt-5 font-heading text-[clamp(19px,2.4vw,33px)] font-extrabold leading-[1.35] tracking-[-0.02em] text-foreground-950 break-keep"
          style={{ textShadow: '2px 2px 0 oklch(var(--accent-300) / 0.45)' }}
        >
          {page.quote}
        </h2>

        <div className="mt-5 space-y-[clamp(7px,0.95vw,13px)] border-t border-background-200 pt-5">
          {page.paragraphs.map((p) => (
            <p
              key={p}
              className="text-[clamp(11.5px,1.1vw,16px)] leading-[1.95] text-foreground-700 break-keep"
            >
              {p}
            </p>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <div>
            <p className="font-heading text-[clamp(12px,1.3vw,17px)] font-bold text-foreground-950 break-keep">
              {page.signature}
            </p>
            <p className="mt-1 text-[10px] md:text-[11px] text-foreground-500 break-keep">{page.role}</p>
          </div>
          <span className="w-10 h-10 shrink-0 flex items-center justify-center border border-accent-300 text-accent-700 font-heading text-base">
            印
          </span>
        </div>
        {pageMark}
      </div>
    );
  }

  if (page.kind === 'pledge') {
    return (
      <div className={`relative flex h-full w-full flex-col bg-background-50 ${pad}`}>
        <header>
          <div className="flex items-center gap-2.5">
            <span
              className="flex w-9 h-9 md:w-10 md:h-10 items-center justify-center bg-primary-950 font-heading text-[12px] md:text-[13px] font-bold text-background-50"
              style={{ boxShadow: '3px 3px 0 0 oklch(var(--accent-500))' }}
            >
              {page.no}
            </span>
            <span className="font-label text-[9.5px] md:text-[10.5px] tracking-[0.18em] uppercase text-foreground-500 break-keep">
              {page.tag}
            </span>
          </div>

          <h2 className="mt-4 font-heading text-[clamp(16px,2vw,28px)] font-extrabold leading-[1.32] tracking-[-0.02em] text-foreground-950 break-keep">
            {page.title}
          </h2>
          <p className="mt-2.5 text-[clamp(11.5px,1.1vw,15.5px)] leading-[1.85] text-foreground-600 break-keep">
            {page.lead}
          </p>
        </header>

        <ul className="mt-4 flex flex-1 flex-col justify-between divide-y divide-background-200 border-t border-background-200 md:mt-5">
          {page.items.map((item) => (
            <li key={item} className="flex items-start gap-3 py-[clamp(7px,0.95vw,13px)]">
              <span className="mt-[0.6em] block w-[6px] h-[6px] shrink-0 bg-primary-700" />
              <span className="text-[clamp(11.5px,1.14vw,16.5px)] font-medium leading-[1.7] text-foreground-900 break-keep">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {page.highlight && (
          <div className="mt-4 flex items-center gap-3 border-l-[3px] border-accent-500 bg-secondary-100 px-3 py-2.5">
            <span className="font-heading text-[clamp(15px,1.85vw,25px)] font-extrabold leading-none text-primary-900 whitespace-nowrap">
              {page.highlight.value}
            </span>
            <span className="text-[clamp(10px,0.94vw,12.5px)] leading-snug text-secondary-900 break-keep">
              {page.highlight.label}
            </span>
          </div>
        )}

        {page.footnote && (
          <p className="mt-2.5 text-[10px] md:text-[11px] leading-relaxed text-foreground-400 break-keep">
            {page.footnote}
          </p>
        )}
        {pageMark}
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
      <img
        src={page.image}
        alt={`${page.title} 배경 이미지`}
        title={`${page.title} · 공약 책자`}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground-950/88 via-foreground-950/78 to-primary-950/95" />

      <div className={`relative flex h-full flex-col justify-between text-background-50 ${pad}`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="block w-6 h-[2px] bg-accent-400" />
            <span className="font-label text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-accent-300">
              {page.label}
            </span>
          </div>
          <h2 className="mt-4 font-heading text-[clamp(17px,2.15vw,30px)] font-extrabold leading-[1.32] break-keep">
            {page.title}
          </h2>
          <p className="mt-4 font-heading text-[clamp(12px,1.45vw,19px)] font-semibold leading-[1.6] text-accent-200 break-keep">
            {page.quote}
          </p>
          <p className="mt-4 text-[clamp(11px,1.04vw,14.5px)] leading-[1.9] text-background-50/80 break-keep">
            {page.body}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-background-50/25 pt-4">
          {page.contact.map((c) => (
            <span key={c.label} className="flex flex-col">
              <span className="text-[10px] text-background-50/55">{c.label}</span>
              <span className="text-[clamp(11px,1.02vw,14px)] font-semibold break-keep">{c.value}</span>
            </span>
          ))}
        </div>
        {pageMark}
      </div>
    </div>
  );
}