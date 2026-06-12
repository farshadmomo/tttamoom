// A 2xN lego brick, side view with studs. Used as floating decoration.
export default function Brick({
  color = "var(--red)",
  studs = 4,
  width = 96,
  className = "",
  style,
}) {
  const studW = 100 / studs;
  return (
    <svg
      viewBox="0 0 100 56"
      width={width}
      height={(width * 56) / 100}
      className={className}
      style={style}
      aria-hidden="true"
    >
      {Array.from({ length: studs }).map((_, i) => (
        <rect
          key={i}
          x={i * studW + studW * 0.22}
          y="0"
          width={studW * 0.56}
          height="12"
          rx="2"
          fill={color}
        />
      ))}
      <rect x="0" y="10" width="100" height="46" rx="4" fill={color} />
      {/* face shading */}
      <rect x="0" y="10" width="100" height="10" rx="4" fill="#ffffff" opacity="0.18" />
      <rect x="0" y="48" width="100" height="8" rx="4" fill="#000000" opacity="0.15" />
    </svg>
  );
}
