import { describe, expect, it } from "vitest";
import { pickGgsLive } from "../../scripts/ggs-hair-studio/ggs-cms-live";

describe("GGS admin CMS data on the site", () => {
  const bundled = { stepMinutes: 60, staff: [{ id: "a" }] };
  it("uses what the admin saved", () => {
    const saved = { stepMinutes: 30, staff: [] };
    expect(pickGgsLive({ jadwal: saved }, "jadwal", bundled)).toBe(saved);
    expect(pickGgsLive({ diskon: [{ id: "x" }] }, "diskon", [])).toEqual([{ id: "x" }]);
  });
  it("keeps the bundled data when nothing valid is saved", () => {
    expect(pickGgsLive({}, "jadwal", bundled)).toBe(bundled);
    expect(pickGgsLive({ jadwal: "rusak" }, "jadwal", bundled)).toBe(bundled);
    expect(pickGgsLive({ diskon: { id: "x" } }, "diskon", [1])).toEqual([1]);
  });
});
