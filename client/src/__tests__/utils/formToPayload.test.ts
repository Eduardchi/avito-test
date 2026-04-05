import { formToPayload } from '../../utils/formToPayload';
import type { FormValues } from '../../types/form';

const base: FormValues = {
  category: 'electronics',
  title: '  iPhone 15  ',
  price: '99990',
  description: '  Отличный телефон  ',
  params: {},
};

describe('formToPayload', () => {
  it('конвертирует price из строки в число', () => {
    const result = formToPayload(base);
    expect(result.price).toBe(99990);
    expect(typeof result.price).toBe('number');
  });

  it('обрезает пробелы в title', () => {
    const result = formToPayload(base);
    expect(result.title).toBe('iPhone 15');
  });

  it('обрезает пробелы в description', () => {
    const result = formToPayload(base);
    expect(result.description).toBe('Отличный телефон');
  });

  it('возвращает undefined для пустого description', () => {
    const result = formToPayload({ ...base, description: '' });
    expect(result.description).toBeUndefined();
  });

  it('возвращает undefined для description из пробелов', () => {
    const result = formToPayload({ ...base, description: '   ' });
    expect(result.description).toBeUndefined();
  });

  it('конвертирует числовые параметры в number', () => {
    const result = formToPayload({
      ...base,
      category: 'auto',
      params: { yearOfManufacture: '2020', mileage: '50000', enginePower: '150' },
    });
    expect(result.params).toMatchObject({
      yearOfManufacture: 2020,
      mileage: 50000,
      enginePower: 150,
    });
  });

  it('конвертирует числовые параметры недвижимости в number', () => {
    const result = formToPayload({
      ...base,
      category: 'real_estate',
      params: { area: '75', floor: '5' },
    });
    expect(result.params).toMatchObject({ area: 75, floor: 5 });
  });

  it('оставляет строковые параметры как строки', () => {
    const result = formToPayload({
      ...base,
      params: { brand: 'Apple', model: 'iPhone 15' },
    });
    expect(result.params).toMatchObject({ brand: 'Apple', model: 'iPhone 15' });
  });

  it('пропускает пустые строки в params', () => {
    const result = formToPayload({
      ...base,
      params: { brand: 'Apple', model: '' },
    });
    expect(result.params).toMatchObject({ brand: 'Apple' });
    expect(result.params).not.toHaveProperty('model');
  });

  it('сохраняет category', () => {
    const result = formToPayload({ ...base, category: 'real_estate' });
    expect(result.category).toBe('real_estate');
  });
});