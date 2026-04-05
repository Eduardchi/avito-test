import { getMissingFields } from '../../utils/missingFields';
import type { Item } from '../../types';

const baseItem = {
  id: 1,
  title: 'Тест',
  price: 1000,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  needsRevision: false,
};

describe('getMissingFields', () => {
  describe('электроника', () => {
    const category = 'electronics' as const;

    it('возвращает пустой массив если все поля заполнены', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: { type: 'phone', brand: 'Apple', model: 'iPhone', condition: 'new', color: 'black' },
      };
      expect(getMissingFields(item)).toEqual([]);
    });

    it('включает "Описание" если description отсутствует', () => {
      const item: Item = {
        ...baseItem,
        category,
        params: { type: 'phone', brand: 'Apple', model: 'iPhone', condition: 'new', color: 'black' },
      };
      expect(getMissingFields(item)).toContain('Описание');
    });

    it('включает "Описание" если description пустая строка', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: '   ',
        params: { type: 'phone', brand: 'Apple', model: 'iPhone', condition: 'new', color: 'black' },
      };
      expect(getMissingFields(item)).toContain('Описание');
    });

    it('возвращает все незаполненные параметры', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: {},
      };
      const missing = getMissingFields(item);
      expect(missing).toContain('Тип устройства');
      expect(missing).toContain('Бренд');
      expect(missing).toContain('Модель');
      expect(missing).toContain('Состояние');
      expect(missing).toContain('Цвет');
    });

    it('не включает заполненные параметры', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: { brand: 'Apple' },
      };
      expect(getMissingFields(item)).not.toContain('Бренд');
    });
  });

  describe('транспорт', () => {
    const category = 'auto' as const;

    it('возвращает пустой массив если всё заполнено', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: {
          brand: 'Toyota',
          model: 'Camry',
          yearOfManufacture: 2020,
          transmission: 'automatic',
          mileage: 50000,
          enginePower: 150,
        },
      };
      expect(getMissingFields(item)).toEqual([]);
    });

    it('возвращает все параметры при пустом params', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: {},
      };
      const missing = getMissingFields(item);
      expect(missing).toContain('Марка');
      expect(missing).toContain('Модель');
      expect(missing).toContain('Год выпуска');
      expect(missing).toContain('Коробка передач');
      expect(missing).toContain('Пробег');
      expect(missing).toContain('Мощность двигателя');
    });
  });

  describe('недвижимость', () => {
    const category = 'real_estate' as const;

    it('возвращает пустой массив если всё заполнено', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: { type: 'flat', address: 'ул. Пушкина', area: 50, floor: 3 },
      };
      expect(getMissingFields(item)).toEqual([]);
    });

    it('возвращает все параметры при пустом params', () => {
      const item: Item = {
        ...baseItem,
        category,
        description: 'Описание',
        params: {},
      };
      const missing = getMissingFields(item);
      expect(missing).toContain('Тип жилья');
      expect(missing).toContain('Адрес');
      expect(missing).toContain('Площадь');
      expect(missing).toContain('Этаж');
    });
  });
});