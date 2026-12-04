import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BANNER_DISMISS_KEY } from "@/lib/install-app";
import { DownloadAppBanner } from "./download-app-banner";
import { InstallAppBanner } from "./install-app-banner";

const BANNER = "Download aplikasi Nempo";

describe("download app banner close button", () => {
  afterEach(() => { cleanup(); localStorage.clear(); });

  it("closes the banner and remembers the choice", async () => {
    render(<DownloadAppBanner />);
    await screen.findByRole("region", { name: BANNER });
    fireEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(screen.queryByRole("region", { name: BANNER })).toBeNull();
    expect(Number(localStorage.getItem(BANNER_DISMISS_KEY))).toBeGreaterThan(0);
  });

  it("stays hidden when the banner was closed recently", async () => {
    localStorage.setItem(BANNER_DISMISS_KEY, String(Date.now()));
    render(<DownloadAppBanner />);
    await act(async () => { await Promise.resolve(); });
    expect(screen.queryByRole("region", { name: BANNER })).toBeNull();
  });

  it("keeps the shared offer dismissed after leaving and reopening a page", async () => {
    const firstPage = render(<InstallAppBanner />);
    await screen.findByRole("region", { name: BANNER });
    fireEvent.click(screen.getByRole("button", { name: "Tutup" }));
    firstPage.unmount();
    render(<InstallAppBanner />);
    await act(async () => { await Promise.resolve(); });
    expect(screen.queryByRole("region", { name: BANNER })).toBeNull();
    expect(Number(localStorage.getItem(BANNER_DISMISS_KEY))).toBeGreaterThan(0);
  });
});
