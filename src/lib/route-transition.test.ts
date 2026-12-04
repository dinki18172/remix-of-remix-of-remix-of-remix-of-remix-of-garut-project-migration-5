import { describe, expect, it } from "vitest";
import { jenisTransisiRute, shouldShowTransition } from "./route-transition";

describe("shouldShowTransition", () => {
  it("shows when moving to another menu", () => {
    expect(shouldShowTransition("/", "/portofolio")).toBe(true);
    expect(shouldShowTransition("/portofolio", "/event")).toBe(true);
  });
  it("does not show when staying on the same page", () => {
    expect(shouldShowTransition("/event", "/event")).toBe(false);
  });
  it("does not stack on the home opening screen", () => {
    expect(shouldShowTransition("/event", "/")).toBe(false);
  });
  it("skips CMS and Garut Beans", () => {
    expect(shouldShowTransition("/", "/cms")).toBe(false);
    expect(shouldShowTransition("/cms/acara", "/portofolio")).toBe(false);
    expect(shouldShowTransition("/program", "/garut-beans")).toBe(false);
  });
  it("never shows Nempo loading inside or entering Raksa Bumi Garut", () => {
    expect(shouldShowTransition("/", "/raksa-bumi")).toBe(false);
    expect(shouldShowTransition("/raksa-bumi", "/raksa-bumi/produk")).toBe(false);
    expect(shouldShowTransition("/raksa-bumi", "/donasi-bibit")).toBe(false);
    expect(shouldShowTransition("/raksa-bumi/produk", "/raksa-bumi")).toBe(false);
    expect(shouldShowTransition("/raksa-bumi/produk", "/program")).toBe(false);
  });
});

describe("jenisTransisiRute", () => {
  it("uses Raksa Bumi loader for Raksa Bumi subpages and Donasi Bibit", () => {
    expect(jenisTransisiRute("/raksa-bumi", "/raksa-bumi/produk")).toBe("raksa");
    expect(jenisTransisiRute("/raksa-bumi/produk", "/raksa-bumi/titik-sampah")).toBe("raksa");
    expect(jenisTransisiRute("/raksa-bumi", "/donasi-bibit")).toBe("raksa");
    expect(jenisTransisiRute("/donasi-bibit", "/raksa-bumi/program")).toBe("raksa");
    expect(jenisTransisiRute("/", "/raksa-bumi/produk")).toBe("raksa");
  });
  it("does not stack a transition over Raksa Bumi home opening screen", () => {
    expect(jenisTransisiRute("/", "/raksa-bumi")).toBe("none");
    expect(jenisTransisiRute("/raksa-bumi/produk", "/raksa-bumi")).toBe("none");
  });
  it("keeps Nempo transition for Nempo pages only", () => {
    expect(jenisTransisiRute("/", "/portofolio")).toBe("nempo");
    expect(jenisTransisiRute("/raksa-bumi", "/program")).toBe("none");
  });
});
