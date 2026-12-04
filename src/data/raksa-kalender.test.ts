import { describe, expect, it } from "vitest";
import { bulanKalender, jenisTanggalKalender } from "./raksa-kalender";
describe("Household sorting calendar", () => {
  it("aligns December 2026 on a Monday-first calendar", () => {
    const cells = bulanKalender(2026, 11);
    expect(cells[0]).toBeNull();
    expect(cells[1]).toBe("2026-12-01");
    expect(cells.filter(Boolean)).toHaveLength(31);
    expect(cells.length % 7).toBe(0);
  });
  it("handles leap-year February", () => expect(bulanKalender(2028, 1).filter(Boolean)).toHaveLength(29));
  it("keeps the proposed routine consistent each week", () => {
    expect(jenisTanggalKalender("2026-12-02")).toBe("kertas");
    expect(jenisTanggalKalender("2026-12-09")).toBe("kertas");
    expect(jenisTanggalKalender("2026-12-06")).toBe("rawat");
  });
});