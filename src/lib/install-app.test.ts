import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";
import { BANNER_SNOOZE_DAYS, isBannerSnoozed, isIos, useInstallApp } from "./install-app";

const DAY = 24 * 60 * 60 * 1000;

describe("install banner snooze", () => {
  it("shows the banner when it was never closed", () => {
    expect(isBannerSnoozed(null, Date.now())).toBe(false);
  });
  it("keeps the banner hidden for 3 days after closing", () => {
    expect(BANNER_SNOOZE_DAYS).toBe(3);
    const closed = 1_000_000_000_000;
    expect(isBannerSnoozed(closed, closed + 2 * DAY)).toBe(true);
  });
  it("shows the banner again after 3 days", () => {
    const closed = 1_000_000_000_000;
    expect(isBannerSnoozed(closed, closed + 3 * DAY + 1)).toBe(false);
  });
});

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

function offer(outcome: "accepted" | "dismissed", fails = false) {
  const event = new Event("beforeinstallprompt", { cancelable: true });
  const prompt = fails ? vi.fn().mockRejectedValue(new Error("Unavailable")) : vi.fn().mockResolvedValue(undefined);
  Object.assign(event, { prompt, userChoice: Promise.resolve({ outcome }) });
  act(() => { window.dispatchEvent(event); });
  return prompt;
}

describe("browser installation", () => {
  it("opens the guide when the browser has no install offer", async () => {
    const { result } = renderHook(useInstallApp);
    await act(async () => { await result.current.install(); });
    expect(result.current.guideOpen).toBe(true);
    expect(result.current.installed).toBe(false);
  });

  it("does not reuse a dismissed browser offer", async () => {
    const { result } = renderHook(useInstallApp);
    const prompt = offer("dismissed");
    await act(async () => { await result.current.install(); });
    await act(async () => { await result.current.install(); });
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(result.current.canPrompt).toBe(false);
    expect(result.current.guideOpen).toBe(true);
    expect(result.current.installed).toBe(false);
  });

  it("shows the alternative guide when the browser rejects installation", async () => {
    const { result } = renderHook(useInstallApp);
    offer("dismissed", true);
    await act(async () => { await result.current.install(); });
    expect(result.current.guideOpen).toBe(true);
    expect(result.current.installing).toBe(false);
    expect(result.current.canPrompt).toBe(false);
  });

  it("recognizes iPad desktop mode for the Safari guide", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) Safari/605.1.15", maxTouchPoints: 5 });
    expect(isIos()).toBe(true);
  });

  it("marks an accepted installation across banner remounts", async () => {
    const { result, unmount } = renderHook(useInstallApp);
    const prompt = offer("accepted");
    await act(async () => { await result.current.install(); });
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(result.current.installed).toBe(true);
    expect(result.current.guideOpen).toBe(false);
    unmount();
    expect(renderHook(useInstallApp).result.current.installed).toBe(true);
  });
});
