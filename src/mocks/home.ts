const localPhoto = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

export type NavItem = {
  label: string;
  href: string;
  isNew?: boolean;
  /** 사업분야의 세부 제품 목록 */
  children?: NavItem[];
  /** 기존 홈페이지의 같은 제품 페이지 주소 (상세 내용을 옮기기 전까지 연결) */
  sourceUrl?: string;
};
export type NavGroup = { label: string; href: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    label: '회사소개',
    href: '/about',
    items: [
      { label: '인사말', href: '/about/greeting' },
      { label: '연혁', href: '/about/history' },
      { label: '인증현황', href: '/about/certifications' },
      { label: '주요 고객사', href: '/about/clients' },
      { label: '사업장 소개', href: '/about/location' },
      { label: '복리후생', href: '/about/benefits' },
      { label: '공장 · 연구소', href: '/about/factory' },
    ],
  },
  {
    label: 'ESG경영',
    href: '/esg',
    items: [
      { label: 'ESG 방침', href: '/esg/policy' },
      { label: '친환경 제품', href: '/esg/green' },
    ],
  },
  {
    label: '사업분야',
    href: '/business',
    items: [
      {
        label: '수배전반',
        href: '/business/switchgear',
        children: [
          { label: '스마트 안전 배전반', href: '/business/switchgear/smart-safety', sourceUrl: 'https://ens-km.co.kr/pages/solution-smartsafety-dcms' },
          { label: '25.8kV 폐쇄배전반', href: '/business/switchgear/25-8kv-mcsg', sourceUrl: 'https://ens-km.co.kr/pages/product-258kv-mmcs' },
          { label: '7.2kV 폐쇄배전반', href: '/business/switchgear/7-2kv-mcsg', sourceUrl: 'https://ens-km.co.kr/pages/product-72kv-mmcs' },
          { label: '480V 저압배전반', href: '/business/switchgear/480v-lv', sourceUrl: 'https://ens-km.co.kr/pages/product-480v-lmcs' },
          { label: '전동기제어반 (일반 MCC)', href: '/business/switchgear/mcc', sourceUrl: 'https://ens-km.co.kr/pages/product-mcc' },
          { label: '전동기제어반 (Intelligent MCC)', href: '/business/switchgear/intelligent-mcc', sourceUrl: 'https://ens-km.co.kr/pages/product-smcc' },
          { label: '분전반', href: '/business/switchgear/panelboard', sourceUrl: 'https://ens-km.co.kr/pages/product-panelboard' },
        ],
      },
      {
        label: '가스절연개폐장치',
        href: '/business/gis',
        children: [
          { label: '25.8kV EGIS (한전용)', href: '/business/gis/25-8kv-egis', sourceUrl: 'https://ens-km.co.kr/pages/product-258kv-egis' },
          { label: '25.8kV EC-GIS (민/관수용)', href: '/business/gis/25-8kv-ec-gis', sourceUrl: 'https://ens-km.co.kr/pages/product-258kv-ecgis' },
          { label: '29kV EGIS (철도용)', href: '/business/gis/29kv-egis', sourceUrl: 'https://ens-km.co.kr/pages/product-29kv-egis' },
          { label: '에폭시절연 지중용부하개폐기', href: '/business/gis/underground-lbs', sourceUrl: 'https://ens-km.co.kr/pages/product-slbs-epoxy-lbs' },
          { label: '에폭시절연 가공용부하개폐기', href: '/business/gis/overhead-lbs', sourceUrl: 'https://ens-km.co.kr/pages/product-eco-epoxy-lbs' },
          { label: '리클로저', href: '/business/gis/recloser', sourceUrl: 'https://ens-km.co.kr/pages/product-recloser' },
        ],
      },
      {
        label: '철도 전력 제어설비',
        href: '/business/rail',
        children: [
          { label: '스마트급전 시스템', href: '/business/rail/smart-power-supply', sourceUrl: 'https://ens-km.co.kr/pages/product-smartpowersupply' },
          { label: '전철제어반', href: '/business/rail/railway-control-panel', sourceUrl: 'https://ens-km.co.kr/pages/product-glds' },
          { label: 'CU', href: '/business/rail/cu', sourceUrl: 'https://ens-km.co.kr/pages/product-cu' },
        ],
      },
      {
        label: '부스덕트',
        href: '/business/busduct',
        children: [
          { label: '고압 부스덕트', href: '/business/busduct/high-voltage', sourceUrl: 'https://ens-km.co.kr/pages/product-busduct' },
          { label: '저압 부스덕트', href: '/business/busduct/low-voltage', sourceUrl: 'https://ens-km.co.kr/pages/product-lv-busduct' },
          { label: 'DC 부스덕트', href: '/business/busduct/dc', sourceUrl: 'https://ens-km.co.kr/pages/product-dc-busduct' },
        ],
      },
      {
        label: '태양광 발전장치 및 ESS',
        href: '/business/ess',
        children: [
          { label: 'All in one ESS', href: '/business/ess/all-in-one-ess', sourceUrl: 'https://ens-km.co.kr/pages/product-allinone-ess' },
          { label: 'EMEG (PV통합발전 솔루션)', href: '/business/ess/emeg', sourceUrl: 'https://ens-km.co.kr/pages/solution-emeg' },
          { label: 'ESS Monitoring Service', href: '/business/ess/ess-monitoring', sourceUrl: 'https://ens-km.co.kr/pages/solution-essservice02' },
          { label: 'ePMS (EMS+PMS)', href: '/business/ess/epms', sourceUrl: 'https://ens-km.co.kr/pages/solution-epms02' },
        ],
      },
      {
        label: '전력설비 통합 솔루션',
        href: '/business/solution',
        children: [
          { label: '무선 온도감시 시스템', href: '/business/solution/wireless-temperature', sourceUrl: 'https://ens-km.co.kr/pages/solution-harvesting' },
          { label: '열화감시 원격모니터링 시스템', href: '/business/solution/remote-monitoring', sourceUrl: 'https://ens-km.co.kr/pages/solution-gistemp' },
          { label: '함체관리 시스템', href: '/business/solution/enclosure', sourceUrl: 'https://ens-km.co.kr/pages/solution-enclosure' },
        ],
      },
      { label: '전기 · 정보통신공사', href: '/business/construction' },
      { label: '적용 분야별 보기', href: '/business#applications' },
    ],
  },
  {
    label: 'R&D분야',
    href: '/rnd',
    items: [
      { label: '연구소 개요', href: '/rnd/lab' },
      { label: '연구소 이력', href: '/rnd/history' },
      { label: '산업재산권', href: '/rnd/patents' },
    ],
  },
  { label: '인증현황', href: '/about/certifications', items: [] },
  {
    label: '고객지원',
    href: '/support',
    items: [
      { label: '영업 · 견적 문의', href: '/support/contact' },
      { label: '기술 문의', href: '/support/tech' },
      { label: '공공기관 구매 안내', href: '/support/public' },
      { label: '다운로드 센터', href: '/support/downloads' },
      { label: '유지보수 · A/S', href: '/support/as' },
      { label: '담당자 안내', href: '/support/departments' },
    ],
  },
  {
    label: '홍보센터',
    href: '/pr',
    items: [
      { label: '납품 사례', href: '/pr/cases' },
      { label: '공지사항', href: '/pr/notice' },
      { label: '보도자료', href: '/pr/press' },
      { label: '홍보영상', href: '/pr/video' },
      { label: '블로그', href: 'https://blog.naver.com/ens-electric' },
    ],
  },
];

export const heroBadges = [
  { icon: 'ri-leaf-line', text: '친환경 Dry Air GIS' },
  { icon: 'ri-award-line', text: '조달청 혁신제품' },
  { icon: 'ri-verified-badge-line', text: 'SW 품질인증 1등급' },
];

export const heroProducts = [
  {
    name: '25.8kV Dry Air GIS',
    href: '/business/gis',
    tag: 'SF6 0g · 친환경 절연',
    icon: 'ri-flashlight-fill',
  },
  {
    name: '스마트 수배전반',
    href: '/business/switchgear',
    tag: '실시간 안전진단',
    icon: 'ri-cpu-line',
  },
  {
    name: '부스덕트',
    href: '/business/busduct',
    tag: '데이터센터 배전',
    icon: 'ri-links-line',
  },
  {
    name: '철도용 개폐장치',
    href: '/business/rail',
    tag: '차량기지 · 변전소',
    icon: 'ri-train-line',
  },
];

export const numbers = [
  { value: '1998', unit: '년', label: '기업 설립', desc: '전력설비 제조' },
  { value: '2,400', unit: '건+', label: '누적 납품 실적', desc: '국내외 산업 현장' },
  { value: '21', unit: '종', label: '보유 인증', desc: '품질·안전·기술 인증', href: '/about/certifications' },
  { value: '8', unit: '개국', label: '수출 국가', desc: '글로벌 시장 진출' },
];

export const aboutParagraphs = [
  '이엔에스일렉트릭은 공장, 건물, 철도, 데이터센터 등 다양한 산업 현장에 필요한 전력설비를 직접 설계하고 제조하는 전문기업입니다.',
  '전기를 필요한 곳으로 분배하는 수배전반, 고압 전기를 연결하고 차단하는 친환경 개폐장치, 대용량 전기를 전달하는 부스덕트 등 안전하고 정확한 전력 공급에 필요한 핵심 설비를 생산합니다.',
  '지속적인 연구개발을 통해 친환경 절연 기술과 실시간 안전진단 시스템을 발전시키며, 고객이 신뢰할 수 있는 전력설비를 만들어 갑니다.',
];

export const products = [
  {
    name: '친환경 가스절연개폐장치',
    tag: '대표 제품',
    highlight: 'SF6 0g · 부피 1/4',
    desc: 'SF6를 Dry Air로 대체한 25.8kV EGIS. 기존 대비 부피를 1/4로 줄이고 온실가스 배출을 없앴습니다.',
    specs: ['25.8kV', 'SF6-free', 'Dry Air 절연'],
    image: localPhoto('outdoor-gis-equipment.webp'),
  },
  {
    name: '수배전반',
    tag: '배전 설비',
    highlight: '실시간 안전진단',
    desc: '실시간 안전진단과 모니터링을 결합한 스마트 안전 배전반. 조달청 혁신제품으로 지정되었습니다.',
    specs: ['혁신제품', '실시간 진단', 'SW 1등급'],
    image: localPhoto('switchgear-panels.webp'),
  },
  {
    name: '철도 전력 제어설비',
    tag: '철도 전력',
    highlight: '29kV 철도 전용',
    desc: '29kV EGIS, 스마트 검전 시스템, 전철제어반으로 철도 전력 설비를 구성합니다.',
    specs: ['29kV', '스마트 검전', '전철제어반'],
    image: localPhoto('railway-substation.webp'),
  },
  {
    name: '부스덕트',
    tag: '직류 배전',
    highlight: '데이터센터 직류 배전',
    desc: '데이터센터 직류 배전에 최적화된 DC 부스덕트. 시공성과 배전 효율을 동시에 개선했습니다.',
    specs: ['데이터센터', '직류 배전', '모듈형'],
    image: localPhoto('datacenter-busduct.webp'),
  },
  {
    name: '태양광 발전장치 및 ESS',
    tag: '재생에너지',
    highlight: '직접생산확인 품목',
    desc: '태양광 발전장치와 일체형 ESS를 연계한 분산전원 시스템. 직접생산확인 품목입니다.',
    specs: ['직접생산확인', '일체형 ESS', '인버터'],
    image: localPhoto('energy-storage-system.webp'),
  },
  {
    name: '전력설비 통합 솔루션',
    tag: '시공 · 소프트웨어',
    highlight: '시공 + SW 통합',
    desc: '전기·정보통신공사 시공과 도어안전관제·안전진단 모니터링 소프트웨어를 함께 공급합니다.',
    specs: ['시공 등록', '안전진단 SW', '원격 모니터링'],
    image: localPhoto('control-room-data.webp'),
  },
];

export const applications = [
  {
    no: '01',
    title: '공공시설',
    desc: '지자체·공공기관의 수배전 설비를 혁신제품 수의계약으로 공급합니다.',
    tags: ['혁신제품', '수의계약'],
    image: localPhoto('public-institution.webp'),
  },
  {
    no: '02',
    title: '철도',
    desc: '29kV EGIS와 전철제어반으로 철도 전력 인프라를 구축합니다.',
    tags: ['29kV EGIS', '전철제어반'],
    image: localPhoto('railway-substation.webp'),
  },
  {
    no: '03',
    title: '데이터센터',
    desc: '고신뢰 직류 배전과 부스덕트로 무정전 전원을 공급합니다.',
    tags: ['DC 부스덕트', '무정전'],
    image: localPhoto('datacenter-aisle-light.webp'),
  },
  {
    no: '04',
    title: '신재생 · ESS',
    desc: '태양광 발전장치와 ESS를 연계한 분산전원 시스템을 제공합니다.',
    tags: ['태양광', 'ESS'],
    image: localPhoto('energy-storage-system.webp'),
  },
];

export const certificateCategories = ['전체', '시스템 인증', 'SW 품질인증', 'KC 인증', '시공 · 등록', '정부 지정 · 인증'];

export const certificateImages = [
  {
    category: '시스템 인증',
    name: 'ISO 9001 품질경영시스템',
    no: 'ISO 9001',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/caac6e41-0e5c-4e64-8736-085c4ace7a44_compressed_ISO-9001.webp',
  },
  {
    category: '시스템 인증',
    name: 'ISO 14001 환경경영시스템',
    no: 'ISO 14001',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/491f79c9-4003-48d9-8adb-587415df32a0_compressed_ISO-14001.webp',
  },
  {
    category: '시스템 인증',
    name: 'ISO 45001 안전보건경영시스템',
    no: '026-81104-0 · 한국글로벌인증원',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/a31f6982-f716-4909-9c99-674b84a90e86_compressed_ISO-45001.webp',
  },
  {
    category: 'SW 품질인증',
    name: '안전진단모니터링시스템 SDMS',
    no: 'SW 품질인증 1등급 · 24-0057',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/42120d85-6c9e-42da-954f-70695b0c08b7_compressed_SDMS---24-0057.webp',
  },
  {
    category: 'SW 품질인증',
    name: '도어안전관제 DCMS',
    no: 'SW 품질인증 1등급 · 23-0019',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/6fd3b273-d3e6-462c-b504-957264531167_compressed_DCMS---23-0019.webp',
  },
  {
    category: 'KC 인증',
    name: 'LAN 통신 보드',
    no: 'R-R-Ksg-ENS-ID-LBD-01',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/18b24ffc-0815-44f6-bddc-6d76d2d14bad_compressed_LAN--KC-R-R-Ksg-ENS-ID-LBD-01.webp',
  },
  {
    category: 'KC 인증',
    name: 'CAN 통신 보드',
    no: 'R-R-Ksg-ENS-ID-CBD-01',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/9246cec9-2c49-45ef-abc0-f5475b6e04af_compressed_CAN--KC-R-R-Ksg-ENS-ID-CBD-01.webp',
  },
  {
    category: 'KC 인증',
    name: 'Smart Edge Meter',
    no: 'R-R-Ksg-DPM-E200',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/b8553e35-9a79-493d-ac13-e5ac006ad5cb_compressed_Smart-Edge-Meter-KC-R-R-Ksg-DPM-E200.webp',
  },
  {
    category: 'KC 인증',
    name: '무선 수신기',
    no: 'R-R-Ksg-KMPDS-1001',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/7e9b4821-35a9-43ce-a326-b88d9c01b65a_compressed_--KC-R-R-Ksg-KMPDS-1001.webp',
  },
  {
    category: 'KC 인증',
    name: '무선 습도센서',
    no: 'R-R-Ksg-KMHS-1001',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/e64215f1-8ae0-4260-a136-928e80b991f1_compressed_--KC-R-R-Ksg-KMHS-1001.webp',
  },
  {
    category: 'KC 인증',
    name: 'IR 열화상 카메라',
    no: 'R-R-Ksg-ENS-IR-01',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/f85cfb18-41b7-4441-8055-12be029c73f7_compressed_IR--KC-R-R-Ksg-ENS-IR-01.webp',
  },
  {
    category: 'KC 인증',
    name: '무선 온도센서',
    no: 'R-R-Ksg-KMTS-1001',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/987c171a-a621-4d78-93a7-75b40752486a_compressed_--KC-R-R-Ksg-KMTS-1001.webp',
  },
  {
    category: 'KC 인증',
    name: '전력변환장치 안전확인신고',
    no: 'YU12293-22001 · ENS-ES-100TI-01',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/1b0ed106-2628-4e04-a1bf-085d131cb31d_compressed_---YU12293-22001.webp',
  },
  {
    category: 'KC 인증',
    name: '태양광발전용 인버터 (계통연계형)',
    no: 'R-R-Ksg-KMSG-P-100TE',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/1449c322-2a6f-4700-adcb-51d7b5311f0e_compressed_-KC-R-R-Ksg-KMSG-P-100TE.webp',
  },
  {
    category: 'KC 인증',
    name: '태양광연계형 인버터 GSL0500',
    no: 'MSIP-REI-Ksg-GSL0500',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/1fbf0391-9e9f-4820-9285-5c5ae3529dae_compressed_--KC-MSIP-REI-Ksg-GSL0500.webp',
  },
  {
    category: 'KC 인증',
    name: '태양광연계형 인버터 KSG-20K',
    no: 'MSIP-REI-Ksg-KSG-20K',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/c450bbf2-1d09-4ab8-a6aa-4a0f53244cac_compressed_--KC-MSIP-REI-Ksg-KSG-20K.webp',
  },
  {
    category: 'KC 인증',
    name: '태양광연계형 인버터 KSG-50K',
    no: 'MSIP-REI-Ksg-KSG-50K',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/59e50930-814e-4b08-9909-661ac957ace6_compressed_--KC-MSIP-REI-Ksg-KSG-50K.webp',
  },
  {
    category: '시공 · 등록',
    name: '전기공사업 등록증',
    no: '제 경기-04123호',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/6c735edb-c88d-4451-8cd4-7d4ed253db41_compressed_unnamed.webp',
  },
  {
    category: '시공 · 등록',
    name: '정보통신공사업 등록증',
    no: '제 311532호',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/91cfff37-8138-4b44-b9f3-504431df2115_compressed_unnamed.webp',
  },
  {
    category: '정부 지정 · 인증',
    name: '조달청 혁신제품 지정 인증서',
    no: '제 2024-421호 · 스마트 안전 배전반',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/75609a49-d102-43c3-a412-14cd8ac0c598_compressed_-.webp',
  },
  {
    category: '정부 지정 · 인증',
    name: '가족친화기업 인증서',
    no: '제 2026-0283호 · 2026.12~2029.11',
    image:
      'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/eb724e8d-a1de-44be-9d98-29dd30320c4c_compressed_-_20261201.webp',
  },
];

export const certifications = [
  { name: '직접생산확인', detail: '배전반 · 분전반' },
  { name: '직접생산확인', detail: '가스절연개폐장치' },
  { name: '직접생산확인', detail: '태양광발전장치' },
  { name: '소방시설업', detail: '시공 등록' },
  { name: '300만불 수출의 탑', detail: '해외 수출 실적' },
  { name: 'ESG 평가등급', detail: '획득 · 2026.09' },
];

export const esgPoints = [
  { icon: 'ri-leaf-line', title: 'SF6-free 절연', desc: 'Dry Air 절연 GIS로 온실가스 배출을 근본적으로 줄입니다.' },
  { icon: 'ri-recycle-line', title: '자원 순환 설계', desc: '모듈 구조로 부품 교체와 재활용이 쉬운 제품을 만듭니다.' },
  { icon: 'ri-shield-check-line', title: '안전 최우선', desc: '실시간 안전진단으로 작업자와 설비를 함께 보호합니다.' },
];

export const caseStudies = [
  {
    year: '2024',
    sector: '해외 수출',
    title: '브라질 산업단지 Smart MCC',
    points: ['Smart MCC 18면', '300만불 수출의 탑', '현지 시운전 완료'],
    image: localPhoto('port-cranes.webp'),
  },
  {
    year: '2023',
    sector: '철도 · 교통',
    title: '철도 전철제어반 · 29kV EGIS',
    points: ['29kV EGIS 12면', '전철제어반 3식', '야간 무정전 전환'],
    image: localPhoto('railway-substation.webp'),
  },
  {
    year: '2023',
    sector: '데이터센터',
    title: '수도권 데이터센터 직류 배전',
    points: ['DC 부스덕트 420m', '무정전 배전 구성', '원격 모니터링 연계'],
    image: localPhoto('datacenter-busduct.webp'),
  },
];

export const downloadCategories = [
  '전체',
  '회사소개',
  '제품 카탈로그',
  '기술 자료',
  '인증 · 시험성적서',
  'CAD 도면',
  '실적 · 레퍼런스',
];

export const downloadPrinciples = [
  '국문 · 영문 자료를 구분해 제공합니다',
  '파일 형식과 최종 수정일을 함께 표시합니다',
  '인증 · 시험성적서는 공통 자료만 공개합니다',
  'CAD 도면은 프로젝트 확인 후 제공합니다',
  '모든 자료는 (주)이엔에스일렉트릭 명의 자료만 제공합니다',
];

export const downloads = [
  {
    category: '회사소개',
    name: '회사소개서 (국문 / 영문)',
    owner: '관리 · 경영지원',
    format: 'PDF',
    access: '누구나 다운로드',
    isPublic: true,
  },
  {
    category: '회사소개',
    name: '인사말 · 연혁 · 조직 소개',
    owner: '관리 · 경영지원',
    format: 'PDF',
    access: '누구나 다운로드',
    isPublic: true,
  },
  {
    category: '회사소개',
    name: '회사 CI · 로고 원본',
    owner: '관리 · 경영지원',
    format: 'AI · PNG',
    access: '협력사 · 언론 요청 시 제공',
    isPublic: false,
  },
  {
    category: '제품 카탈로그',
    name: '친환경 Dry Air GIS 카탈로그',
    owner: '영업',
    format: 'PDF',
    access: '누구나 다운로드',
    isPublic: true,
  },
  {
    category: '제품 카탈로그',
    name: '스마트 수배전반 · DC 부스덕트 카탈로그',
    owner: '영업',
    format: 'PDF',
    access: '누구나 다운로드',
    isPublic: true,
  },
  {
    category: '제품 카탈로그',
    name: '철도 · 태양광/ESS · 시스템솔루션 제품 설명',
    owner: '기술 · 연구개발',
    format: 'PDF',
    access: '누구나 다운로드',
    isPublic: true,
  },
  {
    category: '기술 자료',
    name: '제품별 기본 사양 · 반 구성',
    owner: '기술 · 연구개발',
    format: '제품 페이지',
    access: '제품 페이지에서 바로 확인',
    isPublic: true,
  },
  {
    category: '기술 자료',
    name: '현장별 계통 구성 · 기술 검토 자료',
    owner: '기술 · 연구개발',
    format: 'PDF',
    access: '제품 · 프로젝트 확인 후 제공',
    isPublic: false,
  },
  {
    category: '인증 · 시험성적서',
    name: '혁신제품 · SW 품질인증 · 직접생산확인',
    owner: '영업',
    format: 'PDF',
    access: '공통 자료만 공개, 개별 자료는 요청 시 제공',
    isPublic: false,
  },
  {
    category: '인증 · 시험성적서',
    name: 'KERI 시험성적서 · ISO 인증서',
    owner: '생산 · 품질',
    format: 'PDF',
    access: '프로젝트 확인 후 제공',
    isPublic: false,
  },
  {
    category: 'CAD 도면',
    name: '외형도 · 상세 설계자료',
    owner: '기술 · 연구개발',
    format: 'DWG · PDF',
    access: '제품 · 프로젝트 확인 후 제공',
    isPublic: false,
  },
  {
    category: '실적 · 레퍼런스',
    name: '납품실적 목록 · 대표 사례 현장 사진',
    owner: '영업',
    format: 'PDF · JPG',
    access: '공개 범위 협의 후 제공',
    isPublic: false,
  },
];

export const departments = [
  {
    icon: 'ri-briefcase-4-line',
    name: '영업',
    duty: '견적 · 납기 · 공공조달 상담',
    detail: '현장 조건과 수량을 알려주시면 반 구성과 견적을 제안합니다.',
    contact: '031-481-8611',
    email: 'sales@ens-electric.co.kr',
  },
  {
    icon: 'ri-flask-line',
    name: '기술 · 연구개발',
    duty: '사양 검토 · 기술 자료',
    detail: '전압·용량 산정과 EGIS 친환경 절연 방식 검토를 지원합니다.',
    contact: '031-481-8612',
    email: 'tech@ens-electric.co.kr',
  },
  {
    icon: 'ri-customer-service-2-line',
    name: '유지보수 · A/S',
    duty: '점검 · 부품 · 원격 모니터링',
    detail: '납품 후 예방점검과 고장 대응을 전담 엔지니어가 처리합니다.',
    contact: '031-481-8614',
    email: 'service@ens-electric.co.kr',
  },
];

export const records = [
  { year: '2024', name: '브라질 산업단지 Smart MCC 수출', scope: '해외 수출', product: 'Smart MCC' },
  { year: '2024', name: '스마트 안전 배전반 조달청 혁신제품 지정', scope: '공공 조달', product: '스마트 배전반' },
  { year: '2023', name: '수도권 데이터센터 직류 배전 설비 구축', scope: '데이터센터', product: 'DC 부스덕트' },
  { year: '2023', name: '철도 전철제어반 및 29kV EGIS 공급', scope: '철도·교통', product: '철도 전용 제품군' },
  { year: '2022', name: '산업단지 태양광 발전장치 설치', scope: '재생에너지', product: '태양광 발전장치' },
];

export const clients = [
  '대형 건설사',
  '전력 공기업',
  '철도 운영기관',
  '지자체 · 공공기관',
  '데이터센터 사업자',
  '산업 플랜트',
];

export const publicPoints = [
  {
    icon: 'ri-government-line',
    title: '혁신제품 수의계약',
    desc: '조달청 혁신제품으로 지정되어 수의계약(제3자 단가계약)으로 구매할 수 있습니다.',
  },
  {
    icon: 'ri-file-shield-2-line',
    title: '직접생산확인',
    desc: '배전반·분전반, 가스절연개폐장치, 태양광발전장치 직접생산을 확인받았습니다.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: '전담 담당자 배정',
    desc: '나라장터 등록부터 견적·납기 협의까지 조달 담당자가 직접 안내합니다.',
  },
];

export const news = [
  { date: '2025.11', category: '공지', title: '2025 공공조달 혁신제품 상담회 참가 안내' },
  { date: '2025.09', category: '보도', title: '친환경 Dry Air GIS, 조달청 혁신제품 지정' },
  { date: '2025.07', category: '실적', title: '브라질 산업단지 Smart MCC 수출 완료' },
];

export const supportItems = [
  { icon: 'ri-tools-line', title: '예방점검', desc: '정기 점검으로 정전 위험을 미리 줄입니다.' },
  { icon: 'ri-refresh-line', title: '부품 교체', desc: '주요 부품 재고를 보유해 빠르게 대응합니다.' },
  { icon: 'ri-radar-line', title: '원격 모니터링', desc: '안전진단 SW로 설비 상태를 실시간 확인합니다.' },
];

export const faqs = [
  {
    q: '현장에 맞는 전압·용량은 어떻게 정하나요?',
    a: '수전 용량과 부하 특성, 설치 공간을 확인한 뒤 25.8kV·29kV 등 전압과 반 구성(수전·배전·분전)을 제안드립니다. 도면이나 계통도를 보내주시면 더 정확히 안내할 수 있습니다.',
  },
  {
    q: '혁신제품 수의계약은 어떻게 진행되나요?',
    a: '조달청 혁신제품으로 지정된 스마트 안전 배전반은 수의계약으로 구매할 수 있습니다. 나라장터 계약 요청 후 담당자가 규격 확인과 견적, 납기 일정을 안내드립니다.',
  },
  {
    q: '유지보수와 A/S는 어떻게 요청하나요?',
    a: '대표전화 또는 문의 폼에서 부서를 "유지보수·A/S"로 선택해 주시면 담당 엔지니어가 배정됩니다. 예방점검 계약 고객은 원격 모니터링으로 이상 징후를 먼저 안내드립니다.',
  },
  {
    q: '카탈로그와 도면은 어디서 받을 수 있나요?',
    a: '문의 폼에서 카탈로그를 요청하시면 제품 사양서·외형도·인증 자료를 이메일로 보내드립니다. 현장별 구성도가 필요한 경우 기술 상담을 함께 진행합니다.',
  },
];

export const historyHighlights = [
  'ISO 9001',
  'ISO 14001',
  'ISO 45001',
  '가족친화기업',
  'ESG 평가',
];

export type HistoryItem = { month: string; text: string; isNew?: boolean };
export type HistoryGroup = { year: string; isCurrent?: boolean; items: HistoryItem[] };

export const history: HistoryGroup[] = [
  {
    year: '2026',
    isCurrent: true,
    items: [
      { month: '12월', text: '가족친화기업 인증서 획득' },
      { month: '09월', text: 'ESG 평가등급 획득' },
      { month: '02월', text: 'ISO 45001 인증 획득 (한국글로벌인증원)' },
    ],
  },
  {
    year: '2025',
    items: [
      { month: '11월', text: '공공조달 혁신제품 상담회 참가' },
      { month: '07월', text: '브라질 산업단지 Smart MCC 수출 완료' },
    ],
  },
  {
    year: '2024',
    items: [
      { month: '12월', text: '스마트 안전 배전반 조달청 혁신제품 지정' },
      { month: '06월', text: '안전진단모니터링시스템(SDMS) SW 품질인증 1등급 획득' },
    ],
  },
  {
    year: '2023',
    items: [
      { month: '10월', text: '가스절연개폐장치 직접생산확인 취득' },
      { month: '03월', text: '최대주주 변경 및 광명전기 계열 분리' },
    ],
  },
  {
    year: '2021',
    items: [{ month: '07월', text: '그린뉴딜 유망기업 100 선정' }],
  },
  {
    year: '2020',
    items: [{ month: '05월', text: '태양광발전장치 직접생산확인 취득' }],
  },
  {
    year: '2013',
    items: [
      { month: '08월', text: '기업부설연구소 설립 인가' },
      { month: '04월', text: '전기공사업 면허 취득' },
    ],
  },
  {
    year: '2009',
    items: [{ month: '03월', text: '배전반 · 분전반 · 전동기반 직접생산확인' }],
  },
  {
    year: '2006',
    items: [{ month: '12월', text: 'ISO 9001 · ISO 14001 인증 획득 (한국표준협회)' }],
  },
  {
    year: '2005',
    items: [{ month: '06월', text: '(주)광명에스지 상호 변경 및 경기 안산 본점 이전' }],
  },
  {
    year: '2003',
    items: [{ month: '09월', text: '(주)광명에이씨에스 상호 변경 · 광명전기 계열 편입' }],
  },
  {
    year: '1998',
    items: [{ month: '03월', text: '법인 설립 · 전력 설비 제조 시작' }],
  },
];

export const contactDepts = ['영업 · 견적 문의', '기술 상담', '조달 · 공공구매', '유지보수 · A/S'];

export const contactInfo = [
  { icon: 'ri-phone-line', label: '대표전화', value: '031-481-8611' },
  { icon: 'ri-printer-line', label: '팩스', value: '031-481-9470' },
  { icon: 'ri-map-pin-line', label: '주소', value: '경기도 안산시 단원구 범지기로 13(목내동)' },
];

/** 사업장 연락처 — 과천, 안산, 연구소 순서로 안내합니다. */
export const sites = [
  { key: 'gwacheon', name: '과천사무소', tel: '02-2240-9900', address: '경기도 과천시 과천대로7길 68 과천E타워 13F' },
  { key: 'ansan', name: '본사 / 공장', tel: '031-481-8611', address: '경기도 안산시 단원구 범지기로 13(목내동)' },
  { key: 'lab', name: '연구소', tel: '031-481-9468', address: '경기도 안산시 단원구 범지기로 19, 3F' },
];

export const salesContact = {
  title: '과천사무소 (영업 · 견적)',
  mapQuery: '경기도 과천시 과천대로7길 68',
  info: [
    { icon: 'ri-phone-line', label: '전화', value: '02-2240-9900' },
    { icon: 'ri-printer-line', label: '팩스', value: '02-2240-9999' },
    { icon: 'ri-map-pin-line', label: '주소', value: '경기도 과천시 과천대로7길 68 과천E타워 13F' },
  ],
};

export const techContact = {
  title: '본사 · 공장 / 연구소 (기술)',
  mapQuery: '경기도 안산시 단원구 범지기로 13',
  info: [
    { icon: 'ri-phone-line', label: '본사 / 공장', value: '031-481-8611' },
    { icon: 'ri-flask-line', label: '연구소', value: '031-481-9468' },
    { icon: 'ri-printer-line', label: '팩스', value: '031-481-9470' },
    { icon: 'ri-map-pin-line', label: '주소', value: '경기도 안산시 단원구 범지기로 13(목내동) · 연구소 범지기로 19, 3F' },
  ],
};

export const officeInfo = {
  name: '(주)이엔에스일렉트릭',
  ceo: '안병운, 이재광',
  address: '경기도 안산시 단원구 범지기로 13(목내동)',
  tel: '031-481-8611',
  fax: '031-481-9470',
};

export type BusinessCategory = {
  slug: string;
  name: string;
  tag: string;
  headline: string;
  summary: string;
  image: string;
  heroImage?: string;
  points: { icon: string; title: string; desc: string }[];
  specs: { label: string; value: string }[];
  applications: string[];
  certifications: string[];
};

export const businessCategories: BusinessCategory[] = [
  {
    slug: 'switchgear',
    name: '스마트 수배전반',
    tag: '전력 공급 및 분배',
    headline: '공장과 건물에 필요한 전기를 안전하게 분배하는 설비',
    summary:
      '외부에서 공급받은 전기를 시설과 장비에 분배하고, 실시간 안전진단으로 전기설비의 이상 징후를 확인합니다.',
    image: localPhoto('switchgear-panels.webp'),
    heroImage: localPhoto('factory-hq-dusk.webp'),
    points: [
      { icon: 'ri-radar-line', title: '실시간 안전진단', desc: '무선 온도 · 습도 센서와 IR 열화상으로 설비 상태를 상시 확인합니다.' },
      { icon: 'ri-stack-line', title: '모듈형 반 구성', desc: '수전 · 배전 · 분전 · 전동기반을 모듈로 구성해 증설과 교체가 쉽습니다.' },
      { icon: 'ri-award-line', title: '조달청 혁신제품', desc: '스마트 안전 배전반으로 혁신제품 지정을 받아 수의계약이 가능합니다.' },
    ],
    specs: [
      { label: '정격전압', value: '3.3kV ~ 25.8kV' },
      { label: '정격전류', value: '최대 4,000A' },
      { label: '반 구성', value: '수전 · 배전 · 분전 · MCC' },
      { label: '보호 방식', value: 'ACB · VCB · MCCB · EOCR' },
      { label: '모니터링', value: 'SDMS 연계 (SW 품질인증 1등급)' },
    ],
    applications: ['공공시설', '산업 플랜트', '데이터센터', '철도 · 교통'],
    certifications: ['조달청 혁신제품', 'SW 품질인증 1등급', '직접생산확인'],
  },
  {
    slug: 'gis',
    name: '친환경 가스절연개폐장치(GIS)',
    tag: '친환경 전력 제어',
    headline: '변전소와 산업시설의 고압 전기를 연결하고 차단하는 설비',
    summary:
      '온실가스인 SF₆ 대신 건조공기를 사용해 고압 전기를 안전하게 연결하고 차단하는 친환경 개폐장치입니다.',
    image: localPhoto('outdoor-gis-equipment.webp'),
    heroImage: localPhoto('gis-substation-day.webp'),
    points: [
      { icon: 'ri-leaf-line', title: 'SF6 사용량 0g', desc: '절연가스를 Dry Air로 대체해 온실가스 배출과 누설 위험을 없앱니다.' },
      { icon: 'ri-contract-up-down-line', title: '부피 1/4 소형화', desc: '기존 가스절연 방식 대비 설치 면적을 크게 줄여 공간 활용이 좋습니다.' },
      { icon: 'ri-shield-check-line', title: '안전한 유지보수', desc: '가스 충전 · 회수 작업 없이 점검할 수 있어 작업자 안전성이 높습니다.' },
    ],
    specs: [
      { label: '정격전압', value: '25.8kV' },
      { label: '절연방식', value: 'Dry Air (건조공기)' },
      { label: 'SF6 사용량', value: '0g' },
      { label: '설치 부피', value: '기존 대비 약 1/4' },
      { label: '적용 규격', value: 'KSC · IEC 기준 설계' },
    ],
    applications: ['공공시설', '산업 플랜트', '신재생 연계', '도심 변전소'],
    certifications: ['친환경 Dry Air 절연', '조달청 혁신제품', 'KERI 시험성적서'],
  },
  {
    slug: 'rail',
    name: '철도 전력 제어설비',
    tag: '철도 전력',
    headline: '전철과 고속철도의 운행에 필요한 전력을 제어하는 설비',
    summary:
      '철도 변전소와 전차선에 적용되는 개폐장치, 전철제어반, 스마트 검전 시스템으로 철도 전력설비의 안전한 운영을 지원합니다.',
    image: localPhoto('railway-substation.webp'),
    heroImage: localPhoto('rail-highspeed-train.webp'),
    points: [
      { icon: 'ri-train-line', title: '29kV 철도 전용', desc: '철도 계통 전압에 맞춘 개폐장치를 전용 사양으로 제작합니다.' },
      { icon: 'ri-flashlight-line', title: '스마트 검전 시스템', desc: '검전 · 접지 순서를 자동으로 확인해 작업 절차를 안전하게 만듭니다.' },
      { icon: 'ri-time-line', title: '야간 무정전 전환', desc: '운행 시간을 피한 야간 전환 시공으로 운행 지장을 최소화합니다.' },
    ],
    specs: [
      { label: '정격전압', value: '29kV' },
      { label: '구성', value: 'EGIS · 전철제어반 · 검전 시스템' },
      { label: '시공', value: '변전소 · 전차선 계통' },
      { label: '안전 기능', value: '인터록 · 검전 · 접지 연동' },
      { label: '적용처', value: '도시철도 · 고속철도 변전소' },
    ],
    applications: ['도시철도', '고속철도 변전소', '차량기지', '철도 신호 설비'],
    certifications: ['직접생산확인', '전기공사업 등록', '정보통신공사업 등록'],
  },
  {
    slug: 'busduct',
    name: '부스덕트(Busduct)',
    tag: '대용량 전력 전달',
    headline: '데이터센터와 산업시설에 대용량 전기를 전달하는 설비',
    summary:
      '금속 도체를 이용해 대용량 전력을 전달하고 분배하는 장비로, 데이터센터의 서버와 전산장비 등에 안정적인 전력 공급을 지원합니다.',
    image: localPhoto('datacenter-busduct.webp'),
    heroImage: localPhoto('datacenter-server-aisle.webp'),
    points: [
      { icon: 'ri-server-line', title: '데이터센터 최적화', desc: '랙 상부 배전에 맞춘 슬림 구조로 공조 기류를 방해하지 않습니다.' },
      { icon: 'ri-links-line', title: '모듈 조립', desc: '현장에서 모듈을 연결하는 방식이라 증설과 위치 변경이 간단합니다.' },
      { icon: 'ri-flashlight-line', title: '손실 최소화', desc: '도체 단면과 접속 구조를 최적화해 배전 손실과 발열을 줄였습니다.' },
    ],
    specs: [
      { label: '방식', value: '직류(DC) · 교류(AC) 부스덕트' },
      { label: '정격전류', value: '현장 부하에 맞춰 설계' },
      { label: '구조', value: '모듈형 · 현장 조립' },
      { label: '설치', value: '랙 상부 · 천장 부착' },
      { label: '시공 범위', value: '설계 · 제작 · 설치 일괄' },
    ],
    applications: ['데이터센터', '전산실', '산업 설비 증설', '공공 전산센터'],
    certifications: ['전기공사업 등록', '직접생산확인', 'KERI 시험성적서'],
  },
  {
    slug: 'ess',
    name: '태양광 발전장치 및 ESS',
    tag: '신재생에너지',
    headline: '태양광으로 생산한 전기를 변환하고 저장하는 설비',
    summary:
      '태양광 발전으로 생산한 전기를 사용할 수 있도록 변환하고, 에너지저장장치(ESS)와 연계해 전력을 효율적으로 관리합니다.',
    image: localPhoto('energy-storage-system.webp'),
    heroImage: localPhoto('solar-farm-ess.webp'),
    points: [
      { icon: 'ri-sun-line', title: '계통연계 인버터', desc: 'GSL0500 · KSG-20K · KSG-50K 등 용량별 인버터를 공급합니다.' },
      { icon: 'ri-battery-charge-line', title: '일체형 ESS', desc: '배터리 · PCS · 제어반을 컨테이너로 일체화해 설치가 빠릅니다.' },
      { icon: 'ri-checkbox-circle-line', title: '직접생산확인', desc: '태양광발전장치 직접생산확인 품목으로 공공 구매가 가능합니다.' },
    ],
    specs: [
      { label: '인버터', value: 'GSL0500 · KSG-20K · KSG-50K' },
      { label: '인증', value: 'KC 인증 4종 · 안전확인신고' },
      { label: 'ESS 구성', value: '배터리 · PCS · 제어 · 소방' },
      { label: '연계', value: '수배전반 · 모니터링 연동' },
      { label: '적용 규모', value: '산업단지 · 공공시설' },
    ],
    applications: ['산업단지', '공공시설', '지자체 태양광', '분산전원'],
    certifications: ['직접생산확인 (태양광)', 'KC 인증 4종', '전력변환장치 안전확인'],
  },
  {
    slug: 'solution',
    name: '전력설비 통합 솔루션',
    tag: '시공 및 안전관리',
    headline: '전력설비의 설치부터 실시간 안전관리까지 지원하는 시스템',
    summary:
      '전기·정보통신 설비의 시공과 안전진단, 원격 모니터링 시스템을 통해 전력설비의 안정적인 운영을 지원합니다.',
    image: localPhoto('control-room-data.webp'),
    heroImage: localPhoto('monitoring-control-office.webp'),
    points: [
      { icon: 'ri-tools-line', title: '시공 일괄 수행', desc: '전기공사업 · 정보통신공사업 등록으로 설계부터 시공까지 맡습니다.' },
      { icon: 'ri-line-chart-line', title: 'SDMS 안전진단', desc: 'SW 품질인증 1등급 안전진단모니터링시스템으로 상태를 분석합니다.' },
      { icon: 'ri-door-lock-line', title: 'DCMS 도어안전관제', desc: '출입 · 도어 상태를 관제해 설비실 안전사고를 예방합니다.' },
    ],
    specs: [
      { label: '시공 자격', value: '전기공사업 · 정보통신공사업 등록' },
      { label: '안전진단 SW', value: 'SDMS (SW 품질인증 1등급)' },
      { label: '관제 SW', value: 'DCMS (SW 품질인증 1등급)' },
      { label: '수집 데이터', value: '온도 · 습도 · 부분방전 · 열화상' },
      { label: '제공 형태', value: '구축 · 원격 관제 · 유지보수' },
    ],
    applications: ['공공시설', '데이터센터', '산업 플랜트', '철도 역사'],
    certifications: ['SW 품질인증 1등급 2건', '전기공사업 등록', '정보통신공사업 등록'],
  },
];

export const rndFocus = [
  { icon: 'ri-flask-line', title: '친환경 절연 기술', desc: 'SF6를 대체하는 Dry Air · 진공 절연 방식과 소형화 설계를 연구합니다.' },
  { icon: 'ri-cpu-line', title: '스마트 진단 · SW', desc: '온도 · 습도 · 부분방전 센서와 진단 알고리즘으로 설비 상태를 예측합니다.' },
  { icon: 'ri-sun-line', title: '재생에너지 연계', desc: '태양광 인버터와 ESS를 계통에 안정적으로 연결하는 전력변환 기술을 개발합니다.' },
  { icon: 'ri-shield-check-line', title: '안전 · 신뢰성 시험', desc: '사내 시험설비로 절연 · 내전압 · 온도상승 시험을 상시 수행합니다.' },
];

export const rndPatents = [
  { year: '2024', type: '특허', name: '가스절연개폐장치의 건조공기 절연 구조' },
  { year: '2024', type: '프로그램', name: '안전진단모니터링시스템(SDMS)' },
  { year: '2023', type: '특허', name: '수배전반 무선 온도 감시 장치' },
  { year: '2023', type: '프로그램', name: '도어안전관제시스템(DCMS)' },
  { year: '2022', type: '특허', name: '태양광 연계 전력변환장치 제어 방법' },
  { year: '2021', type: '실용신안', name: '부스덕트 접속 구조' },
];

export const rndStats = [
  { value: '2013', unit: '년', label: '기업부설연구소 설립' },
  { value: '12', unit: '건', label: '특허 · 실용신안' },
  { value: '4', unit: '건', label: 'SW 저작권 등록' },
  { value: '1', unit: '등급', label: 'SW 품질인증 (2건)' },
];

export const esgGoals = [
  { icon: 'ri-leaf-line', title: 'Environment', desc: 'Dry Air 절연 GIS로 SF6 사용을 없애고, 모듈 설계로 부품 교체와 재활용이 쉬운 제품을 만듭니다.' },
  { icon: 'ri-team-line', title: 'Social', desc: '가족친화기업 인증을 바탕으로 근로 환경을 개선하고, 지역 인재 채용과 안전 교육을 이어갑니다.' },
  { icon: 'ri-government-line', title: 'Governance', desc: 'ISO 9001 · 14001 · 45001 경영시스템을 기준으로 품질 · 환경 · 안전보건을 같은 수준으로 관리합니다.' },
];

export const esgPerformance = [
  { value: '0g', label: '친환경 GIS SF6 사용량', desc: 'Dry Air 절연으로 온실가스 배출 제거' },
  { value: '1/4', label: '설치 부피 절감', desc: '기존 가스절연 방식 대비' },
  { value: '3종', label: 'ISO 경영시스템', desc: '품질 · 환경 · 안전보건 인증 유지' },
  { value: '2026', label: 'ESG 평가등급 획득', desc: '경영 전반의 기준 정립' },
];