import SubPageLayout from '@/components/feature/SubPageLayout';
import { ceoGreeting, coreValues } from '@/mocks/pages';
import { numbers } from '@/mocks/home';
import TitleRow from '@/components/feature/TitleRow';

export default function AboutGreeting() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="인사말"
      eyebrow="CEO Message"
      title="고객의 현장에서 시작하는 회사"
      desc="설립 이념과 경영 방침을 소개합니다. 전력 설비 한 분야에 집중해 온 27년의 기준을 그대로 말씀드립니다."
      image="https://readdy.ai/api/search-image?query=Modern%20corporate%20lobby%20reception%20area%20with%20warm%20wood%20panels%20and%20soft%20daylight%2C%20two%20employees%20greeting%20a%20visitor%20in%20formal%20attire%2C%20clean%20professional%20business%20interior%20photography&width=1600&height=900&seq=ens-greeting-hero&orientation=landscape"
      documentTitle="인사말 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '회사소개서가 필요하신가요?',
        desc: '국문·영문 회사소개서와 인사말·연혁 요약본을 요청하시면 담당자가 확인 후 이메일로 보내드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="reveal lg:col-span-4">
              <div className="w-full h-[360px] md:h-[420px] rounded-lg overflow-hidden border border-background-200 bg-background-100">
                <img
                  src={ceoGreeting.image}
                  alt="이엔에스일렉트릭 대표이사"
                  title="이엔에스일렉트릭 대표 인사말"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-4 bg-background-100 border border-background-200 rounded-lg px-5 py-5">
                <p className="font-heading text-base md:text-lg font-bold text-foreground-950">{ceoGreeting.signatureName}</p>
                <p className="mt-1 text-[12px] text-foreground-600">{ceoGreeting.signatureCompany}</p>
                <div className="mt-4 pt-4 border-t border-background-200 space-y-1.5">
                  <p className="text-[12px] text-foreground-600 flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 flex items-center justify-center text-accent-600"><i className="ri-phone-line" /></span>
                    031-481-8611
                  </p>
                  <p className="text-[12px] text-foreground-600 flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 flex items-center justify-center text-accent-600"><i className="ri-map-pin-line" /></span>
                    경기 안산시 단원구 범지기로 13
                  </p>
                </div>
              </div>
            </div>

            <div className="reveal lg:col-span-8 min-w-0">
              <p className="font-label text-accent-600 text-sm mb-3">Greeting</p>
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-brand break-keep">
                {ceoGreeting.headline}
              </h2>
              <div className="mt-6 space-y-4">
                {ceoGreeting.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-sm md:text-[15px] text-foreground-700 leading-[1.85] break-keep">
                    {p.split(/\*\*(.+?)\*\*/).map((part, i) =>
                      i % 2 === 1 ? (
                        <strong key={part} className="font-semibold text-brand">
                          {part}
                        </strong>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                ))}
              </div>

              <blockquote className="mt-7 border-l-2 border-brand bg-background-100 rounded-r-lg px-5 py-5">
                <p className="font-heading text-[15px] md:text-lg font-bold text-brand leading-relaxed break-keep">
                  &ldquo;{ceoGreeting.quote}&rdquo;
                </p>
                <footer className="mt-3 text-[12px] text-foreground-500">{ceoGreeting.signatureName}</footer>
              </blockquote>

              <div className="mt-8">
                <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">이렇게 일합니다</h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {coreValues.map((v) => (
                    <div key={v.title} className="bg-background-50 border border-background-200 rounded-lg px-4 py-4">
                      <span className="w-9 h-9 flex items-center justify-center rounded-md bg-accent-100 text-accent-700 text-lg">
                        <i className={v.icon} />
                      </span>
                      <p className="mt-3 text-base md:text-lg font-bold text-foreground-900">{v.title}</p>
                      <p className="mt-1.5 text-[12px] text-foreground-600 leading-relaxed break-keep">{v.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="reveal mt-14 md:mt-16 border-t border-background-200 pt-10">
            <div className="mb-6">
              <TitleRow
                as="h3"
                title="숫자로 보는 이엔에스"
                titleClass="text-xl md:text-2xl text-foreground-950"
                desc={['현장에서 쌓인 결과만 정리했습니다.']}
              />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {numbers.map((n) => (
                <div key={n.label} className="bg-background-50 border border-background-200 rounded-lg px-5 py-6">
                  <p className="font-heading text-2xl md:text-[32px] leading-none font-bold text-primary-900">
                    {n.value}
                    <span className="ml-1 text-sm md:text-base text-accent-600 font-bold">{n.unit}</span>
                  </p>
                  <p className="mt-3 text-base md:text-lg font-bold text-foreground-900">{n.label}</p>
                  <p className="mt-1 text-[11px] text-foreground-500 break-keep">{n.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}