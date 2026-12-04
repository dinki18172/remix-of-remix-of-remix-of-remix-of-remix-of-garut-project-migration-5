import { describe, expect, it } from "vitest";
import { BARIS_MENU_RAKSA, KOLOM_MENU_RAKSA, halamanMenuRaksa } from "./raksa-menu-pages";

describe("Raksa menu pagination", () => {
  it("uses five menus per row", () => {
    expect(KOLOM_MENU_RAKSA).toBe(5);
  });
  it("allows only two rows per slide", () => {
    expect(BARIS_MENU_RAKSA).toBe(2);
    expect(halamanMenuRaksa(Array.from({ length: 21 }, (_, i) => i)).map((p) => p.length)).toEqual([10, 10, 1]);
  });
  it("keeps overflow menus in order on the next slide without loss", () => {
    const items = Array.from({ length: 13 }, (_, i) => `menu-${i}`);
    const pages = halamanMenuRaksa(items);
    expect(pages[1]).toEqual(["menu-10", "menu-11", "menu-12"]);
    expect(pages.flat()).toEqual(items);
  });
});