import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';

export default function PrVideo() {
  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="홍보영상"
      eyebrow="Video"
      title="영상으로 보는 이엔에스일렉트릭"
      desc="회사 소개와 제품, 생산·시험 과정을 영상으로 소개합니다."
      image="홍보영상"
      documentTitle="홍보영상 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '영상 자료가 필요하신가요?',
        desc: '회사 소개 영상과 제품 영상 원본은 담당 부서에서 제공해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <span className="reveal mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-accent-50 border border-accent-100 text-accent-600 text-2xl">
            <i className="ri-video-line" />
          </span>
          <h2 className="reveal mt-5 font-heading text-xl md:text-2xl font-bold text-foreground-950">영상을 준비하고 있습니다</h2>
          <p className="reveal mt-3 text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep">회사 소개 영상과 제품·생산 공정 영상을 준비 중입니다. 그동안 보도자료에서 최근 소식을 확인해 주세요.</p>
          <Link
            to="/pr/press"
            className="reveal mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-foreground-900 hover:bg-foreground-800 text-background-50 text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            보도자료 보기
            <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
          </Link>
        </div>
      </section>
    </SubPageLayout>
  );
}
