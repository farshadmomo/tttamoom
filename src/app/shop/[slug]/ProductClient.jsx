"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Frame from "@/components/Frame";
import Logo from "@/components/Logo";
import { SIZES, formatPrice, LINKS, PRODUCTS } from "@/lib/products";

export default function ProductClient({ product, category }) {
  const root = useRef(null);
  const [size, setSize] = useState(SIZES[product.figCount > 1 ? 2 : 0].id);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-pd-frame]", { y: 70, opacity: 0, rotate: -5, duration: 0.8 })
        .from("[data-pd-reveal]", { y: 35, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4");
    },
    { scope: root }
  );

  const sizeLabel = SIZES.find((s) => s.id === size)?.label;
  const orderText = encodeURIComponent(
    `Hi tttamoom! I'd like to order "${product.name}" (${sizeLabel} cm).`
  );

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, 3);

  return (
    <div ref={root} className="mx-auto max-w-7xl">
      <nav data-pd-reveal="" className="mb-10 text-sm font-bold" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-red">Shop</Link>
        <span className="mx-2 opacity-50">/</span>
        <Link href={`/shop?cat=${category.slug}`} className="hover:text-red">{category.label}</Link>
        <span className="mx-2 opacity-50">/</span>
        <span className="opacity-70">{product.name}</span>
      </nav>

      <div className="grid items-start gap-14 lg:grid-cols-2">
        <div data-pd-frame="" className="relative mx-auto w-full max-w-md">
          <Frame product={product} style={{ transform: `rotate(${product.rotation}deg)` }} />
          <div className="absolute -right-6 -top-6 rotate-12">
            <Logo size={84} />
          </div>
        </div>

        <div>
          <p data-pd-reveal="" className="inline-block rotate-[-1.5deg] rounded-md border-[3px] border-ink bg-paper px-3 py-1 text-sm font-bold pop-shadow-sm">
            {category.label} • {category.fa}
          </p>
          <h1 data-pd-reveal="" className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
            {product.name}
          </h1>
          <p data-pd-reveal="" className="mt-4 max-w-md text-lg leading-relaxed">{product.blurb}</p>

          <p data-pd-reveal="" className="mt-6 font-display text-3xl font-extrabold tabular-nums">
            {formatPrice(product.price)}
          </p>

          <fieldset data-pd-reveal="" className="mt-8">
            <legend className="mb-3 font-display text-lg font-bold">Frame size (cm)</legend>
            <div className="flex flex-wrap gap-3">
              {SIZES.map((s) => {
                const disabled = product.figCount > 1 && s.id !== "l";
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSize(s.id)}
                    aria-pressed={size === s.id}
                    className={`rounded-md border-[3px] border-ink px-4 py-3 text-left font-bold transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                      size === s.id ? "bg-ink text-yellow pop-shadow-sm" : "bg-paper hover:bg-yellow-deep"
                    }`}
                  >
                    <span className="block text-base">{s.label}</span>
                    <span className="block text-xs font-medium opacity-70">{s.note}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div data-pd-reveal="" className="mt-9 flex flex-wrap gap-4">
            <a
              href={`${LINKS.telegram}?text=${orderText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="brick-btn bg-red text-paper"
            >
              Order on Telegram ↗
            </a>
            <a
              href={LINKS.site}
              target="_blank"
              rel="noopener noreferrer"
              className="brick-btn bg-paper text-ink"
            >
              Order on tttamoom.com ↗
            </a>
          </div>

          <ul data-pd-reveal="" className="mt-10 space-y-2.5 border-t-[3px] border-dashed border-ink/30 pt-6 text-sm font-medium">
            {[
              "Genuine minifig, hand-assembled on a stud plate",
              "Deep white shadowbox, real glass",
              "Ships within 7 working days, packed like it's going to space",
              "Want a different head, hat, or tile set? Ask on Telegram.",
            ].map((line) => (
              <li key={line} className="flex items-center gap-3">
                <span className="h-3 w-3 shrink-0 rounded-sm border-2 border-ink bg-red" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="font-display text-3xl font-extrabold">
            More from <span className="text-red">{category.label}</span>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((p) => (
              <div key={p.slug} className="flex flex-col">
                <Link href={`/shop/${p.slug}`} className="block">
                  <Frame product={p} style={{ transform: `rotate(${p.rotation}deg)` }} />
                </Link>
                <div className="mt-4 flex items-center justify-between">
                  <Link href={`/shop/${p.slug}`} className="font-display font-bold hover:text-red">
                    {p.name}
                  </Link>
                  <span className="text-sm font-bold tabular-nums">{formatPrice(p.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
