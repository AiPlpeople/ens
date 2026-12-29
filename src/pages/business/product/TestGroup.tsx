import type { ProductImage, ProductTest } from '@/mocks/products';

const open = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Report({ image }: { image: ProductImage }) {
  return (
    <figure className="row-span-2 grid grid-rows-subgrid gap-y-0 rounded-lg border border-background-200 bg-white overflow-hidden">
      <a href={image.src} {...open} aria-label={`${image.alt} 크게 보기`} className="flex items-center justify-center p-3 md:p-4 cursor-pointer">
        <img src={image.src} alt={image.alt} loading="lazy" className="max-w-full h-auto object-contain" />
      </a>
      <figcaption className="min-h-[124px] border-t border-background-200 bg-background-100 px-3.5 py-3">
        <span className="block text-sm md:text-[15px] font-semibold text-foreground-950 break-keep">{image.caption}</span>
        <ul className="mt-1.5 space-y-0.5">
          {image.points?.map((text) => (
            <li key={text} className="text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">{text}</li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

function Photo({ image, className }: { image: ProductImage; className: string }) {
  return (
    <a href={image.src} {...open} aria-label={`${image.alt} 크게 보기`} className={`group relative block overflow-hidden rounded-lg bg-foreground-950 cursor-pointer ${className}`}>
      <img src={image.src} alt={image.alt} title={image.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3.5 pt-8 pb-2.5 text-[13px] font-medium text-white break-keep">{image.caption}</span>
    </a>
  );
}

/** 같은 시험의 성적서와 현장 사진을 한 상자에 묶어 보여 줍니다. */
export default function TestGroup({ title, items, reports, photos }: ProductTest) {
  // 성적서와 사진 칸을 합쳐 항상 3칸을 채웁니다.
  const wide = reports.length + photos.length < 3;
  return (
    <div className="rounded-xl border border-background-300 border-t-[3px] border-t-brand bg-background-100 p-4 md:p-6 grid gap-5 lg:grid-cols-4 lg:gap-6">
      <div>
        <h3 className="font-heading text-lg md:text-xl font-bold text-foreground-950 break-keep">{title}</h3>
        <ul className="mt-3 space-y-2">
          {items.map((text) => (
            <li key={text} className="flex items-start gap-2 text-[13px] md:text-sm text-foreground-800 leading-relaxed break-keep">
              <span className="mt-[0.6em] w-1.5 h-1.5 shrink-0 rounded-full bg-accent-500" />
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {reports.map((image) => <Report key={image.src} image={image} />)}
        {photos.map((column, i) => {
          // 모바일은 두 칸이라, 성적서 옆에 못 들어가는 사진은 아랫줄 전체를 씁니다.
          const below = reports.length + i >= 2;
          return (
            <div
              key={column[0].src}
              className={`grid gap-3 md:gap-4 ${below ? `col-span-2 md:col-span-1 md:row-span-2 md:grid-cols-1 ${column.length > 1 ? 'grid-cols-2' : ''}` : `row-span-2 ${wide ? 'md:col-span-2' : ''}`}`}
            >
              {column.map((image) => (
                <Photo key={image.src} image={image} className={below ? 'aspect-[4/3] md:aspect-auto' : ''} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
