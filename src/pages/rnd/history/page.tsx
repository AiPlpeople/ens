import SubPageLayout from '@/components/feature/SubPageLayout';

const timeline = [
  {
    year: '2025',
    items: ['친환경 Dry Air GIS 조달청 혁신제품 지정'],
  },
  {
    year: '2024',
    items: [
      '스마트 안전 배전반 조달청 혁신제품 지정',
      '안전진단모니터링시스템(SDMS) SW 품질인증 1등급 획득',
      'Dry Air 절연 소형화 설계 과제 착수',
      '부분방전 예측 알고리즘 과제 착수',
    ],
  },
  {
    year: '2023',
    items: ['전력변환장치 제어 안정화 과제 착수'],
  },
  {
    year: '2022',
    items: ['도어안전관제 시스템 고도화 완료 · 현장 적용'],
  },
  {
    year: '2013',
    items: ['기업부설연구소 설립 인가'],
  },
];

export default function RndHistory() {
  return (
    <SubPageLayout
      groupLabel="R&D분야"
      pageLabel="연구소 이력"
      eyebrow="Lab History"
      title="연구가 제품과 인증으로 이어진 기록"
      desc="2013년 기업부설연구소 설립 이후 진행한 연구 과제와, 그 결과로 받은 인증·지정 이력을 연도별로 정리했습니다."
      image="history"
      documentTitle="연구소 이력 | R&D분야 | 이엔에스일렉트릭"
      cta={{
        title: '공동 개발 · 기술 검토를 원하시나요?',
        desc: '현장 요구 사양을 알려주시면 연구소 담당자가 기술 검토 후 개발 가능 여부를 안내해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <ol className="relative border-l border-background-300 ml-2">
            {timeline.map((t) => (
              <li key={t.year} className="reveal relative pl-7 md:pl-10 pb-10 last:pb-0">
                <span className="absolute -left-[7px] mt-1.5 w-3.5 h-3.5 rounded-full bg-accent-500 border-2 border-background-50" />
                <p className="font-display text-[26px] md:text-[32px] leading-none font-semibold text-foreground-950">{t.year}</p>
                <ul className="mt-4 space-y-2.5">
                  {t.items.map((it) => (
                    <li
                      key={it}
                      className="bg-background-100 border border-background-200 rounded-md px-4 py-3 text-[13px] md:text-[14px] text-foreground-800 leading-relaxed break-keep"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </SubPageLayout>
  );
}
