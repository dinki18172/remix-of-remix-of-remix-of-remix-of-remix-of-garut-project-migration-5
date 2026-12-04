import { describe, expect, it } from 'vitest';
import list from '../../scripts/ggs-hair-studio/diskon.json';
import { activeDiscounts, discountDateAllowed, discountOfferPrice, type GgsDiscount } from '../../scripts/ggs-hair-studio/diskon';
import { emptyOrderFields, prepareOrder, promoOrder } from '../../scripts/ggs-hair-studio/order-message';

const deals = (list as GgsDiscount[]).filter(d => d.id.startsWith('desember-'));
const get = (id: string) => {
  const found = deals.find(d => d.id === `desember-${id}`);
  if (!found) throw new Error(`Missing promo ${id}`);
  return found;
};

describe('GGS December 2026 promos', () => {
  it.each([
    ['creambath-reflexy', 150000, 175000],
    ['creambath-kepala', 120000, null],
    ['creambath-pedicure', 170000, 200000],
    ['massage', 85000, null],
    ['creambath', 80000, null],
    ['nail-art', 35000, null],
    ['polosan-kuku-palsu', 80000, null],
    ['cat-eye-kuku-biasa', 80000, null],
    ['cat-eye-kuku-palsu', 100000, null],
    ['paket-happy', 250000, null],
  ] as const)('%s uses the supplied price and no invented normal price', (id, price, normal) => {
    expect(get(id).promoPrice).toBe(price);
    expect(get(id).normalPrice ?? null).toBe(normal);
  });
  it('all ten offers remain listed through December 31 and disappear January 1', () => {
    expect(activeDiscounts(deals, '2026-12-31')).toHaveLength(10);
    expect(activeDiscounts(deals, '2027-01-01')).toHaveLength(0);
    for (const d of deals) expect(d.end).toBe('2026-12-31');
  });
  it.each(['creambath-reflexy', 'creambath-kepala', 'creambath-pedicure'])('%s can only be redeemed on Saturdays in December', id => {
    const d = get(id);
    for (const date of ['2026-12-05','2026-12-12','2026-12-19','2026-12-26']) expect(discountDateAllowed(d, date)).toBe(true);
    expect(discountDateAllowed(d, '2026-12-06')).toBe(false);
    expect(discountDateAllowed(d, '2027-01-02')).toBe(false);
  });
  it('the two start prices remain starting prices in the order', () => {
    expect(discountOfferPrice(get('creambath'))).toBe('Mulai Rp80.000');
    expect(discountOfferPrice(get('nail-art'))).toBe('Mulai Rp35.000');
    expect(promoOrder(get('nail-art')).price).toBe('Mulai Rp35.000 (harga promo)');
  });
  it('the photographed massage is 60 minutes and Happy includes all three treatments', () => {
    expect(get('massage').terms).toContain('60 menit');
    expect(get('paket-happy').terms).toContain('massage full body 60 menit + lulur full body 30 menit + creambath & catok');
  });
  it('booking rejects a non-Saturday and dates after expiry, and sends the right price to Beauty', () => {
    const order = promoOrder(get('creambath-reflexy'));
    const fields = { ...emptyOrderFields(order), name: 'Nana', phone: '081234567890', date: '2026-12-05', time: '19:00' };
    const result = prepareOrder(order, fields, '2026-12-04');
    if (!result.ok) throw new Error(result.error);
    expect(result.number).toBe('6282342777723');
    expect(result.text).toContain('Rp150.000 (normal Rp175.000)');
    expect(result.text).toContain('31 Desember 2026');
    expect(prepareOrder(order, { ...fields, date: '2026-12-06' }, '2026-12-04').ok).toBe(false);
    expect(prepareOrder(order, { ...fields, date: '2027-01-02' }, '2026-12-04').ok).toBe(false);
  });
});
