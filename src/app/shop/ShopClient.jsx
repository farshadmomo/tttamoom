"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Frame from "@/components/Frame";
import { CATEGORIES, PRODUCTS, formatPrice } from "@/lib/products";

export default function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initial = params.get("cat") ?? "all";
  const [cat, setCat] = useState(initial);
  const grid = useRef(null);

  // keep URL shareable when filter changes
  useEffect(() => {
    const q = cat === "all" ? pathname : `${pathname}?cat=${cat}`;
    router.replace(q, { scroll: false });
  }, [cat, pathname, router]);

  const items = useMemo(
    () => (cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)),
    [cat]
  );

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-shop-card]",
        { y: 50, opacity: 0, rotate: () => gsap.utils.random(-6, 6) },
        { y: 0, opacity: 1, rotate: 0, duration: 0.55, stagger: 0.06, ease: "back.out(1.5)" }
      );
    },
    { scope: grid, dependencies: [cat] }
  );

  const chips = [{ slug: "all", label: "All" }, ...CATEGORIES];

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-none">
        The <span className="text-red">shelf</span>
      </h1>
      <p className="mt-3 max-w-md text-lg font-medium">
        {items.length} frame{items.length !== 1 && "s"}
        {cat !== "all" && ` in ${chips.find((c) => c.slug === cat)?.label}`}.
        Every one built to order.
      </p>

      {/* brick filter chips */}
      <div className="mt-9 flex flex-wrap gap-3" role="group" aria-label="Filter by category">
        {chips.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setCat(c.slug)}
            aria-pressed={cat === c.slug}
            className={`rounded-md border-[3px] border-ink px-4 py-2 font-bold transition-all ${
              cat === c.slug
                ? "bg-red text-paper pop-shadow-sm"
                : "bg-paper hover:-translate-y-0.5 hover:bg-yellow-deep"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div ref={grid} className="mt-14 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <div key={p.slug} data-shop-card="" className="flex flex-col">
            <Link
              href={`/shop/${p.slug}`}
              className="block focus-visible:outline-dashed focus-visible:outline-red"
            >
              <Frame product={p} style={{ transform: `rotate(${p.rotation}deg)` }} />
            </Link>
            <div className="mt-4 flex items-start justify-between gap-2">
              <div>
                <Link href={`/shop/${p.slug}`} className="font-display text-lg font-bold leading-tight hover:text-red">
                  {p.name}
                </Link>
                <p className="mt-0.5 text-sm font-medium opacity-70">{p.blurb}</p>
              </div>
              <p className="shrink-0 rounded-sm border-2 border-ink bg-paper px-2 py-1 text-sm font-bold tabular-nums">
                {formatPrice(p.price)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="mt-20 rounded-lg border-[3px] border-dashed border-ink/40 p-12 text-center">
          <p className="font-display text-2xl font-bold">Nothing on this shelf yet.</p>
          <p className="mt-2">
            Want it to exist?{" "}
            <Link href="/custom" className="font-bold text-red underline">
              Build it custom.
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
