interface BrandLogoProps {
  inverted?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ inverted = false, onClick }: BrandLogoProps) {
  const stroke = inverted ? '#FFFFFF' : '#0F172A';
  const accent = inverted ? '#93C5FD' : '#1E3A8A';
  const textClass = inverted ? 'text-white' : 'text-[#0F172A]';

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
      aria-label="JOHN JASPER — Go to homepage"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="20" height="20" rx="2" stroke={stroke} strokeWidth="1.75" />
        <path d="M9.5 6.5V14.5C9.5 16.1569 8.15685 17.5 6.5 17.5" stroke={stroke} strokeWidth="1.75" strokeLinecap="square" />
        <path d="M16.5 6.5V14.5C16.5 16.1569 15.1569 17.5 13.5 17.5" stroke={accent} strokeWidth="1.75" strokeLinecap="square" />
      </svg>
      <span
        className={`font-display text-[15px] font-bold tracking-[0.14em] leading-none whitespace-nowrap shrink-0 ${textClass}`}
      >
        JOHN JASPER
      </span>
    </button>
  );
}
