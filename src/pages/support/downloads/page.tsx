import SubPageLayout from '@/components/feature/SubPageLayout';
import Downloads from '@/pages/home/components/Downloads';

export default function SupportDownloads() {
  return (
    <SubPageLayout
      groupLabel="고객지원"
      pageLabel="자료실 · 다운로드"
      eyebrow="Download Center"
      title="자료실 · 다운로드 센터"
      desc="회사소개서, 제품 카탈로그, 인증·시험성적서, CAD 도면까지 한곳에 모았습니다. 자료마다 공개 범위를 표시해 두었습니다."
      image="https://readdy.ai/api/search-image?query=Neatly%20arranged%20product%20catalogues%20and%20technical%20binders%20on%20a%20light%20gray%20surface%20with%20a%20laptop%20showing%20document%20thumbnails%2C%20soft%20daylight%2C%20minimal%20editorial%20still%20life%20photography&width=1600&height=900&seq=ens-support-downloads-hero&orientation=landscape"
      documentTitle="자료실 · 다운로드 | 고객지원 | 이엔에스일렉트릭"
      cta={{
        title: '원하는 자료를 찾지 못하셨나요?',
        desc: '필요한 자료명을 알려주시면 담당 부서에서 확인 후 이메일로 보내드립니다.',
      }}
    >
      <Downloads />
    </SubPageLayout>
  );
}