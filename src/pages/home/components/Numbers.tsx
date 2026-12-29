import { Link } from 'react-router-dom';
import { numbers, aboutParagraphs } from '@/mocks/home';

const facilities = [
  { name: '본사 · 연구소', place: '경기 안산', detail: '설계·연구개발·품질관리' },
  { name: '안산 공장', place: '경기 안산', detail: '수배전반 · 개폐장치 생산' },
  { name: '시험 설비', place: '사내', detail: '절연·내전압 등 출하 시험' },
];

export default function Numbers() {
  return (
    <section id="company" className="bg-background-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="reveal lg:col-span-6">
            <p className="font-label text-accent-600 text-sm mb-3">About Us</p>
            <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
              전력 설비 하나만<br />27년 만들어 왔습니다
            </h2>
            <div className="mt-6 space-y-4">
              {aboutParagraphs.map((p) => (
                <p key={p} className="text-sm md:text-[15px] text-foreground-700 leading-relaxed break-keep">{p}</p>
              ))}
            </div>
            <Link to="/business" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-foreground-900 hover:bg-foreground-800 text-background-50 text-sm whitespace-nowrap cursor-pointer transition-colors">
              사업분야 살펴보기
              <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
            </Link>
          </div>

          <div className="reveal lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="col-span-2 h-48 md:h-60 rounded-lg overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=Clean%20modern%20electrical%20equipment%20factory%20production%20line%20with%20steel%20switchgear%20assemblies%20and%20workers%20in%20blue%20uniforms%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20industrial%20photography&width=1200&height=700&seq=ens-about-1&orientation=landscape"
                alt="이엔에스일렉트릭 생산 현장"
                title="이엔에스일렉트릭 수배전반 생산 현장"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="h-36 md:h-44 rounded-lg overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=Engineer%20in%20safety%20helmet%20inspecting%20a%20switchgear%20panel%20with%20a%20tablet%20inside%20an%20electrical%20room%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20industrial%20photography&width=600&height=700&seq=ens-about-2&orientation=portrait"
                alt="전력 설비 품질 점검"
                title="이엔에스일렉트릭 품질 점검"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="h-36 md:h-44 rounded-lg overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=Detailed%20close%20up%20of%20metal%20clad%20switchgear%20internals%20with%20copper%20bus%20bars%20and%20circuit%20breakers%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20industrial%20photography&width=600&height=700&seq=ens-about-3&orientation=portrait"
                alt="수배전반 내부 구조"
                title="이엔에스일렉트릭 수배전반 내부"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div id="numbers" className="reveal mt-14 md:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground-950">숫자로 보는 이엔에스</h3>
            <p className="text-xs md:text-[13px] text-foreground-500">현장에서 쌓인 결과만 정리했습니다.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {numbers.map((n) => (
              <div key={n.label} className="bg-background-50 border border-background-200 rounded-lg px-5 py-6">
                <p className="font-heading text-2xl md:text-[34px] leading-none font-bold text-primary-900">
                  {n.value}
                  <span className="ml-1 text-sm md:text-base text-accent-600 font-bold">{n.unit}</span>
                </p>
                <p className="mt-3 text-base md:text-lg font-bold text-foreground-900">{n.label}</p>
                <p className="mt-1 text-[11px] text-foreground-500">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="facility" className="reveal mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {facilities.map((f) => (
            <div key={f.name} className="flex items-start gap-3 bg-background-50 border border-background-200 rounded-lg px-4 py-4">
              <span className="w-9 h-9 shrink-0 rounded-md bg-secondary-100 text-primary-700 flex items-center justify-center text-lg">
                <i className="ri-building-4-line" />
              </span>
              <div className="min-w-0">
                <p className="text-base md:text-lg font-bold text-foreground-900">{f.name}</p>
                <p className="mt-0.5 text-[11px] text-foreground-500">{f.place} · {f.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}