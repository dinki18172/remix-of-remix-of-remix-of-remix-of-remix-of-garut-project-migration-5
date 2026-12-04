export function tampilkanRusa(path: string): boolean {
  const pathname = (path.split(/[?#]/)[0] ?? "/").replace(/\/+$/, "") || "/";
  if (pathname.startsWith("/program/")) return false;
  return !["/raksa-bumi", "/pasar-seni-garut-2026", "/garut-beans", "/ggs-hair-studio"].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}