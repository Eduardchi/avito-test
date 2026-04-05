import type { Item } from '../types';
import type { FormValues } from '../types/form';

export function itemToForm(item: Item): FormValues {
  const params: Record<string, string> = {};

  for (const [key, val] of Object.entries(item.params)) {
    if (val !== undefined && val !== null) {
      params[key] = String(val);
    }
  }

  return {
    category: item.category,
    title: item.title,
    price: item.price != null ? String(item.price) : '',
    description: item.description ?? '',
    params,
  };
}
