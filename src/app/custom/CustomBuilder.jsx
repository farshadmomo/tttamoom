"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Frame from "@/components/Frame";
import { SIZES, LINKS } from "@/lib/products";

const HATS = [
  { id: "hair", label: "Hair" },
  { id: "cap", label: "Cap" },
  { id: "straw", label: "Straw hat" },
  { id: "cowboy", label: "Cowboy" },
  { id: "fedora", label: "Fedora" },
  { id: "hood", label: "Hood" },
];

const COLORS = ["#D6001C", "#E8762C", "#FFCD00", "#1B6E3C", "#1F4E9C", "#E55CA0", "#702F2F", "#23232B", "#F4F1E8"];

const PALETTES = [
  { id: "pop", label: "Pop", tiles: ["#D6001C", "#FFCD00", "#1F4E9C", "#4CAF50", "#E55CA0", "#FFCD00", "#D6001C", "#1F4E9C"] },
  { id: "noir", label: "Noir", tiles: ["#23232B", "#D6001C", "#3A3A46", "#15151B", "#D6001C", "#23232B", "#3A3A46", "#15151B"] },
  { id: "ocean", label: "Ocean", tiles: ["#1F4E9C", "#86B3A2", "#2E4A7A", "#5B79B0", "#F4F1E8", "#1F4E9C", "#86B3A2", "#2E4A7A"] },
  { id: "sunset", label: "Sunset", tiles: ["#E8762C", "#D6001C", "#FFCD00", "#702F2F", "#E8762C", "#FFCD00", "#D6001C", "#702F2F"] },
  { id: "forest", label: "Forest", tiles: ["#1B6E3C", "#2F4034", "#86B3A2", "#5C4A2A", "#1B6E3C", "#2F4034", "#86B3A2", "#5C4A2A"] },
];

function Picker({ label, children }) {
  return (
    <fieldset className="border-[3px] border-ink bg-paper p-5 pop-shadow-sm">
      <legend className="bg-red px-3 py-1 font-display font-bold text-paper">{label}</legend>
      {children}
    </fieldset>
  );
}

export default function CustomBuilder() {
  const root = useRef(null);
  const preview = useRef(null);

  const [hat, setHat] = useState("hair");
  const [torso, setTorso] = useState("#D6001C");
  const [legs, setLegs] = useState("#1F4E9C");
  const [palette, setPalette] = useState(PALETTES[0]);
  const [figCount, setFigCount] = useState(1);
  const [size, setSize] = useState("s");
  const [note, setNote] = useState("");

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-cb-title]", { y: 50, opacity: 0, duration: 0.7 })
        .from("[data-cb-panel]", { y: 40, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.3")
        .from(preview.current, { x: 60, opacity: 0, rotate: 4, duration: 0.8 }, 0.2);
    },
    { scope: root }
  );

  const snap = () => {
    // the click of a brick: tiny squash and settle
    gsap.fromTo(
      preview.current,
      { scale: 0.96, rotate: -1.5 },
      { scale: 1, rotate: 0, duration: 0.4, ease: "back.out(2.5)" }
    );
  };

  const product = useMemo(
    () => ({
      name: "Your custom frame",
      tiles: palette.tiles,
      fig: { torso, legs, hat, accent: "#F4F1E8" },
      figCount,
    }),
    [torso, legs, hat, palette, figCount]
  );

  const orderText = encodeURIComponent(
    [
      "Hi tttamoom! Custom frame request:",
      `• Minifigs: ${figCount}`,
      `• Hat: ${HATS.find((h) => h.id === hat)?.label}`,
      `• Shirt: ${torso}  • Pants: ${legs}`,
      `• Tile palette: ${palette.label}`,
      `• Size: ${SIZES.find((s) => s.id === size)?.label} cm`,
      note && `• Idea: ${note}`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  const Swatch = ({ value, current, onPick, name }) => (
    <button
      type="button"
      onClick={() => { onPick(value); snap(); }}
      aria-label={`${name} ${value}`}
      aria-pressed={current === value}
      className={`h-10 w-10 rounded-md border-[3px] transition-transform hover:scale-110 ${
        current === value ? "scale-110 border-ink pop-shadow-sm" : "border-ink/25"
      }`}
      style={{ background: value }}
    />
  );

  return (
    <div ref={root} className="mx-auto max-w-7xl">
      <div data-cb-title="">
        <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-none">
          The <span className="text-red">builder</span>
        </h1>
        <p className="mt-3 max-w-lg text-lg font-medium">
          Click parts together, watch the frame react. When it feels right, the
          whole recipe goes to our Telegram with one tap. تموم!
        </p>
      </div>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        {/* controls */}
        <div className="order-2 flex flex-col gap-8 lg:order-1">
          <div data-cb-panel="">
            <Picker label="Who's in the frame?">
              <div className="flex gap-3">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => { setFigCount(n); if (n > 1) setSize("l"); snap(); }}
                    aria-pressed={figCount === n}
                    className={`flex-1 rounded-md border-[3px] border-ink py-3 font-display text-lg font-bold transition-all ${
                      figCount === n ? "bg-ink text-yellow pop-shadow-sm" : "bg-white hover:bg-yellow-deep"
                    }`}
                  >
                    {n} {n === 1 ? "minifig" : "minifigs"}
                  </button>
                ))}
              </div>
            </Picker>
          </div>

          <div data-cb-panel="">
            <Picker label="Headgear">
              <div className="flex flex-wrap gap-2">
                {HATS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => { setHat(h.id); snap(); }}
                    aria-pressed={hat === h.id}
                    className={`rounded-md border-[3px] border-ink px-4 py-2 font-bold transition-all ${
                      hat === h.id ? "bg-red text-paper pop-shadow-sm" : "bg-white hover:bg-yellow-deep"
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </Picker>
          </div>

          <div data-cb-panel="" className="grid gap-8 sm:grid-cols-2">
            <Picker label="Shirt">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <Swatch key={c} value={c} current={torso} onPick={setTorso} name="shirt" />
                ))}
              </div>
            </Picker>
            <Picker label="Pants">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <Swatch key={c} value={c} current={legs} onPick={setLegs} name="pants" />
                ))}
              </div>
            </Picker>
          </div>

          <div data-cb-panel="">
            <Picker label="Tile palette">
              <div className="flex flex-wrap gap-3">
                {PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => { setPalette(p); snap(); }}
                    aria-pressed={palette.id === p.id}
                    className={`flex items-center gap-2 rounded-md border-[3px] border-ink px-3 py-2 font-bold transition-all ${
                      palette.id === p.id ? "bg-ink text-yellow pop-shadow-sm" : "bg-white hover:bg-yellow-deep"
                    }`}
                  >
                    <span className="flex overflow-hidden rounded-sm">
                      {p.tiles.slice(0, 4).map((t, i) => (
                        <span key={i} className="h-4 w-4" style={{ background: t }} />
                      ))}
                    </span>
                    {p.label}
                  </button>
                ))}
              </div>
            </Picker>
          </div>

          <div data-cb-panel="">
            <Picker label="Size (cm)">
              <div className="flex flex-wrap gap-3">
                {SIZES.map((s) => {
                  const disabled = figCount > 1 && s.id !== "l";
                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => { setSize(s.id); snap(); }}
                      aria-pressed={size === s.id}
                      className={`rounded-md border-[3px] border-ink px-4 py-2 font-bold transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                        size === s.id ? "bg-red text-paper pop-shadow-sm" : "bg-white hover:bg-yellow-deep"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </Picker>
          </div>

          <div data-cb-panel="">
            <Picker label="The idea (optional)">
              <label htmlFor="cb-note" className="mb-2 block text-sm font-medium opacity-75">
                Who is this? A band, your dad, your cat as a wizard. Tell us.
              </label>
              <textarea
                id="cb-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                maxLength={300}
                placeholder="e.g. my best friend who never stops talking about Interstellar"
                className="w-full resize-none rounded-md border-[3px] border-ink bg-white p-3 font-medium outline-none focus:border-red"
              />
            </Picker>
          </div>

          <a
            data-cb-panel=""
            href={`${LINKS.telegram}?text=${orderText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="brick-btn self-start bg-red text-lg text-paper"
          >
            Send this build to Telegram ↗
          </a>
        </div>

        {/* live preview */}
        <div className="order-1 lg:sticky lg:top-28 lg:order-2">
          <div ref={preview} className="mx-auto w-full max-w-md">
            <Frame product={product} />
          </div>
          <p className="mt-5 text-center font-display text-lg font-bold">
            Live preview. Every click is a brick snap.
          </p>
        </div>
      </div>
    </div>
  );
}
