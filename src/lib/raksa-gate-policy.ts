import { adalahHalamanRaksa } from "./raksa-bumi-seo";

/** Only local Raksa Bumi destinations can be resumed after unlocking. */
export function tujuanRaksa(next: string): string {
  if (next.startsWith("//") || /[\\\r\n]/.test(next)) return "/raksa-bumi";
  return adalahHalamanRaksa(next) && !next.startsWith("/raksa-bumi/masuk") ? next : "/raksa-bumi";
}