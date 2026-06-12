"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Minifig from "../Minifig";
import { CATEGORIES, PRODUCTS } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

// each category circle shows the minifig of its first product, like IG highlights
function categoryFig(slug) {
  return PRODUCTS.find((p) => p.category === slug)?.fig ?? PRODUCTS[0].fig;
}

export default function Categories() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.from("[data-cat]", {
        scrollTrigger: { trigger: root.current, start: "top 75%" },
        y: 60,
        opacity: 0,
        scale: 0.7,
        rotate: () => gsap.utils.random(-12, 12),
        duration: 0.6,
        stagger: 0.06,
        ease: "back.out(1.7)",
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bg-paper px-5 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-tight">
            Pick a <span className="text-red">universe</span>
          </h2>
          <Link href="/shop" className="font-bold underline decoration-red decoration-[3px] underline-offset-4 hover:text-red">
            See every frame →
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 lg:gap-x-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug} data-cat="" className="flex">
              <Link
                href={`/shop?cat=${c.slug}`}
                className="group flex w-full flex-col items-center gap-3"
              >
                {/* stud-rimmed circle, an IG highlight made of lego */}
                <span
                  className="relative flex aspect-square w-full max-w-[5.5rem] items-center justify-center overflow-hidden rounded-full border-[3px] border-ink bg-yellow transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-3"
                  style={{
                    boxShadow: "0.18rem 0.18rem 0 var(--ink)",
                    backgroundImage:
                      "radial-gradient(circle at 50% 18%, #00000014 0 12%, transparent 13%), radial-gradient(circle at 18% 50%, #00000014 0 12%, transparent 13%), radial-gradient(circle at 82% 50%, #00000014 0 12%, transparent 13%), radial-gradient(circle at 50% 82%, #00000014 0 12%, transparent 13%)",
                  }}
                >
                  <Minifig fig={categoryFig(c.slug)} width={42} className="translate-y-2" />
                </span>
                <span className="text-center text-sm font-bold leading-tight group-hover:text-red">
                  {c.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
