import ProductDiagram from '@/components/diagrams/ProductDiagram';
import SizeDiagram from '@/components/diagrams/SizeDiagram';
import FeatureCard from './FeatureCard';
import ProductIntro from './ProductIntro';
import TestGroup from './TestGroup';
import type { ProductContent, ProductImage, ProductIntroContent, ProductSection, ProductTable } from '@/mocks/products';

/** 짧은 항목이 여러 개면 번호 카드로, 문장이면 글머리표로 보여 줍니다. */
function Bullets({ items }: { items: string[] }) {
  if (items.length >= 6 && items.every((text) => text.length <= 22)) {
    return (
      <ol className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {items.map((text, i) => (
          <li key={text} className="rounded-lg border border-background-200 bg-white px-4 py-4 md:px-5">
            <span className="font-label text-[13px] font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-1 text-sm md:text-[15px] font-medium text-foreground-900 leading-snug break-keep">{text}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="max-w-4xl space-y-2.5">
      {items.map((text) => (
        <li key={text} className="flex items-start gap-2.5 text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">
          <span className="mt-[0.65em] w-1.5 h-1.5 shrink-0 rounded-full bg-accent-500" />
          {text}
        </li>
      ))}
    </ul>
  );
}

function Table({ caption, head, rows }: ProductTable) {
  const columns = rows[0].length;
  return (
    <div className="min-w-0">
      {caption && <h3 className="mb-3 font-heading text-[15px] md:text-base font-bold text-foreground-950">{caption}</h3>}
      <div className="overflow-x-auto rounded-lg border border-background-300">
        <table className={`w-full border-collapse text-[13px] md:text-[14px] leading-relaxed ${columns > 4 ? 'min-w-[820px]' : columns > 2 ? 'min-w-[560px]' : ''}`}>
          {head && (
            <thead>
              <tr className="bg-accent-500 text-white">
                {head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 text-left font-semibold">{cell}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((row) => (
              <tr key={row.join('|')} className="border-t border-background-200 first:border-t-0">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={`h-${cell}`} scope="row" className="w-[130px] min-w-[130px] md:w-[26%] bg-background-100 px-4 py-3 text-left align-top font-medium text-foreground-900 whitespace-pre-line break-keep">
                      {cell}
                    </th>
                  ) : (
                    <td key={`${i}-${cell}`} className="px-4 py-3 align-top text-foreground-800 whitespace-pre-line break-keep">{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Images({ images, small }: { images: ProductImage[]; small?: boolean }) {
  // 같은 줄의 카드끼리 이미지 칸과 설명 칸의 높이를 맞춥니다.
  const captioned = images.some((image) => image.caption);
  const layout = small ? `grid-cols-2 md:grid-cols-3 ${images.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}` : images.length === 1 ? '' : images.length === 2 ? 'md:grid-cols-2' : images.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid gap-3 md:gap-5 ${small ? '' : 'grid-cols-1'} ${layout}`}>
      {images.map((image) => (
        <figure key={image.src} className={`rounded-lg border border-background-200 bg-white overflow-hidden ${captioned ? 'grid row-span-2 grid-rows-subgrid gap-y-0' : 'flex flex-col'}`}>
          <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${image.alt} 크게 보기`} className="flex-1 flex items-center justify-center p-3 md:p-5 cursor-pointer">
            <img src={image.src} alt={image.alt} loading="lazy" className="max-w-full max-h-[520px] w-auto h-auto object-contain" />
          </a>
          {image.caption && (
            <figcaption className={`border-t border-background-200 bg-background-100 px-4 py-2.5 ${image.points ? '' : 'text-center'}`}>
              <span className={image.points ? 'block pt-1 text-[15px] font-semibold text-foreground-950 break-keep' : 'text-[13px] text-foreground-700 break-keep'}>{image.caption}</span>
              {image.points && (
                <ul className="mt-2 pb-1.5 space-y-1">
                  {image.points.map((text) => (
                    <li key={text} className="flex items-start gap-2 text-[13px] text-foreground-700 leading-relaxed break-keep">
                      <span className="mt-[0.6em] w-1 h-1 shrink-0 rounded-full bg-accent-500" />
                      {text}
                    </li>
                  ))}
                </ul>
              )}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

function Gallery({ images, small }: { images: ProductImage[]; small?: boolean }) {
  const layout = images.length === 5 ? 'sm:grid-cols-3 lg:grid-cols-5' : small ? 'sm:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-3';
  return (
    <div className={`grid grid-cols-2 gap-3 md:gap-5 ${layout}`}>
      {images.map((image) => (
        <a key={image.src} href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${image.alt} 크게 보기`} className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-foreground-950 cursor-pointer">
          <img src={image.src} alt={image.alt} title={image.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3.5 pt-8 pb-2.5 text-[13px] font-medium text-white break-keep">{image.caption}</span>
        </a>
      ))}
    </div>
  );
}

export default function ProductSections({ badge, intro, sections }: { badge?: ProductContent['badge']; intro?: ProductIntroContent; sections: ProductSection[] }) {
  return (
    <div className="bg-background-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-14 md:space-y-20">
        {badge && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 rounded-lg border border-background-200 bg-white px-5 py-5 md:px-8 md:py-6">
            <img src={badge.image.src} alt={badge.image.alt} title={badge.image.alt} className="h-14 md:h-[68px] w-auto self-start sm:self-auto object-contain" />
            <div className="sm:border-l sm:border-background-300 sm:pl-7">
              <p className="font-heading text-base md:text-lg font-bold text-foreground-950 break-keep">{badge.title}</p>
              <p className="mt-1 text-[13px] md:text-sm text-foreground-700 break-keep">{badge.desc}</p>
            </div>
          </div>
        )}
        {intro && <ProductIntro {...intro} />}
        {sections.map((section) => (
          <section key={section.title} className="space-y-6">
            <h2 className="font-heading text-xl md:text-[28px] font-bold leading-snug text-brand break-keep">{section.title}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className="max-w-4xl text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">{text}</p>
            ))}
            {section.bullets && <Bullets items={section.bullets} />}
            {section.features && (
              <ul className={`grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 ${section.features.length > 4 ? 'lg:grid-cols-3' : ''}`}>
                {section.features.map((feature) => <FeatureCard key={feature.text} feature={feature} />)}
              </ul>
            )}
            {section.groups && (
              <div className={`grid grid-cols-1 gap-4 md:gap-5 ${section.groups.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} ${section.title === '키워드' && section.groups.length === 4 ? 'lg:grid-cols-4' : ''}`}>
                {section.groups.map((group) => (
                  <div key={group.title} className="rounded-lg border border-background-200 border-t-[3px] border-t-brand bg-white p-5">
                    <h3 className="font-heading text-[15px] md:text-base font-bold text-foreground-950 break-keep">{group.title}</h3>
                    <ul className="mt-2 space-y-1.5">
                      {group.items.map((text) => (
                        <li key={text} className="text-[13px] md:text-sm text-foreground-700 leading-relaxed break-keep">{text}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {section.diagrams?.map((name) => <ProductDiagram key={name} name={name} />)}
            {section.tests && (
              <div className="space-y-10 md:space-y-12">
                {section.tests.map((test) => <TestGroup key={test.title} {...test} />)}
              </div>
            )}
            {section.images && <Images images={section.images} small={section.smallImages} />}
            {section.gallery && <Gallery images={section.gallery} small={section.smallImages} />}
            {section.sizes && (
              <div className={`grid grid-cols-1 gap-4 md:gap-5 ${section.sizes.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
                {section.sizes.map((size) => <SizeDiagram key={size.label} size={size} />)}
              </div>
            )}
            {section.tables && (
              <div className={section.tables.length > 1 ? 'grid grid-cols-1 lg:grid-cols-2 gap-8' : ''}>
                {section.tables.map((table) => (
                  <Table key={table.caption ?? section.title} {...table} />
                ))}
              </div>
            )}
            {section.note && <p className="text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep">{section.note}</p>}
            {section.link && (
              <a
                href={section.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-sm font-medium cursor-pointer transition-colors"
              >
                {section.link.label}
                <i className="ri-external-link-line" />
              </a>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
