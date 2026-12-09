interface SectionWaveProps {
  fill: string;
  position?: "top" | "bottom";
  className?: string;
}

/** A single, subtle organic curve used to connect adjacent section backgrounds. */
export function SectionWave({
  fill,
  position = "bottom",
  className = "",
}: SectionWaveProps) {
  const isTop = position === "top";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={`section-wave pointer-events-none absolute left-0 z-20 block w-full ${isTop ? "top-0 rotate-180" : "bottom-0"} ${className}`}
    >
      <path
        d="M0 30 C150 38 300 17 470 23 C650 29 760 43 930 34 C1110 24 1260 16 1440 29 L1440 56 L0 56 Z"
        fill={fill}
      />
    </svg>
  );
}
