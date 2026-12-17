const localPhoto = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

export type HubCard = { eyebrow?: string; label: string; href: string; icon: string; desc: string };

export type HubPrinciple = { title: string; desc: string; image: string; alt: string };

export type HubContent = {
  groupLabel: string;
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
  introEyebrow?: string;
  introTitle: string;
  introImage?: { src: string; alt: string };
  introDesc?: string;
  introParagraphs?: string[];
  principles?: HubPrinciple[];
  cards: HubCard[];
  cta: { title: string; desc: string };
  documentTitle: string;
};

export const hubContents: Record<string, HubContent> = {
  회사소개: {
    groupLabel: '회사소개',
    eyebrow: 'ABOUT E&S ELECTRIC',
    title: '산업의 성장과 함께해 온 전력설비 전문 제조기업',
    desc: '1998년 설립 이후 전력 공급과 제어에 필요한 핵심 설비를 개발하고 생산해 왔습니다. 안전하고 효율적인 전력 기술로 산업의 발전과 지속 가능한 미래를 만들어 갑니다.',
    image: localPhoto('switchgear-factory.webp'),
    introEyebrow: 'WHO WE ARE',
    introTitle: '전기를 연결하는 기술, 산업을 움직이는 힘',
    introImage: {
      src: localPhoto('about-who-we-are.jpg'),
      alt: '전력 제어반을 점검하고 조립하는 현장 기술자',
    },
    introParagraphs: [
      '이엔에스일렉트릭은 수배전반, 친환경 가스절연개폐장치, 철도 전력 제어설비, 부스덕트 등을 설계하고 제조하는 전력설비 전문기업입니다.',
      '산업시설, 공공시설, 철도, 데이터센터 및 신재생에너지 분야에 필요한 전력설비를 공급합니다.',
      '자체 연구개발과 제조 역량을 기반으로 전력설비의 안전성, 효율성, 환경성을 높이는 기술을 개발하고 있습니다.',
    ],
    principles: [
      {
        title: '안전과 신뢰',
        desc: '고객의 안전과 제품의 품질을 최우선으로 생각합니다.',
        image: localPhoto('about-principle-safety.jpg'),
        alt: '전력설비 생산 현장에서 품질을 점검하는 직원들',
      },
      {
        title: '기술과 혁신',
        desc: '지속적인 연구개발을 통해 변화하는 산업의 전력 수요에 대응합니다.',
        image: localPhoto('about-principle-technology.png'),
        alt: '전력설비를 점검하고 연구하는 엔지니어',
      },
      {
        title: '지속 가능한 미래',
        desc: '친환경 전력 기술을 통해 산업과 환경이 함께 발전하는 미래를 지향합니다.',
        image: localPhoto('about-principle-sustainability.jpg'),
        alt: '태양광 발전소와 연계된 전력 변전 설비',
      },
    ],
    cards: [
      { eyebrow: 'CEO MESSAGE', label: '대표이사 인사말', href: '/about/greeting', icon: 'ri-chat-quote-line', desc: '고객과의 신뢰를 바탕으로 성장해 온 이엔에스일렉트릭의 경영 철학과 미래 비전을 소개합니다.' },
      { eyebrow: 'OUR HISTORY', label: '기업 연혁', href: '/about/history', icon: 'ri-history-line', desc: '1998년 설립부터 전력설비 기술 개발과 사업 영역 확장에 이르기까지 기업의 성장 과정을 소개합니다.' },
      { eyebrow: 'CERTIFICATIONS', label: '인증 및 기술 현황', href: '/about/certifications', icon: 'ri-award-line', desc: '제품의 품질과 기술 경쟁력을 보여주는 국내외 인증 및 기술 관련 인증 현황을 소개합니다.' },
      { eyebrow: 'OUR CLIENTS', label: '주요 고객사', href: '/about/clients', icon: 'ri-building-2-line', desc: '산업시설, 공공기관, 철도 등 다양한 분야에서 이엔에스일렉트릭과 함께해 온 고객사를 소개합니다.' },
      { eyebrow: 'PEOPLE & CULTURE', label: '기업문화 및 복리후생', href: '/about/benefits', icon: 'ri-heart-3-line', desc: '구성원의 안전과 성장, 일과 삶의 균형을 중요하게 생각하는 기업문화를 소개합니다.' },
      { eyebrow: 'OUR FACILITIES', label: '사업장 및 생산시설', href: '/about/location', icon: 'ri-map-pin-line', desc: '전력설비의 연구개발, 설계, 생산 및 품질관리를 수행하는 사업장을 소개합니다.' },
    ],
    cta: {
      title: '회사소개서가 필요하신가요?',
      desc: '국문·영문 회사소개서와 CI 자료를 요청하시면 담당자가 확인 후 이메일로 보내드립니다.',
    },
    documentTitle: '회사소개 | 이엔에스일렉트릭',
  },
  ESG경영: {
    groupLabel: 'ESG경영',
    eyebrow: 'ESG Management',
    title: 'SF6를 빼는 것부터 시작한 ESG경영',
    desc: '온실가스 배출이 큰 SF6 가스를 Dry Air로 대체한 친환경 GIS를 공급합니다. 방침과 제품, 성과를 페이지별로 확인하세요.',
    image:
      'https://readdy.ai/api/search-image?query=Solar%20panels%20and%20green%20landscape%20beside%20a%20modern%20industrial%20electrical%20facility%20at%20sunrise%2C%20soft%20warm%20light%2C%20clean%20sustainable%20energy%20concept%2C%20professional%20editorial%20photography&width=1600&height=900&seq=ens-esg-hub&orientation=landscape',
    introTitle: 'ESG경영',
    introDesc: '환경 영향이 큰 절연가스를 바꾸는 일부터 시작했습니다. 방침, 친환경 제품, 성과를 나눠 정리했습니다.',
    cards: [
      { label: 'ESG 방침', href: '/esg/policy', icon: 'ri-leaf-line', desc: '환경·사회·지배구조를 같은 기준으로 관리합니다.' },
      { label: '친환경 제품', href: '/esg/green', icon: 'ri-seedling-line', desc: 'SF6-free Dry Air GIS의 절연 방식과 효과.' },
      { label: '환경 · 안전 성과', href: '/esg/performance', icon: 'ri-line-chart-line', desc: '숫자로 확인하는 배출·안전 성과.' },
    ],
    cta: {
      title: '친환경 설비 도입을 검토 중이신가요?',
      desc: 'SF6-free Dry Air GIS의 절연 방식과 적용 사례를 담당 엔지니어가 설명해 드립니다.',
    },
    documentTitle: 'ESG경영 | 이엔에스일렉트릭',
  },
  'R&D분야': {
    groupLabel: 'R&D분야',
    eyebrow: 'R&D',
    title: '2013년 설립한 기업부설연구소',
    desc: '친환경 절연 기술과 스마트 진단 소프트웨어를 연구합니다. 연구소 소개와 연구 분야, 특허·인증을 나눠 정리했습니다.',
    image:
      'https://readdy.ai/api/search-image?query=Electrical%20engineering%20research%20laboratory%20with%20test%20equipment%2C%20oscilloscopes%20and%20engineers%20reviewing%20diagrams%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20technology%20photography&width=1600&height=900&seq=ens-rnd-hub&orientation=landscape',
    introTitle: 'R&D분야',
    introDesc: '현장에서 발견한 문제를 연구 과제로 만들고, 결과를 제품 사양으로 연결합니다.',
    cards: [
      { label: '기업부설연구소', href: '/rnd/lab', icon: 'ri-flask-line', desc: '연구 인력과 시험 설비, 수행 방식 소개.' },
      { label: '연구 분야', href: '/rnd/focus', icon: 'ri-cpu-line', desc: '절연·진단·전력변환 4개 연구 축.' },
      { label: '특허 · 인증', href: '/rnd/patents', icon: 'ri-award-line', desc: '특허·실용신안·프로그램 저작권 목록.' },
    ],
    cta: {
      title: '기술 검토가 필요하신가요?',
      desc: '절연 방식, 계통 구성, 모니터링 연계 등 기술적인 사항은 연구소 담당자가 함께 검토합니다.',
    },
    documentTitle: 'R&D분야 | 이엔에스일렉트릭',
  },
  고객지원: {
    groupLabel: '고객지원',
    eyebrow: 'Customer Support',
    title: '견적 문의부터 자료 요청, A/S까지',
    desc: '현장 조건에 맞는 반 구성과 견적을 제안하고, 카탈로그·인증 자료 제공과 납품 후 유지보수를 함께 담당합니다.',
    image:
      'https://readdy.ai/api/search-image?query=Engineer%20in%20safety%20helmet%20inspecting%20a%20switchgear%20panel%20with%20a%20tablet%20inside%20an%20electrical%20room%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20industrial%20photography&width=1600&height=900&seq=ens-support-hub&orientation=landscape',
    introTitle: '고객지원',
    introDesc: '필요한 항목을 고르면 바로 해당 페이지로 이동합니다. 담당 부서와 연락처도 함께 안내합니다.',
    cards: [
      { label: '견적 문의', href: '/support/contact', icon: 'ri-mail-send-line', desc: '제품·수량·납기를 알려주시면 견적을 제안합니다.' },
      { label: '자료실 · 다운로드', href: '/support/downloads', icon: 'ri-download-2-line', desc: '카탈로그·인증·도면 자료를 요청하세요.' },
      { label: '유지보수 · A/S', href: '/support/as', icon: 'ri-tools-line', desc: '예방점검과 고장 대응 절차 안내.' },
      { label: '제품 선택 FAQ', href: '/support/faq', icon: 'ri-question-answer-line', desc: '전압·용량·조달 절차 등 자주 묻는 질문.' },
      { label: '부서별 담당 안내', href: '/support/departments', icon: 'ri-customer-service-2-line', desc: '문의 내용별 담당 부서와 연락처.' },
    ],
    cta: {
      title: '담당자를 바로 알 수 없으신가요?',
      desc: '대표전화 031-481-8611로 연락 주시면 문의 내용에 맞는 담당 부서로 연결해 드립니다.',
    },
    documentTitle: '고객지원 | 이엔에스일렉트릭',
  },
  홍보센터: {
    groupLabel: '홍보센터',
    eyebrow: 'Promotion',
    title: '납품 사례와 공공조달 소식',
    desc: '공공시설, 철도, 데이터센터, 재생에너지 현장에 공급한 실적과 조달 구매 안내, 공지·보도자료를 정리했습니다.',
    image:
      'https://readdy.ai/api/search-image?query=Industrial%20port%20terminal%20with%20cargo%20containers%20at%20blue%20hour%2C%20cranes%20silhouetted%20against%20a%20deep%20navy%20sky%2C%20export%20logistics%20concept%2C%20professional%20industrial%20photography&width=1600&height=900&seq=ens-pr-hub&orientation=landscape',
    introTitle: '홍보센터',
    introDesc: '실적과 조달 정보, 회사 소식을 페이지별로 나눠 제공합니다.',
    cards: [
      { label: '납품 사례', href: '/pr/cases', icon: 'ri-building-4-line', desc: '현장별 대표 납품 사례와 연도별 실적.' },
      { label: '공공기관 구매 안내', href: '/pr/public', icon: 'ri-government-line', desc: '혁신제품 수의계약 절차와 직접생산확인.' },
      { label: '공지 · 보도자료', href: '/pr/news', icon: 'ri-megaphone-line', desc: '공지사항과 보도자료 모음.' },
    ],
    cta: {
      title: '납품 실적과 조달 자료가 필요하신가요?',
      desc: '발주처 확인이 필요한 자료는 담당자가 검토 후 제공해 드립니다. 조달 담당자에게 바로 문의하세요.',
    },
    documentTitle: '홍보센터 | 이엔에스일렉트릭',
  },
};

export const ceoGreeting = {
  headline: '전력의 시작과 끝을 책임지는 회사가 되겠습니다',
  paragraphs: [
    '이엔에스일렉트릭을 찾아주신 고객 여러분께 감사드립니다. 저희는 1998년 법인 설립 이후 수배전반과 가스절연개폐장치 한 분야에 집중해 왔습니다.',
    '처음에는 소규모 배전반 제작에서 출발했지만, 지금은 안산 본사·공장에서 25.8kV Dry Air GIS와 스마트 안전 배전반을 직접 설계하고 생산합니다. 공공시설과 철도, 데이터센터, 재생에너지 현장까지 납품 범위를 넓혀 왔습니다.',
    '저희가 중요하게 생각하는 것은 납품 그 자체가 아니라 납품 이후입니다. 출하 전 모든 반을 시험하고 시험성적서와 함께 전달하며, 설치 후에도 안전진단 소프트웨어로 설비 상태를 확인합니다. 설비 하나를 설치하더라도 그 뒤의 안전까지 책임지는 것이 저희가 일하는 방식입니다.',
    '앞으로도 SF6를 대체하는 친환경 절연 기술과 실시간 안전진단 기술을 중심으로, 고객의 현장에 꼭 필요한 제품을 만들겠습니다.',
  ],
  quote: '설비 하나를 납품하더라도, 그 뒤의 안전까지 함께 책임지겠습니다.',
  signatureName: '대표이사 안병운 · 이재광',
  signatureCompany: '(주)이엔에스일렉트릭 임직원 일동',
  image:
    'https://readdy.ai/api/search-image?query=Professional%20corporate%20portrait%20of%20an%20executive%20in%20a%20navy%20suit%20standing%20in%20a%20clean%20modern%20office%20with%20soft%20natural%20light%2C%20calm%20confident%20expression%2C%20neutral%20gray%20background%2C%20editorial%20business%20photography&width=900&height=1100&seq=ens-ceo-photo&orientation=portrait',
};

export const coreValues = [
  { icon: 'ri-shield-check-line', title: '안전과 품질', desc: '출하 전 모든 반을 시험하고, 시험성적서와 함께 납품합니다.' },
  { icon: 'ri-map-pin-user-line', title: '현장 중심', desc: '현장 조건과 계통을 먼저 확인한 뒤 사양을 제안합니다.' },
  { icon: 'ri-leaf-line', title: '지속 가능성', desc: 'SF6-free Dry Air 절연으로 온실가스 배출을 줄입니다.' },
];

export const clientGroups = [
  {
    icon: 'ri-government-line',
    title: '공공 · 지자체',
    count: '620건+',
    desc: '지자체 청사, 공공 체육·문화시설, 상하수도 사업장의 수배전 설비를 공급했습니다.',
    examples: ['지자체 청사', '공공 체육시설', '상하수도 사업장', '공공 의료시설'],
  },
  {
    icon: 'ri-train-line',
    title: '철도 · 교통',
    count: '180건+',
    desc: '철도 변전소와 전차선 계통에 29kV EGIS와 전철제어반, 검전 시스템을 납품했습니다.',
    examples: ['도시철도 변전소', '고속철도 계통', '차량기지', '철도 신호 설비'],
  },
  {
    icon: 'ri-server-line',
    title: '데이터센터 · 전산',
    count: '130건+',
    desc: '무정전 배전 구성과 DC 부스덕트로 전산실 전원 계통을 구축했습니다.',
    examples: ['민간 데이터센터', '공공 전산센터', '통신 사업자 전산실', '방송 설비'],
  },
  {
    icon: 'ri-building-4-line',
    title: '건설 · 산업 플랜트',
    count: '1,200건+',
    desc: '대형 건설사와 산업단지 플랜트에 배전반·개폐장치를 공급하고 시공을 수행했습니다.',
    examples: ['대형 건설사', '산업단지 플랜트', '반도체 · 2차전지 설비', '물류센터'],
  },
  {
    icon: 'ri-sun-line',
    title: '재생에너지',
    count: '270건+',
    desc: '태양광 인버터와 ESS를 계통에 연계한 분산전원 시스템을 공급했습니다.',
    examples: ['지자체 태양광', '산업단지 태양광', 'ESS 연계 사업', '발전 사업자'],
  },
];

export type ClientLogo = { name: string; logo: string };

export const constructionClients: ClientLogo[] = [
  {
    name: '삼성중공업',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/e96c52ef-02d2-49df-bda4-b2476fef8483_compressed_01_.webp',
  },
  {
    name: '현대건설',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/005ebaea-411b-4105-8204-354d1341574c_compressed_02_.webp',
  },
  {
    name: '현대엔지니어링',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/49f72822-a3d0-41f9-b703-516bf15411bf_compressed_03_.webp',
  },
  {
    name: '현대로템',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/5b411854-0b57-402b-9b62-65e96e2454f2_compressed_04_.webp',
  },
  {
    name: '현대제철',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/2fb0046d-0afc-4f0d-9be4-6aa8a2537383_compressed_05_.webp',
  },
  {
    name: 'SK에코플랜트',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/db2169b7-dad2-4e3b-b6d5-e932437ddafe_compressed_06_SK.webp',
  },
  {
    name: '포스코이앤씨',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/c4d4e9ac-61ee-4819-ad25-22adf19d94da_compressed_07_.webp',
  },
  {
    name: '포스코DX',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/52e22eb6-6445-4af2-a49d-35d9f47e7756_compressed_08_DX.webp',
  },
  {
    name: '포스코와이드',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/87286a57-d246-4c69-8b23-b3e6ba15bfdf_compressed_09_.webp',
  },
  {
    name: '두산',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/d7d9a51c-cb95-4951-b723-0f4f11cbf4cb_compressed_10_.webp',
  },
  {
    name: '효성중공업',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/3e8e7aad-266d-40ed-a266-5ab65b83e9fb_compressed_11_.webp',
  },
  {
    name: '동양',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/ceee6a2a-49a8-41c9-86bf-c7ec99febcef_compressed_12_.webp',
  },
  {
    name: 'GS칼텍스',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/7acbca5a-ebb6-4e42-af79-397362c45004_compressed_13_GS.webp',
  },
  {
    name: '동부건설',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/c6f552f2-cf6e-4662-b40b-535166df9ac3_compressed_14_.webp',
  },
  {
    name: '쌍용건설',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/3944e907-882b-4abe-b8be-0072fd733b2c_compressed_15_.webp',
  },
  {
    name: '코오롱글로벌',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/fff9b8dc-f3da-4926-9abd-afe5c8f01041_compressed_16_.webp',
  },
  {
    name: 'HJ중공업',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/3bc309bb-757c-4d50-8d19-fe6f3f37028e_compressed_17_HJ.webp',
  },
  {
    name: '까뮤이앤씨',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/0ba7687f-f2a7-46fb-bf9c-f10bb9382857_compressed_18_.webp',
  },
  {
    name: '앰코테크놀로지',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/a181fe23-df9c-4719-9249-77fecd149ef8_compressed_19_.webp',
  },
  {
    name: '한국항공우주산업',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/504edb0a-93e0-4da2-b42a-b75c3ce822f0_compressed_20_.webp',
  },
  {
    name: '한성크린텍',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/51b38c5f-fb0a-41d3-a26c-e8d07e3bc35e_compressed_21_.webp',
  },
  {
    name: '플랜텍',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/6b45a070-45ba-4933-9c99-f7e1a7bf69e4_compressed_22_.webp',
  },
  {
    name: '한일건설',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/79be9f0c-d1d9-4e69-8d65-9f102c83ca88_compressed_23_.webp',
  },
  {
    name: '서호전기',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/b8a1bd4d-22e6-4eed-9430-09a9be9cb2d1_compressed_24_.webp',
  },
];

export const publicClients: ClientLogo[] = [
  {
    name: '조달청',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/5aef6631-32d6-4c72-ba6e-771474afd22c_compressed_01_.webp',
  },
  {
    name: '국가철도공단',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/144ba136-5013-4446-a64d-7f07050e8cde_compressed_02_.webp',
  },
  {
    name: '서울주택도시공사',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/02f8a45a-90f9-4b50-8957-46c6f0e5957a_compressed_03_.webp',
  },
  {
    name: '안산시',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/5ee81ac7-913d-4871-b6de-0e6142282722_compressed_04_.webp',
  },
  {
    name: 'KT',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/a372f5fb-bf7f-46ea-b273-6e4d1bf130a9_compressed_05_KT.webp',
  },
];

export const powerClients: ClientLogo[] = [
  {
    name: '한국전력공사',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/d3057080-327c-4a22-af1a-eda5cd52a642_compressed_01_.webp',
  },
  {
    name: '한국동서발전',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/a94c2bda-9877-4a54-a25d-00c9c2feef18_compressed_02_.webp',
  },
  {
    name: '한국중부발전',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/7ed949e3-0c84-493c-b60a-f8d5a57615b7_compressed_03_.webp',
  },
  {
    name: '한전KDN',
    logo: 'https://storage.helloreaddy.io/project_files/65649405-c9d5-4c76-b22e-f0a5f3c6621a/dcb1def5-a425-468e-a873-49d1693352b7_compressed_04_KDN.webp',
  },
];

export const benefits = [
  {
    icon: 'ri-time-line',
    tag: '근무제도',
    title: '시차 출퇴근 · 유연 근무',
    desc: '현장 대응 일정을 고려해 출퇴근 시간을 조정할 수 있습니다.',
  },
  {
    icon: 'ri-home-heart-line',
    tag: '가족친화',
    title: '자녀 돌봄 · 가족 지원',
    desc: '가족친화기업 인증 기준에 맞춰 출산·육아 관련 휴가와 돌봄 제도를 운영합니다.',
  },
  {
    icon: 'ri-shield-user-line',
    tag: '안전',
    title: '안전보건 관리',
    desc: 'ISO 45001 기준으로 작업 전 위험성 평가와 안전용품 지급을 상시 운영합니다.',
  },
  {
    icon: 'ri-heart-pulse-line',
    tag: '건강',
    title: '건강검진 · 의료비 지원',
    desc: '연 1회 종합건강검진을 지원하고, 현장 근무 인력은 추가 검진을 제공합니다.',
  },
  {
    icon: 'ri-book-open-line',
    tag: '성장',
    title: '자기계발비 · 자격 지원',
    desc: '기술 자격 취득과 직무 교육비를 지원하고, 취득 시 수당을 지급합니다.',
  },
  {
    icon: 'ri-award-line',
    tag: '보상',
    title: '장기근속 · 성과 포상',
    desc: '근속 연수에 따른 포상과 프로젝트 성과급을 운영합니다.',
  },
  {
    icon: 'ri-bus-2-line',
    tag: '편의',
    title: '통근 지원 · 주차장',
    desc: '통근버스를 운영하고 전 직원에게 사내 주차 공간을 제공합니다.',
  },
  {
    icon: 'ri-gift-line',
    tag: '생활',
    title: '경조사 · 명절 지원',
    desc: '경조사비와 명절 선물, 창립기념일 행사를 통해 구성원을 챙깁니다.',
  },
];

export const offices = [
  {
    name: '본사 · 기술연구소',
    address: '경기 안산시 단원구 범지기로 13',
    tel: '031-481-8611',
    area: '업무동 2개 층 · 연구동',
    roles: ['경영지원', '영업', '기술 · 연구개발'],
    desc: '설계와 연구개발, 영업, 품질관리가 함께 근무하는 본사입니다. 기업부설연구소와 시험 설비를 갖추고 있습니다.',
    image: localPhoto('company-office-campus.webp'),
  },
  {
    name: '안산 제1공장',
    address: '경기 안산시 단원구 범지기로 13 (생산동)',
    tel: '031-481-8612',
    area: '조립 · 배선 라인 3개',
    roles: ['생산', '품질'],
    desc: '수배전반과 개폐장치를 조립·배선하는 생산동입니다. 반별 조립 후 출하 시험을 진행합니다.',
    image: localPhoto('switchgear-factory.webp'),
  },
  {
    name: '출하 시험동',
    address: '경기 안산시 단원구 범지기로 13 (시험동)',
    tel: '031-481-8613',
    area: '내전압 · 절연 시험 설비',
    roles: ['품질', '생산 · 품질'],
    desc: '출하 전 절연·내전압·온도상승 시험을 수행하고 시험성적서를 발행합니다.',
    image: localPhoto('open-switchgear-cabinet.webp'),
  },
];

export const directions = [
  { icon: 'ri-subway-line', title: '지하철 이용 시', desc: '4호선 초지역 1번 출구에서 택시로 약 10분, 버스로 약 15분 거리입니다.' },
  { icon: 'ri-bus-2-line', title: '버스 이용 시', desc: '목내동 정류장 하차 후 도보 5분. 공단 순환 노선을 이용하시면 편리합니다.' },
  { icon: 'ri-car-line', title: '자가용 이용 시', desc: '서해안고속도로 조남JC에서 안산 방면으로 약 15분. 방문 전 연락 주시면 주차 공간을 안내해 드립니다.' },
];

export const greenFacts = [
  {
    icon: 'ri-leaf-line',
    title: 'SF6 사용량 0g',
    desc: '지구온난화지수(GWP)가 CO2의 23,500배인 SF6를 쓰지 않아 온실가스 배출과 가스 누설 위험을 함께 없앴습니다.',
  },
  {
    icon: 'ri-contract-up-down-line',
    title: '설치 부피 1/4',
    desc: 'Dry Air 절연으로 절연거리를 줄여 기존 가스절연 방식 대비 설치 면적을 크게 낮췄습니다.',
  },
  {
    icon: 'ri-recycle-line',
    title: '가스 회수 작업 불필요',
    desc: '가스 충전·회수 설비 없이 점검할 수 있어 유지보수 공정과 작업자 노출이 줄어듭니다.',
  },
];

export const sf6Compare = [
  { label: '절연 매체', sf6: 'SF6 가스', dry: '건조공기 (Dry Air)' },
  { label: 'GWP (온난화지수)', sf6: '약 23,500', dry: '0 (직접 배출 없음)' },
  { label: '가스 누설 관리', sf6: '누설 감시 · 정기 보충 필요', dry: '누설 관리 불필요' },
  { label: '설치 부피', sf6: '기준', dry: '약 1/4 수준' },
  { label: '유지보수', sf6: '가스 회수 · 재충전 공정', dry: '가스 회수 없이 점검' },
];

export const envPerformances = [
  { title: '친환경 GIS 공급 확대', desc: 'Dry Air 절연 GIS를 공공·산업 현장에 공급하며 SF6 사용 설비를 순차적으로 대체하고 있습니다.' },
  { title: '모듈 설계로 자원 절약', desc: '반 단위 모듈 구조로 필요한 부분만 교체할 수 있어 제품 수명과 재활용률을 높였습니다.' },
  { title: '폐자재 분리 배출', desc: '생산 과정의 금속·케이블·포장재를 분리 배출하고 재활용 업체와 연계해 처리합니다.' },
];

export const safetyPerformances = [
  { title: 'ISO 45001 인증 유지', desc: '2026년 안전보건경영시스템 인증을 획득하고 위험성 평가를 정기적으로 실시합니다.' },
  { title: '작업 전 안전 점검', desc: '현장 시공 전 위험성 평가와 작업 허가 절차를 거쳐 투입 인력 전원에게 안전용품을 지급합니다.' },
  { title: '무재해 기록 관리', desc: '아차사고를 포함한 사례를 공유하고, 반복 위험 요소는 설비 개선으로 제거합니다.' },
];

export const labEquipments = [
  { icon: 'ri-flashlight-line', name: '내전압 · 절연 시험 설비', desc: '출하 전 모든 반의 절연 성능을 확인합니다.' },
  { icon: 'ri-temp-hot-line', name: '온도상승 시험 장비', desc: '정격 부하에서의 발열 특성을 측정합니다.' },
  { icon: 'ri-radar-line', name: '부분방전 측정 장비', desc: '절연 이상 징후를 조기에 검출합니다.' },
  { icon: 'ri-cpu-line', name: '모니터링 SW 시험 환경', desc: 'SDMS·DCMS의 수집·분석 로직을 검증합니다.' },
];

export const focusProjects = [
  { period: '2024 ~ 진행', title: 'Dry Air 절연 소형화 설계', desc: '절연거리 최적화와 차폐 구조 개선으로 25.8kV GIS 부피를 추가로 줄이는 과제입니다.' },
  { period: '2024 ~ 진행', title: '부분방전 예측 알고리즘', desc: '무선 센서 데이터와 열화상 정보를 결합해 이상 징후를 사전에 알리는 모델을 개발합니다.' },
  { period: '2023 ~ 진행', title: '전력변환장치 제어 안정화', desc: '태양광 인버터와 ESS의 계통 연계 시 출력 변동을 줄이는 제어 방식을 연구합니다.' },
  { period: '2022 ~ 완료', title: '도어안전관제 시스템 고도화', desc: '설비실 출입과 도어 상태를 원격에서 확인하는 관제 기능을 개발해 현장에 적용했습니다.' },
];

export const faqsExtra = [
  {
    q: '견적은 어떤 자료를 보내야 정확한가요?',
    a: '계통도 또는 단선도, 수전 용량, 설치 공간, 납기 희망일을 알려주시면 반 구성과 금액을 산정할 수 있습니다. 자료가 없으면 현장 조건 설명만으로도 1차 제안이 가능합니다.',
  },
  {
    q: '납기는 어느 정도 걸리나요?',
    a: '표준 사양은 협의 후 4~6주, 도면 검토가 필요한 프로젝트는 6~10주 정도 소요됩니다. 시험·검수 일정에 따라 조정되므로 착수 전 일정표를 함께 확인합니다.',
  },
  {
    q: '해외 납품도 가능한가요?',
    a: '브라질 등 8개국에 수출한 경험이 있습니다. 해상 운송 포장, 영문 사양서, 현지 시운전 지원까지 협의해 진행합니다.',
  },
  {
    q: 'KS 인증 제품인가요?',
    a: '주요 제품은 KC 인증과 직접생산확인을 보유하고 있으며, 시험성적서는 요청 시 제공합니다. 프로젝트별 요구 규격은 기술 상담에서 확인해 드립니다.',
  },
];

export const newsList = [
  { date: '2025.12', category: '공지', title: '2026년 설 명절 납기 및 휴무 일정 안내', summary: '설 연휴 기간 생산·출하 일정과 긴급 A/S 연락처를 안내드립니다.' },
  { date: '2025.11', category: '공지', title: '2025 공공조달 혁신제품 상담회 참가 안내', summary: '조달청 혁신제품 상담회에서 스마트 안전 배전반을 소개했습니다.' },
  { date: '2025.09', category: '보도', title: '친환경 Dry Air GIS, 조달청 혁신제품 지정', summary: 'SF6-free 절연 GIS가 혁신제품으로 지정되어 수의계약 구매가 가능해졌습니다.' },
  { date: '2025.07', category: '실적', title: '브라질 산업단지 Smart MCC 수출 완료', summary: 'Smart MCC 18면을 납품하고 현지 시운전을 마쳤습니다.' },
  { date: '2025.05', category: '보도', title: '안전진단모니터링시스템(SDMS), SW 품질인증 1등급', summary: '설비 상태를 실시간으로 진단하는 SDMS가 1등급 인증을 받았습니다.' },
  { date: '2025.03', category: '공지', title: '개인정보 처리방침 개정 안내', summary: '문의 폼을 통한 개인정보 수집 항목과 보유 기간을 정비했습니다.' },
  { date: '2025.01', category: '실적', title: '수도권 데이터센터 직류 배전 설비 구축', summary: 'DC 부스덕트 420m를 시공하고 원격 모니터링을 연계했습니다.' },
  { date: '2024.12', category: '보도', title: '스마트 안전 배전반 조달청 혁신제품 지정', summary: '실시간 안전진단을 결합한 배전반이 혁신제품으로 선정되었습니다.' },
];

export type PropertyCert = {
  name: string;
  regNo: string;
  category: string;
  detail: string;
  date: string;
  image: string;
};

export const trademarkCerts: PropertyCert[] = [
  {
    name: '에코스그리드 (eecos grid)',
    regNo: '제 40-1649550 호',
    category: '제37류',
    detail: '가정용 태양광발전장치 등 10건',
    date: '2020.10.07',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/95ad3fb7725f0a833478ec295905225a.png',
  },
  {
    name: '에코스그리드 (eecos grid)',
    regNo: '제 40-1649552 호',
    category: '제09류',
    detail: '고류발전용 전기발전장치 등 19건',
    date: '2020.10.07',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/15731608d21af8a687bbdc2c9873f521.png',
  },
  {
    name: 'PureWatt',
    regNo: '제 40-2253647 호',
    category: '제37류',
    detail: '대체에너지 발전설비 시공업 등 10건',
    date: '2024.09.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/82f83dd3afe2a0beb33458b510af1975.png',
  },
  {
    name: 'PureWatt',
    regNo: '제 40-2253648 호',
    category: '제40류',
    detail: '발전업 등 10건',
    date: '2024.09.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/2ec7d097e57051852a758bdb58b467d1.png',
  },
  {
    name: 'PureWatt',
    regNo: '제 40-2253649 호',
    category: '제42류',
    detail: '전력시설 건축설계 상담업 등 10건',
    date: '2024.09.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/726a67753cad993cf79a946a974be1ed.png',
  },
];

export const patentCerts: PropertyCert[] = [
  {
    name: '가스절연 개폐장치용 단로기의 진단장치 및 진단방법',
    regNo: '제 10-0577347 호',
    category: '등록특허',
    detail: '출원 제 10-2004-0011419 호',
    date: '2006.04.28',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/39efdd7b0bf91d9dc075f8a7708ef209.png',
  },
  {
    name: '배전반 내에 있는 아크에 의한 고온 가스의 가스를 방출하는 장치',
    regNo: '제 10-0795524 호',
    category: '등록특허',
    detail: '출원 제 10-2007-0125281 호',
    date: '2008.01.10',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/015354d38ddd5558fa71b627536b6fc1.png',
  },
  {
    name: '단락성능 및 절연성능을 보강한 전동기 제어반',
    regNo: '제 10-0876923 호',
    category: '등록특허',
    detail: '출원 제 10-2008-0015884 호',
    date: '2008.12.24',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/71e1d8e14d64a4d34c2bea68843da1ef.png',
  },
  {
    name: '통전용량과 절연성능을 향상시킨 전동기 제어반',
    regNo: '제 10-0833532 호',
    category: '등록특허',
    detail: '출원 제 10-2008-0015891 호',
    date: '2008.05.23',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/faaa30cba88b88d288447f18a34d3a3e.png',
  },
  {
    name: '광온도센서가 적용된 고전압 배전반 시스템',
    regNo: '제 10-0923045 호',
    category: '등록특허',
    detail: '출원 제 10-2009-0019039 호',
    date: '2009.10.15',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/349fd339efe84c6d5a8ebe97265b2f04.png',
  },
  {
    name: '배전선로 휴전작업 관리시스템 및 방법',
    regNo: '제 10-1215595 호',
    category: '등록특허',
    detail: '출원 제 10-2011-0063165 호',
    date: '2012.12.18',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/e422fe6d452aaffdafb7f1bcdd22183e.png',
  },
  {
    name: '기체절연 개폐장치',
    regNo: '제 10-1271146 호',
    category: '등록특허',
    detail: '출원 제 10-2012-0145196 호',
    date: '2013.05.29',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/251ba0cc17d323ef1abff20f8e0b230b.png',
  },
  {
    name: '노이즈 특성강화 모듈러 수배전반',
    regNo: '제 10-1297551 호',
    category: '등록특허',
    detail: '출원 제 10-2013-0025297 호',
    date: '2013.08.13',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/29604ac88ef67ce09a73936c9022b79d.png',
  },
  {
    name: '불꽃감지기가 구비된 태양전지판넬의 모니터링 장치',
    regNo: '제 10-1298559 호',
    category: '등록특허',
    detail: '출원 제 10-2013-0073048 호',
    date: '2013.08.14',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/70f7043576b09c03e3b17141cdd2c743.png',
  },
  {
    name: '소화부가 구비된 태양전지판넬의 모니터링 장치',
    regNo: '제 10-1313901 호',
    category: '등록특허',
    detail: '출원 제 10-2013-0073049 호',
    date: '2013.09.06',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/f9b404cd22c78a41ed4fdf64ecf32160.png',
  },
  {
    name: '수배전반용 광섬유 온도 검출기',
    regNo: '제 10-1451963 호',
    category: '등록특허',
    detail: '출원 제 10-2014-0031859 호',
    date: '2014.10.10',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/9f632d49aa8df1994f08b72952b51a2f.png',
  },
  {
    name: '태양전지판넬의 모니터링 장치',
    regNo: '제 10-1376309 호',
    category: '등록특허',
    detail: '출원 제 10-2013-0073047 호',
    date: '2014.03.13',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/ac9b0fa72a66a4079e1fa4d990efa867.png',
  },
  {
    name: '광섬유 온도 검출에 의한 열화진단 기능을 갖는 수배전반(고압반, 저압반, 분전반, 모터 제어반)',
    regNo: '제 10-1478786 호',
    category: '등록특허',
    detail: '출원 제 10-2014-0031862 호',
    date: '2014.12.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/a7ff3637f488719cbc46173a85740c59.png',
  },
  {
    name: '배전반용 외함 조립체',
    regNo: '제 10-1524233 호',
    category: '등록특허',
    detail: '출원 제 10-2014-0113156 호',
    date: '2015.05.22',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/52ef3d8bc4102145532fbf9cce4eea3a.png',
  },
  {
    name: '수배전반에서 광 변환 방식에 의한 광섬유 아크 검출 센서',
    regNo: '제 10-1573234 호',
    category: '등록특허',
    detail: '출원 제 10-2015-0056119 호',
    date: '2015.11.25',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/e8831c1b55b9bbae6442f2ef112d30e3.png',
  },
  {
    name: '배전반 내부를 감시하기 위한 투시창 구조',
    regNo: '제 10-1692363 호',
    category: '등록특허',
    detail: '출원 제 10-2016-0086159 호',
    date: '2016.12.28',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/84fcbe432aea21380df5838354c7c2d4.png',
  },
  {
    name: '스위치기어의 전기 기기를 감시하는 장치',
    regNo: '제 10-1700183 호',
    category: '등록특허',
    detail: '출원 제 10-2016-0114815 호',
    date: '2017.01.20',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/b7aee0ec6b89032507ab72dd1934f7a6.png',
  },
  {
    name: '태양광발전과 에너지저장장치의 지능적 연계를 위한 PMS 기반 능동형 수배전반',
    regNo: '제 10-1988485 호',
    category: '등록특허',
    detail: '출원 제 10-2018-0167087 호',
    date: '2019.06.05',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/11c523b37b96e1a1e869a24cdf4d426a.png',
  },
  {
    name: '자기 에너지 하베스팅 모듈',
    regNo: '제 10-2263569 호',
    category: '등록특허',
    detail: '출원 제 10-2020-0183068 호',
    date: '2021.06.04',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/bca860c31d6aa8ca21beeea528b5d0fc.png',
  },
  {
    name: '배전반 도어를 원격으로 감시 및 제어하기 위한 인터록장치',
    regNo: '제 10-2301733 호',
    category: '등록특허',
    detail: '출원 제 10-2020-0102567 호',
    date: '2021.09.07',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/f3f101fddcd177e80ad9ad30ebed67e6.png',
  },
  {
    name: '배전반 도어를 원격으로 감시 및 제어하는 시스템',
    regNo: '제 10-2306028 호',
    category: '등록특허',
    detail: '출원 제 10-2020-0116798 호',
    date: '2021.09.17',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/7e6c87576d868c15f8b895d82ebfa7e3.png',
  },
  {
    name: '태양광 발전량 예측 시스템 및 방법',
    regNo: '제 10-2577207 호',
    category: '등록특허',
    detail: '출원 제 10-2023-0033519 호',
    date: '2023.09.06',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/3dfd57c7380941fed48e0292305a4dd4.png',
  },
  {
    name: '계통연계형 전력변환장치의 공진 저감장치 및 그 방법',
    regNo: '제 10-2589589 호',
    category: '등록특허',
    detail: '출원 제 10-2022-0162769 호',
    date: '2023.10.11',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/e9fc8922db1db2231da99bd3b5c57897.png',
  },
  {
    name: 'PV-ESS 분산전원용 스마트 에지 미터',
    regNo: '제 10-2662264 호',
    category: '등록특허',
    detail: '출원 제 10-2022-0162770 호',
    date: '2024.04.25',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/d5fe6e335749a305abb8aee15841a9f3.png',
  },
  {
    name: '인공신경망 연산 방법 및 이를 이용한 인공신경망 연산 장치',
    regNo: '제 10-2687374 호',
    category: '등록특허',
    detail: '출원 제 10-2021-0192818 호',
    date: '2024.07.17',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/61cd2d905761471fc238a735216276fd.png',
  },
  {
    name: '일 단위 에너지 관리 방법 및 서버',
    regNo: '제 10-2693900 호',
    category: '등록특허',
    detail: '출원 제 10-2022-0179764 호',
    date: '2024.08.06',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/6fb16cbaf2792191b28c4e5e6f52dabc.png',
  },
  {
    name: '친환경 가스절연개폐장치의 진공차단부에 구비된 진공차단기의 투입 및 오픈용 로드를 전후진시키는 링크기구',
    regNo: '제 10-2654218 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0006082 호',
    date: '2024.03.29',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/4c22854d66136e5db1e1a8bfc10b52e6.png',
  },
  {
    name: '지능화된 친환경 가스 절연 개폐장치의 고장을 진단하는 방법 및 장치, 그를 이용한 시스템',
    regNo: '제 10-2679908 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0004482 호',
    date: '2024.06.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/436ef440c89cf27748be6f96b7c81b90.png',
  },
  {
    name: '친환경 가스절연개폐장치의 이상 감지 시스템 및 이상 감지 방법',
    regNo: '제 10-2679909 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0010682 호',
    date: '2024.06.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/c73a36addc69c213859937ea558c0b8d.png',
  },
  {
    name: '전력변환장치의 설비 이력 운영을 통한 부품수명예측을 위한 장치 및 그 장치의 구동방법',
    regNo: '제 10-2712403 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0003733 호',
    date: '2024.09.26',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/d4fc81b9896c8475f3f5a9206f7f00f2.png',
  },
  {
    name: '친환경 가스 절연 개폐장치의 고장을 진단하는 방법 및 장치, 그를 이용한 시스템',
    regNo: '제 10-2717086 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0004481 호',
    date: '2024.10.08',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/c4ee7f16ebbf328197840502e1354956.png',
  },
  {
    name: 'ESS의 설비에서 충방전 제어가 가능한 엣지메타장치 및 그 장치의 구동방법',
    regNo: '제 10-2724434 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0003732 호',
    date: '2024.10.28',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/3980b3fa9e5212de3da6d92709685aa4.png',
  },
  {
    name: '배선용 차단기의 플러그인 커넥터',
    regNo: '제 10-2725409 호',
    category: '등록특허',
    detail: '출원 제 10-2024-0058906 호',
    date: '2024.10.30',
    image:
      'https://static.readdy.ai/image/73873d398a4614e83f84882a44925971/c72f290703ba77ffb406741dd0a07b7f.png',
  },
];

export const asSteps = [
  { no: '01', title: '접수', desc: '대표전화 또는 문의 폼으로 증상을 알려주시면 접수 번호를 안내합니다.' },
  { no: '02', title: '원격 확인', desc: '모니터링 연계 설비는 담당 엔지니어가 원격으로 상태를 먼저 확인합니다.' },
  { no: '03', title: '현장 대응', desc: '부품 재고를 확인해 방문 일정을 잡고, 긴급 건은 우선 배정합니다.' },
  { no: '04', title: '결과 보고', desc: '조치 내용과 재발 방지 방안을 문서로 정리해 전달합니다.' },
];