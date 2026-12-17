import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';
import ClientLogoWall from '@/pages/about/components/ClientLogoWall';
import { constructionClients, publicClients, powerClients } from '@/mocks/pages';
import { records } from '@/mocks/home';

const clientTabs = [
  { label: '건설사', href: '#construction', icon: 'ri-building-4-line' },
  { label: '공공기관', href: '#public', icon: 'ri-government-line' },
  { label: '전력사', href: '#power', icon: 'ri-flashlight-line' },
];

export default function AboutClients() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="주요 고객사"
      eyebrow="Our Clients"
      title="함께해 온 고객사"
      desc="건설사, 공공기관, 전력사까지 현장 유형별로 함께한 고객을 정리했습니다. 같은 분야에서 반복 납품이 이어지고 있습니다."
      image="https://readdy.ai/api/search-image?query=City%20skyline%20at%20dusk%20with%20illuminated%20office%20buildings%20and%20infrastructure%20lights%20along%20a%20river%2C%20cool%20navy%20and%20warm%20amber%20contrast%2C%20professional%20architectural%20photography&width=1600&height=900&seq=ens-clients-hero&orientation=landscape"
      documentTitle="주요 고객사 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '유사 현장 납품 사례를 확인하고 싶으신가요?',
        desc: '현장 유형과 규모를 알려주시면 같은 분야의 납품 사례와 적용 제품을 정리해 안내해 드립니다.',
      }}
    >
      <div className="bg-background-50 border-b border-background-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] md:text-xs text-foreground-500 mr-1 whitespace-nowrap">분류</span>
            {clientTabs.map((tab) => (
              <a
                key={tab.href}
                href={tab.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-background-200 bg-background-50 text-[12px] text-foreground-700 hover:border-accent-400 hover:text-accent-700 cursor-pointer transition-colors whitespace-nowrap"
              >
                <span className="w-3.5 h-3.5 flex items-center justify-center"><i className={tab.icon} /></span>
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <ClientLogoWall
        id="construction"
        eyebrow="Construction"
        title="건설사"
        tone="plain"
        desc="국내 대형 건설사와 플랜트·중공업 기업의 현장에 수배전반과 개폐장치를 공급했습니다. 아래는 최근 함께한 대표 고객사입니다."
        note="* 고객사 로고는 사용 허가를 받은 범위 내에서 게재합니다."
        clients={constructionClients}
      />

      <ClientLogoWall
        id="public"
        eyebrow="Public Sector"
        title="공공기관"
        tone="muted"
        desc="조달청 등록을 기반으로 국가철도공단, 지방자치단체, 공기업의 사업에 설비를 납품했습니다. 공공 조달 절차에 맞춰 서류와 시험성적서를 함께 제공합니다."
        note="* 공공기관 로고는 사용 허가를 받은 범위 내에서 게재합니다."
        clients={publicClients}
      />

      <ClientLogoWall
        id="power"
        eyebrow="Power"
        title="전력사"
        tone="plain"
        desc="한국전력과 발전 자회사, 전력 IT 자회사까지 발전·송배전 계통 사업에 설비를 공급해 왔습니다. 계통 연계와 원격 감시 요구사항에 맞춰 대응합니다."
        note="* 고객사 로고는 사용 허가를 받은 범위 내에서 게재합니다."
        clients={powerClients}
        emptyText="전력사 고객사 로고를 준비하고 있습니다. 이미지가 준비되는 대로 이 영역에 순서대로 추가됩니다."
      />

      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-label text-accent-600 text-sm mb-3">Delivery Record</p>
              <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-snug text-foreground-950">
                최근 납품 기록
              </h2>
            </div>
            <Link
              to="/pr/cases"
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-foreground-300 text-[12px] text-foreground-800 hover:border-accent-500 hover:text-accent-700 whitespace-nowrap cursor-pointer transition-colors"
            >
              납품 사례 전체 보기
              <span className="w-3.5 h-3.5 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
            </Link>
          </div>

          <div className="reveal overflow-hidden rounded-lg border border-background-200 bg-background-50">
            <div className="hidden sm:grid grid-cols-[80px_1fr_120px_150px] gap-4 px-5 py-3 bg-secondary-100 text-[12px] font-medium text-secondary-900">
              <span>연도</span>
              <span>사업 내용</span>
              <span>구분</span>
              <span className="text-right">적용 제품</span>
            </div>
            <ul>
              {records.map((r, i) => (
                <li
                  key={`${r.year}-${r.name}`}
                  className={`grid grid-cols-1 sm:grid-cols-[80px_1fr_120px_150px] gap-1.5 sm:gap-4 px-5 py-4 hover:bg-background-100 transition-colors ${
                    i > 0 ? 'border-t border-background-200' : ''
                  }`}
                >
                  <span className="text-[12px] text-foreground-500">{r.year}</span>
                  <span className="text-[13px] font-medium text-foreground-900 leading-snug break-keep">{r.name}</span>
                  <span className="text-[12px] text-foreground-600">{r.scope}</span>
                  <span className="text-[12px] text-foreground-600 sm:text-right">{r.product}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-[11px] text-foreground-500 leading-relaxed break-keep">
            발주처명이 포함된 상세 실적은 계약 조건에 따라 공개 범위를 조정합니다. 필요한 경우 담당자에게 요청해 주세요.
          </p>
        </div>
      </section>
    </SubPageLayout>
  );
}