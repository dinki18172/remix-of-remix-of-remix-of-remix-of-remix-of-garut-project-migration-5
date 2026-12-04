import { useRef, useState } from "react";
import { type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { halamanMenuRaksa } from "@/data/raksa-menu-pages";

type MenuItem = { href: string; label: string; Icon: LucideIcon };

export function MenuPaginatedRaksa({ items }: { items: MenuItem[] }) {
  const pages = halamanMenuRaksa(items);
  const [aktif, setAktif] = useState(0);
  const strip = useRef<HTMLDivElement>(null);

  function buka(index: number) {
    const el = strip.current;
    if (!el || index < 0 || index >= pages.length) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <nav data-no-deer aria-label="Menu program" className="mt-4 sm:mt-6">
    <div ref={strip} className="rb-menu-pages flex snap-x snap-mandatory overflow-x-auto" onScroll={(e) => {
      const el = e.currentTarget;
      if (el.clientWidth) setAktif(Math.round(el.scrollLeft / el.clientWidth));
    }}>
      {pages.map((page, i) => <div key={i} role="group" aria-label={`Halaman menu ${i + 1}`} className="grid h-36 w-full shrink-0 snap-start grid-cols-5 grid-rows-2 gap-x-1 gap-y-1 py-1 sm:h-44 sm:gap-x-2 sm:gap-y-3">
        {page.map(({ href, label, Icon }) => <Link key={href} href={href} tabIndex={aktif === i ? 0 : -1} className="rb-menu-ikon flex min-w-0 flex-col items-center gap-1 text-center sm:gap-1.5">
          <span className="rb-menu-tile shrink-0"><Icon className="h-5 w-5 sm:h-6 sm:w-6" /></span>
          <span className="w-full break-words text-[11px] font-bold leading-tight">{label}</span>
        </Link>)}
      </div>)}
    </div>
    {pages.length > 1 && <div className="flex items-center justify-center sm:mt-2">
      {pages.map((_, i) => <Button key={i} variant="ghost" size="icon" className="h-8 w-8" aria-label={`Buka halaman menu ${i + 1}`} aria-pressed={aktif === i} onClick={() => buka(i)}><span className="rb-menu-dot" data-aktif={aktif === i} /></Button>)}
    </div>}
  </nav>;
}