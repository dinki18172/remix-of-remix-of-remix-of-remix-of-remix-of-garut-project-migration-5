import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Check,
  ClipboardCopy,
  HandHeart,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  Sprout,
  Trophy,
  TreePine,
  type LucideIcon,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { daftarkanDonasi, cekDonasi, peringkatDonasi } from "@/lib/donasi-bibit.functions";
import {
  BIBIT_CONTOH,
  DONASI_STATUS,
  KETERANGAN_STATUS,
  LABEL_STATUS,
  PERINGKAT_TAMPIL,
  labelJumlahBibit,
  labelTanggal,
  labelTanggalSingkat,
  medaliPeringkat,
  porsiBar,
  susunPeringkat,
  teksSertifikat,
  urutanStatus,
  validasiDonasi,
  waDonasiUrl,
  type DonasiTersimpan,
  type RingkasanPeringkat,
} from "@/data/donasi-bibit";
import raksaBumiLogo from "@/assets/raksa-bumi-logo.jpg";
import { RAKSA_SITE_NAME, RAKSA_THEME_COLOR } from "@/lib/raksa-bumi-seo";

const LANGKAH: { Icon: LucideIcon; judul: string; isi: string }[] = [
  { Icon: Sprout, judul: "Pilih bibitnya", isi: "Jenis bibit bebas, jumlahnya bebas. Bibit semai, bibit buah, atau tanaman keras — semua diterima." },
  { Icon: HandHeart, judul: "Serahkan bibitnya", isi: "Tim menghubungi kamu lewat WhatsApp untuk mengatur penyerahan atau penjemputan bibit." },
  { Icon: ShieldCheck, judul: "Disalurkan", isi: "Bibit disalurkan ke Dinas Lingkungan Hidup supaya penanamannya terarah dan tercatat." },
  { Icon: TreePine, judul: "Ditanam & dipantau", isi: "Lokasi tanam dan pertumbuhannya dicatat tim, bisa kamu cek lewat nomor donasi." },
];

function Sertifikat({ donasi }: { donasi: DonasiTersimpan }) {
  const t = teksSertifikat(donasi);
  return (
    <div className="db-sertifikat" id="sertifikat-donasi">
      <div className="db-sertifikat-kop">
        <img src={raksaBumiLogo} alt="" className="db-sertifikat-logo" />
        <div>
          <p className="db-sertifikat-brand">Raksa Bumi Garut</p>
          <p className="db-sertifikat-jenis">Sertifikat Apresiasi Donasi Bibit</p>
        </div>
      </div>
      <p className="db-sertifikat-nomor">Nomor: {t.nomor}</p>
      <p className="db-sertifikat-kepada">Diberikan kepada</p>
      <p className="db-sertifikat-nama">{donasi.nama}</p>
      <p className="db-sertifikat-isi">{t.baris.join(" ")}</p>
      <div className="db-sertifikat-kaki">
        <span>{t.tanggal}</span>
        <span>Dinas Lingkungan Hidup · penyaluran terarah</span>
      </div>
      <p className="db-sertifikat-catatan db-no-print">
        Sertifikat ini mencatat donasi yang sudah tercatat. Progres penyaluran, lokasi tanam, dan pemantauan diperbarui
        tim lewat nomor donasi.
      </p>
    </div>
  );
}

function ProgresDonasi({ donasi }: { donasi: DonasiTersimpan }) {
  const sekarang = urutanStatus(donasi.status);
  return (
    <div className="db-progres">
      <p className="db-progres-nomor">Nomor donasi {donasi.kode}</p>
      <ol className="db-timeline">
        {DONASI_STATUS.map((s, i) => {
          const selesai = i < sekarang;
          const aktif = i === sekarang;
          return (
            <li key={s} className={`db-tahap${selesai ? " selesai" : ""}${aktif ? " aktif" : ""}`}>
              <span className="db-titik">{selesai ? <Check className="h-3 w-3" aria-hidden /> : null}</span>
              <div>
                <p className="db-tahap-judul">{LABEL_STATUS[s]}</p>
                <p className="db-tahap-isi">{KETERANGAN_STATUS[s]}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {donasi.lokasiTanam && (
        <p className="db-progres-lokasi">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /> Lokasi tanam: {donasi.lokasiTanam}
        </p>
      )}
      {donasi.catatanTim && <p className="db-progres-catatan">Catatan tim: {donasi.catatanTim}</p>}
      <p className="db-progres-kaki">
        {donasi.jenisBibit} · {donasi.jumlah} bibit · tercatat {labelTanggal(donasi.dibuat)} · terakhir diperbarui{" "}
        {labelTanggal(donasi.diperbarui)}
      </p>
    </div>
  );
}

/** Papan peringkat donasi: total bibit per donor, nama disamarkan sejak dari basis data. */
function PeringkatDonasi() {
  const ambil = useServerFn(peringkatDonasi);
  const [data, setData] = useState<RingkasanPeringkat | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const [memuat, setMemuat] = useState(true);

  async function muat() {
    setMemuat(true);
    setGalat(null);
    try {
      const r = await ambil({ data: { batas: PERINGKAT_TAMPIL } });
      if (r.ok) setData(r.data);
      else {
        setData(null);
        setGalat(r.galat);
      }
    } catch {
      setData(null);
      setGalat("Papan peringkat belum dapat dibuka. Coba muat ulang.");
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    void muat();
    // Sekali saat halaman dibuka; tombol "Muat ulang" memanggil ulang.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const daftar = susunPeringkat(data?.daftar ?? []);
  const tertinggi = daftar[0]?.jumlah ?? 0;

  return (
    <section className="mt-8" aria-labelledby="peringkat-title">
      <div className="db-peringkat-kepala">
        <div>
          <h2 id="peringkat-title" className="db-subjudul db-peringkat-judul">
            <Trophy className="h-4 w-4" aria-hidden />
            Peringkat donasi bibit
          </h2>
          <p className="db-lede-kecil">
            Total bibit per donor, nama disamarkan. Angka diambil dari donasi yang sudah tercatat.
          </p>
        </div>
        <button type="button" className="db-tombol" onClick={() => void muat()} disabled={memuat}>
          <RefreshCw className={`h-3.5 w-3.5 ${memuat ? "animate-spin" : ""}`} aria-hidden />
          {memuat ? "Memuat…" : "Muat ulang"}
        </button>
      </div>

      <p className="db-peringkat-ringkas" aria-live="polite">
        <span>{labelJumlahBibit(data?.totalBibit ?? 0)}</span>
        <span>{data?.totalDonasi ?? 0} donasi</span>
        <span>{data?.totalDonor ?? 0} donor</span>
      </p>

      {galat && (
        <p className="db-galat" role="alert">
          {galat}
        </p>
      )}

      {!galat && daftar.length === 0 && (
        <p className="db-lede-kecil">
          {memuat ? "Memuat peringkat…" : "Belum ada donasi tercatat. Jadilah yang pertama."}
        </p>
      )}

      {daftar.length > 0 && (
        <ol className="db-peringkat-list">
          {daftar.map((b) => {
            const medali = medaliPeringkat(b.peringkat);
            return (
              <li
                key={`${b.peringkat}-${b.nama}`}
                className={`db-peringkat-baris${medali ? ` db-peringkat-${medali}` : ""}`}
              >
                <span className="db-peringkat-nomor">{b.peringkat}</span>
                <span className="db-peringkat-nama">
                  <span className="db-peringkat-namajudul">{b.nama}</span>
                  <span className="db-peringkat-bar" aria-hidden>
                    <span className="db-peringkat-isi" style={{ width: `${porsiBar(b.jumlah, tertinggi)}%` }} />
                  </span>
                  <span className="db-peringkat-sub">
                    {b.donasi} donasi
                    {b.terakhir ? ` · terakhir ${labelTanggalSingkat(b.terakhir)}` : ""}
                  </span>
                </span>
                <span className="db-peringkat-angka">{labelJumlahBibit(b.jumlah)}</span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export default function DonasiBibitPage() {
  const kirimDonasi = useServerFn(daftarkanDonasi);
  const bukaProgres = useServerFn(cekDonasi);

  const [form, setForm] = useState({ nama: "", whatsapp: "", jenisBibit: "", jumlah: "", catatan: "" });
  const [galat, setGalat] = useState<string | null>(null);
  const [mengirim, setMengirim] = useState(false);
  const [hasil, setHasil] = useState<DonasiTersimpan | null>(null);

  const [kode, setKode] = useState("");
  const [progres, setProgres] = useState<DonasiTersimpan | null>(null);
  const [galatProgres, setGalatProgres] = useState<string | null>(null);
  const [mencari, setMencari] = useState(false);

  const isi = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function kirim(e: FormEvent) {
    e.preventDefault();
    const cek = validasiDonasi(form);
    if (!cek.ok) {
      setGalat(cek.galat);
      return;
    }
    setGalat(null);
    setMengirim(true);
    try {
      const r = await kirimDonasi({ data: form });
      if (r.ok) {
        setHasil(r.data);
        setKode(r.data.kode);
        setProgres(r.data);
        window.scrollTo({ top: document.getElementById("hasil-donasi")?.offsetTop ?? 0, behavior: "smooth" });
      } else {
        setGalat(r.galat);
      }
    } catch {
      setGalat("Donasi belum terkirim. Coba kirim lagi.");
    } finally {
      setMengirim(false);
    }
  }

  async function cari(e: FormEvent) {
    e.preventDefault();
    if (kode.trim().length < 4) {
      setGalatProgres("Tulis nomor donasi lengkap, contoh RB-2612-K3M7PQ2X.");
      return;
    }
    setGalatProgres(null);
    setMencari(true);
    try {
      const r = await bukaProgres({ data: { kode: kode.trim() } });
      if (r.ok) setProgres(r.data);
      else {
        setProgres(null);
        setGalatProgres(r.galat);
      }
    } catch {
      setProgres(null);
      setGalatProgres("Progres donasi belum dapat dibuka. Coba lagi sebentar.");
    } finally {
      setMencari(false);
    }
  }

  return (
    <Layout>
      <SEO
        siteName={RAKSA_SITE_NAME}
        themeColor={RAKSA_THEME_COLOR}
        title="Donasi Bibit"
        description="Donasi bibit apa saja dan berapa saja untuk Raksa Bumi Garut. Bibit disalurkan ke Dinas Lingkungan Hidup, dapat sertifikat, dan progres penanamannya bisa dicek."
        keywords="donasi bibit Garut, Raksa Bumi Garut, donasi pohon Garut, Dinas Lingkungan Hidup Garut, sertifikat donasi bibit"
        path="/donasi-bibit"
      />
      <div className="db-page mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-6">
        <section className="db-hero">
          <p className="db-kicker">Program unggulan</p>
          <h1 className="db-judul">Donasi Bibit</h1>
          <p className="db-lede">
            Kamu donasi bibit apa saja dan berapa saja. Bibitnya disalurkan ke Dinas Lingkungan Hidup supaya ditanam di
            tempat yang tepat, kamu terima sertifikat, dan progres penanamannya bisa dicek kapan pun lewat nomor donasi.
          </p>
          <ul className="db-badge">
            <li>Jenis bibit bebas</li>
            <li>Jumlah bebas</li>
            <li>Sertifikat dari Raksa Bumi Garut</li>
            <li>Progres tanam tercatat</li>
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="langkah-title">
          <h2 id="langkah-title" className="db-subjudul">
            Alur donasinya
          </h2>
          <ul className="db-langkah">
            {LANGKAH.map(({ Icon, judul, isi: teks }) => (
              <li key={judul} className="db-langkah-kartu">
                <Icon className="h-5 w-5" aria-hidden />
                <p className="db-langkah-judul">{judul}</p>
                <p className="db-langkah-isi">{teks}</p>
              </li>
            ))}
          </ul>
        </section>

        <PeringkatDonasi />

        <section className="mt-8" aria-labelledby="form-title">
          <h2 id="form-title" className="db-subjudul">
            Isi formulir donasi
          </h2>
          <p className="db-lede-kecil">
            Isian ini mencatat niat donasi kamu. Bibitnya diserahkan setelah tim menghubungi lewat nomor WhatsApp di bawah.
          </p>
          <form className="db-form" onSubmit={kirim} noValidate>
            <label className="db-isi">
              <span>Nama lengkap</span>
              <input value={form.nama} onChange={isi("nama")} placeholder="Nama seperti di sertifikat" autoComplete="name" maxLength={80} />
            </label>
            <label className="db-isi">
              <span>Nomor WhatsApp</span>
              <input value={form.whatsapp} onChange={isi("whatsapp")} placeholder="0857xxxxxxx" inputMode="tel" autoComplete="tel" maxLength={20} />
            </label>
            <label className="db-isi db-lebar">
              <span>Jenis bibit</span>
              <input value={form.jenisBibit} onChange={isi("jenisBibit")} placeholder="Tulis sendiri, contoh: bibit kelengkeng" maxLength={120} />
              <span className="db-chip-judul">Atau pilih contoh:</span>
              <span className="db-chip-baris">
                {BIBIT_CONTOH.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`db-chip${form.jenisBibit === b ? " terpilih" : ""}`}
                    onClick={() => setForm((f) => ({ ...f, jenisBibit: b }))}
                  >
                    {b}
                  </button>
                ))}
              </span>
            </label>
            <label className="db-isi">
              <span>Jumlah bibit</span>
              <input value={form.jumlah} onChange={isi("jumlah")} placeholder="12" inputMode="numeric" maxLength={6} />
            </label>
            <label className="db-isi db-lebar">
              <span>Catatan (boleh kosong)</span>
              <textarea value={form.catatan} onChange={isi("catatan")} placeholder="Contoh: bibitnya siap diambil akhir pekan" rows={3} maxLength={400} />
            </label>
            {galat && (
              <p className="db-galat" role="alert">
                {galat}
              </p>
            )}
            <button type="submit" className="na-btn-primary db-kirim" disabled={mengirim}>
              {mengirim ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> : <Sprout className="h-4 w-4" aria-hidden />}
              {mengirim ? "Mengirim…" : "Kirim donasi"}
            </button>
          </form>
        </section>

        {hasil && (
          <section className="mt-8 db-no-print" id="hasil-donasi" aria-labelledby="hasil-title">
            <h2 id="hasil-title" className="db-subjudul">
              Donasi kamu tercatat
            </h2>
            <p className="db-lede-kecil">
              Simpan nomor ini: {hasil.kode}. Nomor ini dipakai untuk cek progres dan mencetak sertifikat.
            </p>
            <div className="db-aksi">
              <button
                type="button"
                className="db-tombol"
                onClick={() => {
                  void navigator.clipboard?.writeText(hasil.kode);
                }}
              >
                <ClipboardCopy className="h-4 w-4" aria-hidden /> Salin nomor
              </button>
              <button type="button" className="db-tombol" onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden /> Cetak sertifikat
              </button>
              <a className="db-tombol" href={waDonasiUrl(hasil)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden /> Lanjut via WhatsApp
              </a>
            </div>
            <div className="mt-5">
              <Sertifikat donasi={hasil} />
            </div>
          </section>
        )}

        <section className="mt-10" aria-labelledby="progres-title">
          <h2 id="progres-title" className="db-subjudul">
            Cek progres donasi
          </h2>
          <p className="db-lede-kecil">
            Masukkan nomor donasi dari sertifikat. Status diisi tim saat bibit disalurkan, ditanam, dan dipantau.
          </p>
          <form className="db-cari" onSubmit={cari} noValidate>
            <input
              value={kode}
              onChange={(e) => setKode(e.target.value)}
              placeholder="RB-2612-K3M7PQ2X"
              aria-label="Nomor donasi"
              maxLength={40}
            />
            <button type="submit" className="na-btn-primary db-kirim" disabled={mencari}>
              {mencari ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> : <Search className="h-4 w-4" aria-hidden />}
              {mencari ? "Mencari…" : "Cek progres"}
            </button>
          </form>
          {galatProgres && (
            <p className="db-galat" role="alert">
              {galatProgres}
            </p>
          )}
          {progres && (
            <div className="mt-4">
              <ProgresDonasi donasi={progres} />
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
