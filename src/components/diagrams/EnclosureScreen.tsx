import { C } from './colors';
import { Canvas } from './kit';

type Anchor = 'start' | 'middle' | 'end';
const RED = '#D92D20';
const GREEN = '#1E8E4E';

function Txt({ x, y, children, size = 14, weight = 500, fill = C.text, anchor = 'start' }: { x: number; y: number; children: string; size?: number; weight?: number; fill?: string; anchor?: Anchor }) {
  return <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>{children}</text>;
}

const first = 82;
const cell = 49;
const left = 20;
const heads = [
  ['온도', '(℃)'], ['습도', '(%)'], ['전압', '(V)'], ['전류', '(A)'], ['히터'], ['팬'], ['앞문', '(Lock)'], ['뒷문', '(Lock)'],
  ['앞문', 'LIM.'], ['앞문', 'INF.'], ['뒷문', 'LIM.'], ['뒷문', 'INF.'], ['차단', '장치'], ['블랙', '아웃'],
  ['P1'], ['P2'], ['P3'], ['P4'], ['P5'], ['P6'], ['RS232'], ['RS485'], ['블루', '투스'],
];
const live = (door: string) => ['0.0', '0.0', '0.0', '0.0', 'STOP', 'STOP', '잠김', '잠김', door, door, door, door, ...Array<string>(11).fill('OFF')];
const devices = [
  { name: '01 | 첫번..', values: live('닫힘') },
  { name: '02 | 두번..', values: live('열림'), alert: true },
  { name: '03 | 세번..', values: [] },
];
const width = first + cell * heads.length;
const tools = ['함체현황', 'Event이력', 'Data이력', 'Ctrl이력', 'Ctrl출력', 'Ctrl설정', 'Network', '종료'];
const icons = ['M-9 -9h18v18h-18zM-9 -2h18', 'M0 -10l10 5v6c0 5 -5 8 -10 10c-5 -2 -10 -5 -10 -10v-6z', 'M-10 9v-18M-10 9h20M-5 4l5 -6l4 3l5 -8', 'M-7 -10h10l5 5v15h-15zM-3 0h7M-3 4h7', 'M-10 -7h20v14h-20zM-3 -3l6 3l-6 3z', 'M-10 -5h20M-10 5h20M-4 -8v6M4 2v6', 'M-10 -9h20v11h-20zM0 2v7M-7 9h14', 'M0 -10v9M-6 -6a9 9 0 1 0 12 0'];

type List = { x: number; w: number; title: string; heads: string[]; at: number[]; rows: string[][] };
const lists: List[] = [
  {
    x: left, w: 590, title: '2. 금일 이벤트 현황', heads: ['Count', '시간', 'Dev No.', '항목', '상태'], at: [14, 120, 236, 354, 468],
    rows: [['6', '12:21', '1', '온도1', '알람발생'], ['5', '15:22', '2', '습도2', '알람해제'], ['4', '12:21', '1', '온도1', '알람발생'], ['3', '15:22', '2', '습도2', '알람해제'], ['2', '12:21', '1', '온도1', '알람발생']],
  },
  {
    x: left + 610, w: width - 610, title: '3. 금일 제어현황', heads: ['Count', '시간', 'Dev No.', '항목', '내용', '사용ID'], at: [14, 104, 198, 298, 408, 500],
    rows: [['3', '12:21', '1', '온도설정', '22.3', 'Admin'], ['2', '11:21', '3', '앞문Lock', '잠금', '***'], ['1', '10:21', '4', '뒷문Lock', '해제', 'bluetooth']],
  },
];

/** 함체관리 시스템 관제 화면 — 기존 홈페이지의 작은 화면 캡처를 같은 구성으로 다시 그렸습니다. */
export default function EnclosureScreen() {
  const W = width + left * 2;
  const top = 212;
  const headH = 46;
  const rowH = 29;
  const rows = 7;
  const bottom = top + headH + rowH * rows;
  const listTop = bottom + 46;
  const listH = 184;
  const H = listTop + listH + 48;
  return (
    <Canvas w={W} h={H} label="함체관리 시스템 원격 통합 관제 화면. 함체별 실시간 계측과 상태, 금일 이벤트와 제어 현황, 함체 통신 상태를 한 화면에 보여 줍니다.">
      <rect width={W} height={H} rx={8} fill={C.body} />
      <path d={`M0 34V8a8 8 0 0 1 8 -8H${W - 8}a8 8 0 0 1 8 8V34Z`} fill={C.dark} />
      <Txt x={16} y={23} size={15} fill="#fff">CCTV 함체관리 [ dEMS: CCTV Enclosure Management Software ]</Txt>
      <path d={`M${W - 88} 18h12M${W - 58} 12h11v11h-11zM${W - 28} 12l11 11M${W - 17} 12l-11 11`} stroke="#fff" strokeWidth={1.6} fill="none" />

      <rect y={34} width={W} height={94} fill="#fff" />
      {['파일', '운영현황', '운영이력', '운영설정', '환경설정'].map((text, i) => <Txt key={text} x={i === 0 ? 20 : 66 + (i - 1) * 84} y={56}>{text}</Txt>)}
      {tools.map((text, i) => (
        <g key={text}>
          <path d={icons[i]} transform={`translate(${54 + i * 84} 86)`} stroke={C.brand} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" fill="none" />
          <Txt x={54 + i * 84} y={118} anchor="middle">{text}</Txt>
        </g>
      ))}
      <rect x={W - 306} y={64} width={286} height={54} rx={3} fill={C.body} stroke={C.edge} />
      <Txt x={W - 292} y={86}>로그인 ID : Admin (관리자)</Txt>
      <Txt x={W - 292} y={107}>로그인 날짜 : 2025-04-21 (월) 15:49</Txt>

      <rect y={128} width={W} height={36} fill={C.brand} />
      <Txt x={W / 2} y={152} size={18} weight={700} fill="#fff" anchor="middle">함체 (실시간 계측)현황</Txt>
      <Txt x={left} y={194} size={16} weight={700}>1. 실시간 함체 주요계측현황</Txt>
      <Txt x={W - left} y={194} anchor="end">현재: 2025-04-21 (월) 15:50:05</Txt>

      <rect x={left} y={top} width={width} height={bottom - top} fill="#fff" />
      <rect x={left} y={top} width={width} height={headH} fill="#D9E2EA" />
      <rect x={left} y={top + headH} width={first} height={bottom - top - headH} fill="#E9EEF2" />
      <path
        d={heads.map((_, i) => `M${left + first + i * cell} ${top}V${bottom}`).join('') + Array.from({ length: rows }, (_, i) => `M${left} ${top + headH + i * rowH}H${left + width}`).join('')}
        stroke="#D3DBE2"
        strokeWidth={1}
      />
      <rect x={left} y={top} width={width} height={bottom - top} fill="none" stroke={C.line} strokeWidth={1.4} />
      <Txt x={left + 8} y={top + 28} size={13.5} weight={700}>Dev No.</Txt>
      {heads.map((lines, i) => lines.map((text, j) => (
        <Txt key={`${i}-${text}`} x={left + first + i * cell + cell / 2} y={top + (lines.length === 1 ? 28 : 20 + j * 17)} size={13.5} weight={700} anchor="middle">{text}</Txt>
      )))}
      {devices.map((device, r) => (
        <g key={device.name}>
          <Txt x={left + 8} y={top + headH + r * rowH + 20} size={13.5}>{device.name}</Txt>
          {device.values.map((value, i) => (
            <Txt key={i} x={left + first + i * cell + cell / 2} y={top + headH + r * rowH + 20} size={13.5} weight={600} fill={device.alert && i >= 14 ? RED : C.text} anchor="middle">{value}</Txt>
          ))}
        </g>
      ))}

      {lists.map((list) => (
        <g key={list.title}>
          <Txt x={list.x} y={listTop - 13} size={16} weight={700}>{list.title}</Txt>
          <rect x={list.x} y={listTop} width={list.w} height={listH} fill="#fff" stroke={C.line} strokeWidth={1.4} />
          <rect x={list.x + 0.7} y={listTop + 0.7} width={list.w - 1.4} height={29} fill="#E9EEF2" />
          {list.heads.map((text, i) => <Txt key={text} x={list.x + list.at[i]} y={listTop + 20} weight={700}>{text}</Txt>)}
          {list.rows.map((row, r) => row.map((text, i) => <Txt key={`${r}-${i}`} x={list.x + list.at[i]} y={listTop + 52 + r * 29}>{text}</Txt>))}
        </g>
      ))}

      <Txt x={left} y={H - 16} weight={700}>함체통신상태</Txt>
      {['1: ON', '2: ON', '3: OFF'].map((text, i) => <Txt key={text} x={136 + i * 74} y={H - 16} weight={700} fill={i === 2 ? RED : GREEN}>{text}</Txt>)}
    </Canvas>
  );
}
