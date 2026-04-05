import type { ItemCategory } from './index';

// Все поля параметров хранятся как строки для удобства работы с инпутами.
// При сабмите конвертируются в нужные типы.
export type FormParams = Record<string, string>;

export type FormValues = {
  category: ItemCategory;
  title: string;
  price: string;
  description: string;
  params: FormParams;
};
