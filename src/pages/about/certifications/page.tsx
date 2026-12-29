import SubPageLayout from '@/components/feature/SubPageLayout';
import Certifications from '@/pages/home/components/Certifications';

export default function AboutCertifications() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="인증현황"
      ownNavOnly
      eyebrow="Certification"
      title="인증서로 증명하는 기술력"
      desc="ISO 경영시스템, 소프트웨어 품질인증 1등급, KC 인증, 시공업 등록, 정부 지정까지 보유한 인증서를 한눈에 확인하세요."
      image="https://readdy.ai/api/search-image?query=Framed%20official%20certificates%20hanging%20in%20a%20tidy%20row%20on%20a%20light%20gray%20office%20wall%20with%20soft%20directional%20lighting%2C%20minimal%20corporate%20interior%2C%20professional%20architectural%20detail%20photography&width=1600&height=900&seq=ens-cert-hero&orientation=landscape"
      documentTitle="인증현황 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '인증서 원본이 필요하신가요?',
        desc: '용도에 맞는 인증서 사본과 시험성적서를 담당 부서에서 확인 후 제공해 드립니다.',
      }}
    >
      <Certifications />
    </SubPageLayout>
  );
}