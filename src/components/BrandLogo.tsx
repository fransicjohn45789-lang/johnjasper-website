interface BrandLogoProps {
  inverted?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ inverted = false, onClick }: BrandLogoProps) {
  const textClass = inverted ? 'text-[#FAFAF7]' : 'text-[#154B35]';

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#154B35] rounded-sm"
      aria-label="JOHN JASPER — Go to homepage"
    >
      <span
        className={`font-display text-[17px] font-extrabold tracking-[0.12em] leading-none whitespace-nowrap shrink-0 ${textClass}`}
      >
        JOHN JASPER
      </span>
    </button>
  );
}
