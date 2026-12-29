import ProductDiagram from '@/components/diagrams/ProductDiagram';
import type { ProductImage, ProductSection, ProductTable } from '@/mocks/products';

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

function Images({ images }: { images: ProductImage[] }) {
  const layout = images.length === 1 ? '' : images.length === 2 ? 'md:grid-cols-2' : images.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid grid-cols-1 gap-4 md:gap-5 ${layout}`}>
      {images.map((image) => (
        <figure key={image.src} className="flex flex-col rounded-lg border border-background-200 bg-white overflow-hidden">
          <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${image.alt} 크게 보기`} className="flex-1 flex items-center justify-center p-3 md:p-5 cursor-pointer">
            <img src={image.src} alt={image.alt} loading="lazy" className="max-w-full max-h-[520px] w-auto h-auto object-contain" />
          </a>
          {image.caption && (
            <figcaption className={`border-t border-background-200 bg-background-100 px-4 py-2.5 ${image.points ? 'md:min-h-[116px]' : 'text-center'}`}>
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

export default function ProductSections({ sections }: { sections: ProductSection[] }) {
  return (
    <div className="bg-background-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-14 md:space-y-20">
        {sections.map((section) => (
          <section key={section.title} className="space-y-6">
            <h2 className="font-heading text-xl md:text-[28px] font-bold leading-snug text-brand break-keep">{section.title}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className="max-w-4xl text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">{text}</p>
            ))}
            {section.bullets && (
              <ul className="max-w-4xl space-y-2.5">
                {section.bullets.map((text) => (
                  <li key={text} className="flex items-start gap-2.5 text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">
                    <span className="mt-[0.65em] w-1.5 h-1.5 shrink-0 rounded-full bg-accent-500" />
                    {text}
                  </li>
                ))}
              </ul>
            )}
            {section.groups && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {section.groups.map((group) => (
                  <div key={group.title} className="rounded-lg border border-background-200 bg-background-100 p-5">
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
            {section.images && <Images images={section.images} />}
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
