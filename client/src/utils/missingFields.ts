import type { Item } from '../types';

type FieldInfo = { key: string; label: string };

const AUTO_FIELDS: FieldInfo[] = [
  { key: 'brand', label: 'Марка' },
  { key: 'model', label: 'Модель' },
  { key: 'yearOfManufacture', label: 'Год выпуска' },
  { key: 'transmission', label: 'Коробка передач' },
  { key: 'mileage', label: 'Пробег' },
  { key: 'enginePower', label: 'Мощность двигателя' },
];

const REAL_ESTATE_FIELDS: FieldInfo[] = [
  { key: 'type', label: 'Тип жилья' },
  { key: 'address', label: 'Адрес' },
  { key: 'area', label: 'Площадь' },
  { key: 'floor', label: 'Этаж' },
];

const ELECTRONICS_FIELDS: FieldInfo[] = [
  { key: 'type', label: 'Тип устройства' },
  { key: 'brand', label: 'Бренд' },
  { key: 'model', label: 'Модель' },
  { key: 'condition', label: 'Состояние' },
  { key: 'color', label: 'Цвет' },
];

const FIELDS_BY_CATEGORY = {
  auto: AUTO_FIELDS,
  real_estate: REAL_ESTATE_FIELDS,
  electronics: ELECTRONICS_FIELDS,
};

export function getMissingFields(item: Item): string[] {
  const missing: string[] = [];

  if (!item.description?.trim()) {
    missing.push('Описание');
  }

  const fields = FIELDS_BY_CATEGORY[item.category];
  const params = item.params as Record<string, unknown>;

  for (const { key, label } of fields) {
    const val = params[key];
    if (val === undefined || val === null || val === '') {
      missing.push(label);
    }
  }

  return missing;
}
