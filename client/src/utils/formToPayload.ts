import type { ItemUpdatePayload } from '../types';
import type { FormValues } from '../types/form';

const NUMERIC_PARAMS = new Set(['yearOfManufacture', 'mileage', 'enginePower', 'area', 'floor']);

export function formToPayload(values: FormValues): ItemUpdatePayload {
  const params: Record<string, string | number> = {};

  for (const [key, val] of Object.entries(values.params)) {
    if (val === '' || val === undefined) continue;
    params[key] = NUMERIC_PARAMS.has(key) ? Number(val) : val;
  }

  return {
    category: values.category,
    title: values.title.trim(),
    price: Number(values.price),
    description: values.description.trim() || undefined,
    params,
  };
}
