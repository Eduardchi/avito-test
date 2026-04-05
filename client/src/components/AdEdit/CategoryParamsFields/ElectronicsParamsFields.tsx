import { MenuItem, TextField } from '@mui/material';
import type { FormParams } from '../../../types/form';

type Props = {
  params: FormParams;
  onChange: (key: string, value: string) => void;
};

export function ElectronicsParamsFields({ params, onChange }: Props) {
  return (
    <>
      <TextField
        select
        label="Тип устройства"
        value={params.type ?? ''}
        onChange={(e) => onChange('type', e.target.value)}
        size="small"
        fullWidth
      >
        <MenuItem value="">Не указано</MenuItem>
        <MenuItem value="phone">Телефон</MenuItem>
        <MenuItem value="laptop">Ноутбук</MenuItem>
        <MenuItem value="misc">Другое</MenuItem>
      </TextField>
      <TextField
        label="Бренд"
        value={params.brand ?? ''}
        onChange={(e) => onChange('brand', e.target.value)}
        size="small"
        fullWidth
      />
      <TextField
        label="Модель"
        value={params.model ?? ''}
        onChange={(e) => onChange('model', e.target.value)}
        size="small"
        fullWidth
      />
      <TextField
        select
        label="Состояние"
        value={params.condition ?? ''}
        onChange={(e) => onChange('condition', e.target.value)}
        size="small"
        fullWidth
      >
        <MenuItem value="">Не указано</MenuItem>
        <MenuItem value="new">Новое</MenuItem>
        <MenuItem value="used">Б/у</MenuItem>
      </TextField>
      <TextField
        label="Цвет"
        value={params.color ?? ''}
        onChange={(e) => onChange('color', e.target.value)}
        size="small"
        fullWidth
      />
    </>
  );
}
