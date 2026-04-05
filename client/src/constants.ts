import type { ItemCategory } from './types';

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  auto: 'Транспорт',
  real_estate: 'Недвижимость',
  electronics: 'Электроника',
};

export const ALL_CATEGORIES: ItemCategory[] = ['auto', 'real_estate', 'electronics'];
