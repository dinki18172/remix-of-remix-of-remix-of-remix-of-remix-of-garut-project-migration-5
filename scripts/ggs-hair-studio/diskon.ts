// Active discounts for the GGS home page ("Diskon aktif" torn-ticket cards), copied into the app by patch-diskon.mjs.
export type GgsDiscount = {
  id: string;
  audience: "pria" | "wanita";
  title: string;
  label: string;
  normalPrice?: number; // omitted when the owner gave only the promo price
  promoPrice: number;
  terms: string;
  start: string; // YYYY-MM-DD, first day the discount runs
  end: string; // YYYY-MM-DD, last day the discount runs
  priceFrom?: boolean;
  weekdays?: number[]; // 0 Sunday .. 6 Saturday; shown all week, redeemable only on these days
};

/** Today's date in Garut (Asia/Jakarta) as YYYY-MM-DD. */
export const jakartaToday = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

/** Discounts running today (start and end days included), the ones ending soonest first. */
export const activeDiscounts = (list: GgsDiscount[], today: string) =>
  list.filter((d) => d.start <= today && today <= d.end).sort((a, b) => a.end.localeCompare(b.end));

export const discountStudio = (d: GgsDiscount) => (d.audience === "pria" ? "GGS Barber Studio" : "GGS Beauty");

const rupiah = (value: number) => `Rp${Math.round(value).toLocaleString("id-ID")}`;
export const discountPrice = rupiah;

export const discountOfferPrice = (d: { promoPrice: number; priceFrom?: boolean }) => `${d.priceFrom ? "Mulai " : ""}${rupiah(d.promoPrice)}`;

export function discountDateAllowed(d: { start?: string; end: string; weekdays?: number[] }, date: string): boolean {
  if ((d.start && date < d.start) || date > d.end) return false;
  const parsed = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return false;
  return !d.weekdays?.length || d.weekdays.includes(parsed.getUTCDay());
}

export const discountEndLabel = (end: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(`${end}T12:00:00+07:00`));

/** True when the label is a percentage such as "29%" (shown big on the ticket stub). */
export const discountIsPercent = (d: GgsDiscount) => /^\d+%$/.test(d.label);

const priceDetail = (d: GgsDiscount) =>
  d.normalPrice ? `harga promo ${discountOfferPrice(d)} dari ${rupiah(d.normalPrice)}` : `harga promo ${discountOfferPrice(d)}`;

export const discountWaText = (d: GgsDiscount) =>
  `Halo ${discountStudio(d)}, saya ingin booking promo *${d.title}* (${priceDetail(d)}). ${d.terms}. Berlaku s/d ${discountEndLabel(d.end)}. Kapan jadwal yang tersedia?`;
