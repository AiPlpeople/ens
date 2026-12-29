/** 설명 글을 PC에서 문장마다 한 줄씩 보여 줍니다. 한 문장이면 한 줄이고, 칸보다 길 때만 비슷한 길이로 나눕니다. */
export default function Lines({ text }: { text: string }) {
  return (
    <>
      {text.replace(/([다요]\.)\s+/g, '$1\n').split('\n').map((line, i) => (
        <span key={line} className="lg:block lg:[text-wrap:balance]">
          {i > 0 && ' '}
          {line}
        </span>
      ))}
    </>
  );
}
