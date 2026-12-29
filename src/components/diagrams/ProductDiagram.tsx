import type { ReactNode } from 'react';
import { C } from './colors';
import EnclosureScreen from './EnclosureScreen';
import EssLayout from './EssLayout';
import TouchPanelSize from './TouchPanelSize';
import type { DiagramName } from './names';
import {
  Battery, Box, Building, Cabinet, CabinetSide, Camera, Canvas, Cloud, Database, DoorLock, EssContainer, GasCylinder, Gateway, Gis, Hub,
  Inverter, Line, Monitor, Pc, Pcs, Person, Phone, Plc, Relay, Sensor, Server, Siren, Solar, T, Tag, Tower, TouchPanel, Transformer, Zone,
} from './kit';

const Dcms = () => (
  <Canvas h={630} label="DCMS 통합 시스템이 통신 Gateway를 거쳐 배전반 앞문과 뒷문 도어락을 제어하는 구성도">
    <Zone x={30} y={40} w={480} h={235} />
    <Pc x={190} y={135} /><T x={182} y={246}>DCMS 통합 시스템</T>
    <Phone x={410} y={135} s={1.15} /><T x={410} y={246}>DCMS 모바일</T>
    <Line d={[[182, 280], [182, 370], [548, 370]]} start="arrow" end="arrow" />
    <T x={200} y={318} anchor="start" size={16}>TCP/IP</T>
    <T x={365} y={358} size={16}>Modbus – TCP/IP</T>
    <T x={365} y={400} size={15} weight={500} fill={C.sub}>DCMS 통합 시스템 – 통신 Gateway 간 통신</T>
    <Gateway x={600} y={370} /><T x={600} y={272}>{['통신 Gateway', '제어 Controller']}</T>
    <CabinetSide x={1000} y={205} />
    <Line d={[[650, 332], [908, 332]]} color={C.line} end="dot" />
    <Line d={[[868, 502], [868, 440], [940, 440], [940, 352]]} color={C.line} start="dot" end="dot" />
    <Line d={[[1075, 498], [1075, 300]]} color={C.line} start="dot" end="dot" />
    <Line d={[[650, 395], [815, 395], [815, 496]]} color={C.alert} dash end="arrow" />
    <Line d={[[600, 428], [600, 604], [1060, 604], [1060, 566]]} color={C.alert} dash end="arrow" />
    <T x={735} y={422} size={16} fill={C.alert}>앞문 제어</T><T x={820} y={596} size={16} fill={C.alert}>뒷문 제어</T>
    <DoorLock x={840} y={528} /><T x={905} y={534} anchor="start">앞문 도어락</T>
    <DoorLock x={1075} y={528} /><T x={1090} y={476} anchor="start">뒷문 도어락</T>
    <Line d={[[40, 500], [90, 500]]} /><T x={102} y={506} anchor="start" size={15} weight={500}>통신</T>
    <Line d={[[40, 532], [90, 532]]} color={C.alert} dash /><T x={102} y={538} anchor="start" size={15} weight={500}>도어락 제어</T>
    <Line d={[[40, 564], [90, 564]]} color={C.line} end="dot" /><T x={102} y={570} anchor="start" size={15} weight={500}>설치 위치</T>
  </Canvas>
);

const AllInOneEss = () => (
  <Canvas h={650} label="태양광 발전 전력을 배터리에 충전하고 계통으로 방전하는 All in one ESS 시스템 구성도">
    <Line d={[[165, 110], [270, 110]]} end="arrow" /><Line d={[[375, 110], [545, 110]]} end="arrow" /><Line d={[[655, 110], [1020, 110]]} end="arrow" />
    <Solar x={100} y={110} /><T x={100} y={194}>태양광</T>
    <Inverter x={325} y={110} /><T x={325} y={194}>PV PCS</T>
    <Pcs x={600} y={110} /><T x={600} y={40}>ESS PCS</T>
    <Tower x={1080} y={110} /><T x={1080} y={194}>Grid</T>
    <Line d={[[578, 180], [578, 330]]} color={C.green} width={5} end="arrow" /><Line d={[[622, 336], [622, 184]]} color={C.alert} width={5} end="arrow" />
    <T x={562} y={262} anchor="end" fill={C.green}>충전 (charge)</T><T x={638} y={262} anchor="start" fill={C.alert}>방전 (discharge)</T>
    <Battery x={600} y={390} /><T x={600} y={458}>BATTERY (BMS)</T>
    <Zone x={175} y={300} w={300} h={130} /><Database x={235} y={365} />
    <T x={285} y={352} anchor="start">Database</T><T x={285} y={384} anchor="start" size={16} weight={500}>(ac/dc)·100 = 99.9%</T>
    <Zone x={765} y={300} w={300} h={130} /><Database x={825} y={365} />
    <T x={875} y={352} anchor="start">Database</T><T x={875} y={384} anchor="start" size={16} weight={500}>(dc/ac)·100 = 99.9%</T>
    <Line d={[[325, 430], [325, 490]]} dash /><Line d={[[475, 560], [1000, 560]]} dash /><Line d={[[915, 430], [915, 560]]} dash />
    <Zone x={175} y={490} w={300} h={140} dash /><Server x={250} y={562} s={0.85} />
    <T x={310} y={552} anchor="start">E PMS</T><T x={310} y={582} anchor="start" size={16} weight={500}>ESS EQUIPMENT</T>
    <Monitor x={1070} y={545} /><T x={1070} y={626}>토탈 관제 서비스</T>
  </Canvas>
);

const Cu = () => (
  <Canvas h={760} label="통신제어장치 VME-CU가 Station BUS와 Process BUS 사이에서 관제 시스템과 현장 장치를 연결하는 구성도">
    {([[150, 'Local System#1'], [420, 'Local System#2'], [720, '통합관제시스템(SCADA)'], [1020, 'Local System#n']] as [number, string][]).map(([x, name]) => (
      <g key={name}><Line d={[[x, 162], [x, 200]]} /><Server x={x} y={78} /><T x={x} y={160}>{name}</T></g>
    ))}
    <rect x={30} y={200} width={1140} height={36} rx={6} fill={C.brand} /><T x={1150} y={224} anchor="end" fill="#fff">Station BUS</T>
    <T x={1150} y={272} anchor="end" size={16} weight={500} fill={C.sub}>TCP/IP, Fiber Optic, DNP / MODBUS / HARRIS / etc</T>
    <Line d={[[600, 236], [600, 560]]} />
    <rect x={505} y={270} width={190} height={250} rx={10} fill={C.navy} />
    <rect x={548} y={286} width={94} height={54} rx={4} fill={C.soft} /><path d="M558 328l16 -18l14 10l22 -24l20 14" fill="none" stroke={C.brand} strokeWidth={3} />
    <Plc x={600} y={396} s={1.08} />
    <rect x={526} y={452} width={148} height={48} rx={5} fill="#2D5688" />
    {[544, 564, 584].map((x) => <circle key={x} cx={x} cy={476} r={5} fill="#7BE0B0" />)}<rect x={612} y={464} width={48} height={24} rx={3} fill={C.soft} />
    <Tag x={775} y={396} text="VME-CU" />
    <Line d={[[505, 390], [300, 390]]} color={C.line} end="arrow" /><Monitor x={220} y={386} s={1.1} /><T x={220} y={474}>엔지니어링 콘솔</T>
    <T x={1150} y={544} anchor="end" size={16} weight={500} fill={C.sub}>TCP/IP, RS485/232, DNP / MODBUS</T>
    <rect x={30} y={560} width={1140} height={36} rx={6} fill={C.brand} /><T x={1150} y={584} anchor="end" fill="#fff">Process BUS</T>
    {([[130, 'IED#1'], [310, 'IED#2'], [490, 'IED#3'], [670, 'IED#n']] as [number, string][]).map(([x, name]) => (
      <g key={name}><Line d={[[x, 596], [x, 628]]} /><Relay x={x} y={664} /><T x={x} y={728}>{name}</T></g>
    ))}
    {[890, 980, 1070].map((x) => <g key={x}><Line d={[[x, 596], [x, 620]]} /><Cabinet x={x} y={662} s={0.52} /></g>)}
    <T x={980} y={730}>조명제어장치</T>
  </Canvas>
);

const RailwayControlPanel = () => (
  <Canvas h={640} label="Central System과 전철제어반, GIS, AT를 연결하는 전철제어반 시스템 구성도">
    {([[250, 'CSU (Fiber optic)'], [555, 'TCP/IP (DNP3.0)'], [975, 'Hardwire']] as [number, string][]).map(([x, name]) => (
      <g key={name}><rect x={x - 9} y={40} width={18} height={580} rx={9} fill={C.soft} /><Tag x={x} y={40} text={name} /></g>
    ))}
    <Line d={[[160, 330], [241, 330]]} end="dot" /><Pc x={88} y={325} s={0.85} /><T x={88} y={415}>Central System</T>
    <Line d={[[445, 200], [546, 200]]} end="dot" /><Monitor x={400} y={190} s={0.95} /><T x={400} y={270}>소규모 시스템</T>
    <Line d={[[259, 460], [350, 460]]} start="dot" /><Line d={[[440, 460], [546, 460]]} end="dot" /><Server x={395} y={460} /><T x={395} y={546}>SDP</T>
    <Line d={[[564, 330], [635, 330]]} start="dot" /><Line d={[[895, 330], [966, 330]]} end="dot" />
    <rect x={635} y={110} width={260} height={480} rx={12} fill={C.pale} stroke={C.brand} strokeWidth={2.5} /><Tag x={765} y={110} text="전철제어반" tone="navy" />
    <TouchPanel x={765} y={205} s={1.25} /><Plc x={765} y={348} s={1.2} /><Relay x={705} y={495} s={1.2} /><Relay x={825} y={495} s={1.2} />
    <Line d={[[984, 215], [1012, 215]]} start="dot" /><Gis x={1100} y={215} s={0.85} /><T x={1100} y={340}>GIS</T>
    <Line d={[[984, 470], [1036, 470]]} start="dot" /><Transformer x={1100} y={470} s={1.15} /><T x={1100} y={556}>AT</T>
  </Canvas>
);

const SmartPowerSupply = () => (
  <Canvas h={670} label="스마트급전제어장치와 FEP, SDP, 현장설비를 연결하는 스마트급전 시스템 구성도">
    <Zone x={20} y={40} w={315} h={610} title="변전소" /><Zone x={355} y={40} w={335} h={610} title="SS/SP/SSP" /><Zone x={710} y={40} w={470} h={610} title="현장설비" />
    <Line d={[[225, 270], [290, 270]]} color={C.green} /><Line d={[[290, 110], [290, 470]]} color={C.green} start="arrow" end="arrow" />
    <T x={140} y={170}>스마트급전제어장치</T><Pc x={140} y={262} /><T x={134} y={366}>SCADA HMI</T>
    <Line d={[[290, 270], [412, 270]]} color={C.green} /><T x={350} y={258} size={14} fill={C.green}>Ethernet</T>
    <Line d={[[490, 270], [578, 270]]} color={C.green} /><T x={534} y={258} size={14} fill={C.green}>Ethernet</T>
    <Server x={446} y={270} /><T x={446} y={358} size={16}>FEP(모장치)</T><Server x={612} y={270} /><T x={612} y={358} size={16}>SDP(자장치)</T>
    <Line d={[[656, 225], [700, 225], [700, 125], [945, 125]]} color={C.alert} start="dot" end="dot" /><T x={800} y={115} size={14} fill={C.alert}>4~20mA</T>
    <Line d={[[656, 246], [725, 246], [725, 195], [945, 195]]} color={C.alert} start="dot" end="dot" /><T x={860} y={185} size={14} fill={C.alert}>Serial</T>
    <Line d={[[656, 270], [776, 270]]} color={C.green} start="dot" end="dot" /><T x={735} y={290} size={14} fill={C.green}>Ethernet</T>
    <Server x={806} y={272} s={0.8} /><T x={806} y={342} size={16}>SDP DAS</T>
    <Line d={[[842, 265], [945, 265]]} color={C.green} start="dot" end="dot" /><T x={895} y={255} size={14} fill={C.green}>UTP Cable</T>
    <Line d={[[656, 305], [725, 305], [725, 370], [905, 370], [905, 335], [945, 335]]} color={C.green} start="dot" end="dot" /><T x={800} y={390} size={14} fill={C.green}>Ethernet</T>
    {([[125, '가스밀도 감시장치'], [195, '피뢰기 원격감시장치'], [265, 'UHF 센서'], [335, '변압기 유중가스진단']] as [number, string][]).map(([y, name]) => <Box key={name} x={1055} y={y} w={210}>{name}</Box>)}
    <Line d={[[612, 372], [612, 435], [1100, 435], [1100, 475]]} color={C.green} start="dot" end="dot" /><T x={665} y={425} size={14} fill={C.green}>Ethernet</T>
    {([[790, '전철제어반'], [945, '전력품질'], [1100, '고장점']] as [number, string][]).map(([x, name]) => (
      <g key={name}><Line d={[[x, 435], [x, 475]]} color={C.green} end="dot" /><Box x={x} y={500} w={125} h={42}>{name}</Box><Server x={x} y={584} s={0.85} /></g>
    ))}
  </Canvas>
);

const GisDetection = () => (
  <Canvas h={430} label="GIS에 설치한 UHF 센서와 IR 카메라로 동작감시와 열화감지를 하는 구성도">
    <Line d={[[245, 150], [365, 110]]} end="arrow" /><Line d={[[245, 230], [365, 310]]} color={C.alert} end="arrow" />
    <Gis x={130} y={200} s={1.15} /><T x={130} y={370}>GIS</T>
    <Sensor x={420} y={112} s={1.35} tone={C.brand} /><T x={420} y={172}>UHF 센서</T>
    <Camera x={420} y={310} s={1.35} /><T x={420} y={388}>IR 카메라</T>
    <Line d={[[475, 112], [715, 112], [715, 175], [748, 175]]} end="arrow" />
    <Line d={[[485, 310], [570, 310]]} color={C.alert} end="arrow" /><Hub x={630} y={310} s={1.05} /><T x={630} y={366}>PoE (hub)</T>
    <Line d={[[692, 310], [715, 310], [715, 235], [748, 235]]} color={C.alert} end="arrow" />
    <Pc x={835} y={205} s={1.05} /><Line d={[[945, 205], [1005, 205]]} color={C.navy} end="arrow" />
    <Box x={1092} y={205} w={170} h={84}>{['GIS 동작감시', '및 열화감지']}</Box>
  </Canvas>
);

const GisIntegrated = () => (
  <Canvas h={520} label="여러 GIS 상태감시 시스템을 통합관제 서버에 연결한 구성도">
    <Line d={[[505, 110], [560, 110]]} /><Pc x={420} y={105} s={0.95} /><T x={412} y={198}>운영PC</T>
    <rect x={560} y={45} width={260} height={130} rx={6} fill={C.dark} />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={568 + (i % 2) * 124} y={53 + Math.floor(i / 2) * 59} width={120} height={55} fill="#fff" /><path d={`M${576 + (i % 2) * 124} ${98 + Math.floor(i / 2) * 59}l22 -20l18 10l26 -26l32 18`} fill="none" stroke={i % 2 ? C.green : C.brand} strokeWidth={3} /></g>)}
    <T x={690} y={204}>통합관제 서버</T>
    <Line d={[[690, 216], [690, 255]]} /><Line d={[[160, 290], [160, 255], [1040, 255], [1040, 290]]} />
    {[160, 453, 747, 1040].map((x) => (
      <g key={x}><Line d={[[x, 255], [x, 290]]} end="arrow" /><Zone x={x - 130} y={290} w={260} h={170} /><Gis x={x - 55} y={375} s={0.6} /><Monitor x={x + 65} y={375} s={0.75} /><T x={x} y={494}>GIS 상태감시 시스템</T></g>
    ))}
  </Canvas>
);

const EssMonitoring = () => (
  <Canvas h={400} label="ESS 현장을 ENS 관제센터가 원격 모니터링하고 사업주에게 모바일로 이벤트를 알리는 구성도">
    <Zone x={20} y={50} w={280} h={270} /><EssContainer x={160} y={125} s={1.15} /><Solar x={95} y={245} s={0.9} /><Battery x={225} y={250} s={0.9} /><T x={160} y={354}>ESS / PV-ESS</T>
    <Line d={[[315, 170], [435, 170]]} end="arrow" /><T x={375} y={154} size={16}>원격 모니터링</T>
    <Line d={[[435, 205], [315, 205]]} color={C.alert} end="arrow" /><T x={375} y={236} size={16} fill={C.alert}>장애대응</T>
    <rect x={450} y={50} width={390} height={270} rx={10} fill={C.dark} /><rect x={464} y={78} width={362} height={228} rx={3} fill="#fff" />
    <Battery x={530} y={140} s={0.7} /><Line d={[[574, 140], [606, 140]]} /><Pcs x={635} y={140} s={0.6} /><Line d={[[664, 140], [702, 140]]} end="arrow" /><Tower x={738} y={140} s={0.65} />
    <path d="M480 200h330" stroke={C.edge} /><path d="M490 288v-30h16v30zM514 288v-52h16v52zM538 288v-42h16v42zM562 288v-64h16v64zM586 288v-34h16v34z" fill={C.mid} />
    <polyline points="640,280 670,262 700,268 735,232 765,244 805,216" fill="none" stroke={C.green} strokeWidth={4} /><path d="M480 289h136M632 289h178" stroke={C.edge} strokeWidth={2} />
    <Tag x={645} y={50} text="ENS 관제센터" />
    <Line d={[[855, 187], [975, 187]]} end="arrow" /><T x={915} y={146} size={16}>{['이벤트 알림', '(모바일)']}</T>
    <Person x={1050} y={187} s={1.2} /><Phone x={1140} y={192} s={0.95} /><T x={1085} y={290}>사업주</T>
  </Canvas>
);

const Epms = () => (
  <Canvas h={390} label="EMS와 PMS를 합친 ePMS를 PCS에 장착하고 운전현황을 확인하는 구성도">
    <Monitor x={95} y={180} s={1.15} /><T x={95} y={284}>EMS</T>
    <path d="M195 180h40M215 160v40" stroke={C.navy} strokeWidth={6} strokeLinecap="round" />
    <Server x={305} y={182} s={1.1} /><T x={305} y={284}>PMS</T>
    <Line d={[[365, 180], [430, 180]]} color={C.navy} width={4} end="arrow" />
    <rect x={440} y={60} width={210} height={270} rx={12} fill={C.pale} stroke={C.navy} strokeWidth={2.5} /><Tag x={545} y={60} text="PCS" tone="navy" />
    <TouchPanel x={545} y={172} s={1.35} /><T x={545} y={272} size={24} weight={800} fill={C.brand}>ePMS</T>
    <Line d={[[660, 180], [725, 180]]} color={C.navy} width={4} end="arrow" />
    <rect x={735} y={60} width={440} height={270} rx={10} fill={C.dark} /><rect x={748} y={88} width={414} height={228} rx={3} fill="#fff" /><Tag x={955} y={60} text="운전현황 화면" />
    <Battery x={815} y={195} s={0.75} /><T x={815} y={256} size={15}>Battery</T><Line d={[[862, 195], [918, 195]]} end="arrow" /><T x={888} y={182} size={14} weight={500}>DC</T>
    <Pcs x={950} y={195} s={0.7} /><T x={950} y={256} size={15}>PCS</T><Line d={[[985, 195], [1045, 195]]} /><T x={1014} y={182} size={14} weight={500}>AC</T>
    <Line d={[[1045, 195], [1045, 145], [1075, 145]]} end="arrow" /><Line d={[[1045, 195], [1045, 255], [1075, 255]]} end="arrow" />
    <Tower x={1112} y={138} s={0.6} /><T x={1112} y={194} size={14}>GRID</T><Building x={1112} y={250} s={0.7} /><T x={1112} y={304} size={14}>LOAD</T>
  </Canvas>
);

const WirelessNetwork = () => (
  <Canvas h={640} label="배전반 안의 무선 온도센서와 습도센서 데이터를 터치패널, 인터넷망, 관제센터로 보내는 네트워크 구성도">
    <Zone x={20} y={40} w={460} h={580} dash title="배전반" />
    <Sensor x={110} y={125} /><path d="M110 156v24" stroke={C.green} strokeWidth={4} strokeDasharray="5 5" /><Sensor x={110} y={230} /><T x={110} y={280} size={16}>{['무선 온도센서', '(최대 24대)']}</T>
    <Sensor x={110} y={405} tone={C.brand} /><Sensor x={110} y={490} tone={C.brand} /><T x={110} y={540} size={16}>{['무선 습도센서', '(2개)']}</T>
    <Line d={[[145, 128], [232, 300]]} color={C.mid} end="arrow" /><Line d={[[145, 233], [226, 322]]} color={C.mid} end="arrow" /><Line d={[[145, 408], [226, 348]]} color={C.mid} end="arrow" /><Line d={[[145, 493], [232, 370]]} color={C.mid} end="arrow" />
    <Gateway x={285} y={335} />
    <Line d={[[333, 335], [375, 335], [375, 188]]} start="arrow" end="arrow" /><T x={366} y={248} anchor="end" size={15}>RS-485</T>
    <TouchPanel x={385} y={140} s={1.05} />
    <Line d={[[446, 135], [564, 135]]} start="arrow" end="arrow" /><T x={512} y={122} size={15}>Ethernet</T>
    <Line d={[[425, 184], [425, 470], [540, 470]]} end="arrow" /><T x={437} y={390} anchor="start" size={15}>Ethernet or Serial</T>
    <Cloud x={665} y={140} s={1.1} text="인터넷망" />
    <Line d={[[768, 135], [932, 135]]} start="arrow" end="arrow" /><T x={850} y={122} size={15}>Ethernet</T>
    <Server x={975} y={135} s={0.95} /><Person x={1070} y={142} s={0.85} /><T x={1025} y={222}>Cloud 관제센터</T>
    <Line d={[[665, 182], [665, 300], [830, 300], [830, 400]]} start="arrow" end="arrow" /><Line d={[[830, 300], [1060, 300], [1060, 400]]} end="arrow" />
    <Monitor x={615} y={468} s={1.1} /><T x={615} y={562}>Local 모니터링</T><Phone x={830} y={465} s={1.1} /><T x={830} y={562}>스마트기기 감시</T><Monitor x={1060} y={468} s={1.1} /><T x={1060} y={562}>Web 모니터링</T>
  </Canvas>
);

const WirelessPanels = () => (
  <Canvas h={370} label="여러 배전반을 485 Serial 또는 TCP/IP Ethernet으로 관제 화면에 연결한 구성도">
    {[95, 275, 455, 635].map((x, i) => <g key={x}><Line d={[[x, 226], [x, 285]]} /><Cabinet x={x} y={125} s={1.25} panel={i === 0} /></g>)}
    <Line d={[[95, 285], [945, 285], [945, 215]]} end="arrow" /><T x={420} y={322}>485 Serial or TCP/IP Ethernet</T>
    <Monitor x={945} y={135} s={1.3} /><Phone x={1070} y={150} s={0.95} /><Phone x={1140} y={150} s={0.95} /><T x={1030} y={252}>PC · 모바일 관제</T>
  </Canvas>
);

const RailEgis = () => (
  <Canvas h={600} label="SF6 가스를 Dry Air로 대체하고 UHF 센서, IR 카메라, SDMS 프로그램을 적용한 29kV EGIS 구성도">
    <GasCylinder x={110} y={230} s={1.3} /><T x={110} y={330} fill={C.sub}>SF6 가스</T>
    <Line d={[[110, 346], [110, 400]]} color={C.brand} width={5} end="arrow" /><Box x={110} y={432} w={130} h={50}>Dry Air</Box>
    <Gis x={410} y={312} s={2.15} />
    <rect x={332} y={82} width={240} height={90} rx={8} fill="none" stroke={C.alert} strokeWidth={3} /><rect x={332} y={270} width={240} height={78} rx={8} fill="none" stroke={C.alert} strokeWidth={3} />
    <Zone x={760} y={50} w={415} h={530} title="예방보전 IoT 기술" />
    <Line d={[[800, 127], [576, 127]]} color={C.alert} end="arrow" /><Line d={[[800, 210], [690, 210], [690, 309], [576, 309]]} color={C.alert} end="arrow" />
    <Box x={967} y={127} w={334}>UHF 센서 취부</Box><Box x={967} y={210} w={334}>IR 카메라 취부</Box>
    <rect x={785} y={270} width={365} height={290} rx={10} fill="#fff" stroke={C.mid} strokeWidth={1.5} /><Tag x={967} y={270} text="SDMS 프로그램" tone="navy" />
    <T x={967} y={318} size={15} weight={500} fill={C.sub}>데이터 처리부</T>
    <Monitor x={880} y={366} s={0.6} /><T x={880} y={420} size={15}>데이터 수집 프로그램</T><Database x={1060} y={366} s={0.8} /><T x={1060} y={420} size={15}>데이터베이스</T>
    <path d="M805 438h325" stroke={C.soft} strokeWidth={2} />
    <Siren x={880} y={492} /><T x={880} y={546} size={15}>경고 알람 이벤트</T><Pc x={1060} y={478} s={0.6} /><T x={1060} y={546} size={15}>모니터링 프로그램</T>
  </Canvas>
);

const diagrams: Record<DiagramName, () => ReactNode> = {
  dcms: Dcms,
  'all-in-one-ess': AllInOneEss,
  'ess-layout': EssLayout,
  'touch-panel-size': TouchPanelSize,
  'enclosure-screen': EnclosureScreen,
  cu: Cu,
  'railway-control-panel': RailwayControlPanel,
  'smart-power-supply': SmartPowerSupply,
  'gis-detection': GisDetection,
  'gis-integrated': GisIntegrated,
  'ess-monitoring': EssMonitoring,
  epms: Epms,
  'wireless-network': WirelessNetwork,
  'wireless-panels': WirelessPanels,
  'rail-egis': RailEgis,
};

/** 구성도보다 작게 보여 주는 치수 도면 */
const sizeDrawings: DiagramName[] = ['ess-layout', 'touch-panel-size'];

/** 그림 아래에 붙는 이름과 설명 */
const captions: Partial<Record<DiagramName, { title: string; points: string[] }>> = {
  'enclosure-screen': {
    title: '원격 통합 관제',
    points: ['등록 함체 실시간 계측·상태 현황', '금일 실시간 이벤트 현황', '금일 실시간 제어 출력 현황', '등록 함체의 실시간 통신 상태 현황'],
  },
};

export default function ProductDiagram({ name }: { name: DiagramName }) {
  const Diagram = diagrams[name];
  const caption = captions[name];
  return (
    <figure className="rounded-lg border border-background-200 bg-white overflow-hidden">
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="구성도">
        <div className={`p-4 md:p-7 ${sizeDrawings.includes(name) ? 'min-w-[700px] max-w-[880px] mx-auto' : caption ? 'min-w-[820px] max-w-[1060px] mx-auto' : 'min-w-[820px]'}`}><Diagram /></div>
      </div>
      <p className="lg:hidden border-t border-background-200 bg-background-100 px-4 py-2 text-center text-[12px] text-foreground-600">옆으로 밀면 전체 {caption ? '화면을' : '구성도를'} 볼 수 있습니다</p>
      {caption && (
        <figcaption className="border-t border-background-200 bg-background-100 px-5 py-4">
          <span className="block text-base md:text-lg font-bold text-foreground-950">{caption.title}</span>
          <ul className="mt-2 grid sm:grid-cols-2 gap-x-6 gap-y-1">
            {caption.points.map((text) => (
              <li key={text} className="flex items-start gap-2 text-[13px] md:text-sm text-foreground-700 leading-relaxed break-keep">
                <span className="mt-[0.65em] w-1 h-1 shrink-0 rounded-full bg-accent-500" />
                {text}
              </li>
            ))}
          </ul>
        </figcaption>
      )}
    </figure>
  );
}
