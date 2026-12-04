export const KOLOM_MENU_RAKSA = 5;
export const BARIS_MENU_RAKSA = 2;

export function halamanMenuRaksa<T>(items: readonly T[]): T[][] {
  const kapasitas = KOLOM_MENU_RAKSA * BARIS_MENU_RAKSA;
  return Array.from({ length: Math.ceil(items.length / kapasitas) }, (_, i) =>
    items.slice(i * kapasitas, (i + 1) * kapasitas),
  );
}