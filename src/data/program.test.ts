import { describe, expect, it } from "vitest";
import { cariProgram, geserSlideProgram, PROGRAM_NEMPO } from "./program";
import {
  RAKSA_BUMI,
  filterProgramGarut,
  raksaBumiConsultUrl,
  raksaBumiRencanaWaUrl,
  rencanaAksiRaksaBumi,
} from "./raksa-bumi";
import manifest from "@/program/pasar-seni-garut/manifest.json";

describe("program Nempo", () => {
  it("Pasar Seni Garut is listed as a locked proposal", () => {
    const p = cariProgram("pasar-seni-garut");
    expect(p?.terkunci).toBe(true);
    expect(PROGRAM_NEMPO.length).toBeGreaterThan(0);
  });

  it("the listed slide count matches the deck including finance and sponsor benefits", () => {
    expect(manifest.length).toBe(47);
    expect(cariProgram("pasar-seni-garut")?.jumlahSlide).toBe(manifest.length);
  });

  it("slide navigation stops at the first and last slide", () => {
    expect(geserSlideProgram(0, -1, 38)).toBe(0);
    expect(geserSlideProgram(37, 1, 38)).toBe(37);
    expect(geserSlideProgram(5, 1, 38)).toBe(6);
  });
});

describe("Garut Beans program", () => {
  it("is listed second and opens its own website under the NEMPO site", () => {
    expect(PROGRAM_NEMPO[1]?.slug).toBe("garut-beans");
    expect(cariProgram("garut-beans")?.tautanWeb).toBe("/garut-beans/");
    expect(cariProgram("garut-beans")?.terkunci).toBe(false);
  });
});

describe("Raksa Bumi Garut program", () => {
  it("is listed in Program as a website named Raksa Bumi Garut without Nempo in its name", () => {
    const p = cariProgram("raksa-bumi");
    expect(p?.judul).toBe("Raksa Bumi Garut");
    expect(p?.tautanWeb).toBe("/raksa-bumi");
    expect(p?.terkunci).toBe(false);
    const text = [p?.judul, p?.mitra, RAKSA_BUMI.nama, RAKSA_BUMI.eyebrow].join(" ").toLowerCase();
    expect(text).not.toContain("nempo");
  });

  it("builds official Nempo WhatsApp consultation links per collaboration track", () => {
    const url = new URL(raksaBumiConsultUrl("csr"));
    expect(url.origin + url.pathname).toBe("https://wa.me/6285724981356");
    expect(url.searchParams.get("text")).toContain("Raksa Bumi Garut");
  });

  it("filters Garut environmental programs by landscape zone and plans tailored actions", () => {
    expect(filterProgramGarut("semua")).toHaveLength(5);
    expect(filterProgramGarut("pesisir").map((p) => p.id)).toEqual(["raksa-basisir"]);
    const rencana = rencanaAksiRaksaBumi("raksa-leuweung", 100);
    expect(rencana.estimasiDampak).toContain("200–300 bibit");
    const wa = new URL(raksaBumiRencanaWaUrl(rencana));
    expect(wa.searchParams.get("text")).toContain("Raksa Leuweung");
    expect(wa.searchParams.get("text")).toContain("100 orang");
  });
});
