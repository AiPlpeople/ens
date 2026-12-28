export interface NoticeItem {
  no: number;
  title: string;
  author: string;
  date: string;
  paragraphs: string[];
  overview: { title: string; rows: { label: string; values: string[] }[] };
  closing: string[];
  images: { src: string; alt: string }[];
}

/** 기존 홈페이지(ens-km.co.kr) 공지사항 게시판에서 옮긴 글입니다. */
export const noticeList: NoticeItem[] = [
  {
    no: 1,
    title: '[회사소식] 이엔에스일렉트릭 - 친트코리아(CHINT Korea) 업무협약(MOU) 체결',
    author: '관리자',
    date: '2026-06-18',
    paragraphs: [
      '안녕하세요, 임직원 여러분. 이엔에스일렉트릭입니다.',
      "당사는 지난 2026년 6월 15일(월), 본사에서 글로벌 전력기기 솔루션 선도 기업인 '친트코리아(CHINT Korea)'와 상호 비즈니스 협력 및 공동 발전을 위한 업무협약(MOU)을 체결하였습니다.",
      '이번 협약은 양 사의 깊은 상호 신뢰를 바탕으로 전력사업 분야 내 협력의 필요성에 뜻을 모아 추진되었습니다. 각 사가 보유한 우수한 인프라와 독자적인 기술력을 융합하여 시장에서 더 큰 시너지를 창출하고자 합니다.',
    ],
    overview: {
      title: '업무협약(MOU) 개요',
      rows: [
        { label: '일시 / 장소', values: ['2026년 6월 15일(월) / (주)이엔에스일렉트릭 본사'] },
        { label: '협약 대상', values: ['이엔에스일렉트릭 – 친트코리아(CHINT Korea)'] },
        {
          label: '주요 협력 내용',
          values: [
            '전력사업 확대 및 시장 경쟁력 강화',
            '주요 프로젝트 공동 대응 및 유기적 협업 체계 구축',
            '양 사 간 기술 교류 및 영업 네트워크 협력 강화',
            '상호 기술력과 경험 공유를 통한 장기적 파트너십 발전',
          ],
        },
      ],
    },
    closing: [
      '당사는 친트코리아와의 이번 협약을 교두보 삼아, 단순한 공급 관계를 넘어 동반 성장하는 지속 가능한 협력 모델을 구축해 나갈 것입니다.',
      '양 사의 미래를 향한 뜻깊은 첫걸음이 최고의 성과로 이어질 수 있도록 지속적으로 소통하고 긴밀히 협력하겠습니다. 임직원 및 협력사 여러분의 많은 관심과 따뜻한 응원 부탁드립니다.',
      '감사합니다.',
    ],
    images: [
      { src: 'notice-chint-mou-1.webp', alt: '이엔에스일렉트릭과 친트코리아 업무협약 체결식' },
      { src: 'notice-chint-mou-2.webp', alt: '업무협약 체결식 참석자 단체 사진' },
      { src: 'notice-chint-mou-3.webp', alt: '업무협약 체결식 회의 모습' },
      { src: 'notice-chint-mou-4.webp', alt: '수배전반 생산 현장 방문' },
    ],
  },
];
