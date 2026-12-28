export interface PressItem {
  no: number;
  title: string;
  /** 기존 홈페이지에 등록된 날짜 */
  date: string;
  source: string;
  summary: string;
  url: string;
}

/** 기존 홈페이지(ens-km.co.kr) 보도자료 게시판에서 옮긴 목록입니다. summary는 기사 원문이 아닌 요약입니다. */
export const pressList: PressItem[] = [
  {
    no: 7,
    title: '전력기기 44년 외길…태양광· SMR도 공략',
    date: '2026-11-26',
    source: '매일경제',
    summary:
      '이재광 회장이 신입사원으로 출발해 회사를 이끌기까지의 이야기와 수배전반 사업의 강점을 다룬 기사입니다. 태양광과 소형모듈원전(SMR) 시장에 대비한 계획, 3년 안에 매출 500억원을 이루겠다는 목표도 소개됐습니다.',
    url: 'https://www.mk.co.kr/news/business/12216281',
  },
  {
    no: 6,
    title: '"AI 시대 진짜 병목은 전력…3년 내 매출 500억 목표"',
    date: '2026-10-29',
    source: '이데일리',
    summary:
      '이재광 회장 인터뷰입니다. AI 확산으로 늘어날 전력 수요에 맞춰 공급 설비에 투자해야 한다는 의견과, 화성에 4,000평 규모의 새 공장을 지으려는 계획을 밝혔습니다.',
    url: 'https://www.edaily.co.kr/News/Read?newsId=04155766645617184&mediaCodeNo=257',
  },
  {
    no: 5,
    title: '친트코리아-이엔에스일렉트릭, 전력기기·수배전반 사업 협력 강화',
    date: '2026-09-01',
    source: '솔라투데이',
    summary:
      '이엔에스일렉트릭과 친트코리아가 6월 15일 맺은 업무협약 소식입니다. 친트의 전력기기에 이엔에스일렉트릭의 수배전반 제조 기술을 더해 국내 시장을 함께 넓혀 갈 예정입니다.',
    url: 'https://www.solartodaymag.com/news/articleView.html?idxno=20840',
  },
  {
    no: 4,
    title: '전력기기조합, 2026년 정기총회 개최...“AI·디지털 전환으로 일류조합 도약”',
    date: '2026-05-04',
    source: '전기신문',
    summary:
      '안산 경기테크노파크에서 열린 한국전력기기사업협동조합의 제19차 정기총회 소식입니다. 1,016억 9,500만원의 2025년 공동사업 실적이 보고됐고, 2026년 사업계획이 확정됐습니다.',
    url: 'https://www.electimes.com/news/articleView.html?idxno=365609',
  },
  {
    no: 3,
    title: '쓰레기와 소금으로 만드는 재생에너지…중소·벤처 기술 한자리에',
    date: '2025-02-14',
    source: '머니투데이',
    summary:
      '중소·벤처기업의 재생에너지 기술을 모아 소개한 기사입니다. 이엔에스는 온실가스인 SF6를 드라이에어로 대체한 철도용 가스절연개폐장치와, AI로 발전량을 예측하는 통합발전소(VPP) 과제로 소개됐습니다.',
    url: 'https://news.mt.co.kr/mtview.php?no=2023112309481836667',
  },
  {
    no: 2,
    title: '‘언제까지 배전반, 차단기만 할 수 없다’...국내 대표 중전기업, 잇달아 VPP 도전장',
    date: '2025-02-14',
    source: '전기신문',
    summary:
      '중전기기 기업들이 통합발전소(VPP) 시장에 뛰어드는 흐름을 짚은 기사입니다. 당시 이엔에스 대표는 수요반응 자원과 전기차 충전까지 사업을 넓혀야 경쟁력이 생긴다는 의견을 전했습니다.',
    url: 'https://www.electimes.com/news/articleView.html?idxno=326792',
  },
  {
    no: 1,
    title: '4차 산업혁명 시대, 스마트에너지기술 개발과 에너지 신산업 참여',
    date: '2025-02-14',
    source: '전기저널',
    summary:
      '이엔에스 경영진이 전기저널에 실은 기고문입니다. 에너지 신산업에서 앞서가는 데 필요한 기술을 짚고, 수배전반과 ESS, 에너지관리시스템을 바탕으로 한 회사의 연구개발 방향을 설명했습니다.',
    url: 'http://www.keaj.kr/news/articleView.html?idxno=3448',
  },
];
