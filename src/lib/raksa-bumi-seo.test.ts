import { describe, expect, it } from "vitest";
import { RAKSA_THEME_COLOR, adalahHalamanRaksa, judulRaksa, metaRaksa } from "./raksa-bumi-seo";

describe("adalahHalamanRaksa", () => {
  it("mengenali beranda, subhalaman Raksa Bumi, dan Donasi Bibit", () => {
    expect(adalahHalamanRaksa("/raksa-bumi")).toBe(true);
    expect(adalahHalamanRaksa("/raksa-bumi/")).toBe(true);
    expect(adalahHalamanRaksa("/raksa-bumi/produk?ref=wa")).toBe(true);
    expect(adalahHalamanRaksa("/raksa-bumi/raksa-leuweung#detail")).toBe(true);
    expect(adalahHalamanRaksa("/donasi-bibit")).toBe(true);
  });

  it("tidak mencocokkan halaman di luar Raksa Bumi", () => {
    expect(adalahHalamanRaksa("/")).toBe(false);
    expect(adalahHalamanRaksa("/program")).toBe(false);
    expect(adalahHalamanRaksa("/garut-beans")).toBe(false);
    expect(adalahHalamanRaksa("/raksa-bumi-lain")).toBe(false);
  });
});

describe("judulRaksa dan metaRaksa", () => {
  it("menjaga nama Raksa Bumi Garut tanpa menempelkan Nempo", () => {
    expect(judulRaksa("Produk Daur Ulang")).toBe("Produk Daur Ulang — Raksa Bumi Garut");
    expect(judulRaksa("Raksa Bumi Garut — Gerakan Lingkungan")).toBe("Raksa Bumi Garut — Gerakan Lingkungan");
    expect(judulRaksa("Produk Daur Ulang").toLowerCase()).not.toContain("nempo");
  });

  it("menghasilkan tag SEO lengkap beridentitas Raksa Bumi Garut", () => {
    const meta = metaRaksa({
      title: "Donasi Bibit",
      description: "Donasi bibit pohon untuk Garut bersama Raksa Bumi Garut.",
    });
    const byName = (k: string) => meta.find((m) => "name" in m && m.name === k)?.content;
    const byProp = (k: string) => meta.find((m) => "property" in m && m.property === k)?.content;

    expect(meta.find((m) => "title" in m)?.title).toBe("Donasi Bibit — Raksa Bumi Garut — Nempo.id");
    expect(byProp("og:site_name")).toBe("Nempo.id");
    expect(byName("author")).toBe("Nempo.id");
    expect(byName("theme-color")).toBe(RAKSA_THEME_COLOR);
    expect(byProp("og:title")).toBe("Donasi Bibit — Raksa Bumi Garut — Nempo.id");
    expect(byName("twitter:title")).toBe("Donasi Bibit — Raksa Bumi Garut — Nempo.id");
  });

  it("menambahkan noindex bila diminta", () => {
    const meta = metaRaksa({ title: "Program", description: "Tidak ditemukan.", noIndex: true });
    expect(meta.find((m) => "name" in m && m.name === "robots")?.content).toBe("noindex, nofollow");
  });
});