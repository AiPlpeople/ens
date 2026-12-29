import type { ProductFeature } from '@/mocks/products';

/** 아이콘과 한 문장으로 된 특징 카드 */
export default function FeatureCard({ feature }: { feature: ProductFeature }) {
  return (
    <li className={`flex-1 flex items-center gap-4 rounded-lg border border-background-200 bg-white px-5 py-4 ${feature.wide ? 'lg:col-span-2' : ''}`}>
      <span className="w-12 h-12 shrink-0 flex items-center justify-center rounded-md bg-brand-light text-brand text-2xl">
        <i className={feature.icon} />
      </span>
      <p className="text-sm md:text-[15px] text-foreground-800 leading-relaxed break-keep">{feature.text}</p>
    </li>
  );
}
