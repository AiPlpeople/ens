import type { ProductImage, ProductTest } from '@/mocks/products';

/** 원본이 작은 성적서와 사진을 늘어나 깨지지 않는 작은 카드로 보여 줍니다. PC에서는 높이만 맞추고 폭은 원본 비율을 따릅니다. */
export function TestCards({ reports = [], photos = [], large }: { reports?: ProductImage[]; photos?: ProductImage[]; large?: boolean }) {
  const cards = [...reports.map((image) => ({ image, photo: false })), ...photos.map((image) => ({ image, photo: true }))];
  return (
    <div className={large ? 'grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5' : 'grid grid-cols-2 gap-3 md:flex md:flex-wrap md:gap-4'}>
      {cards.map(({ image, photo }) => (
        <figure key={image.src} className={`flex flex-col rounded-lg border border-background-200 bg-white overflow-hidden ${photo || large ? '' : 'md:w-[180px]'}`}>
          <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${image.alt} 크게 보기`} className={`relative flex justify-center cursor-pointer ${large ? 'aspect-square' : 'h-[120px] md:h-[160px]'}`}>
            <img src={image.src} alt={image.alt} title={image.alt} loading="lazy" className={large ? `absolute inset-0 h-full w-full ${photo ? 'object-cover' : 'object-contain p-3'}` : photo ? 'h-full w-full object-cover md:w-auto md:max-w-none' : 'h-full w-full object-contain p-2'} />
          </a>
          <figcaption className="flex-1 border-t border-background-200 bg-background-100 px-3 py-2.5 md:w-0 md:min-w-full">
            <span className="block text-[13px] md:text-sm font-semibold text-foreground-950 break-keep">{image.caption}</span>
            {image.points && (
              <ul className="mt-1 space-y-0.5">
                {image.points.map((text) => (
                  <li key={text} className="text-[12px] md:text-[13px] text-foreground-700 leading-snug break-keep">{text}</li>
                ))}
              </ul>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** 같은 시험의 성적서와 현장 사진을 소제목 아래 작은 카드로 나란히 보여 줍니다. */
export default function TestGroup({ title, items, reports, photos }: ProductTest) {
  return (
    <div>
      <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950 break-keep">{title}</h3>
      <ul className="mt-2 space-y-1">
        {items.map((text) => (
          <li key={text} className="flex items-start gap-2 text-[13px] md:text-sm text-foreground-700 leading-relaxed break-keep">
            <span className="mt-[0.65em] w-1 h-1 shrink-0 rounded-full bg-accent-500" />
            {text}
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <TestCards reports={reports} photos={photos} />
      </div>
    </div>
  );
}
