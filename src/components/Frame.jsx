import Minifig from "./Minifig";

// The product: white shadowbox, 8 collage tiles around a minifig chamber.
// Pure CSS + SVG. No photography needed.

const PATTERNS = [
  "radial-gradient(circle at 30% 30%, #ffffff2e 0 18%, transparent 19%)",
  "repeating-linear-gradient(45deg, #ffffff1f 0 6px, transparent 6px 14px)",
  "radial-gradient(circle at 70% 70%, #00000026 0 22%, transparent 23%)",
  "repeating-linear-gradient(-45deg, #00000017 0 5px, transparent 5px 12px)",
];

export default function Frame({ product, className = "", style, priority = false }) {
  const { tiles, fig, figCount = 1, name } = product;
  // tile order around the center: top row 0-2, mid sides 3,4, bottom 5-7
  const order = [0, 1, 2, 3, null, 4, 5, 6, 7];

  return (
    <div
      className={`frame-card relative bg-white p-[7%] ${className}`}
      style={{
        boxShadow:
          "0 1px 2px oklch(0.24 0.02 75 / 0.18), 0 12px 28px -8px oklch(0.24 0.02 75 / 0.35), inset 0 0 0 1px oklch(0.24 0.02 75 / 0.08)",
        ...style,
      }}
      role="img"
      aria-label={`${name} — framed minifig collage`}
    >
      {/* mat with inner bevel */}
      <div
        className="bg-white p-[5%]"
        style={{ boxShadow: "inset 0 2px 6px oklch(0.24 0.02 75 / 0.22)" }}
      >
        <div className="grid aspect-square grid-cols-3 grid-rows-3 gap-[3%] bg-white">
          {order.map((t, i) =>
            t === null ? (
              <div
                key="fig"
                className="relative flex items-end justify-center overflow-hidden bg-paper"
              >
                <div className="flex items-end justify-center gap-[2%] pb-[12%]" style={{ width: "94%" }}>
                  {Array.from({ length: figCount }).map((_, f) => (
                    <Minifig
                      key={f}
                      fig={fig}
                      width={figCount > 1 ? 26 : 52}
                      className="h-auto"
                      style={{
                        width: figCount > 1 ? "31%" : "62%",
                        transform: f === 1 ? "translateY(-6%)" : undefined,
                      }}
                    />
                  ))}
                </div>
                {/* stud plate floor */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[10%]"
                  style={{
                    background: "var(--yellow)",
                    backgroundImage:
                      "radial-gradient(circle at 50% 0%, #00000022 0 28%, transparent 30%)",
                    backgroundSize: "20% 100%",
                  }}
                />
              </div>
            ) : (
              <div
                key={i}
                style={{
                  background: `${PATTERNS[i % PATTERNS.length]}, ${tiles[t]}`,
                }}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}
