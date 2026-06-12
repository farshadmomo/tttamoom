const ITEMS = [
  "framed minifig art",
  "تموم!",
  "ships in 7 working days",
  "تموم!",
  "every frame built by hand",
  "تموم!",
  "no two frames alike",
  "تموم!",
];

export default function Marquee({ reverse = false, className = "" }) {
  return (
    <div
      className={`overflow-hidden border-y-[3px] border-ink bg-red py-3 ${className}`}
      aria-hidden="true"
    >
      <div
        className="marquee-track gap-10 pr-10"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-10">
            {ITEMS.map((t, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                <span
                  className={
                    t === "تموم!"
                      ? "font-fa text-2xl text-yellow"
                      : "font-display text-xl font-bold uppercase tracking-wide text-paper"
                  }
                  dir={t === "تموم!" ? "rtl" : undefined}
                >
                  {t}
                </span>
                {/* 1x1 stud separator */}
                <span className="inline-block h-3 w-3 rounded-full bg-yellow/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
