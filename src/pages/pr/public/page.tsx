import SubPageLayout from '@/components/feature/SubPageLayout';
import PublicBid from '@/pages/home/components/PublicBid';

export default function PrPublic() {
  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="공공기관 구매 안내"
      eyebrow="Public Procurement"
      title="혁신제품으로 수의계약 구매"
      desc="조달청 혁신제품으로 지정된 스마트 안전 배전반은 수의계약으로 구매할 수 있습니다. 직접생산확인 품목과 절차를 안내합니다."
      image="https://readdy.ai/api/search-image?query=Classical%20government%20building%20facade%20with%20columns%20and%20a%20clean%20plaza%20in%20soft%20daylight%2C%20neutral%20stone%20tones%2C%20professional%20architectural%20photography&width=1600&height=900&seq=ens-pr-public-hero&orientation=landscape"
      documentTitle="공공기관 구매 안내 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '조달 절차 상담이 필요하신가요?',
        desc: '나라장터 등록부터 견적·납기 협의까지 조달 담당자가 직접 안내해 드립니다.',
      }}
    >
      <PublicBid />
    </SubPageLayout>
  );
}