interface BrandMarkProps {
  tone?: 'light' | 'dark';
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#0B192C]';
  const strokeColor = tone === 'light' ? '#D4AF37' : '#B88C21';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="5"
          stroke={strokeColor}
          strokeWidth="1.5"
          fill={tone === 'light' ? 'rgba(212,175,55,0.08)' : '#0B192C'}
        />
        <path
          d="M16 7.5L7.5 14.8H10.2V23.5H21.8V14.8H24.5L16 7.5Z"
          stroke="#D4AF37"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M13.6 23.5V17.6H18.4V23.5"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-xl sm:text-2xl font-semibold tracking-tight leading-none ${textColor}`}
      >
        Aurelia Estates
      </span>
    </span>
  );
}
