import type { FilterType, ShoppingItem } from './types';

export function createShoppingItem(rawName: string): ShoppingItem | null {
  const trimmedName = rawName.trim();
  if (!trimmedName) {
    return null;
  }

  return {
    id: crypto.randomUUID(),
    name: trimmedName,
    purchased: false,
  };
}

type FilterStrategy = (items: ShoppingItem[]) => ShoppingItem[];

export const filterStrategies: Record<FilterType, FilterStrategy> = {
  all: (items) => items,
  active: (items) => items.filter((item) => !item.purchased),
  purchased: (items) => items.filter((item) => item.purchased),
};