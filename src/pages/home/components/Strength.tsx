import { Link } from 'react-router-dom';

const credentials = [
  {
    no: '01',
    icon: 'ri-leaf-line',
    eyebrow: 'ECO-FRIENDLY TECHNOLOGY',
    title: 'SF₆-free 친환경 전력 기술',
    desc: '온실가스인 SF₆ 대신 건조공기를 사용하는 절연 기술로 전력설비의 환경 부담을 줄입니다.',
    image: `${import.meta.env.BASE_URL}images/outdoor-gis-equipment.webp`,
    href: '/esg/green',
    linkLabel: '친환경 기술 자세히 보기',
  },
  {
    no: '02',
    icon: 'ri-award-line',
    eyebrow: 'INNOVATIVE PRODUCT',
    title: '조달청 지정 혁신제품',
    desc: '실시간 안전진단 기술을 적용한 스마트 안전 배전반으로 제품의 혁신성을 인정받았습니다.',
    image: `${import.meta.env.BASE_URL}images/switchgear-corridor.webp`,
    href: '/pr/public',
    linkLabel: '혁신제품 자세히 보기',
  },
  {
    no: '03',
    icon: 'ri-verified-badge-line',
    eyebrow: 'CERTIFIED SOFTWARE',
    title: 'SW 품질인증 1등급',
    desc: '전력설비 안전진단 및 도어안전관제 소프트웨어 2종의 품질인증 1등급을 획득했습니다.',
    image: `${import.meta.env.BASE_URL}images/power-monitoring-dashboard.webp`,
    href: '/about/certifications',
    linkLabel: '인증 현황 자세히 보기',
  },
  {
    no: '04',
    icon: 'ri-building-4-line',
    eyebrow: 'ENGINEERING EXPERIENCE',
    title: '전력설비 구축 및 납품 역량',
    desc: '전기공사 및 정보통신공사 등록과 공공기관 납품 경험을 바탕으로 현장 맞춤형 전력설비를 구축합니다.',
    image: `${import.meta.env.BASE_URL}images/public-institution.webp`,
    href: '/pr/cases',
    linkLabel: '주요 납품 실적 보기',
  },
];

export default function Strength() {
  return (
    <section className="bg-background-50 border-t border-foreground-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="reveal flex items-center justify-between gap-4 border-b border-foreground-200 pb-3.5">
          <p className="flex items-center gap-3">
            <span className="font-display text-[10.5px] font-semibold tracking-[0.16em] text-accent-600">04</span>
            <span className="w-px h-3 bg-foreground-300" />
            <span className="text-[9.5px] md:text-[10px] tracking-[0.24em] uppercase text-foreground-500">
              Why ENS
            </span>
          </p>
          <Link
            to="/about/certifications"
            className="group inline-flex items-center gap-1.5 text-[9.5px] md:text-[10px] tracking-[0.14em] uppercase text-foreground-600 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
          >
            인증현황
            <span className="w-4 h-4 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <i className="ri-arrow-right-line" />
            </span>
          </Link>
        </div>

        <div className="reveal mt-12 md:mt-16 max-w-3xl mx-auto text-center px-1">
          <p className="font-tech text-[9px] md:text-[9.5px] uppercase tracking-[0.28em] text-accent-600">
            Proof, not spec sheet
          </p>
          <h2 className="mt-4 font-heading text-[26px] leading-[1.34] md:text-[40px] md:leading-[1.28] font-bold tracking-[-0.035em] text-foreground-950 break-keep">
            제품 경쟁력과 기술력을 객관적인 근거로 증명합니다.
          </h2>
          <p className="mx-auto mt-4 md:mt-5 max-w-xl text-[12.5px] md:text-[13.5px] leading-[1.95] text-foreground-600 break-keep">
            친환경 절연 기술과 안전진단 소프트웨어, 공공조달 자격을 함께 갖춘 회사는 많지 않습니다.
          </p>
        </div>

        <div className="reveal mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 max-w-6xl mx-auto">
          {credentials.map((c) => (
            <Link
              key={c.no}
              to={c.href}
              title={`${c.title} 자세히 보기`}
              className="group flex flex-col overflow-hidden rounded-lg border border-background-200 bg-background-50 cursor-pointer hover:border-accent-300 transition-colors"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-background-100">
                <img
                  src={c.image}
                  alt={`${c.title} 관련 이미지`}
                  title={`${c.title} 인증 안내`}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute left-2.5 top-2.5 flex items-center justify-center w-5 h-5 rounded-full bg-foreground-950/55 font-display text-[8.5px] font-semibold tracking-[0.06em] text-background-50">
                  {c.no}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-3 md:p-3.5">
                <h3 className="font-heading text-[12px] md:text-[12.5px] font-semibold leading-[1.42] tracking-[-0.02em] text-foreground-950 break-keep">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-[10px] leading-[1.75] text-foreground-600 break-keep line-clamp-2">
                  {c.desc}
                </p>
                <span className="mt-auto pt-2.5 inline-flex items-center gap-1 text-[9px] tracking-[0.08em] text-foreground-500 group-hover:text-accent-700 transition-colors">
                  {c.linkLabel}
                  <i className="ri-arrow-right-line transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}