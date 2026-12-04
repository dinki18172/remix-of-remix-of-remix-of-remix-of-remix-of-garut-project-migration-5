import type { ReactNode } from "react";
import { Home, Leaf, Map, Recycle, Sprout, Users } from "lucide-react";
import { Link, useLocation } from "@/lib/wouter";
import { FooterRaksa } from "@/components/raksa-bumi/footer-raksa";

const NAV = [
  { href: "/raksa-bumi", label: "Beranda", Icon: Home },
  { href: "/raksa-bumi/program", label: "Program", Icon: Leaf },
  { href: "/raksa-bumi/jual-sampah", label: "Jual Sampah", Icon: Recycle },
  { href: "/raksa-bumi/rancang", label: "Aksi", Icon: Sprout, tengah: true },
  { href: "/raksa-bumi/peta", label: "Peta", Icon: Map },
  { href: "/raksa-bumi/gabung", label: "Gabung", Icon: Users },
];

/** Bingkai bergaya aplikasi (meniru susunan Garut Beans) dengan menu bawah. */
export function AppShellRaksa({ children }: { children: ReactNode }) {
  const [lokasi] = useLocation();
  return (
    <div className="na-page rb-app min-h-screen overflow-x-clip">
      <div className="w-full px-3.5 pb-32 pt-3 sm:px-6 lg:px-10 lg:pt-5">{children}<FooterRaksa /></div>
      <nav aria-label="Menu Raksa Bumi" className="rb-bottomnav fixed inset-x-0 bottom-3 z-40 mx-auto grid w-[calc(100%-1.75rem)] max-w-[28rem] grid-cols-6 rounded-[1.6rem] p-1.5">
        {NAV.map(({ href, label, Icon, tengah }) => {
          const aktif = lokasi === href;
          return (
            <Link key={href} href={href} aria-current={aktif ? "page" : undefined} className="rb-nav-item" data-aktif={aktif} data-tengah={!!tengah}>
              <span className="rb-nav-ikon"><Icon className="h-[18px] w-[18px]" /></span>
              <span className="text-[10px] font-bold">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function KepalaHalaman({ judul, label }: { judul: string; label?: string }) {
  return (
    <div className="px-1 pb-4 pt-2">
      {label && <p className="na-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--na-accent)" }}>{label}</p>}
      <h1 className="na-display mt-1 text-xl leading-tight sm:text-2xl">{judul}</h1>
    </div>
  );
}
