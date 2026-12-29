import { C } from './colors';
import { Canvas, DimLine, T } from './kit';

const K = 1.3;
const edge = { stroke: C.dark, strokeWidth: 2, strokeLinejoin: 'round' as const };

const Name = ({ x, y, children }: { x: number; y: number; children: string }) => <T x={x} y={y} size={20} weight={700} fill={C.navy}>{children}</T>;
const Ext = ({ d }: { d: string }) => <path d={d} stroke={C.edge} strokeWidth={1} fill="none" />;

/** 터치패널 외형과 타공 치수 — 기존 홈페이지 도면의 치수대로 다시 그렸습니다. */
export default function TouchPanelSize() {
  const w = 227 * K;
  const h = 148 * K;
  const gap = 9.09 * K;
  // 앞면
  const fx = 480;
  const fy = 100;
  const sw = 153.4 * K;
  const sh = 92.44 * K;
  const sx = fx + (w - sw) / 2;
  const sy = fy + (h - sh) / 2 - 6;
  // 옆면: 앞판 뒤로 본체가 위아래 9.09mm씩 작습니다.
  const dx = 965;
  const depth = 53.7 * K;
  // 뒷면
  const by = 440;
  const bx = 70;
  // 타공
  const cx = 492;
  const cw = 210 * K;
  const ch = 132 * K;
  const cy = by + (h - ch) / 2;
  // 윗면
  const tx = 860;
  const ty = 500;
  return (
    <Canvas w={1200} h={700} label="터치패널 외형 치수: 폭 227, 높이 148, 깊이 53.7 mm. 화면 153.4 × 92.44 mm, 판넬 타공 210 × 132 mm">
      <T x={24} y={38} size={26} weight={700} anchor="start" fill={C.brand}>터치패널 외형</T>
      <T x={192} y={38} size={19} weight={500} anchor="start" fill={C.sub}>단위: mm</T>

      <image href={`${import.meta.env.BASE_URL}images/products/touch-panel-photo.webp`} x={100} y={84} width={235} height={225} />
      <Name x={218} y={350}>제품 사진</Name>

      <rect x={fx} y={fy} width={w} height={h} rx={5} fill={C.dark} {...edge} />
      <rect x={sx} y={sy} width={sw} height={sh} fill={C.pale} stroke={C.mid} strokeWidth={1.5} />
      <Ext d={`M${fx} ${fy - 4}V66M${fx + w} ${fy - 4}V66M${fx + w + 4} ${fy}H${fx + w + 48}M${fx + w + 4} ${fy + h}H${fx + w + 48}`} />
      <DimLine from={fx} to={fx + w} at={74} text="227" />
      <DimLine vertical from={fy} to={fy + h} at={fx + w + 40} text="148" />
      <DimLine from={sx} to={sx + sw} at={sy + sh * 0.72} text="153.4" shift={-34} />
      <DimLine vertical from={sy} to={sy + sh} at={sx + sw - 44} text="92.44" />
      <Name x={fx + w / 2} y={350}>앞면</Name>

      <rect x={dx + 9} y={fy + gap} width={depth - 9} height={h - gap * 2} fill={C.body} {...edge} />
      <rect x={dx} y={fy} width={9} height={h} rx={2} fill={C.dark} {...edge} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={dx + depth - 24} y={fy + 50 + i * 26} width={14} height={14} rx={2} fill={C.mid} />)}
      <Ext d={`M${dx} ${fy - 4}V66M${dx + depth} ${fy + gap - 4}V66M${dx + depth + 4} ${fy + gap}H${dx + depth + 34}M${dx + 13} ${fy}H${dx + depth + 34}M${dx + depth + 4} ${fy + h - gap}H${dx + depth + 34}M${dx + 13} ${fy + h}H${dx + depth + 34}`} />
      <DimLine from={dx} to={dx + depth} at={74} text="53.7" />
      <DimLine vertical from={fy} to={fy + gap} at={dx + depth + 27} text="9.09" shift={36} />
      <DimLine vertical from={fy + h - gap} to={fy + h} at={dx + depth + 27} text="9.09" shift={36} />
      <Name x={dx + depth / 2} y={350}>옆면</Name>

      <rect x={bx} y={by} width={w} height={h} rx={5} fill="#fff" {...edge} />
      <rect x={bx + gap} y={by + gap} width={w - gap * 2} height={h - gap * 2} rx={3} fill={C.body} {...edge} />
      {[[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]].map(([x, y]) => <circle key={`${x}-${y}`} cx={bx + x} cy={by + y} r={4.5} fill="#fff" stroke={C.dark} strokeWidth={1.8} />)}
      {[0, 75 * K].map((y) => [90, 90 + 75 * K].map((x) => <circle key={`${x}-${y}`} cx={bx + x} cy={by + 40 + y} r={3} fill={C.dark} />))}
      <rect x={bx + 100} y={by + 66} width={78} height={34} rx={3} fill={C.dark} />
      <rect x={bx + 78} y={by + h - 42} width={72} height={16} fill="#fff" stroke={C.dark} strokeWidth={1.6} />
      <rect x={bx + 188} y={by + h - 44} width={42} height={18} fill={C.mid} stroke={C.dark} strokeWidth={1.6} />
      <Ext d={`M${bx + 85} ${by + 40}H${bx + 48}M${bx + 85} ${by + 40 + 75 * K}H${bx + 48}`} />
      <DimLine vertical from={by + 40} to={by + 40 + 75 * K} at={bx + 56} text="75" />
      <Name x={bx + w / 2} y={by + h + 44}>뒷면</Name>

      <rect x={fx} y={by - 8} width={w} height={h + 16} rx={5} fill={C.soft} {...edge} />
      <rect x={cx} y={cy} width={cw} height={ch} fill="#fff" {...edge} />
      <DimLine from={cx} to={cx + cw} at={cy + ch * 0.72} text="210" shift={-40} />
      <DimLine vertical from={cy} to={cy + ch} at={cx + cw - 70} text="132" />
      <Name x={fx + w / 2} y={by + h + 44}>판넬 타공 (Cutting)</Name>

      <rect x={tx + gap} y={ty + 9} width={w - gap * 2} height={depth - 9} fill={C.body} {...edge} />
      <rect x={tx} y={ty} width={w} height={9} rx={2} fill={C.dark} {...edge} />
      {[62, 102, 136, 172].map((x, i) => <rect key={x} x={tx + x} y={ty + depth - 24} width={i === 3 ? 40 : 24} height={14} rx={2} fill={C.mid} />)}
      <Ext d={`M${tx} ${ty + 13}V${ty + depth + 34}M${tx + gap} ${ty + depth + 4}V${ty + depth + 34}M${tx + w} ${ty + 13}V${ty + depth + 34}M${tx + w - gap} ${ty + depth + 4}V${ty + depth + 34}`} />
      <DimLine from={tx} to={tx + gap} at={ty + depth + 27} text="" /><T x={tx + gap + 12} y={ty + depth + 34} size={19} anchor="start" fill={C.sub}>9.09</T>
      <DimLine from={tx + w - gap} to={tx + w} at={ty + depth + 27} text="" /><T x={tx + w - gap - 12} y={ty + depth + 34} size={19} anchor="end" fill={C.sub}>9.09</T>
      <Name x={tx + w / 2} y={by + h + 44}>아랫면</Name>
    </Canvas>
  );
}
