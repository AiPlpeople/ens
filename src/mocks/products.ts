/** 사업분야 세부 제품 내용 — 기존 홈페이지(ens-km.co.kr)의 제품 페이지에서 옮겼습니다. */
import type { DiagramName } from '@/components/diagrams/names';
import type { SizeSpec } from '@/components/diagrams/SizeDiagram';

export type ProductTable = { caption?: string; head?: string[]; rows: string[][] };
export type ProductImage = { src: string; alt: string; caption?: string; points?: string[] };
export type ProductFeature = { icon: string; text: string; wide?: boolean };
/** 한 시험의 성적서와 현장 사진 묶음. photos는 세로 칸 단위이며, 한 칸에 두 장이면 위아래로 쌓습니다. */
export type ProductTest = { title: string; items: string[]; reports: ProductImage[]; photos: ProductImage[][] };
export type ProductSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  /** 아이콘 카드로 보여 주는 항목 */
  features?: ProductFeature[];
  groups?: { title: string; items: string[] }[];
  tables?: ProductTable[];
  /** 직접 그린 구성도 */
  diagrams?: DiagramName[];
  tests?: ProductTest[];
  images?: ProductImage[];
  /** 인증서처럼 원본이 작은 이미지는 개수와 상관없이 4칸 크기로 작게 보여 줍니다. */
  smallImages?: boolean;
  /** 같은 크기로 잘라 보여 주는 현장 사진 */
  gallery?: ProductImage[];
  /** 사양표 치수로 그리는 외형도 */
  sizes?: SizeSpec[];
  note?: string;
  link?: { label: string; href: string };
};
export type ProductIntroContent = {
  /** 비우면 '개요' */
  title?: string;
  paragraph?: string;
  images?: ProductImage[];
  /** 배경이 있는 현장 사진이면 true */
  photo?: boolean;
  features: ProductFeature[];
  specs?: { label: string; value: string; unit?: string }[];
};
export type ProductContent = {
  /** 첫 화면 소개 문구 */
  lead: string;
  /** 있으면 맨 위에 지정 마크를 보여 줍니다. */
  badge?: { image: ProductImage; title: string; desc: string };
  /** 있으면 '개요'를 사진과 핵심 사양이 있는 화면으로 보여 줍니다. */
  intro?: ProductIntroContent;
  sections: ProductSection[];
};

const img = (name: string, alt: string, caption?: string, points?: string[]): ProductImage => ({
  src: `${import.meta.env.BASE_URL}images/products/${name}.webp`,
  alt,
  caption,
  points,
});

const same = (label: string, value: string, count: number) => [label, ...Array<string>(count).fill(value)];

/** 키는 메뉴 주소의 '/business/' 뒷부분입니다. */
export const productContents: Record<string, ProductContent> = {
  'switchgear/smart-safety': {
    lead: '배전반의 문과 내부 상태를 원격에서 확인하고 제어하는 스마트 관리 시스템(Smart Safety DCMS Ver1.0)입니다.',
    badge: {
      image: img('innovation-mark', '조달청 혁신제품 마크'),
      title: '조달청 혁신제품 지정',
      desc: '스마트 안전 배전반 · 인증번호 제 2024-421호',
    },
    sections: [
      {
        title: '개요',
        bullets: [
          '배전반 도어락의 상태 정보, 내부 온습도 데이터, 이상 상태 등을 실시간으로 수집',
          '원격에서 모니터링, 제어 및 진단할 수 있는 스마트 관리 시스템',
          '배전반의 도어락 개폐 기록, 온습도 상태에 따른 이상 알림, 고장 진단 기능 등을 제공',
          '이상 발생 시 관리자에게 신속하게 알림톡(스마트폰)을 전달해 안전사고 예방 및 효율적인 관리를 지원',
          'DCMS: Door Control & Management System',
        ],
      },
      {
        title: '주요 기능',
        bullets: ['종합현황', '운영 등록 관리', '제어 출력', '(이벤트/제어/운영) 이력', '설비 고장 이력', '설비 등록 관리', '그룹 관리', '알림톡 전송'],
      },
      { title: '구성도', diagrams: ['dcms'] },
      {
        title: 'DCMS 기능',
        images: [
          img('smart-safety-2', 'DCMS 종합 관제 화면', '종합 관제'),
          img('smart-safety-3', 'DCMS 도어락 제어 화면', '도어락 제어'),
          img('smart-safety-4', 'DCMS 그룹 관리 화면', '그룹 관리'),
          img('smart-safety-5', 'DCMS 이력 관리 화면', '이력 관리'),
          img('smart-safety-6', 'DCMS 설비 관리 화면', '설비 관리'),
          img('smart-safety-7', 'DCMS 현장 작업 관리 화면', '현장 작업 관리'),
        ],
      },
      {
        title: '인증 및 구축',
        smallImages: true,
        images: [
          img('smart-safety-8', 'Smart Safety DCMS 소프트웨어품질인증서', '소프트웨어 품질인증 1등급'),
          img('smart-safety-9', 'DCMS 현장 구축 화면', '구축 화면'),
          img('smart-safety-site', '배전반 앞에서 DCMS 화면을 확인하는 구축 현장', '구축 현장'),
        ],
      },
    ],
  },
  'switchgear/25-8kv-mcsg': {
    lead: '전력을 안정적으로 수전받아 안전하게 사용할 수 있도록 내진·내아크 구조로 설계한 배전반입니다.',
    intro: {
      images: [img('25-8kv-mcsg-1', '25.8kV 폐쇄배전반')],
      features: [
        { icon: 'ri-shield-check-line', text: 'IEC 62271-200에 준하는 내진/내아크 구조로 설계' },
        { icon: 'ri-layout-grid-line', text: '격실 구조로 분리되어 있어 사고 확대를 방지' },
        { icon: 'ri-flashlight-line', text: 'Utility 전력을 안정적으로 수전받아, 고객이 신뢰성 있고 안전하게 전력을 사용할 수 있도록 제작' },
      ],
      specs: [
        { label: '정격전압', value: '25.8', unit: 'kV' },
        { label: '정격전류', value: '630 / 1250', unit: 'A' },
        { label: '단시간 전류', value: '25 / 3', unit: 'kA/sec' },
        { label: '적용규격', value: 'IEC 62271-200' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'Main', 'Feeder'],
            rows: [
              same('정격전압(kV)', '25.8', 2),
              ['정격전류(A)', '1250', '630'],
              same('주파수(Hz)', '50/60', 2),
              same('상용주파 내전압(kV/1min)', '60', 2),
              same('뇌 임펄스 내전압(kV)', '125', 2),
              same('단시간 전류(kA/sec)', '25/3', 2),
              same('보호등급', 'Up to IP54', 2),
              same('내아크 분류(kA/sec)', 'AFLR, 25/1', 2),
              same('적용규격', 'IEC 62271-200', 2),
              same('치수(mm)', 'W:800 × D:2000 × H:2350', 2),
            ],
          },
        ],
      },
      {
        title: '외형 치수',
        sizes: [
          { label: 'Main · Feeder', w: '800', d: '2000', h: '2350', tiers: 3 },
        ],
        note: '단위: mm. 이해를 돕기 위한 그림으로, 실제 문 구성은 제작 사양에 따라 달라질 수 있습니다.',
      },
      {
        title: '인증',
        tests: [
          {
            title: '형식시험 · 내아크 시험',
            items: ['국제표준 IEC 62271-200 기준 적용 설계 및 형식시험 완료', '국제표준 IEC 62271-200 Internal arc test 기준 내아크 시험 완료'],
            reports: [
              img('25-8kv-report-type', '25.8kV 폐쇄배전반 형식시험 성적서', '형식시험 성적서', ['한국전기연구원(KERI)', 'IEC 62271-200:2011', '발행 2021-12-17']),
              img('25-8kv-report-arc', '25.8kV 폐쇄배전반 내아크 시험 성적서', '내아크 시험 성적서', ['한국전기연구원(KERI)', 'IEC 62271-200:2011 Internal arc test', '발행 2021-12-22']),
            ],
            photos: [
              [img('25-8kv-arc-test-1', '25.8kV 폐쇄배전반 내아크 시험 현장', '내아크 시험'), img('25-8kv-arc-test-2', '25.8kV 폐쇄배전반 내아크 시험 준비', '내아크 시험')],
            ],
          },
          {
            title: '내진시험',
            items: ['국립전파연구원 2022-7호에 준하는 내진시험 완료'],
            reports: [
              img('25-8kv-report-seismic', '25.8kV 폐쇄배전반 내진시험 성적서', '내진시험 성적서', ['한국산업기술시험원(KTL)']),
            ],
            photos: [
              [img('25-8kv-seismic-1', '25.8kV 폐쇄배전반 내진시험 현장', '내진시험')],
              [img('25-8kv-seismic-2', '25.8kV 폐쇄배전반 내진시험 진동대', '내진시험 진동대'), img('25-8kv-seismic-3', '25.8kV 폐쇄배전반 내진시험 진동대 측면', '내진시험 진동대')],
            ],
          },
        ],
      },
    ],
  },
  'switchgear/7-2kv-mcsg': {
    lead: '전력을 안정적으로 수전받아 안전하게 사용할 수 있도록 내진·내아크 구조로 설계한 배전반입니다.',
    intro: {
      images: [img('7-2kv-mcsg-1', '7.2kV 폐쇄배전반')],
      features: [
        { icon: 'ri-shield-check-line', text: 'IEC 62271-200에 준하는 내진/내아크 구조로 설계' },
        { icon: 'ri-layout-grid-line', text: '격실 구조로 분리되어 있어 사고 확대를 방지' },
        { icon: 'ri-flashlight-line', text: 'Utility 전력을 안정적으로 수전받아, 고객이 신뢰성 있고 안전하게 전력을 사용할 수 있도록 제작' },
      ],
      specs: [
        { label: '정격전압', value: '7.2', unit: 'kV' },
        { label: '정격전류', value: '1250 / 3150', unit: 'A' },
        { label: '단시간 전류', value: '40 / 3', unit: 'kA/sec' },
        { label: '적용규격', value: 'IEC 62271-200' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'Main', 'Feeder'],
            rows: [
              same('정격전압(kV)', '7.2', 2),
              ['정격전류(A)', '3150', '1250'],
              same('주파수(Hz)', '50/60', 2),
              same('상용주파 내전압(kV/1min)', '20', 2),
              same('뇌 임펄스 내전압(kV)', '60', 2),
              same('단시간 전류(kA/sec)', '40/3', 2),
              same('보호등급', 'Up to IP54', 2),
              same('내아크 분류(kA/sec)', 'AFLR, 40/1', 2),
              same('적용규격', 'IEC 62271-200', 2),
              ['치수(mm)', 'W:1200 × D:2500 × H:2350', 'W:900 × D:2500 × H:2350'],
            ],
          },
        ],
      },
      {
        title: '외형 치수',
        sizes: [
          { label: 'Main', w: '1200', d: '2500', h: '2350', tiers: 2 },
          { label: 'Feeder', w: '900', d: '2500', h: '2350', tiers: 2 },
        ],
        note: '단위: mm. 이해를 돕기 위한 그림으로, 실제 문 구성은 제작 사양에 따라 달라질 수 있습니다.',
      },
      {
        title: '인증',
        tests: [
          {
            title: '형식시험 · 내아크 시험',
            items: ['국제표준 IEC 62271-200 기준 적용 설계 및 형식시험 완료', '국제표준 IEC 62271-200 Internal arc test 기준 내아크 시험 완료'],
            reports: [
              img('7-2kv-report-type', '7.2kV 폐쇄배전반 형식시험 성적서', '형식시험 성적서', ['한국전기연구원(KERI)', 'IEC 62271-200:2021', '발행 2022-11-11']),
              img('7-2kv-report-arc', '7.2kV 폐쇄배전반 내아크 시험 성적서', '내아크 시험 성적서', ['한국전기연구원(KERI)', 'IEC 62271-200:2021 Internal arc test', '발행 2022-07-19']),
            ],
            photos: [
              [img('7-2kv-arc-test-1', '7.2kV 폐쇄배전반 내아크 시험 현장', '내아크 시험'), img('7-2kv-arc-test-2', '7.2kV 폐쇄배전반 내아크 시험 설비', '내아크 시험')],
            ],
          },
          {
            title: '내진시험',
            items: ['국립전파연구원 2022-7호에 준하는 내진시험 완료'],
            reports: [
              img('7-2kv-report-seismic', '7.2kV 폐쇄배전반 내진시험 성적서', '내진시험 성적서', ['한국에스지에스(주) 동탄시험소', '발행 2022-11-11']),
            ],
            photos: [
              [img('7-2kv-seismic-1', '7.2kV 폐쇄배전반 내진시험 현장', '내진시험')],
            ],
          },
        ],
      },
    ],
  },
  'switchgear/480v-lv': {
    lead: 'IEC 61439-2 기준에 적합하도록 설계한 저압배전반입니다.',
    intro: {
      images: [img('480v-lv-1', '480V 저압배전반')],
      features: [
        { icon: 'ri-shield-check-line', text: 'IEC 61439-2 기준에 적합하도록 설계' },
        { icon: 'ri-layout-grid-line', text: '격실 구조로 분리되어 있어 사고 확대를 방지' },
        { icon: 'ri-flashlight-line', text: 'Utility 전력을 안정적으로 수전받아, 고객이 신뢰성 있고 안전하게 전력을 사용할 수 있도록 제작' },
      ],
      specs: [
        { label: '정격전압', value: '277 / 480', unit: 'V' },
        { label: '정격전류', value: '630 / 4000', unit: 'A' },
        { label: '단시간 전류', value: '65 / 1', unit: 'kA/sec' },
        { label: '적용규격', value: 'IEC 61439-2' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'Main', 'Feeder'],
            rows: [
              same('정격전압(V)', '277/480', 2),
              ['정격전류(A)', '4000', '630'],
              same('주파수(Hz)', '50/60', 2),
              same('상용주파 내전압(kV/1min)', '2.2', 2),
              same('뇌 임펄스 내전압(kV)', '8', 2),
              same('단시간 전류(kA/sec)', '65/1', 2),
              same('보호등급', 'Up to IP54', 2),
              same('적용규격', 'IEC 61439-2', 2),
              ['치수(mm)', 'W:1000 × D:1500 × H:2350', 'W:800 × D:1500 × H:2350'],
            ],
          },
        ],
      },
      {
        title: '외형 치수',
        sizes: [
          { label: 'Main', w: '1000', d: '1500', h: '2350', tiers: 4 },
          { label: 'Feeder', w: '800', d: '1500', h: '2350', tiers: 4 },
        ],
        note: '단위: mm. 이해를 돕기 위한 그림으로, 실제 문 구성은 제작 사양에 따라 달라질 수 있습니다.',
      },
      {
        title: '인증',
        tests: [
          {
            title: '형식시험',
            items: ['국제표준 IEC 61439-2 : 2020 기준 적용 설계 및 형식시험 완료'],
            reports: [
              img('480v-report-type', '480V 저압배전반 형식시험 성적서', '형식시험 성적서', ['한국전기연구원(KERI)', 'IEC 61439-2:2020', '발행 2023-03-08']),
            ],
            photos: [
              [img('480v-type-test-1', '480V 저압배전반 형식시험 현장', '형식시험')],
              [img('480v-type-test-2', '480V 저압배전반 내부 차단기', '형식시험 (내부)')],
            ],
          },
          {
            title: '내진시험',
            items: ['국립전파연구원 2022-7호에 준하는 내진시험 완료'],
            reports: [
              img('480v-report-seismic', '480V 저압배전반 내진시험 성적서', '내진시험 성적서', ['한국에스지에스(주) 동탄시험소', '발행 2023-02-21']),
            ],
            photos: [
              [img('480v-seismic-1', '480V 저압배전반 내진시험 현장', '내진시험')],
            ],
          },
        ],
      },
    ],
  },
  'switchgear/mcc': {
    lead: '빌딩과 플랜트의 공정에 맞춰 설계하는 전동기제어반입니다.',
    intro: {
      images: [img('mcc-1', '전동기제어반 (일반 MCC)')],
      features: [
        { icon: 'ri-building-2-line', text: '빌딩, 플랜트의 공정에 맞도록 맞춤형으로 설계 가능' },
        { icon: 'ri-shield-check-line', text: '고객의 산업 현장에 맞는 안전하고 신뢰성 있는 운전이 가능하도록 제작' },
      ],
      specs: [
        { label: '정격전압', value: '480', unit: 'V' },
        { label: '정격전류', value: '630 ~ 3150', unit: 'A' },
        { label: '단시간 전류', value: '50 / 1', unit: 'kA/sec' },
        { label: '보호등급', value: 'IP 3X' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'S type', 'K type'],
            rows: [
              same('정격전압(V)', '480', 2),
              ['정격전류(A)', '630 ~ 3150', '800'],
              same('정격주파수(Hz)', '50/60', 2),
              same('단시간 전류(kA/sec)', '50/1', 2),
              same('상용주파 내전압(kV/1min)', '2', 2),
              same('보호등급', 'IP 3X', 2),
              same('적용규격', 'IEC 61439-2', 2),
              ['치수 W(mm)', '600', '800'],
              ['치수 D(mm)', '600', '800'],
              same('치수 H(mm)', '2350', 2),
            ],
          },
        ],
      },
      {
        title: '외형 치수',
        sizes: [
          { label: 'S type', w: '600', d: '600', h: '2350', tiers: 6 },
          { label: 'K type', w: '800', d: '800', h: '2350', tiers: 6 },
        ],
        note: '단위: mm. 이해를 돕기 위한 그림으로, 실제 문 구성은 제작 사양에 따라 달라질 수 있습니다.',
      },
    ],
  },
  'switchgear/intelligent-mcc': {
    lead: '모터의 보호, 계측, 통신, 감시, 제어를 함께 제공하는 지능형 전동기제어반입니다.',
    intro: {
      images: [img('intelligent-mcc-1', '전동기제어반 (Intelligent MCC)')],
      features: [
        { icon: 'ri-cpu-line', text: '모터 관리를 위한 보호, 계측, 통신, 감시 및 모니터링, 제어 솔루션 제공' },
        { icon: 'ri-shield-check-line', text: '산업현장에서 안전하고 신뢰성 있는 운전이 가능하도록 IEC 60439-1 표준규격에 맞게 제작' },
      ],
      specs: [
        { label: '정격전압', value: '480', unit: 'V' },
        { label: '정격전류', value: '800 ~ 5000', unit: 'A' },
        { label: '단시간 전류', value: '65 / 1', unit: 'kA/sec' },
        { label: '보호등급', value: 'IP 4X' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', '800 ~ 1250A', '2000 ~ 5000A'],
            rows: [
              same('정격전압(V)', '480', 2),
              ['정격전류(A)', '800 ~ 1250', '2000 ~ 5000'],
              same('주파수(Hz)', '50/60', 2),
              same('단시간 전류(kA/sec)', '65/1', 2),
              ['상용주파수 내전압(kV/1min)', '2', '2.5'],
              same('보호등급', 'IP 4X', 2),
              same('내부 격벽형태', 'Form 3b (Form 4b)', 2),
              ['치수 W(mm)', '900 ~ 1000', '900 ~ 1200'],
              ['치수 D(mm)', '600 ~ 800', '600 ~ 1200'],
              same('치수 H(mm)', '2350', 2),
            ],
          },
        ],
      },
      {
        title: '외형 치수',
        sizes: [
          { label: '800 ~ 1250A', w: '900 ~ 1000', d: '600 ~ 800', h: '2350', tiers: 6 },
          { label: '2000 ~ 5000A', w: '900 ~ 1200', d: '600 ~ 1200', h: '2350', tiers: 6 },
        ],
        note: '단위: mm. 이해를 돕기 위한 그림으로, 실제 문 구성은 제작 사양에 따라 달라질 수 있습니다.',
      },
    ],
  },
  'switchgear/panelboard': {
    lead: '전면 밀폐 보호 구조로 안전하고 유지보수가 쉬운 분전반입니다.',
    intro: {
      images: [img('panelboard-1', '분전반')],
      features: [
        { icon: 'ri-shield-check-line', text: 'IEC 61439-2 기준에 의거해 제작' },
        { icon: 'ri-lock-line', text: '전면 밀폐 보호 구조 및 Bolt-on Type MCCB 설치방식 적용' },
        { icon: 'ri-tools-line', text: '안전하고 경제적이며 유지보수가 용이' },
      ],
      specs: [
        { label: '프레임', value: '100 ~ 400', unit: 'AF' },
        { label: '정격전류', value: '30 ~ 400', unit: 'A' },
        { label: '분기 회로', value: '4 ~ 42', unit: 'Pole' },
        { label: '제작 기준', value: 'IEC 61439-2' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', '100AF (Loadcenter)', '250AF (With 1-Pole MCCB)', '250AF', '400AF'],
            rows: [
              ['정격전압(V)', '120/240 (Single Ph.)', '208/120 (Max)', '480/277 (Max)', '480/277 (Max)'],
              ['정격전류(A)', '30 ~ 100', '30 ~ 250', '30 ~ 250', '300 ~ 400'],
              ['정격 단시간 전류(kA)', '22 (Max)', '22 (Max)', '35 (Max)', '35 (Max)'],
              ['Main MCCB', '2-Pole, 100AF', '3-Pole, 250AF (Max)', '3-Pole, 250AF (Max)', '3-Pole, 400AF'],
              ['Branch MCCB', '1,2,3-Pole', '1,2,3-Pole', '3-Pole', '3-Pole'],
              ["Branch Circuit Pole Q'ty", '4 ~ 12', '6 ~ 42', '6 ~ 42', '6 ~ 36'],
              ['Neutral busbar (k-factor)', '200%', '200% (200AF Max)', '200% (200AF Max)', '-'],
              ['Mounting', 'Flush, Surface', 'Surface', 'Surface', 'Surface'],
              [
                "치수 (Max. pole Q'ty)",
                '450×700×200 (12)',
                '800×1600×250 (18)\n800×1400×250 (36)\n800×1200×250 (42)',
                '800×1600×250 (18)\n800×1400×250 (36)\n800×1200×250 (42)',
                '900×1800×250 (18)\n900×1400×250 (36)',
              ],
            ],
          },
        ],
      },
    ],
  },
  'gis/25-8kv-egis': {
    lead: '친환경 절연매질인 Dry Air를 사용한 한전용 25.8kV 가스절연개폐장치입니다.',
    intro: {
      images: [img('25-8kv-egis-1', '25.8kV EGIS (한전용)')],
      features: [
        { icon: 'ri-government-line', text: '한전용 25.8kV EGIS' },
        { icon: 'ri-leaf-line', text: '친환경적인 절연매질인 Dry Air를 독립된 용기에 충전·밀봉' },
        { icon: 'ri-shield-check-line', text: '각 기기가 외부환경 변화에 영향을 받지 않으며 반영구적으로 사용할 수 있도록 설계 및 제작' },
      ],
      specs: [
        { label: '정격전압', value: '25.8', unit: 'kV' },
        { label: '정격전류', value: '630 / 2000', unit: 'A' },
        { label: '단시간 전류', value: '25 / 1, 40 / 1', unit: 'kA/sec' },
        { label: '절연매질', value: 'Dry Air' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'Double Busbar', 'Single Busbar', 'Single Busbar_2'],
            rows: [
              same('정격전압(kV)', '25.8', 3),
              same('정격전류(A)', '630/2000', 3),
              same('정격주파수(Hz)', '50/60', 3),
              ['단시간전류(kA/sec)', '25/1', '25/1', '40/1'],
              same('상용주파 내전압(kV/1min)', '60', 3),
              same('임펄스 내전압(kV)', '150', 3),
              same('절연매질(Gas)', 'Dry Air', 3),
              same('가스압력(bar.G) (Max-Rated-Min)', '2.8 - 2.0 - 1.7', 3),
              same('내아크(kA/sec)', '15/1', 3),
              same('조작기 형식(자동-수동)', 'PMA (Permanent Magnetic Actuator)', 3),
              same('차단기 동작책무', 'O - 0.3 sec - CO - 15 sec - CO', 3),
              same('등급구분', 'C2 / E2 / M2', 3),
              same('적용규격', 'GS-5925-0128 (IEC 62271-200)', 3),
              ['치수(mm)', 'W600 × D2800 × H2700', 'W600 × D1840 × H2350', 'W600 × D1840 × H2350'],
            ],
          },
        ],
      },
      {
        title: '외형 치수',
        sizes: [
          { label: 'Double Busbar', w: '600', d: '2800', h: '2700', tiers: 3, scale: 0.1 },
          { label: 'Single Busbar · Single Busbar_2', w: '600', d: '1840', h: '2350', tiers: 3, scale: 0.1 },
        ],
        note: '단위: mm. 이해를 돕기 위한 그림으로, 실제 문 구성은 제작 사양에 따라 달라질 수 있습니다.',
      },
      {
        title: '키워드',
        groups: [
          { title: 'ECO', items: ['Dry Air 적용'] },
          { title: 'Compact', items: ['설치면적 축소'] },
          { title: 'Safety', items: ['절연성능 우수'] },
        ],
      },
    ],
  },
  'gis/25-8kv-ec-gis': {
    lead: '고압 기기를 밀폐된 탱크에 배치해 설치면적을 1/4로 줄인 민/관수용 가스절연개폐장치입니다.',
    intro: {
      images: [img('25-8kv-ec-gis-1', '25.8kV EC-GIS (민/관수용)')],
      features: [
        { icon: 'ri-building-2-line', text: '민/관수용 25.8kV EC-GIS' },
        { icon: 'ri-aspect-ratio-line', text: '공기절연 방식(AIS) 폐쇄형 금속 배전반의 고압 전기기기들을 작은 부피의 밀폐된 탱크 내부에 배치하여 설치면적을 1/4로 축소, 운반 및 설치가 용이' },
        { icon: 'ri-leaf-line', text: '친환경적인 절연매질인 Dry Air를 충전·밀봉하여 제작' },
      ],
      specs: [
        { label: '정격전압', value: '25.8', unit: 'kV' },
        { label: '정격전류', value: '630 / 1250', unit: 'A' },
        { label: '단시간 전류', value: '25 / 1', unit: 'kA/sec' },
        { label: '절연매질', value: 'Dry Air' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'ENS-EC-753A', 'ENS-EC-753L', 'ENS-EC-753V', 'ENS-EC-751V'],
            rows: [
              ['구분', 'ALTS', 'LBS', 'VCB', 'VCB'],
              same('정격전압(kV)', '25.8', 4),
              ['정격전류(A)', '1250', '1250', '1250', '630'],
              same('정격주파수(Hz)', '60', 4),
              same('단시간 전류(kA/sec)', '25/1', 4),
              same('상용주파 내전압(kV)', '60', 4),
              same('임펄스 내전압(kV)', '125', 4),
              same('절연매질(Gas)', 'Dry Air', 4),
              same('차단방식', 'VI', 4),
              same('적용규격', 'IEC 62271-200:2011', 4),
            ],
          },
        ],
      },
      {
        title: '기능',
        features: [
          { icon: 'ri-shield-check-line', text: '접지되어 있는 금속제 내압형 탱크에 기기들을 내장시켜 고압충전 부분과의 인체 접촉을 차단하고, 고압 전원에 의한 전기적인 사고로부터 안전을 확보' },
          { icon: 'ri-fire-line', text: '절연매질의 고유성질로 화재의 위험 및 내부기기의 부식이 없어 반영구적으로 설치 사용 가능' },
          { icon: 'ri-aspect-ratio-line', text: '설치면적이 일반 수배전반에 비해 획기적으로 축소되어 경제적' },
          { icon: 'ri-truck-line', text: '축소형, 경량설계로 일반 수배전반에 비해 운반 및 설치, 장래 증설이 용이' },
          { icon: 'ri-medal-line', text: '진공 및 절연가스 주입 작업을 당사에서 완료하고 품질 시험 후 출하하여, 현장에서 진공 및 가스를 주입하던 종래의 C-GIS보다 우수한 품질 성능을 보증' },
          { icon: 'ri-plug-line', text: 'Plug-in 열반 방식이므로 공사현장의 오염된 분위기에서도 열반이 손쉬움' },
        ],
      },
      {
        title: '인증',
        smallImages: true,
        images: [
          img('25-8kv-ec-gis-report-1', '25.8kV EC-GIS 753V 형식시험 성적서', '형식시험 성적서', ['ENS-EC-753V', '한국전기연구원(KERI)', 'IEC 62271-200:2011']),
          img('25-8kv-ec-gis-report-2', '25.8kV EC-GIS 753L 형식시험 성적서', '형식시험 성적서', ['ENS-EC-753L', '한국전기연구원(KERI)', 'IEC 62271-200:2011']),
          img('25-8kv-ec-gis-report-3', '25.8kV EC-GIS 753A 형식시험 성적서', '형식시험 성적서', ['ENS-EC-753A', '한국전기연구원(KERI)', 'IEC 62271-200:2011']),
          img('25-8kv-ec-gis-report-4', '25.8kV EC-GIS 751V 형식시험 성적서', '형식시험 성적서', ['ENS-EC-751V', '한국전기연구원(KERI)', 'IEC 62271-200:2011']),
        ],
      },
    ],
  },
  'gis/29kv-egis': {
    lead: '철도변전소에 특화된 친환경 가스절연개폐장치입니다.',
    intro: {
      images: [img('29kv-egis-front', '29kV EGIS (철도용) 정면', '정면'), img('29kv-egis-side', '29kV EGIS (철도용) 측면', '측면')],
      photo: true,
      features: [
        { icon: 'ri-train-line', text: '철도변전소 사용에 특화된 GIS로서 차단기(Circuit Breaker), 3단 개폐기(단로기, 접지스위치), 모선 등으로 구분' },
        { icon: 'ri-flashlight-line', text: '각 기기는 상시 부하전류와 이상 발생 시 고장전류 차단에도 탁월한 성능과 내구성 보유' },
        { icon: 'ri-tools-line', text: '3상 일괄형 GIS와 비교하여 사고의 파급이 적으며, 사고 후 복구(수리, 교체)에 걸리는 시간도 짧음' },
      ],
      specs: [
        { label: '정격전압', value: '29', unit: 'kV' },
        { label: '정격전류', value: '600 / 2000', unit: 'A' },
        { label: '단시간 전류', value: '20 / 1', unit: 'kA/sec' },
        { label: '절연매질', value: 'Dry Air' },
      ],
    },
    sections: [
      { title: '구성', diagrams: ['rail-egis'] },
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'ENS-GI-844R-1', 'ENS-GI-844R-3', 'ENS-GI-841R-1', 'ENS-GI-844R-2'],
            rows: [
              ['구분', 'Feeder Bay', '주변전소용', 'AT Bay', 'AT Bay'],
              same('정격전압(kV)', '29', 4),
              ['정격전류(A)', '2000', '2000', '600', '2000'],
              same('정격주파수(Hz)', '60', 4),
              same('단시간 전류(kA/sec)', '20/1', 4),
              same('상용주파 내전압(kV/1min)', '95/110', 4),
              same('임펄스 내전압(kV)', '200/220', 4),
              same('절연매질', 'Dry Air', 4),
              same('차단방식', 'VI', 4),
              same('적용규격', 'KRSA-3007-R2:2017', 4),
            ],
          },
        ],
      },
      {
        title: '기능',
        features: [
          { icon: 'ri-shield-check-line', text: '전기철도 운행과 사고 시 전차선 보호와 신속한 대처' },
          { icon: 'ri-train-line', text: '전기기관차에 동력용 전원을 공급하는 전차선에 전기를 원활하게 공급' },
        ],
      },
      {
        title: '인증',
        smallImages: true,
        images: [
          img('29kv-egis-report-1', '29kV EGIS 형식시험 성적서 1', '형식시험 성적서', ['한국전기연구원(KERI)']),
          img('29kv-egis-report-2', '29kV EGIS 형식시험 성적서 2', '형식시험 성적서', ['한국전기연구원(KERI)']),
          img('29kv-egis-report-3', '29kV EGIS 형식시험 성적서 3', '형식시험 성적서', ['한국전기연구원(KERI)']),
          img('29kv-egis-report-4', '29kV EGIS 형식시험 성적서 4', '형식시험 성적서', ['한국전기연구원(KERI)']),
        ],
      },
    ],
  },
  'gis/underground-lbs': {
    lead: '지중 배전선로에서 사용하는 에폭시 절연 SLBS 부하개폐기입니다.',
    intro: {
      images: [img('underground-lbs-1', '에폭시절연 지중용 부하개폐기')],
      features: [
        { icon: 'ri-map-pin-line', text: '한전 22.9kV-Y 지중 배전선로에서 지상에 설치되어 운용' },
        { icon: 'ri-git-branch-line', text: '부하전류 개폐, 선로분기, 선로 구분용으로 사용하는 에폭시몰드 절연 다회로 방식의 수동형 또는 자동형 부하개폐기' },
        { icon: 'ri-leaf-line', text: '진공차단소호 방식으로 SF6 가스를 사용하지 않는 친환경적인 제품' },
      ],
      specs: [
        { label: '정격전압', value: '25.8', unit: 'kV' },
        { label: '정격전류', value: '600', unit: 'A' },
        { label: '단시간 내전류', value: '12.5 / 1', unit: 'kA/s' },
        { label: '뇌 임펄스 내전압', value: '125', unit: 'kV' },
      ],
    },
    sections: [
      {
        title: '제품 특징',
        bullets: [
          '25.8kV 에폭시 절연 부하개폐기(지중용) Polymer Insulated Load Break Switches for 25.8kV Underground Line',
          '에폭시 소재의 절연방식으로 본체 차단 주회로부와 접지회로부를 고체 절연 일체화한 몰딩구조의 신개념 제품',
          '기존 SF6 가스개폐기의 폭발 위험성을 완전히 제거하여 가스누설로 인한 상시 가스 감시 및 보충의 유지보수가 필요하지 않음',
          '적용규격: GS-5925-0011, IEC 62271-103 & KEPCO spec',
        ],
      },
      {
        title: '사양',
        tables: [
          {
            head: ['항목', '3회로 수동형', '3회로 자동형', '4회로 수동형', '4회로 자동형'],
            rows: [
              ['형식', 'ENSSL-3D-M', 'ENSSL-3D-A', 'ENSSL-4D-M', 'ENSSL-4D-A'],
              same('정격전압(kV)', '25.8', 4),
              same('정격전류(A)', '600', 4),
              same('정격주파수(Hz)', '60', 4),
              same('정격 단시간 내전류(kA/s)', '12.5/1', 4),
              same('상용주파 내전압(kV/min)', '60', 4),
              same('뇌 임펄스 내전압(kV)', '125', 4),
            ],
          },
        ],
      },
      {
        title: '키워드',
        groups: [
          { title: 'Reliability', items: ['접지 스위치 고장 해소(식물성절연유)', '접지부 극간 절연성능 향상'] },
          { title: 'ECO', items: ['Epoxy Insulated'] },
          { title: 'Safety', items: ['절연우수성', '폭발 위험성 해소'] },
        ],
      },
    ],
  },
  'gis/overhead-lbs': {
    lead: '가공 배전선로에서 사용하는 에폭시 절연 ECO 부하개폐기입니다.',
    intro: {
      images: [img('overhead-lbs-1', '에폭시절연 가공용 부하개폐기')],
      features: [
        { icon: 'ri-map-pin-line', text: '한전 22.9kV-Y 배전선로에 설치되는 친환경 소재의 에폭시절연 및 진공차단방식' },
        { icon: 'ri-git-branch-line', text: '부하전류 개폐, 선로분기, 선로 구분용으로 사용하는 수동형 또는 자동형 부하개폐기' },
        { icon: 'ri-leaf-line', text: '진공차단소호 방식으로 SF6 가스를 사용하지 않는 친환경적인 제품' },
      ],
      specs: [
        { label: '정격전압', value: '25.8', unit: 'kV' },
        { label: '정격전류', value: '630', unit: 'A' },
        { label: '단시간 내전류', value: '12.5 / 1', unit: 'kA/s' },
        { label: '뇌 임펄스 내전압', value: '150', unit: 'kV' },
      ],
    },
    sections: [
      {
        title: '제품 특징',
        bullets: [
          '25.8kV ECO 부하개폐기(가공용) Eco-designed Epoxy Insulated Load Break Switch for 25.8kV Overhead Line',
          '에폭시 소재의 절연방식으로 절연물의 안정성과 유지보수가 필요 없는 경제적인 제품',
          '부하전류 개폐 기능, 수동동작 및 전기적 동작, 한전의 통합단말장치 연계 가능',
          '적용규격: ES-5925-0004, IEC 62271-103',
        ],
      },
      {
        title: '사양',
        tables: [
          {
            head: ['항목', '수동형', '자동형'],
            rows: [
              ['형식', 'ENSECO-6M', 'ENSECO-6A'],
              same('정격전압(kV)', '25.8', 2),
              same('정격전류(A)', '630', 2),
              same('정격주파수(Hz)', '60', 2),
              same('정격 단시간 내전류(kA/s)', '12.5/1', 2),
              same('상용주파 내전압(kV/min)', '60', 2),
              same('뇌 임펄스 내전압(kV)', '150', 2),
            ],
          },
        ],
      },
      {
        title: '키워드',
        groups: [
          { title: 'Function', items: ['한전 통합단말장치 연계', '수동/자동 운전'] },
          { title: 'ECO', items: ['Epoxy Insulated'] },
          { title: 'Compact', items: ['설치면적 축소'] },
          { title: 'Safety', items: ['절연우수성'] },
        ],
      },
    ],
  },
  'gis/recloser': {
    lead: '가공 배전선로의 고장을 신속히 제거하는 배전자동화용 리클로저(Recloser)입니다.',
    intro: {
      images: [img('recloser-1', '리클로저 본체', '본체'), img('recloser-2', '리클로저 제어함', '제어함')],
      features: [
        { icon: 'ri-cpu-line', text: '한전 22.9kV-Y 가공 배전선로에 사용하는 디지털제어방식의 배전자동화용 폴리머절연 방향성 리클로저' },
        { icon: 'ri-flashlight-line', text: '변전소의 CB와 계통보호 협조를 통하여 선로의 고장을 신속히 제거' },
        { icon: 'ri-leaf-line', text: '진공소호방식으로 SF6 가스를 사용하지 않는 친환경적 제품' },
        { icon: 'ri-shield-check-line', text: '안전성이 높고 유지보수가 용이' },
      ],
      specs: [
        { label: '정격전압', value: '25.8', unit: 'kV' },
        { label: '정격전류', value: '630', unit: 'A' },
        { label: '단시간 내전류', value: '12.5 / 1', unit: 'kA/s' },
        { label: '뇌 임펄스 내전압', value: '150', unit: 'kV' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', '일반용량 선로', '대용량 선로'],
            rows: [
              same('형식', 'KMREC-D', 2),
              same('정격전압(kV)', '25.8', 2),
              same('정격전류(A)', '630', 2),
              same('정격주파수(Hz)', '60', 2),
              same('정격 단시간 내전류(kA/s)', '12.5/1', 2),
              same('상용주파 내전압(kV/min)', '60', 2),
              same('뇌 임펄스 내전압(kV)', '150', 2),
            ],
          },
        ],
      },
    ],
  },
  'rail/smart-power-supply': {
    lead: '철도 변전설비의 데이터를 모아 원격으로 감시, 제어, 진단하는 시스템(Smart Control and Data Acquisition System)입니다.',
    intro: {
      title: '스마트급전 제어시스템',
      paragraph: '아래 설비의 데이터를 수집하여 원격감시, 제어 및 진단합니다.',
      features: [
        { icon: 'ri-train-line', text: '철도변전소(S/S), 급전구분소(SP), 보조급전구분소(SSP), 병렬급전구분소(PP) 등의 변전설비에 대한 전철제어반', wide: true },
        { icon: 'ri-computer-line', text: 'SCADA' },
        { icon: 'ri-stethoscope-line', text: '원격진단' },
        { icon: 'ri-focus-3-line', text: '고장점표정반' },
        { icon: 'ri-bar-chart-box-line', text: '전력 품질데이터' },
      ],
    },
    sections: [
      {
        title: '시스템 구성',
        bullets: ['FEP 구동', '구동 프로그램 관리', '서버 통신', '메모리 동기화', '전체 Client 프로그램 관리', 'SDP와의 통신', '프로세스 종료', 'FEP Standby 실행'],
        diagrams: ['smart-power-supply'],
      },
      {
        title: '장치별 구성',
        tables: [
          {
            head: ['장치', '설명'],
            rows: [
              ['서버\nServer', '스마트급전장치의 핵심 설비로서 현장으로부터 수신되는 데이터를 통신제어장치(FEP)로부터 수집 및 가공하여 운영자 콘솔(OPC)에 제공하는 장비. 고가용성을 위해 이중화하여 구성'],
              ['통신제어장치\nFEP: Front End Processor', '현장으로부터 수신되는 각종 데이터를 수집/가공하여 서버(Server)로 전달하는 설비. 고가용성을 위해 이중화하여 구성하며 국제표준 IEC 60870-6(ICCP) 통신 프로토콜을 지원'],
              ['운영자 콘솔\nOPC: Operator Console', '전철제어반, 원격진단, 고장점표정반, 전력품질 등의 정보를 취득하여 화면에 표시하고 운영자의 명령에 따라 급전설비를 원격제어하는 설비. 운영 효율성을 위하여 듀얼모니터로 구성'],
              ['데이터베이스\nRDBMS: Relational Database Management System', '대용량의 데이터를 관리하는 관계형 데이터베이스 관리 시스템으로서 서버(Server)에 설치'],
              ['데이터저장장치\nStorage', '자장치(SDP)에서 취득되는 각종 급전설비, 원격진단설비, 전력품질설비 데이터를 저장하는 장치로서 최소 4.8TB 이상의 저장용량 보유'],
              ['방화벽 및 침입탐지시스템', '해킹과 같은 외부의 비정상적이고 불법적인 접근으로부터 내부 네트워크의 정보자산을 보호하고 각종 유해정보의 유입을 차단하기 위한 설비로서 스마트급전제어 모장치에 설치'],
              ['보안모듈\nSecurity Module', '스마트급전제어장치 모장치 및 자장치에 각각 보안을 위해 설치. Ethernet, Serial 등 다양한 통신방식을 지원하고 암호모듈 검증제도(KCMVP)를 통해 검증된 암호모듈이 탑재된 제품을 적용'],
              ['자장치\nSDP: Smart Digital Processor', '변전소(S/S), 구분소(SP), 보조급전구분소(SSP), 병렬급전구분소(PP)에 설치되어 급전설비, 원격진단설비, 전력품질설비 데이터를 취득하여 스마트급전제어 모장치로 전송하는 장비. 다양한 통신 방식 및 통신 프로토콜을 지원하는 제품을 적용'],
            ],
          },
        ],
      },
      {
        title: '수행 실적',
        tables: [
          {
            head: ['수행연도', '수행 구간'],
            rows: [
              ['~ 2024', '서해선 복선전철 홍성 ~ 송산간 스마트급전제어장치'],
              ['~ 2022', '도담 ~ 영천 복선전철 안동 ~ 영천간 스마트급전제어장치'],
            ],
          },
        ],
      },
      { title: '구축 시스템', images: [img('smart-power-supply-site-1', '스마트급전 시스템 구축 현장'), img('smart-power-supply-site-2', '스마트급전 시스템 구축 현장 내부')] },
    ],
  },
  'rail/railway-control-panel': {
    lead: '전기철도 변전소에서 전철설비를 감시, 제어, 보호하는 제어반(GLDS: GIS LCP Digital System)입니다.',
    intro: {
      features: [
        { icon: 'ri-layout-masonry-line', text: 'GLDS: GIS LCP Digital System' },
        { icon: 'ri-train-line', text: '전기철도 변전소 등에 전철설비의 감시, 제어, 보호 등을 목적으로 설치하는 전철제어반' },
      ],
    },
    sections: [
      {
        title: '구성항목',
        features: [
          { icon: 'ri-archive-line', text: '외함 (알루미늄 프레임 구조의 Rack 취부형으로 전후면에 문이 있는 자립형 구조)' },
          { icon: 'ri-shield-flash-line', text: '보호계전기' },
          { icon: 'ri-cpu-line', text: '컨트롤러 (PLC: Programmable Logic Controller)' },
          { icon: 'ri-router-line', text: '통신제어장치' },
          { icon: 'ri-bar-chart-box-line', text: '전력품질감시분석장치' },
          { icon: 'ri-eye-line', text: '전력회로보호감시장치' },
        ],
      },
      { title: '시스템 구성', diagrams: ['railway-control-panel'] },
    ],
  },
  'rail/cu': {
    lead: '철도 관제센터의 명령을 현장 설비에 전달해 원격제어와 감시를 수행하는 통신제어장치(CU)입니다.',
    intro: {
      features: [
        { icon: 'ri-computer-line', text: '철도교통관제센터 SCADA system과 배전소의 소규모 관제설비 시스템으로부터 전송된 메시지에 따라 명령 수행' },
        { icon: 'ri-send-plane-line', text: '그 내용을 각 역, 각 역구내 수전실 및 전기실 수·배전반의 디지털 전력보호감시제어장치(IED), 터널 조명제어장치 등에 전송하여 필수 설비의 원격제어 및 감시기능 수행' },
      ],
    },
    sections: [
      {
        title: '구성',
        features: [
          { icon: 'ri-cpu-line', text: '산업형 VME형으로 프로토콜 변환 및 하위장치를 연동하기 위한 주제어부와 통신제어부' },
          { icon: 'ri-flashlight-line', text: '각 보드에 전원을 공급하는 전원부' },
          { icon: 'ri-exchange-line', text: 'SCADA 및 소규모장치와 데이터를 전송하기 위한 변복조부 등으로 구성된 각 장치를 함체에 실장' },
          { icon: 'ri-puzzle-line', text: '필요 시 기능 Module(DI/O, AI)을 조합하여 RTU로도 사용 가능' },
        ],
        diagrams: ['cu'],
      },
      {
        title: '구성목록',
        paragraphs: ['통신실 있는 전기실, P-to-P방식 + TCP/IP방식'],
        tables: [
          {
            head: ['주요기기', '장치별', '수량', '비고'],
            rows: [
              ...['Shelf panel', 'CPU', 'SCU 자동절체장치', 'SIO', 'Power Supply', 'Modem', '통신선로 보안기', '광컨버터', '광분배기함(FDF)', 'Touch panel PC(또는 MMI)'].map(
                (name) => [name, 'Hardware 주장치', '1개', '기본구성'],
              ),
              ['외함(Cabinet)', '시스템 외함', '1면', '기본구성'],
            ],
          },
        ],
      },
      {
        title: '통신',
        features: [
          { icon: 'ri-wifi-line', text: 'SCADA 2회선 및 소규모장치 1회선을 철도 광전송장치와의 인터페이스를 통해 실선 64Kbps 아날로그 4W 전용회선으로 연결' },
          { icon: 'ri-links-line', text: 'CU와 IED 간은 RS-485/422 Port를 통하여 현장설비의 상태/고장/사고내용 등 모든 정보데이터를 전송' },
        ],
      },
    ],
  },
  'busduct/high-voltage': {
    lead: '한정된 공간에서 고압의 대규모 배선을 효율적으로 구성하는 고압 부스덕트(NSPB)입니다.',
    intro: {
      images: [img('high-voltage-1', '고압 부스덕트 설치 현장')],
      photo: true,
      features: [
        { icon: 'ri-aspect-ratio-line', text: '고압의 전압이 필요한 대규모 배선의 경우에도 한정된 공간만을 차지하여 공간효율 상승' },
        { icon: 'ri-tools-line', text: '설치 및 수리가 간편한 구조' },
      ],
      specs: [
        { label: '정격전압', value: 'AC 3.3 ~ 24', unit: 'kV' },
        { label: '정격전류', value: '600 ~ 5000', unit: 'A' },
        { label: '단시간 전류', value: '8 ~ 50', unit: 'kA' },
        { label: '배선 시스템', value: '3P 3W, 3P 4W' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'KMBD-HV-00'],
            rows: [
              ['정격전압(kV)', 'AC 3.3 ~ 24'],
              ['정격전류(A)', '600 ~ 5000'],
              ['단시간 전류(kA)', '8 ~ 50'],
              ['상용주파 내전압(kV/min)', '10 ~ 50 / 1'],
              ['임펄스 내전압(kV)', '30 ~ 95'],
              ['배선 시스템', '3P 3W, 3P 4W'],
              ['보호 등급', '옥내 IP40 ~ IP42\n옥외 IP42 ~ IP65'],
              ['적용 규격', 'IEC 60439-1, IEC 60439-2, KSC 8450, KSC IEC 60439-1, KSC IEC 60439-2'],
            ],
          },
        ],
      },
    ],
  },
  'busduct/low-voltage': {
    lead: '설치와 이동배치가 쉬운 분산 급전 방식의 저압 부스덕트입니다.',
    intro: {
      images: [img('low-voltage-1', '저압 부스덕트')],
      features: [
        { icon: 'ri-git-branch-line', text: '전원공급에 있어 부하 계통별 분산 급전시스템 개념을 도입하여 설치나 이동배치가 용이' },
        { icon: 'ri-drag-move-line', text: 'Busway Section이 설치된 어떠한 위치에서도 쉽게 삽입, 설치할 수 있도록 제작' },
      ],
      specs: [
        { label: '정격전압', value: 'AC 600 / 1000', unit: 'V' },
        { label: '정격전류', value: '630 ~ 6300', unit: 'A' },
        { label: '단시간 전류', value: '22 / 90', unit: 'kA' },
        { label: '보호 등급', value: 'IP 54' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'KMBD-LV-00'],
            rows: [
              ['정격전압(V)', 'AC 600 (60Hz) / AC 1000 (50Hz)'],
              ['정격전류(A)', '630 ~ 6300'],
              ['단시간 전류(kA)', '22 / 90'],
              ['상용주파 내전압(kV/min)', '2.5 / 1'],
              ['임펄스 내전압(kV)', '7.4'],
              ['배선 시스템', '3P 3W, 3P 4W'],
              ['보호 등급', 'IP 54, IP 65(옵션)'],
              ['적용 규격', 'IEC 60439-1, IEC 60439-2, KSC 8450, KSC IEC 60439-1, KSC IEC 60439-2'],
            ],
          },
        ],
      },
    ],
  },
  'busduct/dc': {
    lead: '온도감시시스템과 함께 구성하는 직류용 부스덕트입니다.',
    intro: {
      images: [img('dc-1', 'DC 부스덕트 설치 현장')],
      photo: true,
      features: [
        { icon: 'ri-temp-hot-line', text: '패키지: DC 부스덕트 + 온도감시시스템' },
        { icon: 'ri-tools-line', text: '유지보수 우수, 점유면적 최소, 미관 우수' },
      ],
      specs: [
        { label: '정격전압', value: 'DC 1500', unit: 'V' },
        { label: '정격전류', value: 'DC 4000', unit: 'A' },
        { label: '단시간 전류', value: '62 / 1', unit: 'kA' },
        { label: '온도 상승 한계', value: '55', unit: 'K' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', 'KMB(D)-AA-40'],
            rows: [
              ['정격전압(V)', 'DC 1500'],
              ['정격전류(A)', 'DC 4000'],
              ['단시간 전류(kA)', '62 / 1'],
              ['상용주파 내전압(kV/min)', '4 / 1'],
              ['임펄스 내전압(kV)', '9.8'],
              ['온도 상승 한계(K)', '55'],
              ['적용 규격', 'IEC 60945:2002 / Clause 8.7'],
            ],
          },
        ],
      },
    ],
  },
  'ess/all-in-one-ess': {
    lead: '배터리, 전력변환장치, 운영 시스템을 하나로 구성한 에너지저장장치입니다.',
    intro: {
      images: [img('all-in-one-ess-render', 'All in one ESS 외형')],
      features: [
        { icon: 'ri-calendar-check-line', text: 'EMS를 통한 최적 운전 스케줄링 수행' },
        { icon: 'ri-line-chart-line', text: '실시간 모니터링을 통한 시스템 분석 수행' },
        { icon: 'ri-shield-check-line', text: 'PCS의 TR 내부 장착으로 시스템 안정성 증가' },
        { icon: 'ri-battery-2-charge-line', text: '다양한 배터리 Type 사용 이력' },
      ],
      specs: [
        { label: '정격 출력 용량', value: '101', unit: 'kW' },
        { label: '정격전압', value: '700', unit: 'Vdc' },
        { label: '효율', value: '95% 이상' },
        { label: '보호구조', value: 'IP 54' },
      ],
    },
    sections: [
      {
        title: '사양',
        tables: [
          {
            head: ['항목', '내용'],
            rows: [
              ['정격 입력 용량(kW)', '101'],
              ['동작전압 범위(Vdc)', '550 ~ 870'],
              ['정격전압(Vdc)', '700'],
              ['운전시작전압(Vdc)', '550'],
              ['정격 출력 용량(kW)', '101'],
              ['최대출력전류(Arms)', '153.5'],
              ['주파수 변동률(Hz)', '계통주파수 (60 +0.5/-0.7)'],
              ['전류 왜율(전류 THD)', '종합 5% 이하, 각 차 3% 이하'],
              ['역률', '0.99 이상'],
              ['제어방식', 'PWM방식'],
              ['단독 운전 방지', '0.5초 이내'],
              ['효율', '95% 이상'],
              ['냉각방식', '강제 공냉식'],
              ['보호구조', 'IP 54'],
              ['외부 인터페이스', 'RS485'],
            ],
          },
        ],
      },
      {
        title: '구성',
        diagrams: ['all-in-one-ess'],
        images: [img('all-in-one-ess-layout', 'All in one ESS 내부 배치도', '내부 배치도')],
      },
      {
        title: '구축현황',
        gallery: [
          img('all-in-one-ess-3', '경주시 서면 심곡 태양광 발전소 ESS', '경주시 서면 심곡 태양광 발전소'),
          img('all-in-one-ess-4', '경주시 서면 심곡 태양광 발전소 ESS', '경주시 서면 심곡 태양광 발전소'),
          img('all-in-one-ess-5', 'ENS 안산공장 태양광 발전소 ESS', 'ENS 안산공장 태양광 발전소'),
        ],
        tables: [
          {
            head: ['구분', '심곡 태양광 발전소 (1)', '심곡 태양광 발전소 (2)', 'ENS 안산공장 태양광 발전소'],
            rows: [
              same('PCS', 'ENS 101 kW PCS', 3),
              ['Battery', '인셀 리튬이온 Battery, 366 kWh', 'CATL 인산철 Battery, 296.8 kWh', '신흥 리튬이온 Battery, 113.68 kWh'],
              same('EMS', '자사 EMS 구축', 3),
            ],
          },
        ],
      },
    ],
  },
  'ess/emeg': {
    lead: '여러 태양광 발전소를 한곳에서 모니터링하고 관리하는 통합 솔루션입니다.',
    intro: {
      paragraph: 'PV 통합발전소 솔루션은 태양광 발전 시스템을 종합적으로 모니터링하고 효율적으로 관리하기 위한 솔루션입니다. ‘종합 센터관리’, ‘발전소 그룹관리’, ‘개인발전소관리’를 스마트하게 관리·운영할 수 있도록 구현했습니다.',
      images: [img('emeg-1', 'EMEG 통합 모니터링 시스템 종합현황 화면')],
      photo: true,
      features: [
        { icon: 'ri-database-2-line', text: '분산된 발전 Data의 통합 관리와 효율적인 운영기능' },
        { icon: 'ri-add-circle-line', text: '신규발전소의 스마트한 추가·관리' },
        { icon: 'ri-folder-line', text: '등록된 발전소의 그룹화 관리' },
        { icon: 'ri-notification-3-line', text: '실시간 Event SNS 통보' },
      ],
    },
    sections: [
      {
        title: '솔루션',
        images: [
          img('emeg-2', 'EMEG 전국 발전소 지도 화면', '전국 발전 현황'),
          img('emeg-data-1', 'EMEG 운영 데이터 화면', '운영 데이터'),
          img('emeg-data-2', 'EMEG 일 발전량 분석 화면', '일 발전량 분석'),
          img('emeg-mobile', 'EMEG 모바일 앱', '모바일 앱'),
        ],
        link: { label: 'EMEG (PV 통합발전 솔루션) 바로가기', href: 'http://ens-datacenter.kr/' },
      },
    ],
  },
  'ess/ess-monitoring': {
    lead: 'ESS 설비를 관제센터에서 원격으로 감시하고 장애에 대응하는 서비스입니다.',
    intro: {
      features: [
        { icon: 'ri-building-2-line', text: '이엔에스일렉트릭은 배전반, DR, 에너지 관제 솔루션을 개발하고 PV & ESS EPC 및 운영을 수행하는 신재생에너지 전문기업' },
        { icon: 'ri-bar-chart-box-line', text: '2020년 기준 ESS 28개 사업장 102MWh EPC 및 다양한 사업장 모니터링 서비스 제공' },
      ],
    },
    sections: [
      { title: '서비스 구성', diagrams: ['ess-monitoring'] },
      {
        title: '주요 서비스 내용',
        features: [
          { icon: 'ri-cpu-line', text: 'ICT 기술이 융합된 지능형 운영솔루션 (PV연계형 ESS 역전력방지 기능)' },
          { icon: 'ri-calendar-check-line', text: '최적 운전 스케줄링 (수익최대화 자동모드/계절별 운전모드(피크저감형)/1일 예약운전모드/수동모드)' },
          { icon: 'ri-line-chart-line', text: '실시간 모니터링 (ESS 실시간 현황/전력 및 부하현황/통계/수익/이력관리 등)' },
          { icon: 'ri-notification-3-line', text: '이벤트 알림 서비스 기능 (장애 발생 시 즉각적 인지 가능, 장애진단 복구가이드 제시, 수익률 향상 기여)' },
          { icon: 'ri-computer-line', text: '통합관리센터 연계운영 (원격 운전 가이드 및 장애 현황 실시간 확인, 스마트폰·패드 지원)' },
          { icon: 'ri-shield-check-line', text: '안전정보시스템 연계서비스 지원 (KESCO 통합운영시스템 무료연계 서비스 지원)' },
        ],
        note: '서비스 비용은 배터리 용량과 계약기간에 따라 협의합니다. 시스템 구축비는 별도입니다.',
      },
      {
        title: '운영시스템',
        images: [
          img('ess-monitoring-2', '태양광 발전 연동 ESS 화면', '태양광 발전 연동 ESS'),
          img('ess-monitoring-3', 'ESS 주요데이터 통합 관제 화면', 'ESS 주요데이터 통합 관제'),
          img('ess-monitoring-4', 'PV연계형 ESS 통계 및 이력보기 화면', 'PV연계형 ESS 통계 및 이력보기'),
        ],
      },
      {
        title: '운영 · 관리 현장',
        tables: [
          {
            head: ['발전소', 'PCS 용량', 'Battery 용량', '운영 시작', '현재'],
            rows: [
              ['서부티엔티', '800 kW', '4,383 kWh', '2018. 06', '운영'],
              ['대창', '1,250 kW', '6,393 kWh', '2018. 07', '운영'],
              ['HL만도', '2,000 kW', '12,603 kWh', '2018. 08', '운영'],
              ['양산시 시설공단', '250 kW', '821 kWh', '2018. 09', '운영'],
              ['양산시청', '1,000 kW', '616 kWh', '2018. 09', '운영'],
              ['양산시 하수', '2,500 kW', '1,643 kWh', '2018. 09', '운영'],
              ['양산자원', '2,500 kW', '1,644 kWh', '2018. 09', '운영'],
              ['아진피앤피', '2,000 kW', '8,401 kWh', '2018. 11', '운영'],
              ['피엔씨테크', '100 kW', '296 kWh', '2021. 02', '운영'],
              ['광명전기', '100 kW', '296 kWh', '2021. 02', '운영'],
              ['피에스 솔라1호', '1,000 kW', '1,739 kWh', '2022. 10', '운영'],
            ],
          },
        ],
        note: '운영·관리가 어려워진 기존 ESS 발전소도 EMS, PMS 교체만으로 안정적인 운영 전환이 가능합니다. 무료 전화상담 및 ESS 현장 컨설팅: 02-2240-9938, 02-2240-9930',
      },
    ],
  },
  'ess/epms': {
    lead: '에너지 저장시스템의 EMS와 PMS를 하나로 통합해 PCS에 장착한 관리 시스템입니다.',
    sections: [
      {
        title: '개요',
        groups: [
          { title: 'PMS (Power Management System)', items: ['전력관리 시스템으로 ESS에 구축된 장비들과의 통신과 연계된 설비들의 Data 저장, 제어 입·출력 기능을 하는 시스템 S/W'] },
          { title: 'EMS (Energy Management System)', items: ['에너지 관리·운영을 위한 제어와 충·방전 출력에 대한 스케줄(자동)운전 등의 운영에 대한 모니터링 및 관리 시스템 S/W'] },
          { title: 'PCS (Power Conversion System)', items: ['에너지 저장 장치(예: 배터리)와 전력망(또는 부하) 사이에서 전력을 효율적으로 전달하는 전력변환 장비'] },
          { title: 'ePMS (EMS + PMS)', items: ['PMS와 EMS가 하나가 되고 PCS까지 일체가 된 시스템', '별도 시스템 구축이 필요 없는 PCS 장착형'] },
        ],
      },
      {
        title: 'H/W 사양',
        images: [img('epms-hw-front', 'ePMS 하드웨어 전면', '전면'), img('epms-hw-angle', 'ePMS 하드웨어 하부 단자', '하부 단자'), img('epms-hw-back', 'ePMS 하드웨어 후면', '후면')],
        tables: [
          {
            head: ['항목', '내용'],
            rows: [
              ['DC IN', 'DC 12V 전원 입력단자'],
              ['COM1', 'RS-232C Serial Com1 포트'],
              ['COM2', 'RS-232C Serial Com2 포트'],
              ['COM3', 'RS-232C Serial Com3 포트'],
              ['COM5', 'RS485 Serial Com5 포트'],
              ['HDMI', 'HDMI 연결단자'],
              ['USB 2.0', 'USB 2.0 포트'],
              ['USB 3.0', 'USB 3.0 포트'],
              ['LAN1', '10/100/1000 Base-T Ethernet 포트 (RJ-45)'],
              ['LAN2', '10/100/1000 Base-T Ethernet 포트 (RJ-45)'],
            ],
          },
        ],
        note: '상기 사양은 시스템의 성능 향상을 위해 변경될 수 있습니다.',
      },
      { title: '외형 치수', images: [img('epms-hw-size', 'ePMS 외형 치수와 타공 치수 도면')], note: '단위: mm' },
      {
        title: '시스템 구성',
        bullets: ['별도의 시스템 구축 없이 2개의 장비 기능을 일체화', 'PCS에 장착한 ePMS로 유지관리에 탁월한 시스템'],
        diagrams: ['epms'],
      },
      {
        title: '기능',
        images: [
          img('epms-screen-1', 'ePMS 충·방전 운전 현황 감시 기능 화면', '충·방전 운전 현황 감시 기능'),
          img('epms-screen-2', 'ePMS 현장에서의 충·방전 출력제어 기능 화면', '현장에서의 충·방전 출력제어 기능'),
          img('epms-screen-3', 'ePMS 원격운전 중인 제어현황 모니터링 기능 화면', '원격운전 중인 제어현황 모니터링 기능'),
          img('epms-screen-4', 'ePMS 원격관제를 위한 modbus sunspec 지원 기능 화면', '원격관제를 위한 modbus sunspec 지원 기능'),
          img('epms-screen-5', 'ePMS ESS 연계 장비들의 계측데이터 조회 화면', 'ESS 연계 장비들의 계측데이터 조회'),
          img('epms-screen-6', 'ePMS 스케줄에 의한 자동 운전제어 기능 화면', '스케줄에 의한 자동 운전제어 기능'),
        ],
      },
      { title: '일체형 구축현장', images: [img('epms-site-1', 'ePMS 일체형 ESS 구축현장'), img('epms-site-2', 'ePMS 일체형 ESS 구축현장 외함')] },
    ],
  },
  'solution/wireless-temperature': {
    lead: '배전반의 온·습도를 무선 센서로 원격 진단하는 솔루션(Smart Switchgear Remote Monitoring Solutions)입니다.',
    intro: {
      title: '배전반 솔루션 특·장점',
      features: [
        { icon: 'ri-wifi-line', text: '무선식 센서로 배선 작업량 최소화, 설치 및 유지보수 비용 감소' },
        { icon: 'ri-temp-hot-line', text: '도체 표면의 반사율에 영향을 받지 않아 신뢰성이 높음' },
        { icon: 'ri-signal-tower-line', text: '송신거리가 SAW(초음파 표면 탄성파) 방식에 비해 길고 신뢰성이 높음' },
        { icon: 'ri-flashlight-line', text: '“자기 에너지 하베스팅 모듈” 특허 제10-2263569호 적용' },
        { icon: 'ri-broadcast-line', text: '수신기와 송신기는 2.4GHz GFSK(가우시안 주파수 편이 변조) 방식 무선통신규격을 지원' },
        { icon: 'ri-links-line', text: '수신기와 관제소 또는 HMI는 유선통신을 지원 (RS-485)' },
        { icon: 'ri-cpu-line', text: '수신기는 온도센서 6개(최대 24개), 습도센서 2개(최대 2개), 진동센서 내장' },
        { icon: 'ri-hashtag', text: '수신기의 ID 최대 4개까지 지원' },
        { icon: 'ri-stack-line', text: '무선 수신기 1대로 폐쇄배전반 3면(온도센서 24개)까지 감지 가능' },
      ],
    },
    sections: [
      {
        title: '센서 장비 세부 사양',
        tables: [
          {
            caption: '온도 센서',
            rows: [
              ['동작 최소 전류', 'AC 20A 이상'],
              ['동작 온도 환경', '-20 ℃ ~ +200 ℃'],
              ['통신 수단', 'Wi-Fi / 2.4 GHz ISM band'],
              ['전력소모량', '대기모드: 100μA\n송신모드: 10mA'],
              ['치수', '40W × 40D × 17H'],
              ['고정방법', '클립 고정형 & 벨트 고정형'],
              ['설치 가능 도체 폭', '50 ~ 150 mm'],
              ['재질', '내화성 ABS'],
            ],
          },
          {
            caption: '습도 센서',
            rows: [
              ['동작 전원', '내장 배터리'],
              ['동작 온도 환경', '-20 ℃ ~ +200 ℃'],
              ['통신 수단', 'Wi-Fi / 2.4 GHz ISM band'],
              ['치수', '72W × 30D × 27H'],
              ['배터리 수명', '8년'],
              ['고정방법', '자석 부착형 & 볼트 고정형'],
              ['보호등급', 'IP 65'],
              ['재질', '내화성 ABS'],
            ],
          },
          {
            caption: '무선수신기',
            rows: [
              ['동작 전원', 'DC 12V'],
              ['동작 온도 환경', '-20 ℃ ~ +200 ℃'],
              ['통신 수단', 'Wi-Fi / 출력: RS-485 modbus'],
              ['출력 통신 매체', 'HMI, SCADA'],
              ['치수', '100W × 80D × 48H'],
              ['모니터링 가능 요소', '온도, 습도, 진동'],
              ['모니터링 가능 범위', '최대 3미터 반경 내 감시 가능'],
              ['센서 등록 수량', '최대 24개의 온도센서 등록 가능'],
              ['고정방법', '제어함 내부 DIN Rail에 설치'],
              ['재질', 'ABS'],
            ],
          },
          {
            caption: '터치패널',
            rows: [
              ['동작 전원', 'DC 9 ~ 24V or AC 100V ~ 240V'],
              ['디스플레이', '4선 감압식 7inch (16:9 배율, 800 × 480)'],
              ['동작 시스템 사양', 'Windows Embedded Compact 7'],
              ['CPU', 'Cortex-A9 Dual 1,000MHz'],
              ['치수', '227(H) × 148(V) × 53.7(D)'],
              ['호환 입력 방식', '1Port Ethernet, 3 Ports RS-232C, 1Port RS-485/232C'],
              ['저장 용량', 'DRAM 1GB DDR3, NAND Flash 1GB'],
              ['설치 방법', '판넬 외부 설치 (210 × 132 Cutting)'],
              ['재질', '내화성 ABS'],
            ],
          },
        ],
        smallImages: true,
        images: [
          img('wireless-temp-sensor', '무선 온도 센서 외형과 치수', '온도 센서'),
          img('wireless-humidity-sensor', '무선 습도 센서 외형과 치수', '습도 센서'),
          img('wireless-receiver', '무선수신기 외형과 치수', '무선수신기'),
          img('wireless-temperature-1', '터치패널 외형과 치수', '터치패널'),
        ],
      },
      {
        title: 'Network · 관제 시스템 구성도',
        bullets: ['데스크탑, 태블릿, 스마트폰 원격 관제기능', '온·습도, 진동에 의한 이벤트 발생 시 SNS 통보', '온·습도, 진동 패턴 분석 기능', '설비 이력·유지·보수 관리'],
        diagrams: ['wireless-network', 'wireless-panels'],
        images: [img('wireless-panel-inside', '센서를 설치한 배전반 내부', '배전반 내부'), img('wireless-sensor-mounted', '설비에 부착한 무선 센서', '센서 부착 모습')],
      },
      {
        title: '터치패널 · PC 모니터링',
        groups: [
          { title: '간편한 터치', items: ['별도 입력장치 없이 간단한 터치로 현장에서 조작, 운영 관리 가능'] },
          { title: 'Open Protocol', items: ['외부와의 통신을 위한 open protocol 지원', 'RTU Serial 485 Modbus', 'TCP Lan Modbus'] },
          { title: '원격 관제', items: ['VNC를 이용한 터치화면과 동일한 상태의 PC 원격관제기능'] },
        ],
        smallImages: true,
        images: [
          img('wireless-temperature-3', '터치패널 메인 메뉴 화면', '메인 메뉴'),
          img('wireless-screen-monitor', '터치패널 감시현황 화면', '감시현황'),
          img('wireless-screen-history', '터치패널 이력리스트 화면', '이력리스트'),
          img('wireless-screen-alarm', '터치패널 알람 LIST 화면', '알람 LIST'),
          img('wireless-screen-chart', '터치패널 이력 Chart 화면', '이력 Chart'),
        ],
      },
    ],
  },
  'solution/remote-monitoring': {
    lead: '단로기와 부분방전 상태를 실시간으로 감시하는 통합 관제 솔루션입니다.',
    sections: [
      {
        title: '개요',
        groups: [
          { title: '열화감지 및 부분방전 원격 모니터링 시스템', items: ['단로기와 부분방전 상태를 실시간으로 감시하고, 알람과 보고서 기능을 통해 안정적이고 효율적인 전력 설비 관리를 지원하는 통합 관제 솔루션'] },
          { title: '원격 모니터링 시스템', items: ['Web 기반의 시스템으로 연계된 모든 설비의 상태를 모니터링 및 제어 가능'] },
        ],
      },
      {
        title: 'Local Device',
        groups: [
          { title: '단로기 감시', items: ['열화상 및 실화상 관제·모니터링', '단로기 동작 실시간 인식 및 알람', '열화상 측정 구역 감시 및 알람'] },
          { title: '부분방전 감시', items: ['부분방전 발생 모니터링, Log Data 저장', '부분방전 알람기능'] },
        ],
        diagrams: ['gis-detection'],
      },
      {
        title: 'Remote Device',
        groups: [{ title: '동시 관제 및 알람, 이벤트 관리', items: ['다수의 GIS 원격관제', '알람 이벤트 기록 저장, 실시간 경보 알림'] }],
        diagrams: ['gis-integrated'],
      },
    ],
  },
  'solution/enclosure': {
    lead: '여러 함체의 상태를 한 화면에서 감시하고 제어하는 원격 통합 관제 시스템입니다.',
    sections: [
      {
        title: '개요',
        groups: [
          {
            title: '스마트한 설치·운영·관리',
            items: ['별도의 DB(Database) 설치 없이 운영로그, 운영이력, 이벤트 이력, 제어출력이력 등을 관리', '운영이력 Data의 Excel 보고서 출력', '최대 20대의 함체를 관리 S/W 하나로 운영 가능'],
          },
          {
            title: '한눈에 보는 운영 데이터와 통신 상태',
            items: ['등록된 함체 각각의 계측, 상태, 출력 Data를 한눈에 모니터링', '실시간 이벤트 현황과 제어(조작) 출력 상태를 확인할 수 있는 인터페이스', '연계된 통신상태를 실시간으로 감시'],
          },
        ],
        images: [
          img('enclosure-main', '함체관리 시스템 원격 통합 관제 화면', '원격 통합 관제', ['등록 함체 실시간 계측·상태 현황', '금일 실시간 이벤트 현황', '금일 실시간 제어 출력 현황', '등록 함체의 실시간 통신 상태 현황']),
        ],
      },
      {
        title: '주요 관리 기능',
        images: [
          img('enclosure-manage-1', '함체관리 시스템 Login 화면', 'Login', ['접속은 Admin만 가능', '로그인 후 기능에 따라 아이디와 암호로 관제 기능을 수행']),
          img('enclosure-manage-2', '함체관리 시스템 ID 관리 화면', 'ID 관리', ['Admin 계정으로 아이디를 관리', '3단계 ID 레벨로 모니터링, 제어 설정, 제어 출력 등이 가능']),
          img('enclosure-manage-3', '함체관리 시스템 함체 등록 관리 화면', '함체 등록 관리', ['장치 번호를 기준으로 IP주소, PORT, 함체 명칭, 설치위치, 통신사용여부, 재접속 사용여부 등 기본 정보 관리']),
          img('enclosure-manage-4', '함체관리 시스템 함체 통신 IP와 광 허브 IP 설정 화면', '함체 통신 IP와 광 허브 IP 설정', ['함체에 연결된 장치의 통신망과 관제 프로그램의 네트워크 망 상태 확인을 위한 IP 설정']),
          img('enclosure-manage-5', '함체관리 시스템 함체 제어 이력 화면', '함체 제어 이력', ['함체의 원격 제어(조작) 로그 확인', '제어 출력을 지시한 ID까지 확인 가능']),
          img('enclosure-manage-6', '함체관리 시스템 함체 데이터 이력 · Excel 보고서 화면', '함체 데이터 이력 · Excel 보고서', ['함체의 온·습도, 전압, 전류, 상태 등 계측 데이터 이력 조회, 출력']),
        ],
      },
      {
        title: '주요 감시 기능',
        bullets: [
          '각 함체별 6개의 POWER 관리 기능 및 도어 상태감시',
          '함체 내 온·습도 상태에 따라 히터와 냉각팬 자동 제어를 위한 환경설정',
          '각 함체와 관리 S/W의 통신 끊김 시에 자동 재접속 기능',
          '각 함체 제어출력 운전자의 해당 ID 이력관리',
        ],
        images: [
          img('enclosure-watch-1', '함체관리 시스템 등록 함체 통신 현황 화면', '등록 함체 통신 현황', ['설치·운영 중인 함체의 네트워크 망 상태 감시', '각 함체별 통신상태 모니터링']),
          img('enclosure-watch-2', '함체관리 시스템 각 함체별 설정 값 관리 화면', '각 함체별 설정 값 관리', ['등록된 함체의 제어 설정 값 비교', '원하는 함체의 제어 설정 변경']),
          img('enclosure-watch-3', '함체관리 시스템 각 함체별 제어 출력 화면', '각 함체별 제어 출력', ['등록된 함체의 장치 출력 현황 비교', '원하는 함체의 제어 출력']),
        ],
        tables: [
          {
            caption: '운영을 위한 최소 PC 사양',
            rows: [
              ['OS', 'Windows 11 이상'],
              ['CPU', 'i5 8265U 8세대'],
              ['Memory', '8GB'],
              ['HDD', '500GB'],
            ],
          },
        ],
      },
      {
        title: '모바일 앱',
        images: [
          img('enclosure-app-1', '함체관리 모바일 앱 함체 현황 화면', '함체 현황', ['선택한 함체의 센서, 계측 및 상태 현황', '센서별 실시간 계측 및 상태 변화']),
          img('enclosure-app-2', '함체관리 모바일 앱 알람 현황 화면', '알람 현황', ['선택한 함체의 알람 현황', '항목별 설정치, 계측치에 따른 정상, 오류 상태 감시']),
          img('enclosure-app-3', '함체관리 모바일 앱 함체 제어 화면', '함체 제어', ['선택한 함체의 제어 변경', '장치별 실시간 상태 감시 및 제어 기능', '알람 리셋 기능']),
          img('enclosure-app-4', '함체관리 모바일 앱 함체 제어 다이얼로그 화면', '함체 제어 다이얼로그', ['선택한 함체의 장치 상태 제어 다이얼로그', '버튼 선택에 따른 제어 변경 기능']),
        ],
      },
    ],
  },
};
