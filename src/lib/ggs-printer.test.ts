import { describe, expect, it, vi } from "vitest";
import { GgsPrinter, PRINTER_SERVICES, rasterEscPos, type BluetoothApi } from "./ggs-printer";

function fixture() {
  const write = vi.fn(async (_data: Uint8Array) => {});
  const device = {
    name: "GGS Thermal", gatt: { connected: true, connect: vi.fn(async () => ({
      getPrimaryService: vi.fn(async () => ({ getCharacteristics: async () => [{ properties: { write: true, writeWithoutResponse: false }, writeValueWithResponse: write, writeValueWithoutResponse: write }] })),
    })), disconnect: vi.fn() }, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  };
  const api: BluetoothApi = { requestDevice: vi.fn(async () => device) };
  return { api, device, write };
}
describe("GGS BLE printer", () => {
  it("connects a writable printer and clears state on disconnect", async () => {
    const { api, device } = fixture(); const printer = new GgsPrinter();
    await printer.connect(api);
    expect(api.requestDevice).toHaveBeenCalledWith({ acceptAllDevices: true, optionalServices: PRINTER_SERVICES });
    expect(printer.snapshot().name).toBe("GGS Thermal");
    printer.disconnect(); expect(device.gatt.disconnect).toHaveBeenCalled(); expect(printer.snapshot().name).toBe("");
  });
  it("sends bytes in sequential 20-byte chunks without truncation", async () => {
    const { api, write } = fixture(); const printer = new GgsPrinter(); await printer.connect(api);
    const data = Uint8Array.from({ length: 45 }, (_, i) => i);
    await printer.print(async () => data);
    expect(write.mock.calls.map(([chunk]) => chunk.length)).toEqual([20, 20, 5]);
    expect(write.mock.calls.flatMap(([chunk]) => Array.from(chunk))).toEqual(Array.from(data));
    expect(printer.snapshot().printing).toBe(false);
  });
  it("does not send a receipt without a connection", async () => {
    const printer = new GgsPrinter(); const makeData = vi.fn(async () => new Uint8Array());
    await printer.print(makeData); expect(makeData).not.toHaveBeenCalled();
  });
  it("handles cancellation and missing browser support without throwing", async () => {
    const printer = new GgsPrinter(); await printer.connect(undefined); expect(printer.snapshot().name).toBe("");
    await printer.connect({ requestDevice: async () => { throw new DOMException("Cancelled", "NotFoundError"); } });
    expect(printer.snapshot().connecting).toBe(false); expect(printer.snapshot().name).toBe("");
  });
  it("encodes black pixels, leaving white and transparent pixels unprinted", () => {
    const pixels = new Uint8ClampedArray([0,0,0,255, 255,255,255,255, 0,0,0,0, 0,0,0,255]);
    const data = rasterEscPos(pixels, 4, 1);
    expect(Array.from(data.slice(0, 10))).toEqual([27,64,29,118,48,0,1,0,1,0]);
    expect(data[10]).toBe(144);
    expect(Array.from(data.slice(-5))).toEqual([27,100,4,10,10]);
  });
});