import type { ClientLogo } from '@/mocks/pages';

type ClientLogoWallProps = {
  id: string;
  eyebrow: string;
  title: string;
  desc: string;
  note?: string;
  clients: ClientLogo[];
  tone?: 'plain' | 'muted';
  emptyText?: string;
};

export default function ClientLogoWall({
  id,
  eyebrow,
  title,
  desc,
  note,
  clients,
  tone = 'plain',
  emptyText = '고객사 로고를 순차적으로 업데이트하고 있습니다.',
}: ClientLogoWallProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-32 py-14 md:py-20 ${tone === 'muted' ? 'bg-background-100' : 'bg-background-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <p className="font-label text-accent-600 text-sm mb-3">{eyebrow}</p>
            <div className="flex items-end gap-2.5 flex-wrap">
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-foreground-950">
                {title}
              </h2>
              {clients.length > 0 && (
                <span className="px-2.5 py-1 rounded-full bg-secondary-100 text-secondary-900 text-[11px] whitespace-nowrap mb-1">
                  {clients.length}개사
                </span>
              )}
            </div>
            <p className="mt-3 text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep max-w-2xl">
              {desc}
            </p>
          </div>
          {note && (
            <p className="text-[11px] md:text-xs text-foreground-500 whitespace-nowrap">{note}</p>
          )}
        </div>

        {clients.length > 0 ? (
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {clients.map((client) => (
              <li
                key={`${id}-${client.name}`}
                className="reveal group bg-background-50 border border-background-200 rounded-lg overflow-hidden hover:border-accent-300 transition-colors"
              >
                <div className="w-full h-[88px] md:h-[104px] flex items-center justify-center px-4 py-4">
                  <img
                    src={client.logo}
                    alt={`${client.name} 로고`}
                    title={`${client.name} 고객사 로고`}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                  />
                </div>
                <div className="border-t border-background-200 px-2 py-2.5 text-center bg-background-50">
                  <span className="text-[11px] md:text-xs text-foreground-700 group-hover:text-foreground-950 transition-colors">
                    {client.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-lg border border-dashed border-background-300 bg-background-50 px-6 py-12 text-center">
            <span className="inline-flex w-12 h-12 items-center justify-center rounded-full bg-secondary-100 text-secondary-900 text-xl">
              <i className="ri-image-add-line" />
            </span>
            <p className="mt-4 font-heading text-base font-bold text-foreground-950">{title} 로고 준비 중</p>
            <p className="mt-2 text-[13px] text-foreground-600 leading-relaxed break-keep">{emptyText}</p>
          </div>
        )}
      </div>
    </section>
  );
}