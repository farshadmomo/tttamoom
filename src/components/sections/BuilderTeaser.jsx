"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Minifig from "../Minifig";

gsap.registerPlugin(ScrollTrigger);

const TORSOS = ["#D6001C", "#1F4E9C", "#1B6E3C", "#E55CA0", "#23232B", "#E8762C"];
const LEGS = ["#1A1A1A", "#1F4E9C", "#F4F1E8", "#FFCD00", "#2E5E2E", "#702F2F"];

export default function BuilderTeaser() {
  const root = useRef(null);
  const figWrap = useRef(null);
  const [torso, setTorso] = useState(TORSOS[0]);
  const [legs, setLegs] = useState(LEGS[1]);

  useGSAP(
    () => {
      gsap.from("[data-bt-reveal]", {
        scrollTrigger: { trigger: root.current, start: "top 70%" },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    },
    { scope: root }
  );

  const pop = () => {
    gsap.fromTo(
      figWrap.current,
      { scale: 0.92, rotate: -3 },
      { scale: 1, rotate: 0, duration: 0.45, ease: "back.out(3)" }
    );
  };

  const Swatches = ({ colors, value, onPick, label }) => (
    <fieldset data-bt-reveal="">
      <legend className="mb-2 font-display font-bold">{label}</legend>
      <div className="flex gap-2">
        {colors.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => { onPick(c); pop(); }}
            aria-label={`${label} color ${c}`}
            aria-pressed={value === c}
            className={`h-11 w-11 rounded-md border-[3px] transition-transform hover:scale-110 ${
              value === c ? "border-ink scale-110 pop-shadow-sm" : "border-ink/30"
            }`}
            style={{ background: c }}
          />
        ))}
      </div>
    </fieldset>
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-red px-5 py-24 text-paper sm:px-10 lg:px-16">
      <div className="studs-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 data-bt-reveal="" className="font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-tight">
            Nobody famous?
            <br />
            <span className="text-yellow">Frame yourself.</span>
          </h2>
          <p data-bt-reveal="" className="mt-5 max-w-md text-lg leading-relaxed text-paper/85">
            Send us a photo, a band, an inside joke. We design the minifig, print
            the tiles, and build a frame nobody else on earth owns. Try the
            colors here; the real builder has the whole toybox.
          </p>
          <div data-bt-reveal="" className="mt-8 flex flex-col gap-5">
            <Swatches colors={TORSOS} value={torso} onPick={setTorso} label="Shirt" />
            <Swatches colors={LEGS} value={legs} onPick={setLegs} label="Pants" />
          </div>
          <div data-bt-reveal="" className="mt-9">
            <Link href="/custom" className="brick-btn bg-yellow text-ink">
              Open the full builder
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <div
            data-bt-reveal=""
            className="relative flex aspect-square w-full max-w-sm items-end justify-center rounded-xl border-[4px] border-ink bg-paper pb-10"
            style={{ boxShadow: "0.5rem 0.5rem 0 var(--ink)" }}
          >
            <div ref={figWrap}>
              <Minifig fig={{ torso, legs, hat: "hair", accent: "#F4F1E8" }} width={170} />
            </div>
            {/* stud floor */}
            <div
              className="absolute bottom-0 left-0 right-0 h-8 rounded-b-lg"
              style={{
                background: "var(--yellow)",
                backgroundImage: "radial-gradient(circle at 50% 0%, #00000022 0 28%, transparent 30%)",
                backgroundSize: "12% 100%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
