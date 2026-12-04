import { describe, expect, it } from "vitest";
import { kunciSesi, kunciSesiRaksa, cocokkanKataSandiRaksa } from "./raksa-password.server";
import { vi } from "vitest";

vi.mock("./program-access.server", () => ({
  cocokkanKodeProgram: (program: string, code: string) => program === "pasar-seni-garut" && code === "test-proposal-code",
}));

describe("Raksa remix access", () => {
  it("uses the Pasar Seni proposal code without user-configured Raksa secrets", () => {
    expect(cocokkanKataSandiRaksa("test-proposal-code")).toBe(true);
    expect(cocokkanKataSandiRaksa("wrong-code")).toBe(false);
  });

  it("uses a separate stable session key from the automatically managed credential", () => {
    const key = kunciSesiRaksa("test-managed-key");
    expect(key).toBe(kunciSesiRaksa("test-managed-key"));
    expect(key).not.toBe(kunciSesi("test-managed-key"));
    expect(key).not.toBe(kunciSesiRaksa("other-test-managed-key"));
    expect(() => kunciSesiRaksa("")).toThrow();
  });
});

describe("Raksa Bumi session key", () => {
  it("derives a signing key the session library accepts from a short secret", () => {
    const key = kunciSesi("abc");
    expect(key).toMatch(/^[0-9a-f]{64}$/);
    expect(key.length).toBeGreaterThanOrEqual(32);
  });

  it("is stable for one secret and different for another", () => {
    expect(kunciSesi("abc")).toBe(kunciSesi("abc"));
    expect(kunciSesi("abcd")).not.toBe(kunciSesi("abc"));
  });
});
