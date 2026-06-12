import Link from "next/link";
import Logo from "./Logo";
import Brick from "./Brick";
import { LINKS } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-[3px] border-ink bg-ink px-5 pb-10 pt-16 text-paper sm:px-10 lg:px-16">
      <div className="studs-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <Logo size={72} />
            <div>
              <p className="font-display text-2xl font-extrabold">tttamoom</p>
              <p className="text-paper/60">Tamoom has no other branch.</p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 font-bold" aria-label="Footer">
            <Link href="/shop" className="hover:text-yellow">Shop</Link>
            <Link href="/custom" className="hover:text-yellow">Build Yours</Link>
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-yellow">Instagram ↗</a>
            <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-yellow">Telegram ↗</a>
            <a href={LINKS.x} target="_blank" rel="noopener noreferrer" className="hover:text-yellow">X ↗</a>
          </nav>
        </div>

        {/* brick skyline */}
        <div className="mt-14 flex items-end gap-2 opacity-90" aria-hidden="true">
          <Brick color="var(--red)" studs={4} width={72} />
          <Brick color="var(--yellow)" studs={2} width={38} />
          <Brick color="#1F4E9C" studs={3} width={56} />
          <Brick color="var(--yellow)" studs={6} width={104} />
          <Brick color="var(--red)" studs={2} width={38} />
          <Brick color="#2E8B57" studs={4} width={72} className="hidden sm:block" />
          <Brick color="#1F4E9C" studs={2} width={38} className="hidden sm:block" />
          <Brick color="var(--red)" studs={6} width={104} className="hidden md:block" />
          <Brick color="var(--yellow)" studs={3} width={56} className="hidden md:block" />
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-paper/20 pt-6 text-sm text-paper/60 sm:flex-row">
          <p>© {new Date().getFullYear()} tttamoom. Framed minifig art, built brick by brick.</p>
          <p dir="rtl" className="font-fa text-base text-yellow/80">قاب‌ها تا ۷ روز کاری به دستتون می‌رسه</p>
        </div>
      </div>
    </footer>
  );
}
