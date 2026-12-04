import { describe, expect, it } from "vitest";
import {
  weddingMoodConsultUrl,
  weddingToneByKey,
  weddingTones,
  type ToneKey,
} from "./wedding-concepts";

describe("wedding concept studio", () => {
  it("shows four tones, each with swatch colors", () => {
    expect(weddingTones).toHaveLength(4);
    for (const tone of weddingTones) {
      expect(tone.hexes.length).toBeGreaterThan(2);
      for (const hex of tone.hexes) {
        expect(hex).toMatch(/^#[0-9a-f]{6}$/);
      }
    }
  });

  it("sends the chosen tone to the official WhatsApp number", () => {
    const tone = weddingTones[2];
    if (!tone) throw new Error("Missing wedding tone");
    const url = new URL(weddingMoodConsultUrl({ tone }));
    expect(url.origin + url.pathname).toBe("https://wa.me/6285724981356");
    const text = url.searchParams.get("text") ?? "";
    expect(text).toContain(`Tone warna: ${tone.name}`);
  });

  it("leaves pelaminan, outfit and makeup choices out of the consultation message", () => {
    for (const tone of weddingTones) {
      const text = new URL(weddingMoodConsultUrl({ tone })).searchParams.get("text") ?? "";
      expect(text).not.toContain("Pelaminan/dekor:");
      expect(text).not.toContain("Kebaya:");
      expect(text).not.toContain("Gaun:");
      expect(text).not.toContain("Busana pria:");
      expect(text).not.toContain("Makeup:");
    }
  });

  it("looks a tone up by key and rejects unknown keys", () => {
    expect(weddingToneByKey("sage").name).toBe("Sage & Ivory");
    expect(() => weddingToneByKey("nope" as ToneKey)).toThrow("Unknown tone key: nope");
  });
});
