import type { ReactNode } from 'react';
import { C } from './colors';
import { Canvas, T } from './kit';

/** 도면 좌표(mm, 컨테이너 바깥 왼쪽 위가 0)를 화면 좌표로 바꿉니다. */
const K = 0.2;
const X = (mm: number) => 345 + mm * K;
const Y = (mm: number) => 175 + mm * K;

const thin = { stroke: C.line, strokeWidth: 1.4, fill: 'none' };
const solid = { stroke: C.dark, strokeWidth: 2.2 };

/** 치수선. at은 가로 치수면 y, 세로 치수면 x의 화면 좌표입니다. */
function Dim({ from, to, at, vertical, text, shift = 0 }: { from: number; to: number; at: number; vertical?: boolean; text: string; shift?: number }) {
  const [a, b] = vertical ? [Y(from), Y(to)] : [X(from), X(to)];
  const mid = (a + b) / 2;
  const tick = (p: number) => (vertical ? `M${at - 5} ${p + 5}L${at + 5} ${p - 5}` : `M${p - 5} ${at + 5}L${p + 5} ${at - 5}`);
  return (
    <g>
      <path d={vertical ? `M${at} ${a}V${b}` : `M${a} ${at}H${b}`} {...thin} />
      <path d={tick(a) + tick(b)} stroke={C.dark} strokeWidth={1.8} />
      <T x={vertical ? at + shift : mid + shift} y={vertical ? mid + 6 : at - 8} size={16} fill={C.sub}>{text}</T>
    </g>
  );
}

function Unit({ x, y, w, h, stroke = C.dark, fill = '#fff', dash, children }: { x: number; y: number; w: number; h: number; stroke?: string; fill?: string; dash?: boolean; children?: ReactNode }) {
  return (
    <g>
      <rect x={X(x)} y={Y(y)} width={w * K} height={h * K} rx={2} fill={fill} stroke={stroke} strokeWidth={2.2} strokeDasharray={dash ? '7 5' : undefined} />
      {children}
    </g>
  );
}

const Upright = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <g transform={`rotate(-90 ${X(x)} ${Y(y)})`}><T x={X(x)} y={Y(y) + 5} size={15}>{children}</T></g>
);

const wall = { fill: '#C9D6E2', stroke: C.dark, strokeWidth: 1.6 };
const door = { fill: 'none', stroke: C.brand };

/** All in one ESS 내부 배치도 — 기존 홈페이지 도면(3,690 × 2,700 mm)의 치수대로 다시 그렸습니다. */
export default function EssLayout() {
  return (
    <Canvas w={1300} h={985} label="All in one ESS 내부 배치도. 가로 3,690, 세로 2,700 mm 컨테이너 안에 배터리실과 PCS실이 나뉘어 있습니다.">
      <T x={24} y={38} size={22} weight={700} anchor="start" fill={C.brand}>내부 배치도</T>
      <T x={146} y={38} size={16} weight={500} anchor="start" fill={C.sub}>단위: mm</T>

      {/* 치수 보조선 */}
      <g stroke={C.edge} strokeWidth={1}>
        {[[0, 45], [145, 82], [1545, 118], [1645, 118], [3545, 82], [3690, 45]].map(([x, y]) => <path key={x} d={`M${X(x)} ${Y(0) - 6}V${y}`} />)}
        {[0, 145, 1815, 2975, 3545, 3690].map((x) => <path key={x} d={`M${X(x)} ${Y(2700) + 6}V${Y(2700) + 92}`} />)}
        {[0, 145, 1095, 2255, 2555, 2700].map((y) => <path key={y} d={`M${X(0) - 6} ${Y(y)}H62`} />)}
        {[0, 145, 2555, 2700].map((y) => <path key={y} d={`M${X(3690) + 6} ${Y(y)}H${y === 145 || y === 2555 ? 1186 : 1246}`} />)}
      </g>

      {/* 방 바닥과 벽 */}
      <rect x={X(145)} y={Y(145)} width={3400 * K} height={2410 * K} fill="#fff" />
      <rect x={X(145)} y={Y(145)} width={1400 * K} height={2410 * K} fill="#FFF7F5" />
      <rect x={X(1645)} y={Y(145)} width={1900 * K} height={2410 * K} fill={C.pale} />
      <path d={`M${X(0)} ${Y(0)}H${X(3690)}V${Y(2700)}H${X(0)}ZM${X(145)} ${Y(145)}V${Y(2555)}H${X(3545)}V${Y(145)}Z`} fillRule="evenodd" {...wall} />
      <rect x={X(1545)} y={Y(145)} width={100 * K} height={2410 * K} {...wall} />

      {/* 출입문 자리와 창 */}
      <rect x={X(0)} y={Y(1095)} width={145 * K} height={1160 * K} fill="#fff" {...solid} strokeWidth={1.6} />
      <rect x={X(1815)} y={Y(2555)} width={1160 * K} height={145 * K} fill="#fff" {...solid} strokeWidth={1.6} />
      <rect x={X(2140)} y={Y(0)} width={700 * K} height={145 * K} fill="#fff" {...solid} strokeWidth={1.6} />
      <path d={`M${X(2140)} ${Y(50)}h${700 * K}M${X(2140)} ${Y(95)}h${700 * K}`} stroke={C.mid} strokeWidth={1.8} />
      <rect x={X(-214)} y={Y(971)} width={214 * K} height={1400 * K} fill="none" stroke={C.line} strokeWidth={1.6} />
      <rect x={X(1682)} y={Y(2700)} width={1417 * K} height={200 * K} fill="none" stroke={C.line} strokeWidth={1.6} />
      {/* 바깥문이 열리는 범위 */}
      <path d={`M${X(0)} ${Y(2255)}H${X(-1160)}`} {...door} strokeWidth={5} />
      <path d={`M${X(-1160)} ${Y(2255)}A${1160 * K} ${1160 * K} 0 0 1 ${X(0)} ${Y(1095)}`} {...door} strokeWidth={1.8} strokeDasharray="8 6" />
      <path d={`M${X(2975)} ${Y(2700)}V${Y(3860)}`} {...door} strokeWidth={5} />
      <path d={`M${X(2975)} ${Y(3860)}A${1160 * K} ${1160 * K} 0 0 1 ${X(1815)} ${Y(2700)}`} {...door} strokeWidth={1.8} strokeDasharray="8 6" />

      {/* 배터리실 */}
      <Unit x={445} y={445} w={592} h={973} stroke={C.alert} fill="#FDE9E4"><T x={X(741)} y={Y(900)} size={18} weight={700} fill={C.alert}>BATTERY</T></Unit>
      <Unit x={690} y={165} w={800} h={190} dash><T x={X(1090)} y={Y(287)} size={15}>에어컨(A/C)</T></Unit>
      <Unit x={1366} y={1851} w={179} h={504}><Upright x={1455} y={2103}>DCP</Upright></Unit>
      <path d={`M${X(1366)} ${Y(2355)}h${-504 * K}A${504 * K} ${504 * K} 0 0 1 ${X(1366)} ${Y(1851)}`} {...door} strokeWidth={1.6} strokeDasharray="6 5" />

      {/* PCS실 */}
      <Unit x={2045} y={645} w={900} h={850} stroke={C.brand} fill={C.soft}><T x={X(2495)} y={Y(1105)} size={20} weight={700} fill={C.navy}>PCS</T></Unit>
      <path d={`M${X(2045)} ${Y(1495)}v${900 * K}A${900 * K} ${900 * K} 0 0 0 ${X(2945)} ${Y(1495)}`} {...door} strokeWidth={1.6} strokeDasharray="6 5" />
      <Unit x={3325} y={190} w={200} h={800} dash><Upright x={3425} y={590}>에어컨(A/C)</Upright></Unit>
      <Unit x={3245} y={1692} w={300} h={798}><Upright x={3395} y={2091}>AC 패널</Upright></Unit>
      <path d={`M${X(3245)} ${Y(1692)}L${X(3080)} ${Y(2091)}L${X(3245)} ${Y(2490)}`} {...door} strokeWidth={1.6} />

      {/* 바깥 설비 */}
      <Unit x={-290} y={194} w={290} h={600} fill={C.body}><Upright x={-145} y={494}>실외기</Upright></Unit>
      <Unit x={3690} y={332} w={290} h={600} fill={C.body}><Upright x={3835} y={632}>실외기</Upright></Unit>
      <rect x={X(3277)} y={Y(2555)} width={117 * K} height={145 * K} fill={C.dark} />
      <path d={`M${X(3335)} ${Y(2700)}V${Y(3230)}H${X(3480)}`} stroke={C.dark} strokeWidth={1.6} fill="none" />
      <T x={X(3510)} y={Y(3230) + 6} size={16} anchor="start">전력인입구</T>

      {/* 바깥 치수 */}
      <Dim from={0} to={3690} at={50} text="3,690" />
      <Dim from={0} to={145} at={88} text="145" shift={-24} /><Dim from={145} to={3545} at={88} text="3,400" /><Dim from={3545} to={3690} at={88} text="145" shift={24} />
      <Dim from={145} to={1545} at={125} text="1,400" /><Dim from={1545} to={1645} at={125} text="100" /><Dim from={1645} to={3545} at={125} text="1,900" />
      <Dim from={0} to={145} at={Y(2700) + 86} text="145" shift={-24} /><Dim from={145} to={1815} at={Y(2700) + 86} text="1,670" />
      <Dim from={1815} to={2975} at={Y(2700) + 86} text="1,160" /><Dim from={2975} to={3545} at={Y(2700) + 86} text="570" shift={-14} /><Dim from={3545} to={3690} at={Y(2700) + 86} text="145" shift={24} />
      <Dim vertical from={0} to={145} at={68} text="145" shift={-28} /><Dim vertical from={145} to={1095} at={68} text="950" /><Dim vertical from={1095} to={2255} at={68} text="1,160" />
      <Dim vertical from={2255} to={2555} at={68} text="300" /><Dim vertical from={2555} to={2700} at={68} text="145" shift={-28} />
      <Dim vertical from={0} to={145} at={1180} text="145" shift={28} /><Dim vertical from={145} to={2555} at={1180} text="2,410" /><Dim vertical from={2555} to={2700} at={1180} text="145" shift={28} />
      <Dim vertical from={0} to={2700} at={1240} text="2,700" />

      {/* 안쪽 치수 */}
      <Dim vertical from={145} to={445} at={X(560)} text="300" />
      <Dim from={145} to={445} at={Y(1180)} text="300" /><Dim from={1037} to={1545} at={Y(1180)} text="508" />
      <Dim vertical from={1418} to={2555} at={X(620)} text="1,137" />
      <Dim vertical from={2355} to={2555} at={X(1455)} text="200" shift={-24} />
      <Dim vertical from={145} to={645} at={X(2210)} text="500" />
      <Dim from={1645} to={2045} at={Y(1300)} text="400" /><Dim from={2945} to={3545} at={Y(1300)} text="600" />
      <path d={`M${X(2945)} ${Y(1495)}V${Y(2110)}`} {...thin} strokeWidth={1} /><Dim from={2945} to={3245} at={Y(2091)} text="300" />
    </Canvas>
  );
}
