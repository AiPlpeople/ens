import SubPageLayout from '@/components/feature/SubPageLayout';
import History from '@/pages/home/components/History';

export default function AboutHistory() {
  return (
    <SubPageLayout
      groupLabel="회사소개"
      pageLabel="연혁"
      eyebrow="History"
      title="1998년부터 이어온 기록"
      desc="법인 설립부터 친환경 제품 개발, 인증 취득, 해외 수출까지 단계별로 쌓아온 기록을 연도별로 정리했습니다."
      image="https://readdy.ai/api/search-image?query=Long%20perspective%20view%20inside%20a%20modern%20electrical%20manufacturing%20hall%20with%20rows%20of%20steel%20panel%20frames%20and%20overhead%20crane%2C%20cool%20navy%20and%20steel%20tones%2C%20professional%20industrial%20photography&width=1600&height=900&seq=ens-history-hero&orientation=landscape"
      documentTitle="연혁 | 회사소개 | 이엔에스일렉트릭"
      cta={{
        title: '연혁 · 인증 증빙이 필요하신가요?',
        desc: '연혁에 표기된 인증서와 시험성적서 사본은 담당 부서 확인 후 제공해 드립니다.',
      }}
    >
      <History />
    </SubPageLayout>
  );
}