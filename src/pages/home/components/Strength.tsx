import { Link } from 'react-router-dom';

const credentials = [
  {
    no: '01',
    icon: 'ri-leaf-line',
    title: 'SF6-free 친환경 GIS',
    desc: 'Dry Air 절연으로 온실가스 배출 없이 절연 성능을 유지합니다.',
    image:
      'https://readdy.ai/api/search-image?query=Wide%20outdoor%20view%20of%20a%20small%20clean%20electrical%20substation%20with%20white%20gas%20insulated%20switchgear%20modules%20arranged%20in%20a%20row%20on%20fresh%20green%20lawn%2C%20low%20concrete%20plinth%2C%20bright%20overcast%20daylight%2C%20lush%20trees%20softly%20blurred%20behind%2C%20architectural%20documentary%20photography%20with%20clean%20neutral%20composition%20and%20natural%20green%20accents&width=800&height=600&seq=ens-strength-eco-31&orientation=landscape&nocache=true',
    href: '/esg/green',
  },
  {
    no: '02',
    icon: 'ri-award-line',
    title: '조달청 혁신제품',
    desc: '스마트 안전 배전반이 혁신제품으로 지정되어 수의계약이 가능합니다.',
    image:
      'https://readdy.ai/api/search-image?query=Smart%20safety%20distribution%20panel%20mounted%20on%20a%20white%20wall%20inside%20a%20modern%20public%20building%20utility%20corridor%2C%20small%20digital%20screen%20glowing%20softly%2C%20orderly%20cable%20tray%20above%2C%20polished%20light%20grey%20floor%20and%20glass%20partition%20in%20the%20background%2C%20bright%20even%20interior%20light%2C%20professional%20architectural%20photography%20with%20minimal%20neutral%20palette&width=800&height=600&seq=ens-strength-public-32&orientation=landscape&nocache=true',
    href: '/about/certifications',
  },
  {
    no: '03',
    icon: 'ri-verified-badge-line',
    title: 'SW 품질인증 1등급 2건',
    desc: 'SDMS · DCMS 소프트웨어로 설비 상태를 실시간 진단하고 관리합니다.',
    image:
      'https://readdy.ai/api/search-image?query=Engineer%20hand%20resting%20near%20a%20large%20monitor%20showing%20a%20clean%20equipment%20monitoring%20dashboard%20with%20thin%20line%20charts%20and%20status%20tiles%2C%20bright%20modern%20office%20with%20softly%20blurred%20background%2C%20cool%20neutral%20grey%20tones%2C%20professional%20technology%20photography%20with%20sharp%20screen%20detail&width=800&height=600&seq=ens-strength-software-23&orientation=landscape',
    href: '/rnd/lab',
  },
  {
    no: '04',
    icon: 'ri-building-4-line',
    title: '시공 · 정부 지정 실적',
    desc: '전기공사 시공 등록과 공공기관 납품 실적을 함께 보유합니다.',
    image:
      'https://readdy.ai/api/search-image?query=Exterior%20facade%20of%20a%20modern%20public%20institution%20building%20with%20clean%20stone%20and%20glass%20lines%2C%20orderly%20utility%20enclosure%20and%20trimmed%20landscaping%20in%20the%20foreground%2C%20soft%20daylight%20with%20light%20clouds%2C%20wide%20angle%20architectural%20photography%20in%20neutral%20grey%20and%20warm%20white%20tones%2C%20calm%20balanced%20composition&width=800&height=600&seq=ens-strength-building-34&orientation=landscape&nocache=true',
    href: '/pr/public',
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
            스펙이 아니라
            <br className="md:hidden" /> 인증으로 증명합니다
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
                <span className="mt-auto pt-2.5 inline-flex items-center gap-1 text-[9px] tracking-[0.08em] uppercase text-foreground-500 group-hover:text-accent-700 transition-colors">
                  자세히 보기
                  <span className="w-2 h-px bg-current group-hover:w-3.5 transition-all" />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}