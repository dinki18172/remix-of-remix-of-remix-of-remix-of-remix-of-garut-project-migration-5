import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import {
  MEDIA_ARCHIVE_ENTRIES,
  MEDIA_ARCHIVE_ID,
  mediaArchiveByFilename,
  mediaArchiveUpsertSql,
} from "./media-archive";

describe("media archive manifest", () => {
  it("archives every media pointer and its bundled original for remix", () => {
    const pointers = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? pointers(path) : entry.name.endsWith(".asset.json") ? [path] : [];
    });
    expect(MEDIA_ARCHIVE_ENTRIES.map(entry => entry.pointer).sort()).toEqual(pointers("src/assets").sort());
    for (const entry of MEDIA_ARCHIVE_ENTRIES) {
      const bytes = readFileSync(entry.pointer.replace(/\.asset\.json$/, ""));
      expect(bytes.byteLength).toBe(entry.size);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(entry.sha256);
    }
  });

  it("records a checksum, a size and a pointer for every file", () => {
    for (const entry of MEDIA_ARCHIVE_ENTRIES) {
      expect(entry.sha256).toMatch(/^[0-9a-f]{64}$/);
      expect(entry.size).toBeGreaterThan(0);
      expect(entry.pointer).toMatch(/^src\/assets\/.+\.asset\.json$/);
      expect(entry.url).toMatch(/^\/__l5e\/assets-v1\/.+/);
    }
  });

  it("never repeats a filename", () => {
    const names = MEDIA_ARCHIVE_ENTRIES.map((entry) => entry.filename);
    expect(new Set(names).size).toBe(names.length);
  });

  it("finds the basecamp community photo by filename", () => {
    const entry = mediaArchiveByFilename("kalamuda-kegiatan-basecamp.jpg");
    expect(entry?.content_type).toBe("image/jpeg");
  });

  it("writes one re-runnable database record", () => {
    const sql = mediaArchiveUpsertSql();
    expect(sql).toContain("public.media_archive");
    expect(sql).toContain(MEDIA_ARCHIVE_ID);
    expect(sql).toContain("on conflict (id) do update");
    expect(sql).toContain("864dfc215a7efefc9bd6c7f36fd46cc9873c6cdf54c477eb51bf4fbd39093c51");
  });
});
