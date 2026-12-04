import { describe, expect, it } from "vitest";
import { tampilkanRusa } from "./deer-visibility";
import { mainNavItems } from "@/data/main-nav-items";
describe("Nempo deer boundaries", () => {
  it("keeps deer in the main Nempo website", () => {
    expect(tampilkanRusa("/")).toBe(true);
    expect(tampilkanRusa("/portofolio")).toBe(true);
  });
  it("shows both the Client Access menu and the program list", () => {
    expect(tampilkanRusa("/client-access")).toBe(true);
    expect(tampilkanRusa("/program")).toBe(true);
    expect(tampilkanRusa("/program?jenis=event")).toBe(true);
    expect(tampilkanRusa("/program/")).toBe(true);
  });
  it("enables deer for every main menu destination", () => {
    for (const item of mainNavItems) expect(tampilkanRusa(item.href)).toBe(true);
  });
  it("shows deer on Penginapan", () => {
    expect(tampilkanRusa("/penginapan")).toBe(true);
  });
  it("hides deer inside program content", () => {
    expect(tampilkanRusa("/program/pasar-seni-garut")).toBe(false);
    expect(tampilkanRusa("/pasar-seni-garut-2026")).toBe(false);
  });
  it("hides deer throughout Raksa", () => {
    expect(tampilkanRusa("/raksa-bumi")).toBe(false);
    expect(tampilkanRusa("/raksa-bumi/jual-sampah")).toBe(false);
    expect(tampilkanRusa("/raksa-bumi/raksa-cai")).toBe(false);
  });
  it("hides deer throughout Garut Beans", () => {
    expect(tampilkanRusa("/garut-beans")).toBe(false);
    expect(tampilkanRusa("/garut-beans/menu?jenis=kopi")).toBe(false);
  });
  it("hides deer throughout GGS", () => {
    expect(tampilkanRusa("/ggs-hair-studio")).toBe(false);
    expect(tampilkanRusa("/ggs-hair-studio/booking#layanan")).toBe(false);
  });
});