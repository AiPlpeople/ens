import type { ReactNode } from 'react';
import { C } from './colors';

/** 제품 구성도를 그리는 공통 부품입니다. 아이콘은 모두 중심점(x, y)을 기준으로 그립니다. */

type P = { x: number; y: number; s?: number };

export function Canvas({ w = 1200, h, label, children }: { w?: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="block w-full h-auto select-none">
      {children}
    </svg>
  );
}

function At({ x, y, s = 1, children }: P & { children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
}

type TextProps = { x: number; y: number; children: string | string[]; size?: number; weight?: number; fill?: string; anchor?: 'start' | 'middle' | 'end' };

/** 여러 줄은 배열로 넘깁니다. 선 위에 놓여도 읽히도록 흰 테두리를 둡니다. */
export function T({ x, y, children, size = 17, weight = 600, fill = C.text, anchor = 'middle' }: TextProps) {
  const lines = Array.isArray(children) ? children : [children];
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} stroke="#fff" strokeWidth={fill === '#fff' ? 0 : 5} strokeLinejoin="round" paintOrder="stroke">
      {lines.map((text, i) => (
        <tspan key={text} x={x} dy={i === 0 ? 0 : size * 1.35}>{text}</tspan>
      ))}
    </text>
  );
}

type LineProps = { d: [number, number][]; color?: string; dash?: boolean; start?: 'arrow' | 'dot'; end?: 'arrow' | 'dot'; width?: number };

function Tip({ from, to, kind, color }: { from: [number, number]; to: [number, number]; kind: 'arrow' | 'dot'; color: string }) {
  if (kind === 'dot') return <circle cx={to[0]} cy={to[1]} r={5} fill={color} />;
  const angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return <path d="M0 0L-14 -7.5L-14 7.5Z" fill={color} transform={`translate(${to[0]} ${to[1]}) rotate(${angle})`} />;
}

export function Line({ d, color = C.brand, dash, start, end, width = 2.5 }: LineProps) {
  const pull = (from: [number, number], to: [number, number]): [number, number] => {
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    return [to[0] - ((to[0] - from[0]) / len) * 10, to[1] - ((to[1] - from[1]) / len) * 10];
  };
  const pts = [...d];
  if (end === 'arrow') pts[pts.length - 1] = pull(d[d.length - 2], d[d.length - 1]);
  if (start === 'arrow') pts[0] = pull(d[1], d[0]);
  return (
    <g>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dash ? '7 6' : undefined} />
      {start && <Tip from={d[1]} to={d[0]} kind={start} color={color} />}
      {end && <Tip from={d[d.length - 2]} to={d[d.length - 1]} kind={end} color={color} />}
    </g>
  );
}

/** 도면 치수선. at은 가로 치수면 y, 세로 치수면 x입니다. */
export function DimLine({ from, to, at, vertical, text, shift = 0 }: { from: number; to: number; at: number; vertical?: boolean; text: string; shift?: number }) {
  const mid = (from + to) / 2;
  const tick = (p: number) => (vertical ? `M${at - 5} ${p + 5}L${at + 5} ${p - 5}` : `M${p - 5} ${at + 5}L${p + 5} ${at - 5}`);
  return (
    <g>
      <path d={vertical ? `M${at} ${from}V${to}` : `M${from} ${at}H${to}`} stroke={C.line} strokeWidth={1.4} fill="none" />
      <path d={tick(from) + tick(to)} stroke={C.dark} strokeWidth={1.8} />
      <T x={vertical ? at + shift : mid + shift} y={vertical ? mid + 7 : at - 8} size={19} fill={C.sub}>{text}</T>
    </g>
  );
}

export function Zone({ x, y, w, h, title, dash }: { x: number; y: number; w: number; h: number; title?: string; dash?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={C.pale} stroke={C.soft} strokeWidth={1.5} strokeDasharray={dash ? '7 6' : undefined} />
      {title && <Tag x={x + w / 2} y={y} text={title} />}
    </g>
  );
}

export function Tag({ x, y, text, tone = 'brand' }: { x: number; y: number; text: string; tone?: 'brand' | 'navy' }) {
  const w = [...text].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 255 ? 17 : ch === ' ' ? 5 : 10.5), 34);
  return (
    <g>
      <rect x={x - w / 2} y={y - 18} width={w} height={36} rx={18} fill={tone === 'navy' ? C.navy : C.brand} />
      <T x={x} y={y + 6} fill="#fff">{text}</T>
    </g>
  );
}

export function Box({ x, y, w, h = 48, children }: { x: number; y: number; w: number; h?: number; children: string | string[] }) {
  const count = Array.isArray(children) ? children.length : 1;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill="#fff" stroke={C.mid} strokeWidth={1.5} />
      <T x={x} y={y + 6 - ((count - 1) * 16 * 1.35) / 2} size={16}>{children}</T>
    </g>
  );
}

const edge = { stroke: C.dark, strokeWidth: 2, strokeLinejoin: 'round' as const };

export function Monitor({ x, y, s, children }: P & { children?: ReactNode }) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-14 32h28l5 18h-38z" fill={C.edge} {...edge} />
      <rect x={-34} y={48} width={68} height={6} rx={3} fill={C.dark} />
      <rect x={-62} y={-46} width={124} height={80} rx={6} fill={C.dark} />
      <rect x={-55} y={-39} width={110} height={66} rx={2} fill="#fff" />
      {children ?? (
        <>
          <rect x={-55} y={-39} width={110} height={11} fill={C.brand} />
          <path d="M-46 16v-14h9v14zM-32 16v-24h9v24zM-18 16v-18h9v18z" fill={C.mid} />
          <polyline points="2,12 14,0 24,6 46,-14" fill="none" stroke={C.green} strokeWidth={3} />
          <path d="M-48 20h96" stroke={C.edge} strokeWidth={2} />
        </>
      )}
    </At>
  );
}

export function Pc({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={58} y={-46} width={36} height={96} rx={4} fill={C.navy} {...edge} />
      <path d="M65 -34h22M65 -25h22" stroke={C.mid} strokeWidth={3} />
      <circle cx={76} cy={34} r={4} fill={C.green} />
      <Monitor x={-16} y={-4} />
      <path d="M-74 56h112l8 14h-128z" fill={C.body} {...edge} />
      <path d="M-68 63h102" stroke={C.edge} strokeWidth={3} strokeDasharray="7 3" />
    </At>
  );
}

export function Server({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-34 -48l14 -12h62l-14 12z" fill={C.mid} {...edge} />
      <path d="M28 -48l14 -12v104l-14 12z" fill="#0E2748" {...edge} />
      <rect x={-34} y={-48} width={62} height={104} fill={C.navy} {...edge} />
      {[-38, -20, -2, 16, 34].map((v) => (
        <g key={v}>
          <rect x={-27} y={v} width={48} height={12} rx={2} fill="#2D5688" />
          <circle cx={-20} cy={v + 6} r={2.5} fill="#7BE0B0" />
          <path d={`M-10 ${v + 6}h26`} stroke={C.mid} strokeWidth={2.5} />
        </g>
      ))}
    </At>
  );
}

export function Phone({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-27} y={-50} width={54} height={100} rx={9} fill={C.dark} />
      <rect x={-22} y={-41} width={44} height={80} rx={3} fill="#fff" />
      <rect x={-22} y={-41} width={44} height={14} fill={C.brand} />
      <path d="M-15 -17h30M-15 -5h30M-15 7h20" stroke={C.edge} strokeWidth={4} />
      <rect x={-15} y={18} width={30} height={12} rx={6} fill={C.green} />
    </At>
  );
}

export function TouchPanel({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-55} y={-40} width={110} height={80} rx={7} fill={C.dark} />
      <rect x={-46} y={-31} width={92} height={56} rx={2} fill="#fff" />
      <path d="M-46 -31h92v10h-92z" fill={C.brand} />
      {[-38, -10, 18].map((v) => (
        <g key={v}>
          <rect x={v} y={-15} width={20} height={14} rx={3} fill={C.soft} />
          <rect x={v} y={5} width={20} height={14} rx={3} fill={C.mid} />
        </g>
      ))}
      <circle cx={0} cy={32} r={3} fill={C.green} />
    </At>
  );
}

/** 문 두 짝짜리 배전반 정면 */
export function Cabinet({ x, y, s, panel }: P & { panel?: boolean }) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-50} y={-80} width={100} height={160} rx={3} fill={C.body} {...edge} />
      <path d="M0 -80v160" {...edge} />
      <path d="M-9 -8v24M9 -8v24" stroke={C.dark} strokeWidth={5} strokeLinecap="round" />
      <path d="M-40 56h26M-40 64h26M14 56h26M14 64h26" stroke={C.edge} strokeWidth={3} />
      {panel && <g><rect x={-41} y={-62} width={32} height={24} rx={2} fill={C.dark} /><rect x={-38} y={-59} width={26} height={18} fill={C.mid} /></g>}
    </At>
  );
}

/** 옆면이 보이는 배전반 */
export function CabinetSide({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-120 -120l110 -50l130 44l-108 54z" fill="#fff" {...edge} />
      <path d="M12 -72l108 -54v256l-108 60z" fill="#DDE4EA" {...edge} />
      <path d="M-120 -120l132 48v262l-132 -52z" fill={C.body} {...edge} />
      <path d="M-120 -86l132 48M-120 -4l132 50" {...edge} />
      <path d="M-82 -58l54 20v52l-54 -20z" fill={C.dark} />
      <path d="M-75 -47l27 10v24l-27 -10z" fill={C.mid} />
      <circle cx={-38} cy={-30} r={4} fill={C.alert} /><circle cx={-38} cy={-16} r={4} fill={C.green} />
      <path d="M-108 -52v24M-108 26v28" stroke={C.dark} strokeWidth={6} strokeLinecap="round" />
      <path d="M66 -99v258" stroke={C.edge} strokeWidth={2} />
      <path d="M108 -10v26" stroke={C.dark} strokeWidth={6} strokeLinecap="round" />
    </At>
  );
}

export function DoorLock({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-52} y={-12} width={20} height={24} rx={3} fill="#E3B93C" {...edge} />
      <rect x={-34} y={-22} width={60} height={44} rx={5} fill="#D5DDE4" {...edge} />
      <path d="M26 -28h14l14 14v28l-14 14h-14z" fill={C.edge} {...edge} />
      <rect x={-24} y={-12} width={38} height={24} rx={2} fill="#fff" stroke={C.line} />
      <path d="M-18 -4h26M-18 4h18" stroke={C.mid} strokeWidth={3} />
    </At>
  );
}

export function Gateway({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-46} y={-34} width={44} height={88} rx={5} fill={C.dark} />
      <rect x={-2} y={-54} width={48} height={108} rx={5} fill={C.navy} />
      {[-20, -8, 4].map((v) => <circle key={v} cx={-30} cy={v} r={3.5} fill={C.green} />)}
      {[-38, -26, -14].map((v) => <circle key={v} cx={16} cy={v} r={3.5} fill={v === -14 ? '#F2B84B' : C.green} />)}
      <rect x={-34} y={20} width={20} height={18} rx={2} fill={C.soft} />
      <rect x={12} y={2} width={22} height={16} rx={2} fill={C.soft} />
      <rect x={12} y={24} width={22} height={16} rx={2} fill={C.soft} />
    </At>
  );
}

/** 가스절연개폐장치. 폭 200, 높이 220 */
export function Gis({ x, y, s }: P) {
  const tower = (tx: number) => (
    <g key={tx}>
      <rect x={tx - 13} y={-78} width={26} height={150} fill="#E9EEF2" {...edge} />
      <rect x={tx - 17} y={-34} width={34} height={7} fill={C.alert} />
      <rect x={tx - 17} y={-12} width={34} height={22} rx={8} fill="#E9EEF2" {...edge} />
      <circle cx={tx} cy={-86} r={17} fill={C.alert} {...edge} /><circle cx={tx} cy={-86} r={7} fill="#F5B79F" />
      <rect x={tx + 13} y={36} width={16} height={16} fill="#D5DDE4" {...edge} />
      <rect x={tx + 21} y={-4} width={22} height={88} fill="#E9EEF2" {...edge} />
      <path d={`M${tx + 15} -10h34v22l-6 10h-22l-6 -10z`} fill="#D5DDE4" {...edge} />
      <rect x={tx - 17} y={70} width={34} height={7} fill={C.alert} /><rect x={tx + 17} y={70} width={30} height={7} fill={C.alert} />
    </g>
  );
  return (
    <At x={x} y={y} s={s}>
      <path d="M-34 108v-88h134v88" fill="none" stroke={C.edge} strokeWidth={8} />
      {[-14, 52].map(tower)}
      <path d="M-34 20h134M-38 108h142" stroke={C.edge} strokeWidth={8} />
      <rect x={-100} y={-104} width={60} height={214} rx={3} fill={C.body} {...edge} />
      <path d="M-100 -58h60M-100 30h60" {...edge} />
      <rect x={-88} y={-92} width={26} height={20} rx={2} fill={C.dark} /><rect x={-85} y={-89} width={20} height={14} fill={C.mid} />
      <circle cx={-52} cy={-82} r={4} fill={C.green} />
      <path d="M-50 -28v22M-50 60v22" stroke={C.dark} strokeWidth={5} strokeLinecap="round" />
    </At>
  );
}

export function Solar({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <circle cx={42} cy={-40} r={13} fill="#F2B84B" />
      <path d="M42 -62v-6M64 -40h6M58 -56l4 -4M26 -56l-4 -4M58 -24l4 4" stroke="#F2B84B" strokeWidth={4} strokeLinecap="round" />
      <path d="M-12 38v14M12 38v14M-26 54h52" {...edge} />
      <path d="M-44 -22h78l22 60h-116z" fill={C.navy} {...edge} />
      <path d="M-50 -2h92M-55 18h104M-18 -22l-6 60M10 -22l10 60" stroke={C.mid} strokeWidth={2} />
    </At>
  );
}

export function Inverter({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-44} y={-44} width={88} height={88} rx={8} fill="#fff" stroke={C.brand} strokeWidth={4} />
      <path d="M-42 42l84 -84" stroke={C.brand} strokeWidth={3} />
      <path d="M-30 -20h26" stroke={C.dark} strokeWidth={5} strokeLinecap="round" />
      <path d="M2 24q9 -18 17 0t17 0" fill="none" stroke={C.dark} strokeWidth={4} strokeLinecap="round" />
    </At>
  );
}

export function Pcs({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M26 -58l16 -8v112l-16 10z" fill="#D5DDE4" {...edge} />
      <path d="M-40 -58l16 -8h66l-16 8z" fill="#fff" {...edge} />
      <rect x={-40} y={-58} width={66} height={114} rx={2} fill={C.body} {...edge} />
      <rect x={-28} y={-46} width={42} height={24} rx={2} fill={C.dark} /><rect x={-24} y={-42} width={34} height={16} fill={C.mid} />
      <path d="M-2 -12l-14 20h10l-4 16l16 -22h-10z" fill={C.brand} />
      <path d="M-28 36h42M-28 44h42" stroke={C.edge} strokeWidth={3} />
    </At>
  );
}

export function Battery({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-40} y={-44} width={20} height={12} rx={2} fill={C.dark} /><rect x={20} y={-44} width={20} height={12} rx={2} fill={C.dark} />
      <rect x={-56} y={-34} width={112} height={74} rx={7} fill={C.navy} {...edge} />
      <path d="M-56 -16h112" stroke={C.mid} strokeWidth={2} />
      <path d="M4 -10l-18 24h12l-4 18l20 -26h-12z" fill="#F2B84B" />
      <path d="M-44 6h14M-37 -1v14M30 6h14" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </At>
  );
}

export function Tower({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <g fill="none" stroke={C.dark} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-30 58l22 -84l8 -32l8 32l22 84" />
        <path d="M-46 -26h92M-36 -4h72M-46 -26l46 -14l46 14M-36 -4l36 -14l36 14" />
        <path d="M-14 -4l34 28l-46 30M14 -4l-34 28l46 30" />
      </g>
      <path d="M-46 -26v9M46 -26v9M-36 -4v9M36 -4v9" stroke={C.brand} strokeWidth={5} strokeLinecap="round" />
    </At>
  );
}

export function Building({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-34} y={-46} width={42} height={92} fill="#fff" {...edge} /><rect x={8} y={-18} width={28} height={64} fill={C.soft} {...edge} />
      <path d="M-24 -32h22M-24 -16h22M-24 0h22M-24 16h22M16 -4h12M16 10h12M16 24h12" stroke={C.mid} strokeWidth={6} strokeDasharray="8 6" />
    </At>
  );
}

export function Cloud({ x, y, s, text }: P & { text: string }) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-62 34a27 27 0 0 1 -4 -54a36 36 0 0 1 64 -18a30 30 0 0 1 52 16a28 28 0 0 1 14 56z" fill={C.brand} />
      <T x={-2} y={10} size={19} fill="#fff">{text}</T>
    </At>
  );
}

export function Sensor({ x, y, s, tone = C.green }: P & { tone?: string }) {
  return (
    <At x={x} y={y} s={s}>
      <g fill="none" stroke={C.brand} strokeWidth={3.5} strokeLinecap="round"><path d="M-9 -24a13 13 0 0 1 18 0M-17 -33a25 25 0 0 1 34 0" /></g>
      <rect x={-28} y={-14} width={56} height={34} rx={7} fill={tone} {...edge} />
      <circle cx={-14} cy={3} r={5} fill="#fff" /><path d="M0 -2h18M0 7h12" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </At>
  );
}

export function Camera({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-4 18v16h-22" fill="none" stroke={C.dark} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-34} y={-20} width={60} height={38} rx={8} fill={C.body} {...edge} />
      <rect x={26} y={-13} width={14} height={24} rx={3} fill={C.dark} />
      <circle cx={4} cy={-1} r={10} fill={C.alert} /><circle cx={4} cy={-1} r={4} fill="#F5B79F" />
    </At>
  );
}

export function Hub({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-52} y={-20} width={104} height={40} rx={6} fill={C.navy} {...edge} />
      {[-40, -20, 0, 20].map((v) => <rect key={v} x={v} y={-4} width={15} height={13} rx={2} fill={C.soft} />)}
      <circle cx={-34} cy={-12} r={2.5} fill="#7BE0B0" /><circle cx={-24} cy={-12} r={2.5} fill="#7BE0B0" />
    </At>
  );
}

export function Database({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-28 -24v48c0 14 56 14 56 0v-48" fill={C.mid} {...edge} />
      <ellipse cx={0} cy={-24} rx={28} ry={10} fill={C.soft} {...edge} />
      <path d="M-28 -8c0 14 56 14 56 0M-28 8c0 14 56 14 56 0" fill="none" {...edge} />
    </At>
  );
}

/** 보호계전기·IED */
export function Relay({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-34} y={-36} width={68} height={72} rx={5} fill={C.body} {...edge} />
      <rect x={-24} y={-27} width={36} height={24} rx={2} fill={C.dark} /><rect x={-21} y={-24} width={30} height={18} fill="#A8D8B9" />
      <circle cx={23} cy={-22} r={3.5} fill={C.green} /><circle cx={23} cy={-10} r={3.5} fill={C.alert} />
      {[-18, -2, 14].map((v) => <g key={v}><circle cx={v} cy={10} r={5} fill={C.mid} /><circle cx={v} cy={24} r={5} fill={C.edge} /></g>)}
    </At>
  );
}

export function Plc({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-74} y={-34} width={148} height={68} rx={4} fill={C.dark} />
      {[-70, -46, -22, 2, 26, 50].map((v, i) => (
        <g key={v}>
          <rect x={v} y={-30} width={21} height={60} rx={2} fill={i === 0 ? C.brand : C.body} />
          <circle cx={v + 6} cy={-22} r={2.5} fill={C.green} /><circle cx={v + 14} cy={-22} r={2.5} fill="#F2B84B" />
          <rect x={v + 5} y={-12} width={11} height={34} rx={2} fill={i === 0 ? C.soft : C.edge} />
        </g>
      ))}
    </At>
  );
}

export function Transformer({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      {[-30, 0, 30].map((v) => <g key={v}><rect x={v - 5} y={-56} width={10} height={32} fill="#C98B6B" {...edge} /><path d={`M${v - 9} -46h18M${v - 9} -36h18`} stroke="#A86545" strokeWidth={4} /></g>)}
      <rect x={-52} y={-24} width={104} height={70} rx={4} fill="#D5DDE4" {...edge} />
      <path d="M-38 -12v46M-24 -12v46M-10 -12v46M4 -12v46M18 -12v46M32 -12v46" stroke={C.line} strokeWidth={5} />
      <path d="M-56 48h112" stroke={C.dark} strokeWidth={6} />
    </At>
  );
}

export function EssContainer({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <rect x={-80} y={-42} width={160} height={84} rx={4} fill="#fff" {...edge} />
      <path d="M-80 30h160v12h-160z" fill={C.green} />
      <path d="M-66 -8l12 -20l-2 14h10l-12 20l2 -14z" fill={C.green} />
      <T x={4} y={2} size={26} weight={800} fill={C.navy}>ESS</T>
      <path d="M50 -42v72" {...edge} /><path d="M58 -10v16" stroke={C.dark} strokeWidth={5} strokeLinecap="round" />
    </At>
  );
}

export function Person({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <circle cx={0} cy={-34} r={20} fill="#F1CDB2" {...edge} />
      <path d="M-20 -38a20 20 0 0 1 40 0q-20 -8 -40 0z" fill={C.dark} />
      <path d="M-40 50v-26q0 -34 40 -34t40 34v26z" fill={C.navy} {...edge} />
      <path d="M-12 -9l12 18l12 -18z" fill="#fff" /><path d="M0 4l5 10l-5 22l-5 -22z" fill={C.brand} />
    </At>
  );
}

export function GasCylinder({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-12 -52h24v14h-24z" fill={C.dark} />
      <path d="M-28 -20q0 -18 28 -18t28 18v66q0 8 -8 8h-40q-8 0 -8 -8z" fill={C.body} {...edge} />
      <path d="M-28 -20q0 -18 28 -18t28 18z" fill={C.brand} {...edge} />
    </At>
  );
}

export function Siren({ x, y, s }: P) {
  return (
    <At x={x} y={y} s={s}>
      <path d="M-20 18v-14a20 20 0 0 1 40 0v14z" fill={C.alert} {...edge} /><rect x={-28} y={18} width={56} height={12} rx={3} fill={C.dark} />
      <path d="M0 -26v-10M-22 -18l-8 -8M22 -18l8 -8" stroke={C.alert} strokeWidth={4} strokeLinecap="round" />
    </At>
  );
}
