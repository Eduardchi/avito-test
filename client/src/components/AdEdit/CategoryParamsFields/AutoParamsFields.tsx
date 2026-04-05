import { MenuItem, TextField } from '@mui/material';
import type { FormParams } from '../../../types/form';

const CURRENT_YEAR = new Date().getFullYear();

type Props = {
  params: FormParams;
  onChange: (key: string, value: string) => void;
};

export function AutoParamsFields({ params, onChange }: Props) {
  return (
    <>
      <TextField
        label="Марка"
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
        label="Год выпуска"
        type="number"
        value={params.yearOfManufacture ?? ''}
        onChange={(e) => onChange('yearOfManufacture', e.target.value)}
        size="small"
        fullWidth
        slotProps={{ htmlInput: { min: 1900, max: CURRENT_YEAR } }}
      />
      <TextField
        select
        label="Коробка передач"
        value={params.transmission ?? ''}
        onChange={(e) => onChange('transmission', e.target.value)}
        size="small"
        fullWidth
      >
        <MenuItem value="">Не указано</MenuItem>
        <MenuItem value="automatic">Автомат</MenuItem>
        <MenuItem value="manual">Механика</MenuItem>
      </TextField>
      <TextField
        label="Пробег (км)"
        type="number"
        value={params.mileage ?? ''}
        onChange={(e) => onChange('mileage', e.target.value)}
        size="small"
        fullWidth
        slotProps={{ htmlInput: { min: 0 } }}
      />
      <TextField
        label="Мощность двигателя (л.с.)"
        type="number"
        value={params.enginePower ?? ''}
        onChange={(e) => onChange('enginePower', e.target.value)}
        size="small"
        fullWidth
        slotProps={{ htmlInput: { min: 0 } }}
      />
    </>
  );
}
