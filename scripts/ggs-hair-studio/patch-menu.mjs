// Removes menu shortcuts the owner does not want (Cabang, Kelas, Event) before the visitor app is
// built, renames the rest to the owner's names, and points the Diskon and Jadwal shortcuts at the
// pages their patches add.
// Usage: node patch-menu.mjs <ggs-visit app dir>
import fs from "node:fs";
import path from "node:path";
const p = path.join(process.argv[2], "src/App.tsx");
let s = fs.readFileSync(p, "utf8");
for (const label of ["Cabang", "Kelas", "Event"]) {
  s = s.replace(new RegExp(`\\n  \\{ label: '${label}', href: '[^']*'[^\\n]*\\},`), "");
}
fs.writeFileSync(p, s);
console.log("GGS menu trimmed");

// Owner's menu names.
{
  let t = fs.readFileSync(p, "utf8");
  const names = [
    ["Men's Grooming", "Model Rambut Pria"],
    ["Women's Hair", "Model Rambut Wanita"],
    ["Hair & Self Care", "Pricelist Pria"],
    ["Galeri Gaya", "Pricelist Wanita"],
    ["Voucher", "Diskon"],
    ["Produk", "Jadwal"],
  ];
  for (const [from, to] of names) {
    const q = from.includes("'") ? `"${from}"` : `'${from}'`;
    const re = new RegExp(`(\\{ label: )${q.replace(/[.*+?^${}()|[\]\\&]/g, "\\$&")}(, href:)`);
    if (!re.test(t) && !t.includes(`label: '${to}'`)) throw new Error(`patch-menu: ${from} not found`);
    t = t.replace(re, `$1'${to}'$2`);
  }
  fs.writeFileSync(p, t);
}

// Owner request: the Diskon shortcut opens the discount page (patch-tab-diskon.mjs) and the Jadwal
// shortcut opens the staff schedule page (patch-jadwal.mjs), each in place of the page it replaced.
{
  let t = fs.readFileSync(p, "utf8");
  for (const [label, from, to] of [
    ["Diskon", "/voucher", "/diskon"],
    ["Jadwal", "/products", "/jadwal"],
  ]) {
    const before = `{ label: '${label}', href: '${from}'`;
    const after = `{ label: '${label}', href: '${to}'`;
    if (t.includes(before)) t = t.split(before).join(after);
    else if (!t.includes(after)) throw new Error(`patch-menu: ${label} shortcut not found`);
  }
  fs.writeFileSync(p, t);
}

// Both shortcuts keep a photo icon: the ticket for discounts, the calendar for the schedule.
{
  let t = fs.readFileSync(p, "utf8");
  const icons = [
    [
      `item.href === '/voucher' ? ' ggs-menu-voucher' : ''`,
      `(item.href === '/voucher' || item.href === '/diskon') ? ' ggs-menu-voucher' : ''`,
    ],
    [
      `item.href === '/book' ? ' ggs-menu-booking' : ''`,
      `(item.href === '/book' || item.href === '/jadwal') ? ' ggs-menu-booking' : ''`,
    ],
    [
      `item.href === '/book' || item.href === '/voucher'`,
      `item.href === '/book' || item.href === '/jadwal' || item.href === '/voucher' || item.href === '/diskon'`,
    ],
    [
      `item.href === '/book' ? 'booking-pink-calendar.webp' : item.href === '/voucher' ? 'voucher-black-ticket-avatar.webp'`,
      `(item.href === '/book' || item.href === '/jadwal') ? 'booking-pink-calendar.webp' : (item.href === '/voucher' || item.href === '/diskon') ? 'voucher-black-ticket-avatar.webp'`,
    ],
  ];
  for (const [from, to] of icons) {
    if (!t.includes(from)) throw new Error(`patch-menu: icon not found: ${from.slice(0, 60)}`);
    t = t.split(from).join(to);
  }
  fs.writeFileSync(p, t);
}
