import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import { asSteps } from '@/mocks/pages';
import { supportItems } from '@/mocks/home';

export default function SupportAs() {
  return (
    <SubPageLayout
      groupLabel="고객지원"
      pageLabel="유지보수 · A/S"
      eyebrow="Maintenance"
      title="납품 후에도 계속 관리합니다"
      desc="예방점검과 부품 교체, 원격 모니터링으로 설비 수명 동안 안전한 운전을 지원합니다. 접수부터 결과 보고까지 절차를 공개합니다."
      image="https://readdy.ai/api/search-image?query=Service%20technician%20with%20a%20tool%20case%20checking%20a%20switchgear%20panel%20inside%20an%20electrical%20room%2C%20warm%20work%20light%20against%20cool%20steel%20surfaces%2C%20professional%20industrial%20photography&width=1600&height=900&seq=ens-support-as-hero&orientation=landscape"
      documentTitle="유지보수 · A/S | 고객지원 | 이엔에스일렉트릭"
      cta={{
        title: '긴급 고장이 발생했나요?',
        desc: '대표전화 031-481-8611로 연락 주시면 담당 엔지니어가 우선 배정됩니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-8">
            <p className="font-label text-accent-600 text-sm mb-3">Service</p>
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-snug text-brand">
              지원 범위
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {supportItems.map((s) => (
              <article key={s.title} className="reveal bg-background-100 border border-background-200 rounded-lg p-5 md:p-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 shrink-0 flex items-center justify-center rounded-md bg-accent-50 border border-accent-100 text-accent-600 text-lg">
                    <i className={s.icon} />
                  </span>
                  <h3 className="font-heading text-[17px] md:text-[19px] font-bold text-foreground-950">{s.title}</h3>
                </div>
                <p className="mt-3 text-[13px] text-foreground-600 leading-relaxed break-keep">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal mb-7">
            <p className="font-label text-accent-600 text-sm mb-3">Process</p>
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-[21px]">
              <h2 className="shrink-0 font-heading text-2xl md:text-[30px] font-bold leading-snug text-brand">
                대응 절차
              </h2>
              <p className="md:relative md:top-[3px] text-sm text-foreground-700 leading-[21px] break-keep">
                모니터링 연계 설비는 원격 확인을 먼저 진행해
                <br className="hidden md:block" /> 방문 없이 해결되는 경우도 있습니다.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {asSteps.map((s) => (
              <div key={s.no} className="reveal bg-background-50 border border-background-200 rounded-lg px-5 py-5">
                <h3 className="flex items-baseline gap-2 font-heading text-[17px] md:text-[19px] font-bold text-foreground-950">
                  <span className="text-accent-600">{s.no}</span>
                  {s.title}
                </h3>
                <p className="mt-2 text-[12px] text-foreground-600 leading-relaxed break-keep">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-accent-50 border border-accent-100 rounded-lg p-6 md:p-8">
              <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">예방점검 계약 안내</h3>
              <p className="mt-2.5 text-[12px] md:text-[13px] text-foreground-700 leading-relaxed break-keep">
                연 2~4회 정기 점검과 부품 수명 관리, 원격 모니터링을 묶은 계약입니다. 점검 결과는 문서로 정리해
                전달하고, 이상 징후는 발생 전에 안내드립니다.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/support/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-accent-500 hover:bg-accent-600 text-background-50 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors"
                >
                  A/S 접수하기
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
                </Link>
                <a
                  href="tel:0314818611"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-foreground-300 bg-background-50 text-foreground-800 hover:border-accent-400 hover:text-accent-700 text-[13px] whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-line" /></span>
                  031-481-8611
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 bg-background-50 border border-background-200 rounded-lg p-6">
              <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">접수 시 알려주실 내용</h3>
              <ul className="mt-3.5 space-y-2.5">
                {['설치 현장명과 준공 연도', '제품명과 반 번호', '증상과 발생 시점', '현장 담당자 연락처'].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[12px] text-foreground-700 leading-relaxed">
                    <span className="w-4 h-4 shrink-0 flex items-center justify-center text-accent-600">
                      <i className="ri-check-line" />
                    </span>
                    <span className="break-keep">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </SubPageLayout>
  );
}