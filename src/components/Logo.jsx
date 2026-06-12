// The tttamoom burst: yellow circle, jagged pop edge, red Persian "تموم!"
export default function Logo({ size = 64, className = "" }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        {/* jagged starburst edge */}
        <path
          d="M50 2 L57 12 L69 6 L72 18 L85 16 L83 29 L96 31 L89 42 L99 50 L89 58 L96 69 L83 71 L85 84 L72 82 L69 94 L57 88 L50 98 L43 88 L31 94 L28 82 L15 84 L17 71 L4 69 L11 58 L1 50 L11 42 L4 31 L17 29 L15 16 L28 18 L31 6 L43 12 Z"
          fill="var(--ink)"
        />
        <path
          d="M50 7 L56 16 L67 11 L69.5 22 L81 20.5 L79 32 L91 34 L84.5 43.5 L93.5 50 L84.5 56.5 L91 66 L79 68 L81 79.5 L69.5 78 L67 89 L56 84 L50 93 L44 84 L33 89 L30.5 78 L19 79.5 L21 68 L9 66 L15.5 56.5 L6.5 50 L15.5 43.5 L9 34 L21 32 L19 20.5 L30.5 22 L33 11 L44 16 Z"
          fill="var(--yellow)"
        />
      </svg>
      <span
        className="absolute font-fa text-red leading-none"
        style={{ fontSize: size * 0.34, transform: "rotate(-8deg)", paddingTop: size * 0.06 }}
        aria-hidden="true"
      >
        تموم!
      </span>
      <span className="sr-only">tttamoom</span>
    </span>
  );
}
