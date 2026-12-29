import { Link } from 'react-router-dom';
import { photoForContext } from '@/utils/photos';
import Lines from '@/components/feature/Lines';

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  desc: string;
  image?: string;
  breadcrumb: Crumb[];
};

export default function PageHero({ eyebrow, title, desc, image, breadcrumb }: PageHeroProps) {
  const resolvedImage = image?.startsWith(`${import.meta.env.BASE_URL}images/`)
    ? image
    : image
      ? photoForContext(`${eyebrow} ${title} ${desc} ${image}`)
      : undefined;

  return (
    <section className="relative w-full bg-background-50 border-b border-background-200 overflow-hidden">
      <div className="relative w-full max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-10 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-[11px] md:text-xs text-foreground-500 mb-5">
              {breadcrumb.map((c, i) => (
                <span key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                  {i > 0 && <span className="w-3 h-3 flex items-center justify-center text-foreground-400"><i className="ri-arrow-right-s-line" /></span>}
                  {c.href ? (
                    <Link to={c.href} className="hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors">{c.label}</Link>
                  ) : (
                    <span className="text-foreground-900 whitespace-nowrap">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>

            <p className="font-label text-accent-600 text-xs md:text-sm tracking-[0.16em] uppercase mb-3">{eyebrow}</p>
            <h1 className="font-heading text-[26px] leading-[1.3] md:text-[40px] font-bold text-brand max-w-3xl break-keep">
              {title}
            </h1>
            <p className="mt-4 md:mt-5 text-[13px] md:text-[15px] text-foreground-700 leading-relaxed break-keep"><Lines text={desc} /></p>
          </div>

          {resolvedImage && (
            <div className="lg:col-span-5 w-full">
              <div className="w-full h-40 md:h-56 rounded-lg overflow-hidden bg-background-100 border border-background-200">
                <img
                  src={resolvedImage}
                  alt={title}
                  title={`${title} · 이엔에스일렉트릭`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}