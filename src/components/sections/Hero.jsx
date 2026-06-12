"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Frame from "../Frame";
import Brick from "../Brick";
import { PRODUCTS } from "@/lib/products";

const heroProduct = PRODUCTS.find((p) => p.slug === "web-head");

export default function Hero() {
  const root = useRef(null);
  const frameWrap = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      // entrance: headline words snap in like bricks clicking into place
      const tl = gsap.timeline({ defaults: { ease: "back.out(1.6)" } });
      tl.from("[data-hero-word]", {
        y: 90,
        rotate: () => gsap.utils.random(-9, 9),
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
      })
        .from(
          "[data-hero-sub]",
          { y: 30, opacity: 0, duration: 0.5, ease: "power3.out" },
          "-=0.25"
        )
        .from(
          "[data-hero-cta]",
          { scale: 0.6, opacity: 0, duration: 0.45, stagger: 0.08, ease: "back.out(2)" },
          "-=0.2"
        )
        .from(
          frameWrap.current,
          { y: 120, rotate: 8, opacity: 0, duration: 0.9, ease: "power4.out" },
          0.3
        )
        .from(
          "[data-hero-brick]",
          { scale: 0, opacity: 0, duration: 0.5, stagger: 0.07, ease: "back.out(2.5)" },
          "-=0.6"
        );

      // mouse tilt on the hero frame
      const xTo = gsap.quickTo(frameWrap.current, "rotationY", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(frameWrap.current, "rotationX", { duration: 0.6, ease: "power3" });
      const onMove = (e) => {
        const r = root.current.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width - 0.5) * 14);
        yTo(-((e.clientY - r.top) / r.height - 0.5) * 10);
      };
      root.current.addEventListener("pointermove", onMove);
      return () => root.current?.removeEventListener("pointermove", onMove);
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="studs relative flex min-h-dvh flex-col justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-10 lg:px-16"
    >
      {/* floating bricks, parallax via ScrollSmoother data-speed */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div data-speed="0.85" className="absolute left-[4%] top-[16%] hidden md:block" data-hero-brick="">
          <Brick color="#D6001C" studs={4} width={88} className="bob" style={{ "--rot": "-12deg" }} />
        </div>
        <div data-speed="1.15" className="absolute right-[6%] top-[12%]" data-hero-brick="">
          <Brick color="#1F4E9C" studs={2} width={56} className="bob" style={{ "--rot": "9deg", animationDelay: "-2s" }} />
        </div>
        <div data-speed="1.3" className="absolute bottom-[12%] left-[12%] hidden md:block" data-hero-brick="">
          <Brick color="#2E8B57" studs={3} width={70} className="bob" style={{ "--rot": "6deg", animationDelay: "-1s" }} />
        </div>
        <div data-speed="0.9" className="absolute bottom-[24%] right-[18%] hidden lg:block" data-hero-brick="">
          <Brick color="var(--ink)" studs={2} width={48} className="bob" style={{ "--rot": "-7deg", animationDelay: "-3.5s" }} />
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p data-hero-sub="" className="mb-4 inline-block rotate-[-2deg] rounded-md border-[3px] border-ink bg-paper px-3 py-1 font-bold pop-shadow-sm">
            framed minifig art • قاب مینی‌فیگور
          </p>
          <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight">
            <span data-hero-word="" className="inline-block">Your</span>{" "}
            <span data-hero-word="" className="inline-block">story.</span>
            <br />
            <span data-hero-word="" className="inline-block text-red">One</span>{" "}
            <span data-hero-word="" className="inline-block text-red">brick.</span>
            <br />
            <span data-hero-word="" className="inline-block">Framed.</span>{" "}
            <span data-hero-word="" className="inline-block font-fa align-middle text-[0.85em] text-red" dir="rtl">
              تموم!
            </span>
          </h1>
          <p data-hero-sub="" className="mt-6 max-w-md text-lg font-medium leading-relaxed">
            A white shadowbox. A lego minifig of your favorite character. Eight
            tiles of their world around them. Built by hand, shipped in 7 working days.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/shop" data-hero-cta="" className="brick-btn bg-red text-paper">
              Explore frames
            </Link>
            <Link href="/custom" data-hero-cta="" className="brick-btn bg-paper text-ink">
              Build your own
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm" style={{ perspective: "1200px" }}>
          <div ref={frameWrap} style={{ transformStyle: "preserve-3d" }}>
            <Frame product={heroProduct} className="rotate-2" />
          </div>
          <p className="mt-5 rotate-[-1deg] text-center font-display text-lg font-bold">
            “{heroProduct.name}.” {heroProduct.blurb}
          </p>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-bold opacity-70" aria-hidden="true">
        scroll to build ↓
      </div>
    </section>
  );
}
