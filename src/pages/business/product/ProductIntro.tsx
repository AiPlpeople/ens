import type { ProductIntroContent } from '@/mocks/products';
import FeatureCard from './FeatureCard';

/** 제품 사진과 특징, 핵심 사양을 한눈에 보여 주는 첫 구역 */
export default function ProductIntro({ title = '개요', paragraph, images = [], photo, imageWidth, features, specs }: ProductIntroContent) {
  const heading = (
    <>
      <h2 className="font-heading text-xl md:text-[28px] font-bold leading-snug text-brand break-keep">{title}</h2>
      {paragraph && <p className="mt-3 text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">{paragraph}</p>}
    </>
  );
  const captioned = images.some((image) => image.caption);
  return (
    <section className="space-y-5 md:space-y-6">
      {images.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          <div className="lg:col-span-7 flex items-center justify-center gap-4 md:gap-8 rounded-lg border border-background-200 bg-gradient-to-br from-brand-light via-background-100 to-background-200 p-6 md:p-10 min-h-[280px] md:min-h-[420px]">
            {images.map((image) => (
              <figure key={image.src} className="min-w-0 flex flex-col items-center">
                <img
                  src={image.src}
                  alt={image.alt}
                  title={image.alt}
                  style={imageWidth ? { maxWidth: `min(100%, ${imageWidth}px)` } : undefined}
                  className={`max-w-full w-auto h-auto object-contain ${captioned ? 'max-h-[370px]' : 'max-h-[420px]'} ${photo ? 'rounded-md shadow-md' : 'mix-blend-multiply'}`}
                />
                {image.caption && <figcaption className="mt-3 text-[13px] font-medium text-foreground-700">{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
          <div className="lg:col-span-5 flex flex-col">
            {heading}
            <ul className="mt-4 md:mt-5 flex-1 flex flex-col gap-3">
              {features.map((feature) => <FeatureCard key={feature.text} feature={feature} />)}
            </ul>
          </div>
        </div>
      ) : (
        <div>
          {heading}
          <ul className={`mt-4 md:mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 ${features.length > 4 ? 'lg:grid-cols-3' : ''}`}>
            {features.map((feature) => <FeatureCard key={feature.text} feature={feature} />)}
          </ul>
        </div>
      )}
      {specs && (
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-lg overflow-hidden border border-background-200 bg-background-200">
          {specs.map((spec) => (
            <div key={spec.label} className="bg-white px-4 py-5 md:px-6 md:py-6">
              <dt className="text-[13px] text-foreground-600">{spec.label}</dt>
              <dd className="mt-1.5 font-heading text-lg md:text-2xl font-bold text-foreground-950 break-keep">
                {spec.value}
                {spec.unit && <span className="ml-1 text-[13px] md:text-base font-medium text-foreground-600">{spec.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
