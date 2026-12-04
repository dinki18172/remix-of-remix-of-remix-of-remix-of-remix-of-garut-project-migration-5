import type { ClientPackageOption } from './client-package';

/** Client-visible details must come from the same saved options as their selling totals. */
export function clientOfferContent(options: ClientPackageOption[]) {
  const first = options[0];
  if (!first) return null;
  const shared = first.facilities.filter(item => options.every(option => option.facilities.includes(item)));
  return {
    dates: options.map(option => `${option.label}: ${option.dates}`).join(' · '),
    hotels: options.map(option => ({
      name: option.label,
      dates: option.dates,
      facilities: option.facilities.filter(item => item.startsWith(option.label)),
    })),
    groups: [
      { title: 'Transportasi & pendampingan', items: shared.filter(item => /bus|tour leader/i.test(item)) },
      { title: 'Aktivitas bersama', items: shared.filter(item => /^(rafting|jeep|fun game)/i.test(item)) },
      { title: 'Gala dinner & dokumentasi', items: shared.filter(item => !/bus|tour leader/i.test(item) && !/^(rafting|jeep|fun game)/i.test(item)) },
    ].filter(group => group.items.length > 0),
    eventDetails: shared.filter(item => /^(mc|hiburan)/i.test(item)),
  };
}