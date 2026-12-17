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
  href: string;
  image: string;
};

export const showcasePanels: ShowcasePanel[] = [
  {
    no: '01',
    eyebrow: 'Eco Insulation',
    title: '친환경 절연 기술',
    desc: 'SF6를 Dry Air로 대체해 온실가스 배출 없이 절연 성능을 유지하고, 설치 부피를 1/4로 줄였습니다.',
    href: '/business/gis',
    image: localImage('switchgear-controls-closeup.webp'),
  },
  {
    no: '02',
    eyebrow: 'Smart Diagnosis',
    title: '실시간 안전진단',
    desc: '무선 온도 · 습도 센서와 IR 열화상 데이터를 SDMS로 분석해 정전 위험을 미리 확인합니다.',
    href: '/business/switchgear',
    image: localImage('power-monitoring-dashboard.webp'),
  },
  {
    no: '03',
    eyebrow: 'Railway Power',
    title: '철도 전력 설비',
    desc: '29kV EGIS와 전철제어반, 스마트 검전 시스템으로 철도 변전 계통을 야간 무정전으로 전환합니다.',
    href: '/business/rail',
    image: localImage('railway-substation.webp'),
  },
  {
    no: '04',
    eyebrow: 'Engineering',
    title: '시공 · 솔루션',
    desc: '전기 · 정보통신공사 시공과 안전진단 소프트웨어를 함께 공급해 설치 후에도 데이터로 관리합니다.',
    href: '/business/solution',
    image: localImage('korean-engineer-installation.webp'),
  },
];