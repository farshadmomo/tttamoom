"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Frame from "../Frame";
import { PRODUCTS, formatPrice } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

// a gallery wall: deliberately uneven, like frames hung in a real hallway
const WALL = [
  { slug: "dark-knight", w: "w-[78%] sm:w-[64%]", top: "lg:mt-0" },
  { slug: "starry-night", w: "w-[88%] sm:w-[80%]", top: "lg:mt-24" },
  { slug: "scarlet-circuit", w: "w-[72%] sm:w-[60%]", top: "lg:mt-8" },
  { slug: "grand-line", w: "w-[84%] sm:w-[72%]", top: "lg:mt-32" },
  { slug: "the-trio", w: "w-[92%] sm:w-[86%]", top: "lg:mt-4" },
  { slug: "heisenberg", w: "w-[76%] sm:w-[66%]", top: "lg:mt-20" },
];

export default function Featured() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray("[data-wall-item]").forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 85%" },
          y: 80,
          opacity: 0,
          rotate: i % 2 ? 6 : -6,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="studs bg-yellow-deep px-5 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-tight">
          The wall of <span className="text-red">favorites</span>
        </h2>
        <p className="mt-3 max-w-lg text-lg font-medium">
          Six frames people keep re-ordering for their friends. Hover one and
          it straightens up like it knows you're looking.
        </p>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-3">
          {WALL.map(({ slug, w, top }, i) => {
            const p = PRODUCTS.find((x) => x.slug === slug);
            return (
              <div key={slug} data-wall-item="" className={`flex flex-col items-center ${top}`}>
                <Link href={`/shop/${p.slug}`} className={`block ${w} focus-visible:outline-dashed focus-visible:outline-red`}>
                  <Frame product={p} style={{ transform: `rotate(${p.rotation}deg)` }} />
                </Link>
                <div className="mt-5 text-center">
                  <Link href={`/shop/${p.slug}`} className="font-display text-lg font-bold leading-tight hover:text-red">
                    {p.name}
                  </Link>
                  <p className="mt-1 font-mono text-sm font-bold tabular-nums">{formatPrice(p.price)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link href="/shop" className="brick-btn bg-ink text-yellow">
            Browse all {PRODUCTS.length} frames
          </Link>
        </div>
      </div>
    </section>
  );
}
