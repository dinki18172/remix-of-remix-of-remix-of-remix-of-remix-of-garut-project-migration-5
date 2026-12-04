import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { eventPortfolioItems } from "@/data/event-portfolio";

const manualRestore = readFileSync(
  `${process.cwd()}/database/restore-after-remix.sql`,
  "utf8",
);
const contentRestore = readFileSync("database/site-content-seed.sql", "utf8");

describe("pemulihan konten bawaan setelah remix", () => {
  it("memuat setiap acara bawaan di pemulihan manual", () => {
    for (const item of eventPortfolioItems) {
      expect(manualRestore).toContain(`'${item.id}'`);
    }
  });

  it("tidak menimpa acara yang sudah diubah admin", () => {
    expect(manualRestore).toContain("on conflict (slug) do nothing;");
  });
  it("menyediakan pemulihan untuk banner, mitra, acara, arsip, tour dan daftar harga", () => {
    for (const table of ["banners", "partners", "portfolio_events", "events", "media_archive", "page_content", "team_base_prices"]) {
      expect(contentRestore.toLowerCase()).toContain(`insert into public.${table}`);
    }
  });
  it("tidak menanam akun, data pelanggan atau izin akses dalam konten bawaan", () => {
    expect(contentRestore).not.toMatch(/auth\.users|public\.(user_roles|profiles|team_private_details|community_applications|event_tickets|lomba_pendaftaran)\b/i);
  });
});
