import { describe, expect, it } from "vitest";
import { cariProgram } from "./program";
import {
  KONTEN_SANGGAR_TAHUN_BARU,
  KOMPOSISI_PENARI_TAHUN_BARU,
  TOTAL_PENARI_TAHUN_BARU,
  PARADE_TARI_NUSANTARA,
  RUANG_LINGKUP_TAHUN_BARU,
  SLIDE_TAHUN_BARU,
  TAHUN_BARU_BUDAYA,
  WHATSAPP_SADULI_TAHUN_BARU,
  proposalTahunBaruWaUrl,
} from "./tahun-baru-budaya";

describe("Penawaran pertunjukan Gema Budaya Nusantara untuk klien", () => {
  it("terdaftar sebagai konsep pertunjukan untuk klien dengan jumlah slide sesuai dek", () => {
    const p = cariProgram(TAHUN_BARU_BUDAYA.slug);
    expect(p).toBeDefined();
    expect(p?.terkunci).toBe(true);
    expect(p?.dokumen).toBe("konsep");
    expect(p?.jumlahSlide).toBe(SLIDE_TAHUN_BARU.length);
    expect(SLIDE_TAHUN_BARU.length).toBe(14);
    expect(RUANG_LINGKUP_TAHUN_BARU.jenis).toBe("penawaran-pertunjukan");
    expect(RUANG_LINGKUP_TAHUN_BARU.bukanProposalEO).toBe(true);
    expect(RUANG_LINGKUP_TAHUN_BARU.audiens).toEqual(["klien"]);
    expect(TAHUN_BARU_BUDAYA.penyelenggara).toBe("Saduli Ragap Present");
    expect(TAHUN_BARU_BUDAYA.lokasi).toContain("Hotel Harmoni Garut");
  });

  it("tidak membawa kembali slide RAB, sponsor, izin, atau rundown EO", () => {
    const ids: string[] = SLIDE_TAHUN_BARU.map((s) => s.id);
    expect(ids).not.toContain("rab-produksi");
    expect(ids).not.toContain("rab-operasional");
    expect(ids).not.toContain("sponsor");
    expect(ids).not.toContain("operasional");
    expect(ids).not.toContain("rundown");
  });

  it("menetapkan 5 penari laki-laki", () => {
    expect(KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki).toBe(5);
  });

  it("menetapkan 7 penari perempuan", () => {
    expect(KOMPOSISI_PENARI_TAHUN_BARU.perempuan).toBe(7);
  });

  it("menghitung satu tim berisi 12 penari", () => {
    expect(TOTAL_PENARI_TAHUN_BARU).toBe(12);
  });

  it("memuat tepat lima tarian dari daerah yang diminta", () => {
    expect(PARADE_TARI_NUSANTARA).toHaveLength(5);
    expect(PARADE_TARI_NUSANTARA.map((t) => t.wilayah)).toEqual([
      "Papua", "Sumatera Barat", "Bali", "Jawa Tengah", "Jawa Barat",
    ]);
    expect(PARADE_TARI_NUSANTARA.every((t) => t.usulan)).toBe(true);
  });

  it("judul lagu Jawa Tengah adalah Lestari", () => {
    const jawaTengah = PARADE_TARI_NUSANTARA.find((t) => t.wilayah === "Jawa Tengah");
    expect(jawaTengah?.lagu).toBe("Lestari");
  });

  it("nama tarian Bali adalah Tari Kecak", () => {
    const bali = PARADE_TARI_NUSANTARA.find((t) => t.wilayah === "Bali");
    expect(bali?.tarian).toBe("Tari Kecak");
  });

  it("nama tarian Jawa Tengah adalah Tari Rama Sinta", () => {
    const jawaTengah = PARADE_TARI_NUSANTARA.find((t) => t.wilayah === "Jawa Tengah");
    expect(jawaTengah?.tarian).toBe("Tari Rama Sinta");
  });

  it("judul lagu Jawa Barat adalah Manuk Dadali", () => {
    const jawaBarat = PARADE_TARI_NUSANTARA.find((t) => t.wilayah === "Jawa Barat");
    expect(jawaBarat?.lagu).toBe("Manuk Dadali");
  });

  it("nama tarian Jawa Barat adalah Tari Jaipong Kreasi", () => {
    const jawaBarat = PARADE_TARI_NUSANTARA.find((t) => t.wilayah === "Jawa Barat");
    expect(jawaBarat?.tarian).toBe("Tari Jaipong Kreasi");
  });

  it("setiap bagian kolaborasi memiliki bahan diskusi yang lengkap", () => {
    for (const [bagian, items] of Object.entries(KONTEN_SANGGAR_TAHUN_BARU)) {
      expect(items.length, bagian).toBeGreaterThanOrEqual(3);
      for (const item of items) {
        expect(item.label.length).toBeGreaterThan(0);
        expect(item.judul.length).toBeGreaterThan(0);
        expect(item.isi.length).toBeGreaterThan(0);
      }
    }
  });

  it("tidak memuat slide Bahan Diskusi", () => {
    expect(SLIDE_TAHUN_BARU.map((slide) => slide.id)).not.toContain("persiapan");
  });

  it("tidak memuat slide Alur Kolaborasi", () => {
    expect(SLIDE_TAHUN_BARU.map((slide) => slide.id)).not.toContain("alur");
  });

  it("tidak memuat slide Proses Kreatif", () => {
    expect(SLIDE_TAHUN_BARU.map((slide) => slide.id)).not.toContain("latihan");
  });

  it("tidak memuat slide Kesepakatan Kreatif", () => {
    expect(SLIDE_TAHUN_BARU.map((slide) => slide.id)).not.toContain("kesepakatan");
  });

  it("tidak memuat slide Dokumentasi & Atribusi", () => {
    expect(SLIDE_TAHUN_BARU.map((slide) => slide.id)).not.toContain("dokumentasi");
  });

  it("semua slide mempunyai identitas unik", () => {
    const ids = SLIDE_TAHUN_BARU.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("kontak proposal adalah WhatsApp Saduli 082128028676", () => {
    expect(WHATSAPP_SADULI_TAHUN_BARU.nomor).toBe("082128028676");
  });

  it("tautan WhatsApp mengundang talent atau sanggar melalui kontak resmi", () => {
    const url = new URL(proposalTahunBaruWaUrl());
    expect(url.origin + url.pathname).toBe("https://wa.me/6282128028676");
    const pesan = url.searchParams.get("text") ?? "";
    expect(pesan).toContain("Gema Budaya Nusantara");
    expect(pesan).toContain("memesan");
  });
});

import { HARGA_PAKET_TAHUN_BARU } from "./tahun-baru-budaya";
describe("paket", () => {
  it("harga paket Rp7.500.000", () => {
    expect(HARGA_PAKET_TAHUN_BARU).toBe(7_500_000);
  });
});
