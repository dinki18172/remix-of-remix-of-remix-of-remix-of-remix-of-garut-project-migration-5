import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { PROGRAM_NEMPO } from "@/data/program";

// Owner rule: the Pasar Seni Garut program is presented as a Nempo × Kala Muda
// program, so every place that carries the program's own brand name must read
// "Nempo × Kala Muda" and never the old "Nempo Garut".
const MEREK = "Nempo × Kala Muda";
const LAMA = "Nempo Garut";
const dir = resolve(process.cwd(), "src/program/pasar-seni-garut");

const berkas = [
  "components/SlideHeader.tsx",
  "components/SlideFooter.tsx",
  "slides/Slide01Cover.tsx",
  "slides/Slide02ExecutiveSummary.tsx",
  "slides/Slide04Visi.tsx",
  "slides/Slide18TargetDampak.tsx",
];

describe("Pasar Seni Garut program brand name", () => {
  it.each(berkas)("%s shows the Nempo × Kala Muda brand", (file) => {
    const text = readFileSync(resolve(dir, file), "utf8");
    expect(text).toContain(MEREK);
    expect(text).not.toContain(LAMA);
  });

  it("program listing card labels the program Nempo × Kala Muda", () => {
    const program = PROGRAM_NEMPO.find((p) => p.slug === "pasar-seni-garut");
    expect(program?.mitra).toBe(MEREK);
  });

  it("proposal page metadata carries the Nempo × Kala Muda brand", () => {
    const route = readFileSync(
      resolve(process.cwd(), "src/routes/program.pasar-seni-garut.tsx"),
      "utf8",
    );
    const page = readFileSync(
      resolve(process.cwd(), "src/pages/program-pasar-seni-garut.tsx"),
      "utf8",
    );
    expect(route).toContain(MEREK);
    expect(route).not.toContain(LAMA);
    expect(page).toContain(MEREK);
    expect(page).not.toContain(LAMA);
  });

  it("Raksa Bumi footer line labels the program Nempo × Kala Muda", () => {
    const page = readFileSync(
      resolve(process.cwd(), "src/components/raksa-bumi/footer-raksa.tsx"),
      "utf8",
    );
    expect(page).toContain(`Program ${MEREK}`);
    expect(page).not.toContain(LAMA);
  });
});
