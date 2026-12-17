export type BookletPledge = {
  kind: 'pledge';
  no: string;
  tag: string;
  title: string;
  lead: string;
  items: string[];
  highlight: { value: string; label: string } | null;
  footnote?: string;
};

export type BookletPage =
  | {
      kind: 'cover';
      kicker: string;
      year: string;
      slogan: string;
      title: string;
      titleAccent: string;
      lead: string;
      candidate: string;
      note: string;
    }
  | {
      kind: 'quote';
      label: string;
      quote: string;
      paragraphs: string[];
      signature: string;
      role: string;
    }
  | BookletPledge
  | {
      kind: 'closing';
      label: string;
      title: string;
      quote: string;
      body: string;
      image: string;
      contact: { label: string; value: string }[];
    };

export const bookletPages: BookletPage[] = [
  {
    kind: 'cover',
    kicker: '중앙회 회장 선거 공약집',
    year: '2026',
    slogan: '협동조합에 일거리가 돌아오게 만들겠습니다',
    title: '제대로 일하는',
    titleAccent: '중앙회',
    lead: '현장에서 길을 밝히는 중앙회로 혁신하겠습니다. 말이 아니라 결과로 보여드리겠습니다.',
    candidate: '중앙회 회장 후보 OOO',
    note: '전체 8쪽 · 다섯 가지 약속',
  },
  {
    kind: 'quote',
    label: '인사말',
    quote: '“말이 아니라 결과로 증명하겠습니다.”',
    paragraphs: [
      '협동조합 현장을 오래 지켜본 사람으로서, 중앙회가 조합을 위해 무엇을 해야 하는지 분명히 알고 있습니다.',
      '조합원이 늘 걱정하는 것은 결국 두 가지입니다. 일이 있는가, 그리고 번 이익이 조합원에게 돌아가는가.',
      '중앙회가 조합의 사무실이 아니라 조합의 지원센터가 되도록, 이 책자에 담은 다섯 가지 약속을 하나씩 지켜 나가겠습니다.',
    ],
    signature: '중앙회 회장 후보 OOO',
    role: '협동조합 현장 27년 · 전국 조합 추천',
  },
  {
    kind: 'pledge',
    no: '01',
    tag: '일자리 · Jobs',
    title: '일거리 만들고, 소득 늘리고',
    lead: '조합원의 일자리가 늘어야 협동조합이 삽니다. 중앙회가 직접 일감을 만들고 연결하겠습니다.',
    items: [
      '협동조합 공동사업을 육성해 상시 일자리 1,000개를 만들겠습니다',
      '중앙회와 계열사 발주 물량을 협동조합에 우선 배정하겠습니다',
      '청년·경력단절 여성 조합원 고용 시 인건비 지원을 늘리겠습니다',
      '지역 특화사업 발굴을 지원해 매년 20개 사업을 띄우겠습니다',
      '조합원 직업교육과 취업 연계 프로그램을 상시 운영하겠습니다',
      '사회적 일자리 사업에 참여하는 조합을 우대하겠습니다',
    ],
    highlight: { value: '1,000개', label: '협동조합 공동사업으로 만드는 상시 일자리' },
  },
  {
    kind: 'pledge',
    no: '02',
    tag: '협동조합 · Co-op',
    title: '협동조합을 살리겠습니다',
    lead: '중앙회가 조합의 사무실이 아니라 조합의 지원센터가 되겠습니다.',
    items: [
      '부회장·이사 50%를 지역·업종별 협동조합 추천으로 선출하겠습니다',
      '협동조합 인건비 지원을 확대하고 영세 조합에 맞춤형 지원을 하겠습니다',
      '빼앗긴 직접생산확인을 협동조합에 돌려드리겠습니다',
      '협동조합 공동사업에 공정거래법 적용을 배제하도록 추진하겠습니다',
      '회장 직속 협동조합 119를 24시간 운영하겠습니다',
      '중앙회 사업을 협동조합으로 이관하고 중앙회·계열사 발주를 조합에 우선 계약하겠습니다',
      '단체표준국을 인증·R&D 사업본부로 확대 개편하겠습니다',
    ],
    highlight: { value: '50%', label: '부회장·이사, 지역·업종별 협동조합 추천 반영' },
  },
  {
    kind: 'pledge',
    no: '03',
    tag: '공공구매 · Public Procurement',
    title: '공공구매, 협동조합이 먼저',
    lead: '조달 문턱을 낮춰 협동조합 제품이 공공시장에서 먼저 선택받게 하겠습니다.',
    items: [
      '중소기업자간 경쟁제품 지정을 확대하겠습니다',
      '협동조합 추천 수의계약 한도를 1억원에서 2억원으로 올리겠습니다',
      '소기업·소상공인 우선조달 한도를 1억원에서 2억원으로 올리겠습니다',
      '직접생산확인 제도를 활성화해 조합 생산품을 인정하겠습니다',
      '소기업 공동사업제품 우선구매를 활성화하겠습니다',
      '우수조달 공동상품 수의계약 한도를 2.3억원에서 5억원으로 확대하겠습니다',
      'MAS 2단계경쟁 기준금액을 1억원에서 2억 3천만원으로 상향하겠습니다',
    ],
    highlight: { value: '2배', label: '수의계약 · 우선조달 한도 확대 (1억원 → 2억원)' },
  },
  {
    kind: 'pledge',
    no: '04',
    tag: '중앙회 개혁 · Reform',
    title: '제대로 일하는 중앙회',
    lead: '조직을 조합을 위해 일하는 구조로 다시 짜겠습니다.',
    items: [
      '중앙회장 직속 비상대책기구를 설치하겠습니다',
      '중소기업 현안 업무추진단을 구성해 현장 문제를 직접 풀겠습니다',
      '소상공인 지원센터를 시·도에 설치하겠습니다',
      '각종 위원회를 정비하고 실질적인 기능을 강화하겠습니다',
      '농협 등 공기업의 문어발식 사업 확장을 억제하겠습니다',
      '중앙회 사업을 제조업·유통업·서비스업으로 구분해 맞춤형 지원체계를 구축하겠습니다',
    ],
    highlight: null,
    footnote: '조직 개편안은 임기 첫 해 안에 조합원 설명회를 거쳐 확정합니다.',
  },
  {
    kind: 'pledge',
    no: '05',
    tag: '투명경영 · Transparency',
    title: '공정하고 투명한 중앙회',
    lead: '일한 결과를 조합원이 직접 확인할 수 있게 하겠습니다.',
    items: [
      '중앙회 경영을 투명하게 공개하고 사업보고회를 정례화하겠습니다',
      '조직을 슬림화하고 자회사 매각 등 조직 혁신을 추진하겠습니다',
      '집행부를 업종별·지역별로 공정하게 구성하겠습니다',
      '회장 직속 신문고를 설치해 현장의 소리를 직접 듣겠습니다',
      '감사 기능에 외부 조합원 참여를 확대하겠습니다',
    ],
    highlight: { value: '매년', label: '사업보고회에서 약속 이행 상황 공개' },
  },
  {
    kind: 'closing',
    label: '마지막 약속',
    title: '약속은 반드시 지키겠습니다',
    quote: '“협동조합에 일거리가 돌아오게 만들겠습니다”',
    body: '이 책자의 다섯 가지 약속은 임기 안에 어디까지 지켰는지 매년 사업보고회에서 공개하겠습니다. 진행 상황은 조합원 누구나 확인할 수 있게 하겠습니다.',
    image:
      'https://readdy.ai/api/search-image?query=Warm%20documentary%20photograph%20of%20cooperative%20members%20of%20mixed%20ages%20talking%20around%20a%20wooden%20table%20in%20a%20bright%20community%20hall%2C%20natural%20window%20light%2C%20hands%20resting%20on%20documents%2C%20calm%20hopeful%20mood%2C%20muted%20green%20and%20cream%20tones%2C%20soft%20depth%20of%20field&width=900&height=1273&seq=ens-booklet-closing&orientation=portrait',
    contact: [
      { label: '후보', value: 'OOO' },
      { label: '이메일', value: 'pledge@example.com' },
      { label: '전화', value: '000-0000-0000' },
    ],
  },
];