import { useMemo, useRef, useState } from "react";
import { LocateFixed, MapPin, Search } from "lucide-react";
import {
  DATA_TITIK_SAMPAH,
  JENIS_TITIK,
  URUTAN_JENIS,
  labelJarak,
  susunTitik,
  type JenisTitik,
} from "@/data/raksa-titik-sampah";

type Saring = JenisTitik | "semua";

export function PetaTitikSampah() {
  const [saring, setSaring] = useState<Saring>("semua");
  const [cari, setCari] = useState("");
  const [posisi, setPosisi] = useState<{ lat: number; lng: number } | null>(null);
  const [pesanLokasi, setPesanLokasi] = useState<string | null>(null);
  const [aktifId, setAktifId] = useState<string | null>(null);
  const petaRef = useRef<HTMLDivElement>(null);

  const tampil = useMemo(() => {
    const kata = cari.trim().toLocaleLowerCase("id");
    return susunTitik(DATA_TITIK_SAMPAH, saring, posisi).filter((t) =>
      !kata || `${t.nama} ${t.alamat} ${t.wilayah}`.toLocaleLowerCase("id").includes(kata),
    );
  }, [cari, saring, posisi]);

  const jumlah = (j: Saring) => j === "semua"
    ? DATA_TITIK_SAMPAH.length
    : DATA_TITIK_SAMPAH.filter((t) => t.jenis === j).length;

  function pilihTitik(id: string, lihatPeta = false) {
    setAktifId(id);
    if (lihatPeta) {
      const halus = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      petaRef.current?.scrollIntoView({ block: "nearest", behavior: halus ? "smooth" : "auto" });
    }
  }

  function cariTerdekat() {
    if (!navigator.geolocation) {
      setPesanLokasi("Perangkat ini tidak mendukung pencarian lokasi.");
      return;
    }
    setPesanLokasi("Mencari lokasi Anda…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPosisi({ lat: p.coords.latitude, lng: p.coords.longitude });
        setPesanLokasi(null);
        setAktifId(null);
      },
      () => setPesanLokasi("Lokasi tidak bisa dibaca. Izinkan akses lokasi lalu coba lagi."),
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  }

  return (
    <main className="rb-peta">
      <p className="rb-section-muted max-w-2xl text-sm leading-relaxed">
        Daftar bank sampah, TPS, dan TPA tersimpan langsung di web. Ketuk pin pada ilustrasi atau pilih kartu untuk melihat keterangannya.
      </p>

      <div className="rb-peta-contoh mt-3" role="note">
        <strong>Data contoh.</strong> Nama, alamat, dan posisi belum diverifikasi sebagai lokasi resmi.
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Jenis titik">
        {(["semua", ...URUTAN_JENIS] as Saring[]).map((j) => (
          <button
            key={j}
            type="button"
            className="rb-peta-chip"
            data-aktif={saring === j}
            aria-pressed={saring === j}
            onClick={() => { setSaring(j); setAktifId(null); }}
          >
            {j !== "semua" && <span className="rb-peta-titik" data-jenis={j} />}
            {j === "semua" ? "Semua" : JENIS_TITIK[j].label}
            <span className="rb-peta-angka">{jumlah(j)}</span>
          </button>
        ))}
        <button type="button" className="rb-peta-chip rb-peta-chip-lokasi" onClick={cariTerdekat}>
          <LocateFixed className="h-3.5 w-3.5" />Terdekat dari saya
        </button>
      </div>
      {pesanLokasi && <p className="mt-2 text-xs" role="status" style={{ color: "var(--na-muted)" }}>{pesanLokasi}</p>}

      <label className="rb-peta-cari mt-4">
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Cari nama atau alamat titik sampah</span>
        <input
          type="search"
          value={cari}
          onChange={(e) => { setCari(e.target.value); setAktifId(null); }}
          placeholder="Cari nama atau wilayah…"
        />
      </label>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div ref={petaRef} className="rb-peta-bingkai">
          <svg className="rb-peta-kanvas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="rb-peta-daratan" d="M8 12 28 4 45 10 60 4 85 10 96 30 88 50 94 70 72 94 48 88 30 97 8 78 14 58 4 36Z" />
            <path className="rb-peta-daratan-kedua" d="m8 78 22-15 22 7 20-9 22 9-22 24-24-6-18 9Z" />
            <path className="rb-peta-jalan" d="M20 78C28 58 41 48 51 46S64 30 82 12M35 37c11 5 20 8 29 20s12 17 20 20M17 84c17-4 26-9 38-28" />
            <path className="rb-peta-sungai" d="M60 4c-5 16-15 20-9 32s-3 17-13 28-7 20-8 24" />
          </svg>
          <span className="rb-peta-label rb-peta-label-utara">GARUT UTARA</span>
          <span className="rb-peta-label rb-peta-label-kota">GARUT KOTA</span>
          <span className="rb-peta-label rb-peta-label-selatan">GARUT SELATAN</span>
          <span className="rb-peta-kompas" aria-hidden="true">U</span>
          <div className="rb-peta-pin-wadah" role="group" aria-label="Ilustrasi sebaran titik sampah di Garut">
            {tampil.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className="rb-peta-pin"
                data-jenis={t.jenis}
                data-aktif={aktifId === t.id}
                aria-label={`${t.nama}, ${t.wilayah}`}
                aria-pressed={aktifId === t.id}
                style={{ left: `${t.x}%`, top: `${t.y}%`, animationDelay: `${Math.min(i, 12) * 65}ms` }}
                onClick={() => pilihTitik(t.id)}
              >
                <MapPin aria-hidden="true" />
                <span>{t.wilayah}</span>
              </button>
            ))}
          </div>
          <p className="rb-peta-keterangan-peta">Ilustrasi wilayah · bukan peta navigasi</p>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold" style={{ color: "var(--na-muted)" }} aria-live="polite">
            {tampil.length} titik ditampilkan{posisi ? " · diurutkan dari yang terdekat" : ""}
          </p>
          {tampil.length === 0 && <p className="rb-card rounded-2xl p-4 text-sm">Tidak ada titik yang cocok. Coba kata lain atau pilih Semua.</p>}
          <ul className="rb-peta-daftar grid gap-2">
            {tampil.map((t, i) => (
              <li key={t.id} className="rb-peta-kartu rb-card" data-aktif={aktifId === t.id} style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}>
                <button type="button" className="rb-peta-kartu-tombol" aria-pressed={aktifId === t.id} onClick={() => pilihTitik(t.id, true)}>
                  <span className="rb-peta-titik mt-1.5" data-jenis={t.jenis} />
                  <span className="min-w-0">
                    <span className="na-mono block text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>
                      {JENIS_TITIK[t.jenis].label} · {t.wilayah}{t.km !== null && ` · ${labelJarak(t.km)}`}
                    </span>
                    <span className="block text-sm font-bold">{t.nama}</span>
                    <span className="block text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>{t.alamat}</span>
                  </span>
                </button>
                {aktifId === t.id && (
                  <div className="rb-peta-rinci">
                    <p className="text-xs font-semibold">{JENIS_TITIK[t.jenis].keterangan}</p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>{t.catatan}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>
        Sebelum datang, konfirmasi alamat, jam buka, dan jenis sampah yang diterima kepada pengelola. Daftar contoh ini dapat diganti dengan data resmi tanpa memasang layanan peta.
      </p>
    </main>
  );
}
