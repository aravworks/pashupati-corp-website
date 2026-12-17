import Link from "next/link";

interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  const strokeColor = inverted ? "#F7F3EA" : "#392C25";
  const accentColor = inverted ? "#E9DDC8" : "#A6533B";
  const textColor = inverted ? "text-ivory" : "text-brown";
  const subColor = inverted ? "text-sand/75" : "text-ink-muted";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-none"
      aria-label="Pashupati Corp — Home"
    >
      {/* Original restrained architectural seal / jharokha-inspired monogram frame */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="2"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M10 27V15.5C10 11.3579 13.5817 8 18 8C22.4183 8 26 11.3579 26 15.5V27"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M14.5 27V16.5C14.5 14.567 16.067 13 18 13C19.933 13 21.5 14.567 21.5 16.5V27"
          stroke={accentColor}
          strokeWidth="1.25"
        />
        <line x1="8" y1="27" x2="28" y2="27" stroke={strokeColor} strokeWidth="1.25" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial text-lg font-semibold tracking-[0.14em] uppercase sm:text-xl ${textColor}`}
        >
          Pashupati Corp
        </span>
        <span className={`mt-1 text-[10px] font-medium tracking-[0.18em] uppercase ${subColor}`}>
          India · International Trade
        </span>
      </span>
    </Link>
  );
}
