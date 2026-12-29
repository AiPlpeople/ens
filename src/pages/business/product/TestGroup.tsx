import type { ProductImage, ProductTest } from '@/mocks/products';

/** 성적서와 사진을 같은 크기의 작은 카드로 보여 줍니다. 원본이 작아 크게 늘리면 깨집니다. */
export function TestCards({ reports = [], photos = [], small }: { reports?: ProductImage[]; photos?: ProductImage[]; small?: boolean }) {
  const cards = [...reports.map((image) => ({ image, photo: false })), ...photos.map((image) => ({ image, photo: true }))];
  return (
    <div className={`grid grid-cols-2 gap-3 md:gap-5 ${small ? 'sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5' : 'md:grid-cols-4'}`}>
      {cards.map(({ image, photo }) => (
        <figure key={image.src} className="flex flex-col rounded-lg border border-background-200 bg-white overflow-hidden">
          <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${image.alt} 크게 보기`} className="relative block aspect-square cursor-pointer">
            <img src={image.src} alt={image.alt} title={image.alt} loading="lazy" className={`absolute inset-0 w-full h-full ${photo ? 'object-cover' : 'object-contain p-3'}`} />
          </a>
          <figcaption className="flex-1 border-t border-background-200 bg-background-100 px-3.5 py-3">
            <span className="block text-sm font-semibold text-foreground-950 break-keep">{image.caption}</span>
            {image.points && (
              <ul className="mt-1 space-y-0.5">
                {image.points.map((text) => (
                  <li key={text} className="text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">{text}</li>
                ))}
              </ul>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** 같은 시험의 성적서와 현장 사진을 소제목 아래 같은 크기의 카드로 나란히 보여 줍니다. */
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
