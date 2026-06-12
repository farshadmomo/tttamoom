"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NOTES = [
  {
    quote: "Ordered the F1 frame for my brother. He stopped talking mid-sentence when he unwrapped it.",
    name: "Sara",
    frame: "Scarlet Circuit",
    rot: "-2.5deg",
  },
  {
    quote: "The trio frame sits above my desk. Every video call starts with someone asking about it.",
    name: "Amir",
    frame: "The Trio",
    rot: "1.5deg",
  },
  {
    quote: "I sent two blurry photos and an idea. They sent back my parents as minifigs. My mom cried.",
    name: "Niloofar",
    frame: "Customized",
    rot: "-1deg",
  },
  {
    quote: "Arrived in 5 days, packed like it was going to space. The little Vader breathes menace.",
    name: "Kian",
    frame: "The Dark Side",
    rot: "2deg",
  },
];

export default function Clients() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from("[data-note]", {
        scrollTrigger: { trigger: root.current, start: "top 75%" },
        y: 70,
        opacity: 0,
        rotate: () => gsap.utils.random(-8, 8),
        duration: 0.7,
        stagger: 0.12,
        ease: "back.out(1.5)",
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bg-paper px-5 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold">
          Happy <span className="text-red">clients</span>
        </h2>
        <p className="mt-3 text-center text-lg font-medium">
          30,000 followers. A highlight reel full of unwrapping videos.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {NOTES.map((n) => (
            <figure
              key={n.name}
              data-note=""
              className="flex flex-col justify-between border-[3px] border-ink bg-white p-6 pop-shadow"
              style={{ transform: `rotate(${n.rot})` }}
            >
              <blockquote className="text-[1.05rem] leading-relaxed">“{n.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t-2 border-dashed border-ink/30 pt-4">
                <span className="font-display font-bold">{n.name}</span>
                <span className="rounded-sm bg-yellow px-2 py-1 text-xs font-bold">{n.frame}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
