type SectionDividerProps = {
  fill?: string;
};

export function SectionDivider({
  fill = "var(--background)",
}: SectionDividerProps) {
  const wavePath =
    "M0,40 C240,40 240,0 480,0 C720,0 720,40 960,40 C1200,40 1200,0 1440,0";

  return (
    <div className="absolute bottom-0 left-0 w-full pointer-events-none z-20 translate-y-px">
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block h-[clamp(40px,6vw,80px)] w-full"
      >
        <path d={`${wavePath} V80 H0 Z`} fill={fill} />

        <path
          d={wavePath}
          fill="none"
          stroke="#ffffff"
          strokeWidth={4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
