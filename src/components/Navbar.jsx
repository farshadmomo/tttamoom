"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/custom", label: "Build Yours" },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className="flex items-center justify-between border-b-[3px] border-ink bg-yellow/95 px-4 py-2 backdrop-blur-sm sm:px-8"
        aria-label="Main"
      >
        <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3" aria-label="tttamoom home">
          <Logo size={44} />
          <span className="hidden font-display text-xl font-extrabold tracking-tight min-[420px]:inline sm:text-2xl">
            tttamoom
          </span>
        </Link>
        <div className="flex items-center gap-0.5 sm:gap-2">
          {NAV.map((n) => {
            const active = path === n.href || path.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-md border-[3px] px-2 py-2 text-sm font-bold transition-colors sm:px-4 sm:text-base ${
                  active
                    ? "border-ink bg-ink text-yellow"
                    : "border-transparent hover:border-ink"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <a
            href="https://t.me/tttamoom"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 whitespace-nowrap rounded-md border-[3px] border-ink bg-red px-2.5 py-2 text-sm font-bold text-paper pop-shadow-sm transition-transform hover:translate-x-[2px] hover:translate-y-[2px] sm:px-4 sm:text-base"
          >
            Order&nbsp;↗
          </a>
        </div>
      </nav>
    </header>
  );
}
