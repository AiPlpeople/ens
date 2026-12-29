import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { offices, labEquipments } from '@/mocks/pages';

const ansanSites = offices.filter((o) => !o.name.includes('과천'));

const flow = [
  { no: '01', title: '설계', desc: '본사 설계팀이 현장 계통과 수전 용량에 맞춰 반 구성을 설계합니다.' },
  { no: '02', title: '조립 · 배선', desc: '안산 제1공장 조립·배선 라인에서 수배전반과 개폐장치를 제작합니다.' },
  { no: '03', title: '출하 시험', desc: '출하 시험동에서 절연·내전압·온도상승 시험을 거쳐 시험성적서를 발행합니다.' },
  { no: '04', title: '출하 · 설치', desc: '시험을 통과한 설비를 현장에 설치하고 시운전까지 진행합니다.' },
];

export default function AboutFactory() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="공장 · 연구소"
      eyebrow="Factory & Lab"
      title="설계부터 출하 시험까지 한 곳에서"
      desc="안산 범지기로에 본사·공장과 연구소가 가까이 있습니다. 설계한 설비를 직접 만들고, 시험해서 내보냅니다."
      image="factory"
      documentTitle="공장 · 연구소 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '공장 견학을 원하시나요?',
        desc: '생산 공정과 시험 설비 견학은 사전 예약으로 진행합니다. 원하시는 일정을 알려주세요.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-9 md:mb-12">
            <p className="font-label text-accent-600 text-sm mb-3">Production Flow</p>
            <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand break-keep">
              한 부지 안에서 이어지는 생산 과정
            </h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {flow.map((f) => (
              <li key={f.no} className="reveal bg-background-100 border border-background-200 rounded-lg p-5">
                <span className="font-display text-[13px] text-accent-600">{f.no}</span>
                <h3 className="mt-2 font-heading text-base md:text-lg font-bold text-foreground-950">{f.title}</h3>
                <p className="mt-2 text-[12.5px] text-foreground-600 leading-relaxed break-keep">{f.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background-100 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-9 md:mb-12">
            <p className="font-label text-accent-600 text-sm mb-3">Facilities</p>
            <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand">
              안산 본사 / 공장 · 연구소
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {ansanSites.map((o) => (
              <article
                key={o.name}
                className="reveal flex flex-col bg-background-50 border border-background-200 rounded-lg overflow-hidden"
              >
                <div className="w-full h-44 bg-background-100 overflow-hidden">
                  <img
                    src={o.image}
                    alt={`이엔에스일렉트릭 ${o.name}`}
                    title={`이엔에스일렉트릭 ${o.name}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">{o.name}</h3>
                  <p className="mt-2 text-[12px] text-foreground-600 leading-relaxed break-keep">{o.desc}</p>
                  <p className="mt-3 pt-3 border-t border-background-200 text-[11px] text-foreground-500 break-keep">{o.area}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-50 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Test Equipment</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                연구 · 시험 설비
              </h2>
            </div>
            <Link
              to="/rnd/lab"
              className="self-start md:self-auto inline-flex items-center gap-1.5 text-[13px] text-foreground-700 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
            >
              연구소 개요 보기
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {labEquipments.map((e) => (
              <article key={e.name} className="reveal bg-background-100 border border-background-200 rounded-lg p-5">
                <span className="w-10 h-10 flex items-center justify-center rounded-md bg-accent-50 border border-accent-100 text-accent-600 text-lg">
                  <i className={e.icon} />
                </span>
                <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950 leading-snug break-keep">{e.name}</h3>
                <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">{e.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}
