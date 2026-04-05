import { MenuItem, TextField } from '@mui/material';
import type { FormParams } from '../../../types/form';

type Props = {
  params: FormParams;
  onChange: (key: string, value: string) => void;
};

export function RealEstateParamsFields({ params, onChange }: Props) {
  return (
    <>
      <TextField
        select
        label="Тип жилья"
        value={params.type ?? ''}
        onChange={(e) => onChange('type', e.target.value)}
        size="small"
        fullWidth
      >
        <MenuItem value="">Не указано</MenuItem>
        <MenuItem value="flat">Квартира</MenuItem>
        <MenuItem value="house">Дом</MenuItem>
        <MenuItem value="room">Комната</MenuItem>
      </TextField>
      <TextField
        label="Адрес"
        value={params.address ?? ''}
        onChange={(e) => onChange('address', e.target.value)}
        size="small"
        fullWidth
      />
      <TextField
        label="Площадь (м²)"
        type="number"
        value={params.area ?? ''}
        onChange={(e) => onChange('area', e.target.value)}
        size="small"
        fullWidth
        slotProps={{ htmlInput: { min: 0 } }}
      />
      <TextField
        label="Этаж"
        type="number"
        value={params.floor ?? ''}
        onChange={(e) => onChange('floor', e.target.value)}
        size="small"
        fullWidth
        slotProps={{ htmlInput: { min: 0 } }}
      />
    </>
  );
}
