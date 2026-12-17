import { Link } from 'react-router-dom';
import { businessCategories } from '@/mocks/home';

type BusinessCardsProps = {
  compact?: boolean;
};

export default function BusinessCards({ compact = false }: BusinessCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {businessCategories.map((c, i) => (
        <Link
          key={c.slug}
          to={`/business/${c.slug}`}
          className="reveal group flex flex-col bg-background-50 border border-background-200 rounded-lg overflow-hidden hover:border-accent-300 cursor-pointer transition-colors"
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          <div className={`relative w-full ${compact ? 'h-44' : 'h-48 md:h-52'} overflow-hidden bg-secondary-100`}>
            <img
              src={c.image}
              alt={`${c.name} 제품 이미지`}
              title={`${c.name} · 이엔에스일렉트릭`}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] whitespace-nowrap ${
                c.tag === '대표 제품'
                  ? 'bg-accent-500 text-background-50 font-medium'
                  : 'bg-primary-950/85 text-primary-100'
              }`}
            >
              {c.tag}
            </span>
          </div>
          <div className="flex flex-col flex-1 p-5">
            <h3 className="font-heading text-base md:text-[17px] font-bold text-foreground-950">{c.name}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-foreground-600 break-keep line-clamp-3">{c.summary}</p>
            <div className="mt-auto pt-4 flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5 min-w-0">
                {c.certifications.slice(0, 2).map((cert) => (
                  <span key={cert} className="px-2 py-1 rounded bg-secondary-100 text-secondary-900 text-[10px] whitespace-nowrap">{cert}</span>
                ))}
              </div>
              <span className="shrink-0 inline-flex items-center gap-0.5 text-[12px] font-medium text-accent-700 group-hover:text-accent-600 whitespace-nowrap transition-colors">
                자세히
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-s-line" /></span>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}