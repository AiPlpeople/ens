import SubPageLayout from '@/components/feature/SubPageLayout';
import RecordSection from '@/pages/home/components/RecordSection';

export default function PrCases() {
  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="납품 사례"
      eyebrow="Reference"
      title="납품 사례와 실적"
      desc="공공시설, 철도, 데이터센터, 재생에너지 현장에 공급한 대표 사례와 연도별 납품 기록을 정리했습니다."
      image="https://readdy.ai/api/search-image?query=Large%20construction%20site%20at%20dusk%20with%20steel%20structures%20and%20crane%20lights%2C%20electrical%20substation%20building%20in%20the%20foreground%2C%20cool%20navy%20tones%2C%20professional%20industrial%20photography&width=1600&height=900&seq=ens-pr-cases-hero&orientation=landscape"
      documentTitle="납품 사례 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '유사 현장 사례가 필요하신가요?',
        desc: '현장 유형과 규모를 알려주시면 같은 분야의 납품 사례를 정리해 안내해 드립니다.',
      }}
    >
      <RecordSection />
    </SubPageLayout>
  );
}