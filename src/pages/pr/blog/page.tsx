import { Link } from 'react-router-dom';
import SubPageLayout from '@/components/feature/SubPageLayout';

export default function PrBlog() {
  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="블로그"
      eyebrow="Blog"
      title="현장과 기술 이야기"
      desc="납품 현장 이야기와 전력설비 기술 소식을 쉽게 풀어 전합니다."
      image="블로그"
      documentTitle="블로그 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '다루었으면 하는 주제가 있으신가요?',
        desc: '궁금한 기술이나 제품 이야기를 알려주시면 블로그 주제로 다루겠습니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <span className="reveal mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-accent-50 border border-accent-100 text-accent-600 text-2xl">
            <i className="ri-article-line" />
          </span>
          <h2 className="reveal mt-5 font-heading text-xl md:text-2xl font-bold text-foreground-950">첫 글을 준비하고 있습니다</h2>
          <p className="reveal mt-3 text-[13px] md:text-sm text-foreground-600 leading-relaxed break-keep">현장 이야기와 기술 소식을 담은 글을 준비 중입니다. 그동안 보도자료에서 최근 소식을 확인해 주세요.</p>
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
