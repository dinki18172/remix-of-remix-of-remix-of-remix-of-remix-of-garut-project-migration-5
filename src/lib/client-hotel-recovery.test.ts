import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { clientHotelRecovery } from './client-hotel-recovery.server';
import { parseWorksheetBackup } from './team-worksheet-backup';
import { packageSellingTotal } from './client-package';
import { findTravelPlan } from './travel-plan-access.server';
import { paymentRows } from './travel-plan-cost';

const snapshot = parseWorksheetBackup(readFileSync('database/team-worksheet-recovery.json', 'utf8'));

describe('owner-approved hotel recovery', () => {
  it('ships the same worksheet data in the JSON and insert-only SQL recovery', () => {
    const sql = readFileSync('database/restore-team-worksheet.sql', 'utf8');
    const documents = [...sql.matchAll(/'((?:[^']|'')*)'::jsonb/g)]
      .map(match => JSON.parse(match[1].replaceAll("''", "'")))
      .filter(value => value.format === 'nempo-team-worksheet');
    expect(documents.length).toBeGreaterThan(0);
    const original = JSON.parse(readFileSync('database/team-worksheet-recovery.json', 'utf8'));
    for (const document of documents) expect(document).toEqual(original);
  });
  it('restores the owner-approved 15 percent markup', () => {
    expect(snapshot.settings.markup).toBe('15');
  });
  it('calculates payments from the revised 15 percent selling totals', () => {
    const plan = findTravelPlan('171819');
    if (!plan) throw new Error('Expected plan');
    const rows = paymentRows(plan, clientHotelRecovery.options);
    expect(rows.map(row => row.total)).toEqual([276005750, 317275858, 438667500]);
    expect(rows.map(row => row.dp)).toEqual([138010000, 158640000, 219340000]);
    expect(rows.map(row => row.balance)).toEqual([137995750, 158635858, 219327500]);
  });
  for (const [hotel, expected] of [['Sabda Alam', 276005750], ['Danau Dariza', 317275858], ['Cahaya Villa', 438667500]] as const) {
    it(`${hotel} retains the approved client total and worksheet math`, () => {
      const selected = new Set(snapshot.settings.selectedIds);
      const rows = snapshot.prices.filter(row => selected.has(row.id) && (!row.category.startsWith('Akomodasi') || row.category === `Akomodasi · ${hotel}`));
      expect(packageSellingTotal(rows, 150, { people: 6, days: 3 }, { men: 1, women: 0 }, 15, { buses: 3, days: 3 })).toBe(expected);
      expect(clientHotelRecovery.options?.find(option => option.label === hotel)?.total).toBe(expected);
    });
  }
  it('Sabda offer retains the updated quotation base total', () => {
    expect(snapshot.prices.filter(row => row.category === 'Akomodasi · Sabda Alam').reduce((sum, row) => sum + (row.price ?? 0), 0)).toBe(112755000);
  });
  it('includes only one entertainment and the simple decoration in selected prices', () => {
    const selected = snapshot.prices.filter(row => snapshot.settings.selectedIds?.includes(row.id));
    expect(selected.filter(row => ['Band','Bajidor Etnik','Dangdut','Akustik'].includes(row.item)).map(row => row.price)).toEqual([6000000]);
    expect(selected.filter(row => row.item.startsWith('Dekorasi')).map(row => row.price)).toEqual([2500000]);
  });
});