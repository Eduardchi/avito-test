import { itemToForm } from '../../utils/itemToForm';
import type { Item } from '../../types';

const baseItem = {
  id: 1,
  title: 'iPhone 15',
  price: 99990,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  needsRevision: false,
};

describe('itemToForm', () => {
  it('конвертирует price в строку', () => {
    const item: Item = {
      ...baseItem,
      category: 'electronics',
      params: {},
    };
    expect(itemToForm(item).price).toBe('99990');
    expect(typeof itemToForm(item).price).toBe('string');
  });

  it('возвращает пустую строку если price null', () => {
    const item: Item = {
      ...baseItem,
      price: null,
      category: 'electronics',
      params: {},
    };
    expect(itemToForm(item).price).toBe('');
  });

  it('конвертирует description, возвращает пустую строку если undefined', () => {
    const item: Item = { ...baseItem, category: 'electronics', params: {} };
    expect(itemToForm(item).description).toBe('');
  });

  it('сохраняет description если задано', () => {
    const item: Item = {
      ...baseItem,
      description: 'Описание',
      category: 'electronics',
      params: {},
    };
    expect(itemToForm(item).description).toBe('Описание');
  });

  it('конвертирует числовые params в строки', () => {
    const item: Item = {
      ...baseItem,
      category: 'auto',
      params: { yearOfManufacture: 2020, mileage: 50000, enginePower: 150 },
    };
    const form = itemToForm(item);
    expect(form.params.yearOfManufacture).toBe('2020');
    expect(form.params.mileage).toBe('50000');
    expect(form.params.enginePower).toBe('150');
  });

  it('пропускает undefined-значения из params', () => {
    const item: Item = {
      ...baseItem,
      category: 'auto',
      params: { brand: 'Toyota', model: undefined },
    };
    const form = itemToForm(item);
    expect(form.params).toHaveProperty('brand', 'Toyota');
    expect(form.params).not.toHaveProperty('model');
  });

  it('сохраняет category', () => {
    const item: Item = {
      ...baseItem,
      category: 'real_estate',
      params: {},
    };
    expect(itemToForm(item).category).toBe('real_estate');
  });

  it('сохраняет title', () => {
    const item: Item = { ...baseItem, category: 'electronics', params: {} };
    expect(itemToForm(item).title).toBe('iPhone 15');
  });
});