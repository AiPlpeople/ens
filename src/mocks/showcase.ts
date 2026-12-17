export const heroBackdrop = {
  alt: '이엔에스일렉트릭 친환경 배전설비 생산 현장',
  image:
    'https://readdy.ai/api/search-image?query=Bright%20airy%20modern%20switchgear%20showroom%20with%20clean%20white%20walls%20and%20light%20grey%20steel%20electrical%20cabinets%20arranged%20in%20a%20neat%20row%2C%20abundant%20soft%20daylight%20flooding%20the%20hall%2C%20polished%20light%20concrete%20floor%20with%20reflections%2C%20minimal%20high-key%20interior%20photography%2C%20calm%20open%20composition%2C%20white%20and%20pale%20silver%20palette%20with%20a%20few%20small%20navy%20accents&width=1600&height=1200&seq=ens-hero-light-21&orientation=landscape&nocache=true',
};

export type HeroSlide = {
  image: string;
  alt: string;
  label: string;
  caption: string;
};

const localImage = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

export const heroSlides: HeroSlide[] = [
  {
    label: '25.8kV Dry Air GIS',
    caption: 'SF6 없이 절연하는 친환경 개폐장치',
    alt: '이엔에스일렉트릭 친환경 가스절연개폐장치 설비',
    image: localImage('outdoor-gis-equipment.webp'),
  },
  {
    label: '스마트 수배전반',
    caption: '실시간 안전진단을 결합한 배전 설비',
    alt: '이엔에스일렉트릭 스마트 수배전반 설비',
    image: localImage('switchgear-panels.webp'),
  },
  {
    label: '시공 · 유지보수',
    caption: '설계부터 시운전까지 한 회사가 맡습니다',
    alt: '이엔에스일렉트릭 엔지니어 설비 점검 현장',
    image: localImage('korean-engineer-panel.webp'),
  },
  {
    label: 'DC 부스덕트',
    caption: '데이터센터 전력 간선을 안전하게 잇는 설비',
    alt: '이엔에스일렉트릭 데이터센터 부스덕트 시공 현장',
    image: localImage('datacenter-busduct.webp'),
  },
];

export type ShowcasePanel = {
  no: string;
  eyebrow: string;
  title: string;
  desc: string;
  coreValue: string;
  href: string;
  image: string;
};

export const showcasePanels: ShowcasePanel[] = [
  {
    no: '01',
    eyebrow: 'ECO-FRIENDLY INSULATION',
    title: '친환경 전력설비 기술',
    desc: '온실가스인 SF₆ 대신 건조공기를 사용하는 절연 기술로 전력설비의 환경 부담을 줄입니다.',
    coreValue: '친환경 절연 · 설비 소형화',
    href: '/business/gis',
    image: localImage('switchgear-controls-closeup.webp'),
  },
  {
    no: '02',
    eyebrow: 'SMART SAFETY MONITORING',
    title: '실시간 전력설비 안전진단',
    desc: '전기설비의 온도, 습도, 열화상 데이터를 실시간으로 분석해 이상 징후를 조기에 발견하고 사고 예방을 지원합니다.',
    coreValue: '이상 징후 감지 · 사고 예방',
    href: '/business/switchgear',
    image: localImage('power-monitoring-dashboard.webp'),
  },
  {
    no: '03',
    eyebrow: 'RAILWAY POWER CONTROL',
    title: '철도 전력 제어 기술',
    desc: '철도 전용 개폐장치와 전철제어반, 스마트 검전 시스템을 통해 철도 운행에 필요한 전력을 안전하게 제어합니다.',
    coreValue: '안정적인 철도 전력 공급 · 작업 안전',
    href: '/business/rail',
    image: localImage('railway-substation.webp'),
  },
  {
    no: '04',
    eyebrow: 'INTEGRATED ENGINEERING',
    title: '전력설비 통합 엔지니어링',
    desc: '전력설비의 설계부터 제조, 시공, 원격 모니터링 및 유지보수까지 현장에 필요한 통합 솔루션을 제공합니다.',
    coreValue: '통합 설비 구축 · 효율적인 운영 관리',
    href: '/business/solution',
    image: localImage('korean-engineer-installation.webp'),
  },
];