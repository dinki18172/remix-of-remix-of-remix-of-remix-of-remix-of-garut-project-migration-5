import { GGS_KONTAK, KETERANGAN_POIN, type Struk } from "@/lib/ggs-struk";
import { rupiah } from "@/lib/ggs-kasir";

// Web Bluetooth supports BLE/GATT, not classic Bluetooth serial printers.
export const PRINTER_SERVICES = [
  "0000ffe0-0000-1000-8000-00805f9b34fb",
  "0000ff00-0000-1000-8000-00805f9b34fb",
  "000018f0-0000-1000-8000-00805f9b34fb",
];
type Characteristic = {
  properties: { write: boolean; writeWithoutResponse: boolean };
  writeValueWithResponse(data: Uint8Array): Promise<void>;
  writeValueWithoutResponse(data: Uint8Array): Promise<void>;
};
type Device = {
  name?: string;
  gatt?: { connected: boolean; connect(): Promise<{ getPrimaryService(uuid: string): Promise<{ getCharacteristics(): Promise<Characteristic[]> }> }>; disconnect(): void };
  addEventListener(event: string, listener: () => void): void;
  removeEventListener(event: string, listener: () => void): void;
};
export type BluetoothApi = { requestDevice(options: { acceptAllDevices: boolean; optionalServices: string[] }): Promise<Device> };
export function bluetoothApi(): BluetoothApi | undefined {
  return (navigator as Navigator & { bluetooth?: BluetoothApi }).bluetooth;
}
type PrinterState = { name: string; connecting: boolean; printing: boolean; message: string };
const INITIAL: PrinterState = { name: "", connecting: false, printing: false, message: "" };

export class GgsPrinter {
  private device: Device | null = null;
  private characteristic: Characteristic | null = null;
  private listeners = new Set<() => void>();
  private state = INITIAL;
  snapshot = () => this.state;
  serverSnapshot = () => INITIAL;
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  private update(patch: Partial<PrinterState>) { this.state = { ...this.state, ...patch }; this.listeners.forEach((fn) => fn()); }
  private disconnected = () => {
    this.characteristic = null;
    this.update({ name: "", message: "Printer terputus. Hubungkan kembali sebelum mencetak." });
  };
  async connect(api: BluetoothApi | undefined) {
    if (this.state.connecting || this.state.printing) return;
    if (!api) {
      this.update({ message: "Browser ini tidak mendukung Bluetooth langsung. Gunakan Chrome Android dengan printer BLE, atau sambungkan printer lewat pengaturan perangkat lalu gunakan Cetak biasa." });
      return;
    }
    this.update({ connecting: true, message: "" });
    try {
      const device = await api.requestDevice({ acceptAllDevices: true, optionalServices: PRINTER_SERVICES });
      if (!device.gatt) throw new Error("BLE tidak tersedia");
      this.disconnect();
      this.device = device;
      device.addEventListener("gattserverdisconnected", this.disconnected);
      const server = await device.gatt.connect();
      for (const uuid of PRINTER_SERVICES) {
        try {
          const service = await server.getPrimaryService(uuid);
          const chars = await service.getCharacteristics();
          this.characteristic = chars.find((c) => c.properties.write || c.properties.writeWithoutResponse) ?? null;
          if (this.characteristic) break;
        } catch { /* Try the next supported thermal-printer service. */ }
      }
      if (!this.characteristic) throw new Error("Layanan cetak tidak cocok");
      this.update({ name: device.name || "Printer Bluetooth", message: "" });
    } catch (error) {
      this.disconnect();
      this.update({ message: error instanceof Error && error.name === "NotFoundError"
        ? "Pemilihan printer dibatalkan atau printer tidak ditemukan."
        : "Printer belum bisa dihubungkan. Pastikan printer menyala dan mendukung BLE ESC/POS; untuk printer Bluetooth biasa gunakan Cetak biasa." });
    } finally { this.update({ connecting: false }); }
  }
  disconnect() {
    this.device?.removeEventListener("gattserverdisconnected", this.disconnected);
    this.device?.gatt?.disconnect();
    this.device = null; this.characteristic = null;
    this.update({ name: "", message: "" });
  }
  async print(makeData: () => Promise<Uint8Array>) {
    if (this.state.printing) return;
    const char = this.characteristic;
    if (!char || !this.device?.gatt?.connected) { this.disconnected(); return; }
    this.update({ printing: true, message: "Mengirim struk ke printer…" });
    try {
      const data = await makeData();
      // 20 bytes fits the default BLE MTU. Serial writes prevent interleaving receipts.
      for (let offset = 0; offset < data.length; offset += 20) {
        if (!this.device?.gatt?.connected) throw new Error("Disconnected");
        const chunk = data.slice(offset, offset + 20);
        if (char.properties.write) await char.writeValueWithResponse(chunk);
        else {
          await char.writeValueWithoutResponse(chunk);
          await new Promise((resolve) => setTimeout(resolve, 15));
        }
      }
      this.update({ message: "Struk sudah dikirim ke printer." });
    } catch {
      this.update({ message: "Pengiriman struk gagal atau terputus. Periksa hasil cetak sebelum mencoba lagi agar tidak tercetak dua kali." });
    } finally { this.update({ printing: false }); }
  }
}
export const ggsPrinter = new GgsPrinter();

/** ESC/POS GS v 0 monochrome raster, followed by paper feed. */
export function rasterEscPos(rgba: Uint8ClampedArray, width: number, height: number) {
  const stride = Math.ceil(width / 8);
  const output = new Uint8Array(10 + stride * height + 5);
  output.set([27, 64, 29, 118, 48, 0, stride & 255, stride >> 8, height & 255, height >> 8]);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const p = (y * width + x) * 4;
    const brightness = ((rgba[p] ?? 255) + (rgba[p + 1] ?? 255) + (rgba[p + 2] ?? 255)) / 3;
    if ((rgba[p + 3] ?? 0) > 128 && brightness < 160) {
      const index = 10 + y * stride + Math.floor(x / 8);
      output[index] = (output[index] ?? 0) | (128 >> (x % 8));
    }
  }
  output.set([27, 100, 4, 10, 10], 10 + stride * height);
  return output;
}

export async function receiptBytes(s: Struk): Promise<Uint8Array> {
  const canvas = document.createElement("canvas");
  canvas.width = 384; canvas.height = 20000;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Struk tidak bisa dibuat");
  ctx.fillStyle = "white"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black"; ctx.font = "20px monospace";
  let y = 26;
  const line = (text: string, center = false, bold = false) => {
    ctx.font = `${bold ? "bold " : ""}20px monospace`;
    ctx.textAlign = center ? "center" : "left";
    const words = text.replace(/[\r\n\t]/g, " ").split(/\s+/);
    let row = "";
    for (const word of words) {
      for (const part of word.match(/.{1,28}/g) ?? []) {
        if (ctx.measureText(`${row} ${part}`).width > 352 && row) { ctx.fillText(row, center ? 192 : 16, y); y += 26; row = ""; }
        row = row ? `${row} ${part}` : part;
      }
    }
    ctx.fillText(row, center ? 192 : 16, y); y += 26;
  };
  const rule = () => { line("----------------------------", true); };
  try {
    const img = new Image(); img.src = "/ggs-hair-studio/ggs-logo-192.png";
    await img.decode(); ctx.drawImage(img, 136, y, 112, 112); y += 144;
  } catch { /* Keep printing even if the logo could not load. */ }
  const contact = GGS_KONTAK[s.studio];
  line(contact.nama, true, true); line(`WA ${contact.wa}`, true); line(`IG ${contact.ig}`, true); rule();
  line(`No: ${s.no}`); line(s.waktu);
  if (s.pelanggan) line(`Pelanggan: ${s.pelanggan}`);
  if (s.karyawan) line(`Dilayani: ${s.karyawan}`);
  rule();
  for (const i of s.items) { line(i.name, false, true); line(`${i.qty} x ${rupiah(i.price)}`); line(rupiah(i.subtotal)); }
  rule(); line(`TOTAL ${rupiah(s.total)}`, false, true);
  line(`Bayar: ${{ tunai: "Tunai", qris: "QRIS", transfer: "Transfer" }[s.bayar]}`);
  if (s.bayar === "tunai") { line(`Diterima: ${rupiah(s.diterima)}`); line(`Kembali: ${rupiah(s.kembali)}`); }
  if (s.customerWa) line(`WA pelanggan: ${s.customerWa}`);
  rule(); line(`Poin: ${s.poin.toLocaleString("id-ID")}`, true, true); line(s.customerWa ? KETERANGAN_POIN : "Tanpa nomor WA: 0 poin", true);
  rule(); line("Terima kasih sudah datang!", true); line("Sampai jumpa lagi di GGS.", true);
  if (y > canvas.height) throw new Error("Struk terlalu panjang; gunakan PDF");
  return rasterEscPos(ctx.getImageData(0, 0, 384, y).data, 384, y);
}