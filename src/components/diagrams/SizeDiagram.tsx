import { C } from './colors';
import { Canvas, Line, T } from './kit';

export type SizeSpec = {
  label: string;
  /** 표시할 치수(mm). 범위는 '900 ~ 1000'처럼 적습니다. */
  w: string;
  d: string;
  h: string;
  /** 문을 나누는 단 수 */
  tiers: number;
  /** 큰 제품이 그림 밖으로 나갈 때만 줄입니다. 함께 놓는 그림끼리는 같은 값을 씁니다. */
  scale?: number;
};

/** 범위로 적힌 치수는 큰 값을 기준으로 그립니다. */
const max = (value: string) => Math.max(...value.split('~').map((v) => Number(v.trim())));

/** 사양표의 치수를 비율대로 그린 외형도 */
export default function SizeDiagram({ size }: { size: SizeSpec }) {
  const k = size.scale ?? 0.115;
  const w = max(size.w) * k;
  const h = max(size.h) * k;
  const dx = max(size.d) * k * 0.62;
  const dy = max(size.d) * k * 0.26;
  const x = (560 - w - dx) / 2 + 14;
  const y = 48 + dy;
  const stroke = { stroke: C.dark, strokeWidth: 2, strokeLinejoin: 'round' as const };
  const tier = h / size.tiers;
  return (
    <figure className="rounded-lg border border-background-200 bg-white overflow-hidden">
      <Canvas w={560} h={464} label={`${size.label} 외형 치수: 폭 ${size.w}, 깊이 ${size.d}, 높이 ${size.h} mm`}>
        <path d={`M${x} ${y}l${dx} ${-dy}h${w}l${-dx} ${dy}z`} fill="#fff" {...stroke} />
        <path d={`M${x + w} ${y}l${dx} ${-dy}v${h}l${-dx} ${dy}z`} fill="#D5DDE4" {...stroke} />
        <rect x={x} y={y} width={w} height={h} fill={C.pale} {...stroke} />
        {Array.from({ length: size.tiers }, (_, i) => (
          <g key={i}>
            {i > 0 && <path d={`M${x} ${y + tier * i}h${w}`} {...stroke} />}
            <path d={`M${x + w - 9} ${y + tier * i + tier / 2 - 8}v16`} stroke={C.dark} strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
        <rect x={x + w * 0.2} y={y + tier * 0.28} width={w * 0.42} height={Math.min(tier * 0.36, 24)} rx={2} fill={C.brand} />
        <Line d={[[x - 26, y], [x - 26, y + h]]} width={1.8} start="arrow" end="arrow" />
        <T x={x - 40} y={y + h / 2} anchor="end" size={16} weight={700} fill={C.brand}>{['H', size.h]}</T>
        <Line d={[[x, y + h + 24], [x + w, y + h + 24]]} width={1.8} start="arrow" end="arrow" />
        <T x={x + w / 2} y={y + h + 50} size={16} weight={700} fill={C.brand}>{`W ${size.w}`}</T>
        <Line d={[[x + w + 16, y + h + 16], [x + w + dx + 16, y + h - dy + 16]]} width={1.8} start="arrow" end="arrow" />
        <T x={x + w + dx / 2 + 26} y={y + h - dy / 2 + 40} anchor="start" size={16} weight={700} fill={C.brand}>{`D ${size.d}`}</T>
      </Canvas>
      <figcaption className="border-t border-background-200 bg-background-100 px-4 py-2.5 text-center text-[13px] md:text-sm font-medium text-foreground-800">{size.label}</figcaption>
    </figure>
  );
}
