import SubPageLayout from '@/components/feature/SubPageLayout';

const videos = [
  { id: 'ZIvyobbg9gI', title: '(주)이엔에스일렉트릭 홍보영상 (2015~2024)' },
  { id: '6SSfts2w-2E', title: '광명그룹 홍보영상' },
];

export default function PrVideo() {
  return (
    <SubPageLayout
      groupLabel="홍보센터"
      pageLabel="홍보영상"
      eyebrow="Video"
      title="영상으로 보는 이엔에스일렉트릭"
      desc="이엔에스일렉트릭의 홍보영상을 확인하실 수 있습니다."
      image="홍보영상"
      documentTitle="홍보영상 | 홍보센터 | 이엔에스일렉트릭"
      cta={{
        title: '영상 자료가 필요하신가요?',
        desc: '회사 소개 영상과 제품 영상 원본은 담당 부서에서 제공해 드립니다.',
      }}
    >
      <section className="bg-background-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {videos.map((v) => (
            <figure key={v.id} className="reveal bg-background-100 border border-background-200 rounded-lg overflow-hidden">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                title={v.title}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="block w-full aspect-video bg-foreground-950"
              />
              <figcaption className="px-5 py-4 text-center text-[15px] md:text-[16px] font-medium text-foreground-900 break-keep">
                {v.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </SubPageLayout>
  );
}
