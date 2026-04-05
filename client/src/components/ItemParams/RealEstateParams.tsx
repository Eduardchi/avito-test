import { ParamsTable } from './ParamsTable';
import type { RealEstateItemParams } from '../../types';

const TYPE_LABELS: Record<string, string> = {
  flat: 'Квартира',
  house: 'Дом',
  room: 'Комната',
};

export function RealEstateParams({ params }: { params: RealEstateItemParams }) {
  return (
    <ParamsTable
      rows={[
        { label: 'Тип жилья', value: params.type ? TYPE_LABELS[params.type] : undefined },
        { label: 'Адрес', value: params.address },
        { label: 'Площадь', value: params.area != null ? `${params.area} м²` : undefined },
        { label: 'Этаж', value: params.floor },
      ]}
    />
  );
}
