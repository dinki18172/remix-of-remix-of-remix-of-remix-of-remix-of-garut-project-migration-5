import { describe, expect, it } from 'vitest';
import { resolveClientPlan } from './client-plan-recovery.server';

describe('client page survives remix', () => {
  for (const state of ['empty', 'unavailable'] as const) {
    it(`retains approved hotel totals when Cloud is ${state}`, async () => {
      const result = await resolveClientPlan('171819', async () => {
        if (state === 'unavailable') throw new Error('Missing configuration or table');
        return null;
      });
      expect(result.clientPackage?.options?.map(option => option.total)).toEqual([276005750, 317275858, 438667500]);
      expect(result.plan?.payment?.dpPercent).toBe(50);
      expect(result.plan?.payment?.balanceDue).toBe('H-3 acara');
      expect(result.plan?.bonus?.find(bonus => bonus.id === 'merchandise-garut')?.packagesPerPerson).toBe(1);
    });
  }
  it('does not replace a deliberately saved newer quote', async () => {
    const saved = { id: 'new', name: 'Revisi', client: 'Elnusa', pax: 150, total: 300000000, facilities: [] };
    expect((await resolveClientPlan('171819', async () => saved)).clientPackage).toEqual(saved);
  });
  it('never grants bundled client content for a wrong code', async () => {
    expect(await resolveClientPlan('wrong', async () => null)).toEqual({ plan: null, clientPackage: null });
    await expect(resolveClientPlan('wrong', async () => { throw new Error('Missing table'); })).rejects.toThrow('Paket belum dapat dibuka.');
  });
  it('isolates the stored snapshot from changes to an earlier response', async () => {
    const first = await resolveClientPlan('171819', async () => null);
    if (!first.clientPackage) throw new Error('Expected snapshot');
    first.clientPackage.total = 0;
    expect((await resolveClientPlan('171819', async () => null)).clientPackage?.total).toBe(276005750);
  });
});