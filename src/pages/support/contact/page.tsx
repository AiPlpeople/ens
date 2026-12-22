import SubPageLayout from '@/components/feature/SubPageLayout';
import Contact from '@/pages/home/components/Contact';

export default function SupportContact() {
  return (
    <SubPageLayout
      groupLabel="고객지원"
      pageLabel="영업 · 견적 문의"
      eyebrow="Sales Inquiry"
      title="영업 · 견적 문의"
      desc="현장 조건과 수량, 납기 희망일을 알려주시면 과천사무소 영업 담당자가 반 구성과 견적을 제안합니다."
      image="https://readdy.ai/api/search-image?query=Printed%20electrical%20switchgear%20quotation%20document%20with%20specification%20sheets%20and%20technical%20drawings%20spread%20on%20a%20clean%20white%20desk%2C%20pen%20and%20safety%20helmet%20beside%20them%2C%20soft%20natural%20daylight%2C%20minimal%20professional%20industrial%20B2B%20photography%2C%20neutral%20light%20background&width=1600&height=900&seq=ens-support-contact-hero&orientation=landscape&nocache=true"
      documentTitle="영업 · 견적 문의 | 고객지원 | 이엔에스일렉트릭"
      cta={{
        title: '급한 납기 상담이 필요하신가요?',
        desc: '과천사무소 02-2240-9900으로 연락 주시면 영업 담당자가 바로 확인합니다.',
        phone: '02-2240-9900',
      }}
    >
      <Contact variant="sales" />
    </SubPageLayout>
  );
}