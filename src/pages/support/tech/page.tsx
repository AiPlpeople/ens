import SubPageLayout from '@/components/feature/SubPageLayout';
import Contact from '@/pages/home/components/Contact';
import { localPhoto } from '@/utils/photos';

export default function SupportTech() {
  return (
    <SubPageLayout
      groupLabel="고객지원"
      pageLabel="기술 문의"
      eyebrow="Technical Inquiry"
      title="기술 문의"
      desc="사양 검토와 계통 구성, 시험·인증, 설치 조건 등 기술 관련 궁금한 점을 남겨주시면 안산 본사·연구소 기술 담당자가 답변드립니다."
      image={localPhoto('korean-engineer-panel.webp')}
      documentTitle="기술 문의 | 고객지원 | 이엔에스일렉트릭"
      cta={{
        title: '현장에서 바로 확인이 필요하신가요?',
        desc: '본사 / 공장 031-481-8611, 연구소 031-481-9468로 연락 주시면 기술 담당자가 안내해 드립니다.',
      }}
    >
      <Contact variant="tech" />
    </SubPageLayout>
  );
}
