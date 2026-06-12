"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Minifig from "../Minifig";
import Logo from "../Logo";
import { PRODUCTS } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

const product = PRODUCTS.find((p) => p.slug === "the-chosen-one");

const STEPS = [
  { n: "01", title: "The shadowbox", text: "A deep white wooden frame. Real glass. It starts empty, like every good story." },
  { n: "02", title: "Eight tiles", text: "We print eight scenes from your character's world and tile them around the chamber." },
  { n: "03", title: "The minifig", text: "The hero clicks onto a stud plate in the middle. One press. That sound means it's permanent." },
  { n: "04", title: "تموم!", text: "Done. Sealed, signed, and on its way to your wall within 7 working days." },
];

// tile fly-in origins (matching visual position around center)
const TILE_FROM = [
  { x: -160, y: -160 }, { x: 0, y: -200 }, { x: 160, y: -160 },
  { x: -200, y: 0 }, { x: 200, y: 0 },
  { x: -160, y: 160 }, { x: 0, y: 200 }, { x: 160, y: 160 },
];

const PATTERNS = [
  "radial-gradient(circle at 30% 30%, #ffffff2e 0 18%, transparent 19%)",
  "repeating-linear-gradient(45deg, #ffffff1f 0 6px, transparent 6px 14px)",
  "radial-gradient(circle at 70% 70%, #00000026 0 22%, transparent 23%)",
  "repeating-linear-gradient(-45deg, #00000017 0 5px, transparent 5px 12px)",
];

export default function Anatomy() {
  const root = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.8,
        },
        defaults: { ease: "power2.out" },
      });

      const caption = (i) => {
        if (i > 0) tl.to(`[data-step="${i - 1}"]`, { opacity: 0.25, x: -8, duration: 0.3 }, "<");
        tl.to(`[data-step="${i}"]`, { opacity: 1, x: 0, duration: 0.3 }, "<");
      };

      gsap.set("[data-step]", { opacity: 0.25, x: -8 });
      gsap.set("[data-anat-tile]", {
        opacity: 0,
        x: (i) => TILE_FROM[i].x,
        y: (i) => TILE_FROM[i].y,
        rotate: () => gsap.utils.random(-30, 30),
      });
      gsap.set("[data-anat-fig]", { y: -340, opacity: 0, rotate: -10 });
      gsap.set("[data-anat-burst]", { scale: 0, rotate: -30 });
      gsap.set("[data-anat-frame]", { scale: 0.7, opacity: 0, rotate: -4 });

      // 01 — frame
      caption(0);
      tl.to("[data-anat-frame]", { scale: 1, opacity: 1, rotate: 0, duration: 1 });

      // 02 — tiles
      caption(1);
      tl.to("[data-anat-tile]", {
        opacity: 1, x: 0, y: 0, rotate: 0,
        duration: 0.6,
        stagger: 0.18,
        ease: "back.out(1.4)",
      });

      // 03 — minifig drops
      caption(2);
      tl.to("[data-anat-fig]", { y: 0, opacity: 1, rotate: 0, duration: 1, ease: "bounce.out" });

      // 04 — burst stamp
      caption(3);
      tl.to("[data-anat-burst]", { scale: 1, rotate: -12, duration: 0.6, ease: "back.out(2.2)" });
      tl.to({}, { duration: 0.4 }); // hold
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-dvh items-center overflow-hidden bg-ink px-5 py-16 text-paper sm:px-10 lg:px-16"
    >
      <div className="studs-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-tight">
            How a frame<br />gets <span className="text-yellow">built</span>
          </h2>
          <ol className="mt-10 space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.n} data-step={i} className="flex gap-5">
                <span className="font-display text-2xl font-extrabold text-red-bright">{s.n}</span>
                <div>
                  <h3 className={`font-display text-xl font-bold ${s.title === "تموم!" ? "font-fa text-2xl text-yellow" : ""}`} dir={s.title === "تموم!" ? "rtl" : undefined}>
                    {s.title}
                  </h3>
                  <p className="mt-1 max-w-sm leading-relaxed text-paper/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* the assembling frame */}
        <div className="relative mx-auto w-full max-w-md">
          <div data-anat-frame="" className="relative bg-white p-[7%]" style={{ boxShadow: "0 20px 50px -12px #00000088" }}>
            <div className="bg-white p-[5%]" style={{ boxShadow: "inset 0 2px 6px #00000038" }}>
              <div className="grid aspect-square grid-cols-3 grid-rows-3 gap-[3%]">
                {[0, 1, 2, 3, null, 4, 5, 6, 7].map((t, i) =>
                  t === null ? (
                    <div key="fig" className="relative flex items-end justify-center overflow-hidden bg-paper">
                      <div data-anat-fig="" className="flex w-[62%] items-end justify-center pb-[12%]">
                        <Minifig fig={product.fig} width={60} style={{ width: "100%", height: "auto" }} />
                      </div>
                      <div
                        className="absolute bottom-0 left-0 right-0 h-[10%]"
                        style={{
                          background: "var(--yellow)",
                          backgroundImage: "radial-gradient(circle at 50% 0%, #00000022 0 28%, transparent 30%)",
                          backgroundSize: "20% 100%",
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      key={i}
                      data-anat-tile=""
                      style={{ background: `${PATTERNS[i % PATTERNS.length]}, ${product.tiles[t]}` }}
                    />
                  )
                )}
              </div>
            </div>
          </div>
          <div data-anat-burst="" className="absolute -right-8 -top-8">
            <Logo size={110} />
          </div>
        </div>
      </div>
    </section>
  );
}
