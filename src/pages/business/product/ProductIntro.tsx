import type { ProductIntroContent } from '@/mocks/products';

/** 제품 사진과 특징, 핵심 사양을 한눈에 보여 주는 첫 구역 */
export default function ProductIntro({ image, features, specs }: ProductIntroContent) {
  return (
    <section className="space-y-5 md:space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
        <div className="lg:col-span-7 flex items-center justify-center rounded-lg border border-background-200 bg-gradient-to-br from-brand-light via-background-100 to-background-200 p-6 md:p-10 min-h-[280px] md:min-h-[420px]">
          <img src={image.src} alt={image.alt} title={image.alt} className="max-w-full max-h-[420px] w-auto h-auto object-contain mix-blend-multiply" />
        </div>
        <div className="lg:col-span-5 flex flex-col">
          <h2 className="font-heading text-xl md:text-[28px] font-bold leading-snug text-brand">개요</h2>
          <ul className="mt-4 md:mt-5 flex-1 flex flex-col gap-3">
            {features.map((feature) => (
              <li key={feature.text} className="flex-1 flex items-center gap-4 rounded-lg border border-background-200 bg-white px-5 py-4">
                <span className="w-12 h-12 shrink-0 flex items-center justify-center rounded-md bg-brand-light text-brand text-2xl">
                  <i className={feature.icon} />
                </span>
                <p className="text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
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
    </section>
  );
}
