import { KonfirmasiHapus } from "@/components/ggs-konfirmasi-hapus";
import { BackupGgs } from "@/components/ggs-admin-backup";
import { PoinGgs } from "@/components/ggs-admin-poin";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type CSSProperties, type FormEvent } from "react";
import { Calculator, DatabaseBackup, UserCheck, HandCoins, LayoutDashboard, Menu, ReceiptText, TicketPercent, Trophy, X, LogOut, Plus, Trash2, Save, ExternalLink, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ggsScheduleSchema, ggsDiscountListSchema } from "@/lib/ggs-cms";
import { jakartaToday } from "../../scripts/ggs-hair-studio/diskon";
import { rupiah } from "@/lib/ggs-kasir";
import { Label } from "@/components/ui/label";
import type { GgsCmsSave } from "@/lib/ggs-cms";
import { KasirGgs, type Studio } from "@/components/ggs-admin-kasir";
import { DashboardGgs } from "@/components/ggs-admin-dashboard";
import { TransaksiGgs } from "@/components/ggs-admin-transaksi";
import { StatusKaryawanGgs } from "@/components/ggs-admin-status";
import { BagiHasilGgs } from "@/components/ggs-admin-bagi-hasil";
import { statusAdminGgs, masukAdminGgs, keluarAdminGgs, muatCmsGgs, simpanCmsGgs } from "@/lib/ggs-admin.functions";
import bawaanJadwal from "../../scripts/ggs-hair-studio/jadwal.json";
import bawaanDiskon from "../../scripts/ggs-hair-studio/diskon.json";
import { TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";

type Staf = { id: string; weekdays: number[]; from: string; to: string; off?: string[]; busy?: string[] };
type Jadwal = { stepMinutes: number; staff: Staf[] };
type Diskon = {
  id: string; audience: "pria" | "wanita"; title: string; label: string; normalPrice?: number; promoPrice: number;
  terms: string; start: string; end: string; priceFrom?: boolean; weekdays?: number[];
};

const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export const Route = createFileRoute("/ggs-hair-studio_/admin")({
  loader: () => statusAdminGgs(),
  head: () => ({ meta: [{ title: "Admin GGS Hair Studio" }, { name: "description", content: "Kasir, transaksi, jadwal karyawan dan pengelolaan GGS Hair Studio." }, { property: "og:title", content: "Admin GGS Hair Studio" }, { property: "og:description", content: "Pengelolaan kasir dan layanan GGS Hair Studio." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex, nofollow" }, { name: "theme-color", content: "#2b2118" }] }),
  component: AdminGgs,
});

function AdminGgs() {
  const { unlocked } = Route.useLoaderData();
  return unlocked ? <EditorGgs /> : <MasukGgs />;
}

function MasukGgs() {
  const router = useRouter();
  const masuk = useServerFn(masukAdminGgs);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get("password");
    if (typeof value !== "string" || busy) return;
    setBusy(true); setError("");
    try {
      const r = await masuk({ data: { password: value } });
      if (r.ok) await router.invalidate(); else setError("Password salah. Coba lagi.");
    } catch { setError("Belum bisa masuk. Coba lagi sebentar."); } finally { setBusy(false); }
  }
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#f6efe6] px-6 py-12 text-[#2b2118]">
      <form onSubmit={submit} className="w-full max-w-sm space-y-6 rounded-2xl bg-white p-8 shadow-sm">
        <img src="/ggs-hair-studio/ggs-logo-192.png" alt="GGS Hair Studio" width={64} height={64} className="size-16 rounded-full object-contain" />
        <div>
          <h1 className="text-2xl font-semibold">Admin GGS Hair Studio</h1>
          <p className="mt-1 text-sm text-[#6b5a4a]">Ubah jadwal karyawan dan diskon GGS Hair Studio.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="ggs-password">Password</Label>
          <Input id="ggs-password" name="password" type="password" inputMode="numeric" autoComplete="current-password" required maxLength={128} className="h-12 text-base" />
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <Button type="submit" disabled={busy} className="h-12 w-full bg-[#2b2118] text-white hover:bg-[#44352a]">{busy ? "Memeriksa…" : "Masuk"}</Button>
        <a href="/ggs-hair-studio/" className="block text-center text-sm text-[#6b5a4a] underline underline-offset-4">Kembali ke web GGS</a>
      </form>
    </main>
  );
}

// One colour per studio so the admin always sees which side is open: Cowok black, Cewek pink.
const STUDIO: { id: Studio; label: string; nama: string; aksen: string; aksenTua: string; lembut: string; latar: string; sisi: string; sorot: string; sorotTeks: string }[] = [
  { id: "pria", label: "Cowok", nama: "GGS Barber", aksen: "#111111", aksenTua: "#333333", lembut: "#ececec", latar: "#f3f3f1", sisi: "#0b0b0b", sorot: "#ffffff", sorotTeks: "#111111" },
  { id: "wanita", label: "Cewek", nama: "GGS Beauty", aksen: "#d81b72", aksenTua: "#b0145c", lembut: "#fde4ef", latar: "#fff4f8", sisi: "#8e0f4b", sorot: "#ffd1e5", sorotTeks: "#7a0c40" },
];

const MENU = [
  { id: "kasir", grup: "HARIAN", label: "Kasir", info: "Catat pembayaran pelanggan. Transaksi tersimpan dan sama di semua perangkat admin.", Icon: Calculator },
  { id: "karyawan", grup: "HARIAN", label: "Karyawan", info: "Hari ini: tandai karyawan penuh atau buka lagi. Jadwal tetap: hari masuk, jam kerja, dan libur. Pelanggan melihat keduanya di jadwal web GGS.", Icon: UserCheck },
  { id: "transaksi", grup: "LAPORAN", label: "Transaksi", info: "Lihat semua transaksi, edit data lama dan keterangan, hapus, atau unduh datanya.", Icon: ReceiptText },
  { id: "poin", grup: "LAPORAN", label: "Poin & peringkat", info: "Poin pelanggan dari transaksi dengan nomor WhatsApp.", Icon: Trophy },
  { id: "bagi", grup: "LAPORAN", label: "Bagi hasil karyawan", info: "Bagian tiap karyawan dari transaksi kasir. Tidak termasuk tagihan pelanggan.", Icon: HandCoins },
  { id: "dashboard", grup: "LAPORAN", label: "Dashboard", info: "Omzet dan transaksi kasir per periode, untuk Cowok dan Cewek.", Icon: LayoutDashboard },
  { id: "backup", grup: "LAPORAN", label: "Backup data", info: "Unduh semua data GGS ke satu file, atau pulihkan dari file backup.", Icon: DatabaseBackup },
  { id: "diskon", grup: "WEB GGS", label: "Diskon", info: "Promo yang tampil di beranda dan halaman diskon.", Icon: TicketPercent },
] as const;
type MenuId = (typeof MENU)[number]["id"];

function EditorGgs() {
  const router = useRouter();
  const muat = useServerFn(muatCmsGgs);
  const keluar = useServerFn(keluarAdminGgs);
  const [tab, setTab] = useState<MenuId>("kasir");
  const [studio, setStudio] = useState<Studio>("pria");
  const [subKaryawan, setSubKaryawan] = useState<"status" | "jadwal">("status");
  const warna = STUDIO.find((t) => t.id === studio) ?? STUDIO[0]!;
  const [open, setOpen] = useState(false); // phone and tablet drawer
  const [sembunyi, setSembunyi] = useState(false); // wide screens: sidebar tucked away for more room
  const toggleMenu = () => (window.matchMedia("(min-width: 1024px)").matches ? setSembunyi((v) => !v) : setOpen((v) => !v));
  const q = useQuery({ queryKey: ["ggs-cms"], queryFn: () => muat() });
  async function logout() { await keluar(); await router.invalidate(); }
  const row = (key: string) => q.data?.find((r) => r.key === key);
  const diskon = row("diskon") ? (JSON.parse(row("diskon")!.data) as Diskon[]) : (bawaanDiskon as Diskon[]);
  const jadwal = row("jadwal") ? (JSON.parse(row("jadwal")!.data) as Jadwal) : (bawaanJadwal as Jadwal);
  const aktif = MENU.find((m) => m.id === tab) ?? MENU[0];
  const item = "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors";
  return (
    <div className="flex min-h-dvh bg-(--ggs-latar) text-[#1f1a17] transition-colors duration-300" data-studio={studio}
      style={{ "--ggs-aksen": warna.aksen, "--ggs-aksen-tua": warna.aksenTua, "--ggs-aksen-lembut": warna.lembut, "--ggs-latar": warna.latar, "--ggs-sisi": warna.sisi, "--ggs-sorot": warna.sorot, "--ggs-sorot-teks": warna.sorotTeks } as CSSProperties}>
      {open && <button type="button" onClick={() => setOpen(false)} aria-label="Tutup menu" className="fixed inset-0 z-40 bg-[#201811]/45 lg:hidden" />}
      <aside data-testid="ggs-admin-sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col bg-(--ggs-sisi) transition-[transform,background-color] duration-200 ${sembunyi ? "lg:hidden" : "lg:sticky lg:top-0 lg:z-10 lg:h-dvh lg:shrink-0 lg:translate-x-0"} ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="relative flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <button type="button" onClick={() => setOpen(false)} aria-label="Tutup menu" className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-[#d7cbbc] hover:bg-white/10 lg:hidden"><X size={18} /></button>
          <img src="/ggs-hair-studio/ggs-logo-192.png" alt="" width={40} height={40} className="size-10 rounded-full bg-[#f2e5d2] object-contain" />
          <div>
            <p className="text-[15px] font-bold tracking-tight text-[#fffaf3]">GGS <span className="text-[#d8b982]">HAIR STUDIO</span></p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[.2em] text-[#c9b9a6]">Admin CMS</p>
          </div>
        </div>
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5" aria-label="Menu admin GGS">
          {(["HARIAN", "LAPORAN", "WEB GGS"] as const).map((grup) => (
          <section key={grup}>
            <p className="mb-2 px-3 text-[10px] font-bold tracking-[.2em] text-[#a99680]">{grup}</p>
            <div className="space-y-0.5">
              {MENU.filter((m) => m.grup === grup).map(({ id, label, Icon }) => {
                const on = tab === id;
                return (
                  <button key={id} type="button" aria-current={on ? "page" : undefined} onClick={() => { setTab(id); setOpen(false); }}
                    className={`${item} ${on ? "bg-(--ggs-sorot) text-(--ggs-sorot-teks) shadow-sm" : "text-[#d7cbbc] hover:bg-white/10 hover:text-white"}`}>
                    <Icon size={16} strokeWidth={on ? 2.4 : 1.8} /><span className="flex-1">{label}</span>
                    {on && <span className="size-1.5 rounded-full bg-(--ggs-aksen)" />}
                  </button>
                );
              })}
            </div>
          </section>
          ))}
          <section>
            <p className="sr-only">Tautan</p>
            <a href="/ggs-hair-studio/" className={`${item} text-[#d7cbbc] hover:bg-white/10 hover:text-white`}>
              <ExternalLink size={16} strokeWidth={1.8} /><span className="flex-1">Lihat web GGS</span>
            </a>
          </section>
        </nav>
        <div className="border-t border-white/10 p-3">
          <div className="mb-2 flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5">
            <div className="grid size-8 place-items-center rounded-full bg-(--ggs-aksen) text-[11px] font-bold text-white">A</div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-white">Admin GGS</p><p className="text-[10px] text-[#b5a48e]">Sesi aktif 12 jam</p></div>
            <span className="size-2 rounded-full bg-[#8cc6a2]" />
          </div>
          <button type="button" onClick={logout} className={`${item} text-[#d6c6b4] hover:bg-[#533b31] hover:text-white`}><LogOut size={16} /> Keluar</button>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <div className={`h-1.5 ${tab === "dashboard" || tab === "transaksi" ? "bg-linear-to-r from-[#111111] to-[#d81b72]" : "bg-(--ggs-aksen)"}`} aria-hidden="true" />
        <div className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-black/5 bg-(--ggs-latar)/90 px-4 backdrop-blur text-xs lg:px-8">
          <button type="button" onClick={toggleMenu} aria-label="Buka atau tutup menu" data-testid="ggs-admin-menu-toggle"
            className="mr-2 grid size-10 shrink-0 place-items-center rounded-xl border border-[#dfd4c4] bg-[#f9f5ee] text-[#46362a] shadow-sm">
            <Menu size={18} />
          </button>
          <span className="hidden shrink-0 text-[#a28b70] sm:inline">GGS Hair Studio</span><span className="hidden text-[#c5b8a7] sm:inline">/</span>
          <span className="min-w-0 truncate font-semibold text-[#564535]">{aktif.label}</span>
        </div>
        <div className={`mx-auto px-4 py-6 lg:px-8 ${tab === "kasir" || tab === "karyawan" || tab === "bagi" || tab === "dashboard" || tab === "transaksi" ? "max-w-[1760px]" : "max-w-5xl"}`}>
          <h1 className="text-2xl font-semibold">{aktif.label}</h1>
          <p className="mt-1 text-sm text-[#6b5a4a]">{aktif.info}</p>
          {tab === "poin" ? <PoinGgs /> : tab === "backup" ? <BackupGgs /> : tab === "dashboard" ? <DashboardGgs /> : tab === "transaksi" ? <TransaksiGgs diskon={diskon} /> : <>
          <div className="my-5 grid w-full max-w-md grid-cols-2 gap-1 rounded-full bg-white p-1 shadow-sm" role="tablist" aria-label="Studio">
            {STUDIO.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={studio === t.id} onClick={() => setStudio(t.id)} data-testid={`ggs-admin-studio-${t.id}`}
                style={studio === t.id ? { backgroundColor: t.aksen, color: "#fff" } : { color: t.aksen }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: studio === t.id ? "#fff" : t.aksen }} aria-hidden="true" />
                <span>{t.label}<span className="hidden font-normal opacity-80 sm:inline"> · {t.nama}</span></span>
              </button>
            ))}
          </div>
          {tab === "kasir" ? <KasirGgs studio={studio} diskon={diskon} /> : tab === "bagi" ? <BagiHasilGgs studio={studio} /> : q.isLoading ? <p>Memuat…</p> : q.isError ? <p role="alert">Data belum bisa dimuat. Muat ulang halaman.</p> : tab === "karyawan" ? (<>
            {row("jadwal")?.updatedAt && <p className="mb-3 text-xs text-muted-foreground" role="status">Jadwal tersimpan · {new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium", timeStyle: "short" }).format(new Date(row("jadwal")?.updatedAt ?? ""))}</p>}
            <div className="mb-4 grid w-full max-w-lg grid-cols-2 overflow-hidden rounded-lg border border-[#d8c9b8] bg-white text-sm font-semibold" role="tablist" aria-label="Bagian karyawan">
              {([["status", "Hari ini · penuh / kosong"], ["jadwal", "Jadwal tetap"]] as const).map(([id, l]) => (
                <button key={id} type="button" role="tab" aria-selected={subKaryawan === id} onClick={() => setSubKaryawan(id)}
                  className={`px-4 py-2 ${subKaryawan === id ? "bg-(--ggs-aksen) text-white" : "bg-white text-[#6b5a4a] hover:bg-[#f5f1e9]"}`}>{l}</button>
              ))}
            </div>
            {subKaryawan === "status"
              ? <StatusKaryawanGgs studio={studio} jadwal={jadwal} />
              : <EditorJadwal key={row("jadwal")?.updatedAt ?? "bawaan"} studio={studio} awal={jadwal} />}
          </>
          ) : (
            <EditorDiskon studio={studio} awal={diskon} />
          )}
          </>}
        </div>
      </main>
    </div>
  );
}

function useSimpan() {
  const simpan = useServerFn(simpanCmsGgs);
  const qc = useQueryClient();
  const [pesan, setPesan] = useState("");
  const m = useMutation({
    mutationFn: (input: GgsCmsSave) => simpan({ data: input }),
    onSuccess: () => { setPesan("Tersimpan. Web GGS memakai data baru dalam ±1 menit."); void qc.invalidateQueries({ queryKey: ["ggs-cms"] }); },
    onError: (e) => setPesan(e instanceof Error ? e.message : "Gagal menyimpan."),
  });
  return { m, pesan, setPesan };
}

function TombolSimpan({ s, onClick, disabled = false }: { s: ReturnType<typeof useSimpan>; onClick: () => void; disabled?: boolean }) {
  return (
    <div className="sticky bottom-0 mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-white/95 p-3 shadow">
      <Button onClick={onClick} disabled={s.m.isPending || disabled}><Save />{s.m.isPending ? "Menyimpan…" : "Simpan perubahan"}</Button>
      {s.pesan && <p role="status" className="text-sm">{s.pesan}</p>}
    </div>
  );
}

function EditorJadwal({ awal, studio }: { awal: Jadwal; studio: Studio }) {
  const [j, setJ] = useState<Jadwal>(awal);
  const s = useSimpan();
  const [libur, setLibur] = useState<Record<string, string>>({});
  const [cari, setCari] = useState("");
  const berubah = JSON.stringify(j) !== JSON.stringify(awal);
  const staf = (id: string): Staf => j.staff.find((x) => x.id === id) ?? { id, weekdays: [], from: "10:00", to: "20:00" };
  const ubah = (id: string, patch: Partial<Staf>) => {
    s.setPesan("");
    setJ((cur) => {
      const ada = cur.staff.some((x) => x.id === id);
      const list = ada ? cur.staff.map((x) => (x.id === id ? { ...x, ...patch } : x)) : [...cur.staff, { ...staf(id), ...patch }];
      return { ...cur, staff: list };
    });
  };
  return (
    <section>
      <div className="relative mb-4"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Cari jadwal karyawan" placeholder="Cari nama atau posisi karyawan…" value={cari} onChange={(e) => setCari(e.target.value)} className="h-10 bg-card pl-9" /></div>
      {TEAM_GROUPS.filter((g) => g.id === studio).map((g) => (
        <div key={g.id} className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-(--ggs-aksen)">{g.label} <span className="text-sm font-normal text-muted-foreground">· {g.members.length} orang</span></h2>
          <div className="ggs-employee-editor">
            {g.members.filter((m) => `${m.name ?? ""} ${m.role}`.toLowerCase().includes(cari.trim().toLowerCase())).map((m) => {
              const st = staf(m.id);
              return (
                <details key={m.id} className="rounded-lg border border-border bg-card p-4 text-card-foreground" data-testid={`admin-staf-${m.id}`}>
                  <summary className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                    <img src={`/ggs-hair-studio${m.image}`} alt="" className="size-12 shrink-0 rounded-lg object-cover" loading="lazy" />
                    <span className="min-w-0"><span className="block truncate font-semibold">{m.name ?? m.role}</span><span className="block text-xs text-muted-foreground">{m.role}{/\badmin\b/i.test(m.role) ? " · Internal" : ""}</span><span className="mt-1 block text-xs">{st.weekdays.length ? `${st.weekdays.length} hari · ${st.from}–${st.to}` : "Belum ada hari masuk"}</span></span>
                    <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                  </summary>
                  <p className="mt-4 text-xs font-semibold text-muted-foreground">Hari masuk</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {HARI.map((h, i) => {
                      const on = st.weekdays.includes(i);
                      return (
                        <button key={h} type="button" aria-pressed={on}
                          onClick={() => ubah(m.id, { weekdays: on ? st.weekdays.filter((d) => d !== i) : [...st.weekdays, i].sort() })}
                          className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${on ? "border-[#2f7a4d] bg-[#2f7a4d] text-white" : "border-[#d8c9b8] text-[#8a7b6c]"}`}>
                          {h}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap items-end gap-3">
                    <label className="text-sm">Mulai<Input aria-label={`Jam mulai ${m.name ?? m.role}`} type="time" value={st.from} onChange={(e) => ubah(m.id, { from: e.target.value })} className="mt-1 w-32" /></label>
                    <label className="text-sm">Selesai<Input aria-label={`Jam selesai ${m.name ?? m.role}`} type="time" value={st.to} onChange={(e) => ubah(m.id, { to: e.target.value })} className="mt-1 w-32" /></label>
                    <label className="text-sm">Libur tanggal<Input type="date" value={libur[m.id] ?? ""} onChange={(e) => setLibur({ ...libur, [m.id]: e.target.value })} className="mt-1 w-44" /></label>
                    <Button type="button" variant="outline" size="sm" disabled={!libur[m.id]}
                      onClick={() => { const d = libur[m.id]; if (d && !(st.off ?? []).includes(d)) ubah(m.id, { off: [...(st.off ?? []), d].sort() }); setLibur({ ...libur, [m.id]: "" }); }}>
                      <Plus />Tambah libur
                    </Button>
                  </div>
                  {!!st.off?.length && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {st.off.map((d) => (
                        <li key={d} className="flex items-center gap-1 rounded-full bg-[#f1e6d8] px-3 py-1 text-sm">
                          Libur {d}
                          <KonfirmasiHapus judul="Hapus tanggal libur?" keterangan={`Libur ${d} dihapus. Tekan Simpan perubahan agar tersimpan.`} onHapus={() => ubah(m.id, { off: st.off!.filter((x) => x !== d) })}>
                            <button type="button" aria-label={`Hapus libur ${d}`}><Trash2 className="size-3.5" /></button>
                          </KonfirmasiHapus>
                        </li>
                      ))}
                    </ul>
                  )}
                </details>
              );
            })}
          </div>
        </div>
      ))}
      <TombolSimpan s={s} disabled={!berubah} onClick={() => {
        const valid = ggsScheduleSchema.safeParse(j);
        if (!valid.success) { s.setPesan("Periksa jam kerja: jam selesai harus setelah jam mulai."); return; }
        s.m.mutate({ key: "jadwal", data: valid.data });
      }} />
    </section>
  );
}

const diskonBaru = (): Diskon => {
  const today = jakartaToday();
  return { id: `diskon-${Date.now()}`, audience: "wanita", title: "", label: "PROMO", promoPrice: 0, terms: "", start: today, end: today };
};

function EditorDiskon({ awal, studio }: { awal: Diskon[]; studio: Studio }) {
  const [list, setList] = useState<Diskon[]>(awal);
  const s = useSimpan();
  const [cari, setCari] = useState("");
  const [promoBuka, setPromoBuka] = useState<string | null>(null);
  const today = jakartaToday();
  const status = (v: Diskon) => v.end < today ? "Berakhir" : v.start > today ? "Akan datang" : "Periode aktif";
  const daftar = list.filter((v) => v.audience === studio);
  const berubah = JSON.stringify(list) !== JSON.stringify(awal);
  const ubah = (i: number, patch: Partial<Diskon>) => { s.setPesan(""); setList((cur) => cur.map((d, k) => (k === i ? { ...d, ...patch } : d))); };
  const angka = (v: string) => (v === "" ? undefined : Math.max(0, Math.round(Number(v))));
  return (
    <section>
      <dl className="mb-4 grid grid-cols-3 gap-2">{["Periode aktif", "Akan datang", "Berakhir"].map((label) => <div key={label} className="rounded-lg bg-card p-3 text-card-foreground"><dt className="text-xs opacity-70">{label}</dt><dd className="mt-1 text-xl font-bold">{daftar.filter((v) => status(v) === label).length}</dd></div>)}</dl>
      <div className="mb-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="relative min-w-0"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Cari promo" placeholder="Cari promo…" value={cari} onChange={(e) => setCari(e.target.value)} className="h-10 bg-card pl-9" /></div>
        <Button type="button" variant="outline" onClick={() => { const baru = { ...diskonBaru(), audience: studio }; setCari(""); setPromoBuka(baru.id); setList([baru, ...list]); }}><Plus />Tambah diskon</Button>
      </div>
      <div className="ggs-employee-editor">
        {!list.some((d) => d.audience === studio) && <p className="text-sm text-[#8a7b6c]">Belum ada diskon untuk studio ini.</p>}
        {list.map((d, i) => d.audience !== studio || !`${d.title} ${d.label}`.toLowerCase().includes(cari.trim().toLowerCase()) ? null : (
          <details key={d.id} open={promoBuka === d.id} onToggle={(e) => { if (e.currentTarget.open) setPromoBuka(d.id); else setPromoBuka((id) => id === d.id ? null : id); }} className="rounded-lg border border-border bg-card p-4 text-card-foreground" data-testid={`admin-diskon-${i}`}>
            <summary className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <span className="min-w-0"><span className="text-xs font-semibold text-muted-foreground">{status(d)} · {d.label}</span><span className="mt-1 block break-words font-semibold">{d.title || "Promo baru"}</span><span className="mt-1 block text-lg font-bold text-(--ggs-aksen)">{d.priceFrom ? "Mulai " : ""}{rupiah(d.promoPrice)}</span><span className="mt-1 block text-xs text-muted-foreground">{d.start} — {d.end}</span></span>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
            </summary>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm sm:col-span-2">Nama promo<Input value={d.title} maxLength={80} onChange={(e) => ubah(i, { title: e.target.value })} className="mt-1" /></label>
              <label className="text-sm">Studio
                <select value={d.audience} onChange={(e) => ubah(i, { audience: e.target.value as Diskon["audience"] })} className="mt-1 h-9 w-full rounded-md border px-2">
                  <option value="wanita">GGS Beauty</option><option value="pria">GGS Barber</option>
                </select>
              </label>
              <label className="text-sm">Label (mis. PROMO / 20%)<Input value={d.label} maxLength={20} onChange={(e) => ubah(i, { label: e.target.value })} className="mt-1" /></label>
              <label className="text-sm">Harga normal (opsional)<Input type="number" min={0} value={d.normalPrice ?? ""} onChange={(e) => ubah(i, { normalPrice: angka(e.target.value) })} className="mt-1" /></label>
              <label className="text-sm">Harga promo<Input type="number" min={0} value={d.promoPrice || ""} onChange={(e) => ubah(i, { promoPrice: angka(e.target.value) ?? 0 })} className="mt-1" /></label>
              <label className="text-sm">Mulai<Input type="date" value={d.start} onChange={(e) => ubah(i, { start: e.target.value })} className="mt-1" /></label>
              <label className="text-sm">Selesai<Input type="date" value={d.end} onChange={(e) => ubah(i, { end: e.target.value })} className="mt-1" /></label>
              <label className="text-sm sm:col-span-2">Keterangan<Textarea value={d.terms} maxLength={200} onChange={(e) => ubah(i, { terms: e.target.value })} className="mt-1" /></label>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-sm">Hanya hari:</span>
              {HARI.map((h, k) => {
                const on = d.weekdays?.includes(k) ?? false;
                return (
                  <button key={h} type="button" aria-pressed={on}
                    onClick={() => { const w = on ? (d.weekdays ?? []).filter((x) => x !== k) : [...(d.weekdays ?? []), k].sort(); ubah(i, { weekdays: w.length ? w : undefined }); }}
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${on ? "border-[#8a5a2b] bg-[#8a5a2b] text-white" : "border-[#d8c9b8] text-[#8a7b6c]"}`}>{h}</button>
                );
              })}
              <span className="text-xs text-[#8a7b6c]">(kosong = setiap hari)</span>
              <KonfirmasiHapus judul="Hapus diskon ini?" keterangan={`"${d.title || "Diskon tanpa judul"}" dihapus dari daftar. Tekan Simpan perubahan agar hilang dari web GGS.`} onHapus={() => setList(list.filter((_, k) => k !== i))}>
                <Button type="button" variant="ghost" size="sm" className="ml-auto text-red-700"><Trash2 />Hapus</Button>
              </KonfirmasiHapus>
            </div>
          </details>
        ))}
      </div>
      <TombolSimpan s={s} disabled={!berubah} onClick={() => {
        const valid = ggsDiscountListSchema.safeParse(list);
        if (!valid.success) { s.setPesan("Lengkapi nama, label, harga promo, dan tanggal setiap diskon."); return; }
        s.m.mutate({ key: "diskon", data: valid.data });
      }} />
    </section>
  );
}
