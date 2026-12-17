import SubPageLayout from '@/components/feature/SubPageLayout';
import Departments from '@/pages/home/components/Departments';

export default function SupportDepartments() {
  return (
    <SubPageLayout
      groupLabel="고객지원"
      pageLabel="부서별 담당 안내"
      eyebrow="Contact by Department"
      title="부서별 담당 안내"
      desc="문의 내용에 따라 담당 부서가 다릅니다. 맞는 부서를 먼저 확인하시면 더 빠르게 답변드립니다."
      image="https://readdy.ai/api/search-image?query=Open%20plan%20office%20with%20small%20teams%20at%20desks%20taking%20calls%2C%20warm%20daylight%20and%20green%20plants%2C%20clean%20modern%20corporate%20interior%2C%20professional%20workplace%20photography&width=1600&height=900&seq=ens-support-dept-hero&orientation=landscape"
      documentTitle="부서별 담당 안내 | 고객지원 | 이엔에스일렉트릭"
      cta={{
        title: '담당 부서를 찾지 못하셨나요?',
        desc: '문의 내용을 간단히 적어 접수해 주시면 담당 부서로 자동 연결해 드립니다.',
      }}
    >
      <Departments />
    </SubPageLayout>
  );
}