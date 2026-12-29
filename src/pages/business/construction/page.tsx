import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PageHero from '@/components/feature/PageHero';
import PageCta from '@/components/feature/PageCta';
import SubNav from '@/components/feature/SubNav';
import MobileActionBar from '@/components/feature/MobileActionBar';
import CertificatePreview, { type CertificatePreviewItem } from '@/components/feature/CertificatePreview';
import useReveal from '@/hooks/useReveal';
import usePageTitle from '@/hooks/usePageTitle';
import { certificateImages, navGroups } from '@/mocks/home';
import { localPhoto } from '@/utils/photos';

const businessNavItems = navGroups.find((g) => g.href === '/business')?.items ?? [];

const licenses = [
  { icon: 'ri-flashlight-line', title: '전기공사업 등록', desc: '2013년 전기공사업 면허를 취득해 수배전반 설치와 전기 설비 공사를 직접 수행합니다.', certificate: '전기공사업 등록증', date: '2013.05.07' },
  { icon: 'ri-wifi-line', title: '정보통신공사업 등록', desc: '안전진단·원격 모니터링에 필요한 통신망과 관제 설비 공사를 함께 맡습니다.', certificate: '정보통신공사업 등록증', date: '2018.05.14' },
];

const scopes = [
  { no: '01', title: '설계 검토', desc: '현장 계통과 수전 용량을 확인하고 설비 배치를 검토합니다.' },
  { no: '02', title: '설비 설치', desc: '직접 제작한 수배전반·개폐장치·부스덕트를 현장에 설치합니다.' },
  { no: '03', title: '통신 · 관제 연계', desc: 'SDMS·DCMS 등 모니터링 시스템과 통신망을 연결합니다.' },
  { no: '04', title: '시운전 · 인계', desc: '시운전으로 동작을 확인하고 운영 담당자에게 인계합니다.' },
];

export default function BusinessConstruction() {
  useReveal();
  const [preview, setPreview] = useState<null | CertificatePreviewItem>(null);
  const closePreview = useCallback(() => setPreview(null), []);
  usePageTitle('전기 · 정보통신공사 | 이엔에스일렉트릭');

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <PageHero
          eyebrow="시공"
          title="만든 회사가 직접 설치하고 연결합니다"
          desc="전기공사업과 정보통신공사업 등록을 바탕으로, 직접 제작한 전력설비의 설치부터 통신·관제 연계, 시운전까지 맡습니다."
          image={localPhoto('korean-engineer-installation.webp')}
          breadcrumb={[
            { label: '홈', href: '/' },
            { label: '사업분야', href: '/business' },
            { label: '전기 · 정보통신공사' },
          ]}
        />
        <SubNav items={businessNavItems} />

        <section className="bg-background-50 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="reveal mb-9 md:mb-12">
              <p className="font-label text-accent-600 text-sm mb-3">Licenses</p>
              <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand">
                시공 자격
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {licenses.map((l) => {
                const certificate = certificateImages.find((c) => c.name === l.certificate);
                return (
                  <article key={l.title} className="reveal bg-background-100 border border-background-200 rounded-lg p-5 md:p-6 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-5 md:gap-6">
                    {certificate && (
                      <button
                        type="button"
                        onClick={() => setPreview(certificate)}
                        aria-label={`${certificate.name} 크게 보기`}
                        className="group relative shrink-0 self-center sm:self-start md:self-center lg:self-start w-52 sm:w-44 md:w-52 xl:w-56 aspect-[595/842] bg-white border border-background-300 rounded-md overflow-hidden hover:border-accent-400 cursor-pointer transition-colors"
                      >
                        <img
                          src={certificate.image}
                          alt={`이엔에스일렉트릭 ${certificate.name}`}
                          title={`이엔에스일렉트릭 ${certificate.name}`}
                          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <span className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-md bg-background-50/90 border border-background-200 text-foreground-700 text-[13px]">
                          <i className="ri-zoom-in-line" />
                        </span>
                      </button>
                    )}
                    <div className="min-w-0">
                      <span className="w-11 h-11 flex items-center justify-center rounded-md bg-accent-50 border border-accent-100 text-accent-600 text-xl">
                        <i className={l.icon} />
                      </span>
                      <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-foreground-950">{l.title}</h3>
                      <p className="mt-2 text-[13px] text-foreground-600 leading-relaxed break-keep">{l.desc}</p>
                      {certificate && (
                        <dl className="mt-4 pt-4 border-t border-background-300 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]">
                          <dt className="text-foreground-500 whitespace-nowrap">등록번호</dt>
                          <dd className="text-foreground-900 font-medium">{certificate.no}</dd>
                          <dt className="text-foreground-500 whitespace-nowrap">등록일</dt>
                          <dd className="text-foreground-900 font-medium">{l.date}</dd>
                        </dl>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-background-100 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 md:mb-12">
              <div>
                <p className="font-label text-accent-600 text-sm mb-3">Scope</p>
                <h2 className="font-heading text-2xl md:text-[34px] font-bold leading-snug text-brand">
                  시공 범위
                </h2>
              </div>
              <Link
                to="/business/solution"
                className="self-start md:self-auto inline-flex items-center gap-1.5 text-[13px] text-foreground-700 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
              >
                전력설비 통합 솔루션 보기
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
              </Link>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {scopes.map((s) => (
                <li key={s.no} className="reveal bg-background-50 border border-background-200 rounded-lg p-5">
                  <span className="font-display text-[13px] text-accent-600">{s.no}</span>
                  <h3 className="mt-2 font-heading text-base md:text-lg font-bold text-foreground-950">{s.title}</h3>
                  <p className="mt-2 text-[12.5px] text-foreground-600 leading-relaxed break-keep">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PageCta
          title="설치 · 시공 상담이 필요하신가요?"
          desc="현장 위치와 설비 규모를 알려주시면 시공 범위와 일정을 담당자가 안내해 드립니다."
        />
      </main>
      <Footer />
      {preview && <CertificatePreview item={preview} onClose={closePreview} />}
      <MobileActionBar />
    </div>
  );
}
