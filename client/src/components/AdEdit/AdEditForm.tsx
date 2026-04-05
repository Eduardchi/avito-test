import { Button, Divider, MenuItem, Paper, TextField, Typography } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import type { ItemCategory } from '../../types';
import type { FormValues } from '../../types/form';
import { ALL_CATEGORIES, CATEGORY_LABELS } from '../../constants';
import { CategoryParamsFields } from './CategoryParamsFields';
import { DescriptionField } from './DescriptionField';
import { AiAssistantPanel } from './AiAssistantPanel';
import styles from './AdEditForm.module.css';

type Props = {
  values: FormValues;
  isSaving: boolean;
  onChange: (values: FormValues) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export function AdEditForm({ values, isSaving, onChange, onSubmit, onCancel }: Props) {
  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    onChange({ ...values, [key]: value });
  }

  function handleCategoryChange(category: ItemCategory) {
    onChange({ ...values, category, params: {} });
  }

  function handleParamChange(key: string, value: string) {
    onChange({ ...values, params: { ...values.params, [key]: value } });
  }

  return (
    <div className={styles.root}>
      {/* Левая колонка — основные поля */}
      <div className={styles.formColumn}>
        <Typography variant="h5" fontWeight={700} component="h1">
          Редактирование объявления
        </Typography>

        <div className={styles.section}>
          <Typography variant="subtitle2" color="text.secondary">
            Основная информация
          </Typography>

          <TextField
            select
            label="Категория"
            value={values.category}
            onChange={(e) => handleCategoryChange(e.target.value as ItemCategory)}
            size="small"
            fullWidth
            required
          >
            {ALL_CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {CATEGORY_LABELS[cat]}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Название"
            value={values.title}
            onChange={(e) => setField('title', e.target.value)}
            size="small"
            fullWidth
            required
          />

          <TextField
            label="Цена (₽)"
            type="number"
            value={values.price}
            onChange={(e) => setField('price', e.target.value)}
            size="small"
            fullWidth
            required
            slotProps={{ htmlInput: { min: 0 } }}
          />
        </div>

        <Divider />

        <div className={styles.section}>
          <Typography variant="subtitle2" color="text.secondary">
            Характеристики
          </Typography>
          <CategoryParamsFields
            category={values.category}
            params={values.params}
            onChange={handleParamChange}
          />
        </div>

        <Divider />

        <DescriptionField value={values.description} onChange={(v) => setField('description', v)} />

        <div className={styles.actions}>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={onSubmit}
            disabled={isSaving || !values.title.trim() || !values.price}
          >
            {isSaving ? 'Сохранение...' : 'Сохранить'}
          </Button>
          <Button variant="outlined" startIcon={<CancelIcon />} onClick={onCancel}>
            Отменить
          </Button>
        </div>
      </div>

      {/* Правая колонка — AI-панель */}
      <Paper variant="outlined" className={styles.sideColumn}>
        <AiAssistantPanel
          formValues={values}
          onApplyDescription={(text) => setField('description', text)}
        />
      </Paper>
    </div>
  );
}
