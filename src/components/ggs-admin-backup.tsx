// GGS admin CMS, menu "Backup data": download a JSON backup and restore it.
import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pulihkanBackupGgs, unduhBackupGgs } from "@/lib/ggs-admin.functions";
import { bacaBackupGgs, namaFileBackupGgs } from "@/lib/ggs-backup";

function unduh(teks: string, nama: string) {
  const url = URL.createObjectURL(new Blob([teks], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = nama; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function BackupGgs() {
  const buat = useServerFn(unduhBackupGgs);
  const pulihkan = useServerFn(pulihkanBackupGgs);
  const qc = useQueryClient();
  const input = useRef<HTMLInputElement>(null);
  const [siap, setSiap] = useState<{ teks: string; nama: string; ringkas: string } | null>(null);
  const [file, setFile] = useState<{ teks: string; ringkas: string } | null>(null);
  const [pesan, setPesan] = useState("");

  const mBuat = useMutation({
    mutationFn: () => buat(),
    onSuccess: (teks) => {
      const r = bacaBackupGgs(teks);
      const n = r.ok ? r.backup.transaksi.length : 0;
      setSiap({ teks, nama: namaFileBackupGgs(new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" })), ringkas: `${n} transaksi, jadwal dan diskon` });
    },
  });
  const mPulih = useMutation({
    mutationFn: (teks: string) => pulihkan({ data: { teks } }),
    onSuccess: (r) => {
      setFile(null);
      setPesan(`Backup dipulihkan: ${r.pengaturan} pengaturan, ${r.transaksi} transaksi diperiksa (transaksi yang sudah ada tidak diubah).`);
      void qc.invalidateQueries();
    },
  });

  async function pilih(f: File | undefined) {
    setPesan(""); setFile(null);
    if (!f) return;
    const teks = await f.text();
    const r = bacaBackupGgs(teks);
    if (!r.ok) { setPesan(r.pesan); return; }
    const p = Object.keys(r.backup.pengaturan).join(" dan ") || "tanpa pengaturan";
    setFile({ teks, ringkas: `${f.name}: ${r.backup.transaksi.length} transaksi, ${p}, dibuat ${new Date(r.backup.dibuat).toLocaleString("id-ID")}` });
  }

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Unduh backup</h2>
        <p className="mt-1 text-sm text-[#6b5a4a]">Satu file berisi jadwal karyawan, diskon, dan semua transaksi kasir (termasuk bagi hasil). Simpan di tempat aman.</p>
        <p className="mt-3 border-l-2 border-primary pl-3 text-sm text-muted-foreground">Sebelum remix, unduh backup terbaru. Setelah remix, pulihkan file ini agar transaksi dan perubahan jadwal/promo tidak tertinggal. Foto, akun, dan data website lainnya tidak termasuk backup GGS.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button onClick={() => { setSiap(null); mBuat.mutate(); }} disabled={mBuat.isPending} variant="outline">
            {mBuat.isPending ? "Menyiapkan…" : "Siapkan backup"}
          </Button>
          {siap && <Button onClick={() => unduh(siap.teks, siap.nama)}><Download /> Unduh backup</Button>}
        </div>
        {siap && <p className="mt-2 text-xs text-[#8a7b6c]">Isi: {siap.ringkas}.</p>}
        {mBuat.isError && <p role="alert" className="mt-2 text-sm text-red-700">{mBuat.error instanceof Error ? mBuat.error.message : "Backup gagal dibuat."}</p>}
      </section>
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Pulihkan dari backup</h2>
        <p className="mt-1 text-sm text-[#6b5a4a]">Jadwal dan diskon diganti dengan isi file. Transaksi yang hilang dikembalikan; transaksi yang masih ada tidak diubah.</p>
        <input ref={input} type="file" accept="application/json,.json" aria-label="File backup GGS" className="mt-4 block w-full text-sm" onChange={(e) => void pilih(e.target.files?.[0])} />
        {file && (
          <div className="mt-3 rounded-lg bg-[#f5f1e9] p-3 text-sm">
            <p className="break-words">{file.ringkas}</p>
            <div className="mt-3 flex gap-2">
              <Button onClick={() => mPulih.mutate(file.teks)} disabled={mPulih.isPending}><Upload />{mPulih.isPending ? "Memulihkan…" : "Ya, pulihkan"}</Button>
              <Button variant="outline" onClick={() => { setFile(null); if (input.current) input.current.value = ""; }}>Batal</Button>
            </div>
          </div>
        )}
        {mPulih.isError && <p role="alert" className="mt-2 text-sm text-red-700">{mPulih.error instanceof Error ? mPulih.error.message : "Backup gagal dipulihkan."}</p>}
        {pesan && <p role="status" className="mt-2 text-sm">{pesan}</p>}
      </section>
    </div>
  );
}
