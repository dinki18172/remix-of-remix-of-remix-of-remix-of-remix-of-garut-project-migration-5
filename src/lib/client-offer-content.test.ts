import { describe, expect, it } from 'vitest';
import { clientHotelRecovery } from './client-hotel-recovery.server';
import { clientOfferContent } from './client-offer-content';

describe('client inclusions follow saved hotel offers', () => {
  it('uses only services included in every displayed hotel option', () => {
    const options = clientHotelRecovery.options ?? [];
    const content = clientOfferContent(options);
    const included = content?.groups.flatMap(group => group.items) ?? [];
    expect(included.length).toBe(9);
    for (const item of included) expect(options.every(option => option.facilities.includes(item))).toBe(true);
    expect(included.some(item => /photobooth|curug orok|papandayan/i.test(item))).toBe(false);
  });
  it('does not carry a service into shared inclusions after one saved offer removes it', () => {
    const options = (clientHotelRecovery.options ?? []).map((option, index) => ({ ...option, facilities: index === 0 ? option.facilities.filter(item => !item.startsWith('Rafting')) : option.facilities }));
    expect(clientOfferContent(options)?.groups.flatMap(group => group.items).some(item => item.startsWith('Rafting'))).toBe(false);
  });
  it('keeps each hotel room allocation separate rather than applying Sabda rooms to all hotels', () => {
    const content = clientOfferContent(clientHotelRecovery.options ?? []);
    expect(content?.hotels.map(hotel => hotel.facilities.length)).toEqual([14, 2, 7]);
    expect(clientOfferContent([])).toBeNull();
  });
});