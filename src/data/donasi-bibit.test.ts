import { describe, expect, it } from "vitest";
import { NEMPO_WA_URL } from "@/lib/contact";
import {
  BIBIT_CONTOH,
  DONASI_STATUS,
  KETERANGAN_STATUS,
  LABEL_STATUS,
  PERINGKAT_TAMPIL,
  bersihkanNomor,
  labelJumlahBibit,
  labelTanggal,
  labelTanggalSingkat,
  medaliPeringkat,
  porsiBar,
  sembunyikanNama,
  susunPeringkat,
  normalJumlah,
  teksSertifikat,
  urutanStatus,
  validasiDonasi,
  waDonasiUrl,
  type BarisPeringkat,
} from "./donasi-bibit";

const pesan = (url: string) => decodeURIComponent(url.split("?text=")[1] ?? "");
const sah = (lebih: Partial<Parameters<typeof validasiDonasi>[0]> = {}) =>
  validasiDonasi({ nama: "Asep Sunandar", whatsapp: "085724981356", jenisBibit: "Bibit kopi", jumlah: "12", catatan: "", ...lebih });

describe("donasi bibit Raksa Bumi", () => {
  it("menerima donasi jenis apa pun dengan jumlah bebas", () => {
    const hasil = sah({ jenisBibit: "Bibit mangga arumanis hasil cangkok", jumlah: "7" });
    expect(hasil.ok).toBe(true);
    if (hasil.ok) expect(hasil.data).toMatchObject({ jumlah: 7, jenisBibit: "Bibit mangga arumanis hasil cangkok" });
  });
  it("menolak nama, nomor, jenis bibit, dan jumlah yang tidak sah", () => {
    expect(sah({ nama: "Al" }).ok).toBe(false);
    expect(sah({ whatsapp: "0812" }).ok).toBe(false);
    expect(sah({ jenisBibit: "x" }).ok).toBe(false);
    expect(sah({ jumlah: "0" }).ok).toBe(false);
    expect(sah({ jumlah: "100000" }).ok).toBe(false);
    expect(sah({ jumlah: "2,5" }).ok).toBe(false);
  });
  it("merapikan nomor WhatsApp jadi angka murni", () => {
    expect(bersihkanNomor("+62 857-2498-1356")).toBe("6285724981356");
    expect(bersihkanNomor("0857 2498 1356")).toBe("85724981356");
  });
  it("jumlah hanya bilangan bulat 1 sampai 9999", () => {
    expect(normalJumlah("12")).toBe(12);
    expect(normalJumlah(" 40 ")).toBe(40);
    expect(normalJumlah("1.5")).toBeNull();
    expect(normalJumlah("9999")).toBe(9999);
    expect(normalJumlah("10000")).toBeNull();
  });
  it("contoh bibit boleh dipilih tapi jenis lain tetap bebas", () => {
    expect(BIBIT_CONTOH.length).toBeGreaterThanOrEqual(6);
    expect(sah({ jenisBibit: "Bibit kelengkeng" }).ok).toBe(true);
  });
});

describe("progres dan sertifikat donasi", () => {
  it("status berjalan berurutan: tercatat, disalurkan, ditanam, dipantau", () => {
    expect(DONASI_STATUS).toEqual(["terdaftar", "disalurkan", "ditanam", "dipantau"]);
    expect(DONASI_STATUS.map(urutanStatus)).toEqual([0, 1, 2, 3]);
    for (const s of DONASI_STATUS) {
      expect(LABEL_STATUS[s].length, s).toBeGreaterThan(2);
      expect(KETERANGAN_STATUS[s].length, s).toBeGreaterThan(15);
    }
  });
  it("isi sertifikat menyebut jumlah, jenis bibit, dan penyaluran", () => {
    const t = teksSertifikat({ kode: "RB-2612-K3M7PQ2X", nama: "Asep", jenisBibit: "Bibit kopi", jumlah: 12, dibuat: "2026-12-02T09:00:00.000Z" });
    expect(t.nomor).toBe("RB-2612-K3M7PQ2X");
    expect(t.baris.join(" ")).toContain("12 bibit jenis Bibit kopi");
    expect(t.baris.join(" ")).toContain("Dinas Lingkungan Hidup");
    expect(t.tanggal).toBe("2 Desember 2026");
  });
  it("pesan WhatsApp berisi nomor donasi, bibit, dan jumlah", () => {
    const url = waDonasiUrl({ kode: "RB-2612-K3M7PQ2X", nama: "Asep", jenisBibit: "Bibit kopi", jumlah: 12 });
    expect(url.startsWith(`${NEMPO_WA_URL}?text=`)).toBe(true);
    const isi = pesan(url);
    expect(isi).toContain("Nomor donasi: RB-2612-K3M7PQ2X");
    expect(isi).toContain("Jumlah: 12");
    expect(isi).not.toContain("Rp");
  });
  it("tanggal tidak sah tidak memunculkan teks aneh", () => {
    expect(labelTanggal("bukan-tanggal")).toBe("");
  });
});

describe("papan peringkat donasi bibit", () => {
  const baris = (
    peringkat: number,
    nama: string,
    jumlah: number,
    donasi = 1,
    terakhir = "2026-12-01T00:00:00.000Z",
  ): BarisPeringkat => ({ peringkat, nama, jumlah, donasi, terakhir });

  it("nama donor disamarkan: kata pertama utuh, sisanya inisial", () => {
    expect(sembunyikanNama("Asep Sunandar")).toBe("Asep S.");
    expect(sembunyikanNama("Asep Sunandar Wijaya")).toBe("Asep S. W.");
    expect(sembunyikanNama("Bibit")).toBe("Bibit");
    expect(sembunyikanNama("  asep   sunandar  ")).toBe("asep S.");
  });
  it("penyamaran tidak mengubah nama yang sudah disamarkan", () => {
    expect(sembunyikanNama(sembunyikanNama("Asep Sunandar"))).toBe("Asep S.");
  });
  it("peringkat diurut dari bibit terbanyak lalu dinomori ulang", () => {
    const hasil = susunPeringkat([baris(7, "Cici S.", 40), baris(1, "Asep S.", 120), baris(3, "Bibi T.", 90)]);
    expect(hasil.map((b) => [b.peringkat, b.nama, b.jumlah])).toEqual([
      [1, "Asep S.", 120],
      [2, "Bibi T.", 90],
      [3, "Cici S.", 40],
    ]);
  });
  it("baris berjumlah tidak sah dibuang dan daftar dibatasi", () => {
    const banyak = Array.from({ length: 14 }, (_, i) => baris(i + 1, `Donor ${i}`, (i + 1) * 10));
    const hasil = susunPeringkat([...banyak, baris(99, "Nol S.", 0), baris(98, "Minus S.", -5)]);
    expect(hasil.length).toBe(PERINGKAT_TAMPIL);
    expect(hasil.some((b) => b.jumlah <= 0)).toBe(false);
    expect(hasil[0].jumlah).toBe(140);
    expect(hasil.map((b) => b.peringkat)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });
  it("lencana hanya untuk tiga besar", () => {
    expect(medaliPeringkat(1)).toBe("emas");
    expect(medaliPeringkat(2)).toBe("perak");
    expect(medaliPeringkat(3)).toBe("perunggu");
    expect(medaliPeringkat(4)).toBeNull();
  });
  it("batang pembanding: tertinggi penuh, terkecil tetap kelihatan", () => {
    expect(porsiBar(120, 120)).toBe(100);
    expect(porsiBar(1, 120)).toBeGreaterThanOrEqual(6);
    expect(porsiBar(0, 120)).toBe(0);
    expect(porsiBar(10, 0)).toBe(0);
  });
  it("jumlah bibit dibaca dengan pemisah ribuan Indonesia", () => {
    expect(labelJumlahBibit(1200)).toBe("1.200 bibit");
    expect(labelJumlahBibit(-3)).toBe("0 bibit");
    expect(labelJumlahBibit(7)).toBe("7 bibit");
  });
  it("tanggal pendek dibaca dalam zona UTC", () => {
    expect(labelTanggalSingkat("2026-12-02T09:00:00.000Z")).toBe("2 Des 2026");
    expect(labelTanggalSingkat("bukan-tanggal")).toBe("");
  });
});
