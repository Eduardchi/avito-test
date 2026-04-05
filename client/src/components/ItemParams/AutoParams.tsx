import { ParamsTable } from './ParamsTable';
import type { AutoItemParams } from '../../types';

const TRANSMISSION_LABELS: Record<string, string> = {
  automatic: 'Автомат',
  manual: 'Механика',
};

export function AutoParams({ params }: { params: AutoItemParams }) {
  return (
    <ParamsTable
      rows={[
        { label: 'Марка', value: params.brand },
        { label: 'Модель', value: params.model },
        { label: 'Год выпуска', value: params.yearOfManufacture },
        {
          label: 'Коробка передач',
          value: params.transmission ? TRANSMISSION_LABELS[params.transmission] : undefined,
        },
        {
          label: 'Пробег',
          value:
            params.mileage != null ? `${params.mileage.toLocaleString('ru-RU')} км` : undefined,
        },
        {
          label: 'Мощность двигателя',
          value: params.enginePower != null ? `${params.enginePower} л.с.` : undefined,
        },
      ]}
    />
  );
}
