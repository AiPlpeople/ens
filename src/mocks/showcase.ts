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

export const heroSlides: HeroSlide[] = [
  {
    label: '25.8kV Dry Air GIS',
    caption: 'SF6 없이 절연하는 친환경 개폐장치',
    alt: '이엔에스일렉트릭 친환경 가스절연개폐장치 설비',
    image:
      'https://readdy.ai/api/search-image?query=Wide%20professional%20photograph%20of%20a%20modern%2025.8kV%20dry-air%20gas-insulated%20switchgear%20cabinet%20inside%20a%20bright%20Korean%20electrical%20substation%2C%20clean%20white%20and%20silver%20metal%20panels%2C%20realistic%20industrial%20photography&width=1920&height=1080&seq=ens-github-hero-gis-01&orientation=landscape&nocache=true',
  },
  {
    label: '스마트 수배전반',
    caption: '실시간 안전진단을 결합한 배전 설비',
    alt: '이엔에스일렉트릭 스마트 수배전반 설비',
    image:
      'https://readdy.ai/api/search-image?query=Wide%20professional%20photograph%20of%20smart%20power%20distribution%20switchgear%20with%20digital%20monitoring%20panel%20in%20a%20bright%20modern%20Korean%20electrical%20control%20room%2C%20clean%20steel%20cabinets%20and%20soft%20daylight%2C%20realistic%20industrial%20photography&width=1920&height=1080&seq=ens-github-hero-switchgear-01&orientation=landscape&nocache=true',
  },
  {
    label: '시공 · 유지보수',
    caption: '설계부터 시운전까지 한 회사가 맡습니다',
    alt: '이엔에스일렉트릭 엔지니어 설비 점검 현장',
    image:
      'https://readdy.ai/api/search-image?query=Professional%20reportage%20photograph%20of%20a%20Korean%20East%20Asian%20male%20engineer%20in%20his%20forties%20wearing%20a%20clean%20white%20safety%20hard%20hat%20and%20grey%20work%20uniform%2C%20operating%20a%20switchgear%20control%20panel%20inside%20a%20bright%20clean%20substation%20room%2C%20soft%20natural%20daylight%20through%20tall%20windows%2C%20spotless%20white%20walls%20and%20brushed%20steel%20cabinets%2C%20shallow%20depth%20of%20field%2C%20editorial%20industrial%20photography%2C%20wide%20calm%20composition%20in%20neutral%20grey%20and%20white%20palette&width=1920&height=1080&seq=ens-hero-kr-engineer-31&orientation=landscape&nocache=true',
  },
  {
    label: 'DC 부스덕트',
    caption: '데이터센터 전력 간선을 안전하게 잇는 설비',
    alt: '이엔에스일렉트릭 데이터센터 부스덕트 시공 현장',
    image:
      'https://readdy.ai/api/search-image?query=Wide%20architectural%20photograph%20of%20overhead%20aluminium%20busduct%20power%20lines%20running%20in%20orderly%20parallel%20rows%20across%20the%20ceiling%20of%20a%20bright%20new%20data%20center%2C%20clean%20white%20server%20racks%20below%2C%20cool%20white%20LED%20lighting%20mixed%20with%20soft%20daylight%2C%20strong%20geometric%20perspective%20and%20vanishing%20point%2C%20ultra%20sharp%20detail%2C%20silver%20and%20pale%20grey%20palette%2C%20high%20end%20facility%20photography%20with%20quiet%20premium%20mood&width=1920&height=1080&seq=ens-hero-v2-04&orientation=landscape&nocache=true',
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
    image:
      'https://readdy.ai/api/search-image?query=Close-up%20of%20a%20clean%20gas%20insulated%20switchgear%20module%20interior%20with%20copper%20bus%20bars%20and%20pressure%20gauges%2C%20bright%20daylight%20in%20a%20white%20workshop%2C%20fine%20metallic%20detail%2C%20neutral%20steel%20and%20white%20palette%2C%20professional%20equipment%20macro%20photography&width=900&height=1200&seq=ens-show-eco-01&orientation=portrait',
  },
  {
    no: '02',
    eyebrow: 'Smart Diagnosis',
    title: '실시간 안전진단',
    desc: '무선 온도 · 습도 센서와 IR 열화상 데이터를 SDMS로 분석해 정전 위험을 미리 확인합니다.',
    href: '/business/switchgear',
    image:
      'https://readdy.ai/api/search-image?query=Control%20room%20monitor%20displaying%20electrical%20single%20line%20diagrams%20and%20safety%20trend%20charts%20in%20a%20bright%20white%20office%2C%20soft%20daylight%2C%20clean%20minimal%20desk%2C%20high%20key%20professional%20technology%20photography%2C%20neutral%20light%20grey%20tones&width=900&height=1200&seq=ens-show-diagnosis-02&orientation=portrait',
  },
  {
    no: '03',
    eyebrow: 'Railway Power',
    title: '철도 전력 설비',
    desc: '29kV EGIS와 전철제어반, 스마트 검전 시스템으로 철도 변전 계통을 야간 무정전으로 전환합니다.',
    href: '/business/rail',
    image:
      'https://readdy.ai/api/search-image?query=Railway%20electrification%20substation%20with%20electric%20locomotive%20and%20catenary%20masts%20in%20clear%20morning%20light%2C%20clean%20steel%20structures%2C%20pale%20sky%2C%20wide%20open%20industrial%20landscape%20photography%2C%20neutral%20cool%20grey%20palette&width=900&height=1200&seq=ens-show-rail-03&orientation=portrait',
  },
  {
    no: '04',
    eyebrow: 'Engineering',
    title: '시공 · 솔루션',
    desc: '전기 · 정보통신공사 시공과 안전진단 소프트웨어를 함께 공급해 설치 후에도 데이터로 관리합니다.',
    href: '/business/solution',
    image:
      'https://readdy.ai/api/search-image?query=Technician%20in%20clean%20uniform%20wiring%20a%20switchgear%20cabinet%20inside%20a%20bright%20modern%20factory%2C%20orderly%20cables%20and%20terminal%20blocks%2C%20daylight%20from%20large%20windows%2C%20neutral%20white%20and%20steel%20tones%2C%20professional%20industrial%20reportage%20photography&width=900&height=1200&seq=ens-show-engineering-04&orientation=portrait',
  },
];