export interface ShoppingItem {
  id: string;
  name: string;
  purchased: boolean;
}

export type FilterType = 'all' | 'active' | 'purchased';