// Parametric lego minifig, drawn flat-pack style.
// fig: { torso, legs, accent, hat, maskColor, glasses }
// hat: cap | hair | mask | cowl | hood | helmet | straw | cowboy | fedora | hat

const LEGO_YELLOW = "#F7C600";
const LEGO_YELLOW_DARK = "#D9A800";

function Headgear({ hat, accent, maskColor }) {
  switch (hat) {
    case "cap":
      return (
        <g>
          <path d="M31 18 Q31 6 50 6 Q69 6 69 18 L69 21 L31 21 Z" fill={accent} />
          <rect x="22" y="18" width="34" height="5" rx="2.5" fill={accent} />
        </g>
      );
    case "hair":
      return (
        <path
          d="M31 24 Q29 8 50 7 Q71 8 69 24 L69 17 Q60 12 50 13 Q40 12 31 17 Z"
          fill="#3B2A1A"
        />
      );
    case "straw":
      return (
        <g>
          <ellipse cx="50" cy="17" rx="28" ry="5" fill="#E8C868" />
          <path d="M36 17 Q36 6 50 6 Q64 6 64 17 Z" fill="#E8C868" />
          <rect x="36" y="12" width="28" height="3" fill="#C04040" />
        </g>
      );
    case "cowboy":
      return (
        <g>
          <ellipse cx="50" cy="18" rx="27" ry="5" fill="#8A4B2B" />
          <path d="M38 18 Q38 5 50 5 Q62 5 62 18 Z" fill="#8A4B2B" />
        </g>
      );
    case "fedora":
    case "hat":
      return (
        <g>
          <ellipse cx="50" cy="18" rx="24" ry="4.5" fill="#23232B" />
          <path d="M37 18 Q37 6 50 6 Q63 6 63 18 Z" fill="#23232B" />
          <rect x="37" y="13" width="26" height="3" fill="#4A4A55" />
        </g>
      );
    case "hood":
      return (
        <path
          d="M28 40 Q24 6 50 5 Q76 6 72 40 L66 40 Q70 14 50 13 Q30 14 34 40 Z"
          fill={maskColor || "#5C4A2A"}
        />
      );
    case "cowl":
      return (
        <g>
          <path d="M33 26 Q31 8 50 8 Q69 8 67 26 L67 14 L33 14 Z" fill={maskColor} />
          <path d="M36 12 L40 3 L43 12 Z" fill={maskColor} />
          <path d="M64 12 L60 3 L57 12 Z" fill={maskColor} />
        </g>
      );
    case "helmet":
      return (
        <g>
          <path d="M30 26 Q28 6 50 6 Q72 6 70 26 L70 30 L62 26 L38 26 L30 30 Z" fill={maskColor} />
        </g>
      );
    default:
      return null;
  }
}

function Face({ hat, maskColor, glasses, accent }) {
  const masked = hat === "mask";
  if (masked) {
    return (
      <g>
        {/* big expressive mask eyes */}
        <path d="M36 24 Q42 19 47 26 Q43 32 37 29 Z" fill="#FFFFFF" stroke="#23232B" strokeWidth="1.4" />
        <path d="M64 24 Q58 19 53 26 Q57 32 63 29 Z" fill="#FFFFFF" stroke="#23232B" strokeWidth="1.4" />
      </g>
    );
  }
  return (
    <g>
      <circle cx="42" cy="25" r="2.4" fill="#23232B" />
      <circle cx="58" cy="25" r="2.4" fill="#23232B" />
      <path d="M42 32 Q50 38 58 32" fill="none" stroke="#23232B" strokeWidth="2.4" strokeLinecap="round" />
      {glasses && (
        <g fill="none" stroke="#23232B" strokeWidth="1.8">
          <circle cx="42" cy="25" r="6.5" />
          <circle cx="58" cy="25" r="6.5" />
          <line x1="48.5" y1="25" x2="51.5" y2="25" />
        </g>
      )}
      {hat === "cowl" && (
        <path d="M33 21 L43 21 L43 18 Q38 16 33 18 Z M67 21 L57 21 L57 18 Q62 16 67 18 Z" fill={maskColor} />
      )}
    </g>
  );
}

export default function Minifig({ fig, width = 100, className = "", style }) {
  const { torso, legs, accent = "#FFFFFF", hat, maskColor, glasses } = fig;
  const headFill = hat === "mask" || hat === "helmet" ? maskColor : LEGO_YELLOW;

  return (
    <svg
      viewBox="0 0 100 140"
      width={width}
      height={width * 1.4}
      className={className}
      style={style}
      role="img"
      aria-label="lego minifigure"
    >
      {/* head stud */}
      {hat !== "cowboy" && hat !== "straw" && hat !== "fedora" && hat !== "hat" && (
        <rect x="43" y="1" width="14" height="7" rx="2" fill={hat ? "transparent" : LEGO_YELLOW} />
      )}
      {/* head */}
      <rect x="33" y="8" width="34" height="31" rx="9" fill={headFill} />
      <Face hat={hat} maskColor={maskColor} glasses={glasses} accent={accent} />
      <Headgear hat={hat} accent={accent} maskColor={maskColor} />
      {/* neck */}
      <rect x="44" y="39" width="12" height="4" fill={headFill === LEGO_YELLOW ? LEGO_YELLOW_DARK : maskColor} />
      {/* torso (trapezoid, wider at hips) */}
      <path d="M32 43 L68 43 L73 80 L27 80 Z" fill={torso} />
      {/* torso accent stripe / emblem */}
      <circle cx="50" cy="58" r="6" fill={accent} opacity="0.9" />
      {/* arms */}
      <path d="M32 44 Q22 48 24 64 L31 66 Q29 53 36 47 Z" fill={torso} />
      <path d="M68 44 Q78 48 76 64 L69 66 Q71 53 64 47 Z" fill={torso} />
      {/* hands */}
      <circle cx="27" cy="69" r="5" fill={LEGO_YELLOW} />
      <circle cx="73" cy="69" r="5" fill={LEGO_YELLOW} />
      {/* hip block */}
      <rect x="29" y="80" width="42" height="9" rx="2" fill={legs} />
      {/* legs */}
      <rect x="30" y="89" width="18" height="36" rx="2" fill={legs} />
      <rect x="52" y="89" width="18" height="36" rx="2" fill={legs} />
      {/* feet shading */}
      <rect x="30" y="118" width="18" height="7" rx="2" fill="#00000022" />
      <rect x="52" y="118" width="18" height="7" rx="2" fill="#00000022" />
    </svg>
  );
}
