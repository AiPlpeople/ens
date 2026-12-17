type BrandMarkProps = {
  className?: string;
  tone?: 'accent' | 'light';
};

const spikes = [
  { deg: -8, height: 50, width: 15, tone: 'bg-primary-700' },
  { deg: 37, height: 36, width: 11, tone: 'bg-accent-500' },
  { deg: 82, height: 50, width: 15, tone: 'bg-primary-600' },
  { deg: 127, height: 36, width: 11, tone: 'bg-accent-500' },
  { deg: 172, height: 50, width: 15, tone: 'bg-primary-700' },
  { deg: 217, height: 34, width: 10, tone: 'bg-primary-600' },
  { deg: 262, height: 50, width: 15, tone: 'bg-primary-600' },
  { deg: 307, height: 34, width: 10, tone: 'bg-accent-500' },
];

export default function BrandMark({ className = 'w-8 h-8', tone = 'accent' }: BrandMarkProps) {
  const toneMap =
    tone === 'light'
      ? [
          'bg-background-50',
          'bg-background-50/70',
          'bg-background-50',
          'bg-background-50/70',
          'bg-background-50',
          'bg-background-50/70',
          'bg-background-50',
          'bg-background-50/70',
        ]
      : spikes.map((s) => s.tone);

  return (
    <span className={`relative inline-block shrink-0 ${className}`} aria-hidden="true">
      <span className="absolute inset-0 rotate-[-6deg]">
        {spikes.map((s, i) => (
          <span
            key={s.deg}
            className={`absolute left-1/2 bottom-1/2 ${toneMap[i]}`}
            style={{
              width: `${s.width}%`,
              height: `${s.height}%`,
              clipPath: 'polygon(50% 0%, 94% 100%, 6% 100%)',
              transform: `translateX(-50%) rotate(${s.deg}deg)`,
              transformOrigin: '50% 100%',
            }}
          />
        ))}
        <span
          className={`absolute left-1/2 top-1/2 w-[26%] h-[26%] rounded-full -translate-x-1/2 -translate-y-1/2 ${
            tone === 'light' ? 'bg-background-50' : 'bg-accent-600'
          }`}
        />
      </span>
    </span>
  );
}