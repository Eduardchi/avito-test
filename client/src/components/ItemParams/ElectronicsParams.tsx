import { ParamsTable } from './ParamsTable';
import type { ElectronicsItemParams } from '../../types';

const TYPE_LABELS: Record<string, string> = {
  phone: 'Телефон',
  laptop: 'Ноутбук',
  misc: 'Другое',
};

const CONDITION_LABELS: Record<string, string> = {
  new: 'Новое',
  used: 'Б/у',
};

export function ElectronicsParams({ params }: { params: ElectronicsItemParams }) {
  return (
    <ParamsTable
      rows={[
        { label: 'Тип устройства', value: params.type ? TYPE_LABELS[params.type] : undefined },
        { label: 'Бренд', value: params.brand },
        { label: 'Модель', value: params.model },
        {
          label: 'Состояние',
          value: params.condition ? CONDITION_LABELS[params.condition] : undefined,
        },
        { label: 'Цвет', value: params.color },
      ]}
    />
  );
}
