import {
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Paper,
  Switch,
  Typography,
} from '@mui/material';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import type { ItemCategory } from '../types';
import { ALL_CATEGORIES, CATEGORY_LABELS } from '../constants';
import styles from './FiltersPanel.module.css';

type Props = {
  selectedCategories: ItemCategory[];
  needsRevision: boolean;
  onCategoriesChange: (categories: ItemCategory[]) => void;
  onNeedsRevisionChange: (value: boolean) => void;
  onReset: () => void;
};

export function FiltersPanel({
  selectedCategories,
  needsRevision,
  onCategoriesChange,
  onNeedsRevisionChange,
  onReset,
}: Props) {
  const hasActiveFilters = selectedCategories.length > 0 || needsRevision;

  function toggleCategory(category: ItemCategory) {
    const next = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    onCategoriesChange(next);
  }

  return (
    <Paper variant="outlined" className={styles.panel}>
      <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
        Фильтры
      </Typography>

      <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
        Категория
      </Typography>
      <FormGroup>
        {ALL_CATEGORIES.map((cat) => (
          <FormControlLabel
            key={cat}
            control={
              <Checkbox
                size="small"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleCategory(cat)}
              />
            }
            label={CATEGORY_LABELS[cat]}
          />
        ))}
      </FormGroup>

      <Divider className={styles.divider} />

      <FormControlLabel
        control={
          <Switch
            size="small"
            checked={needsRevision}
            onChange={(e) => onNeedsRevisionChange(e.target.checked)}
          />
        }
        label={<Typography variant="body2">Только требующие доработок</Typography>}
      />

      <div className={styles.resetButton}>
        <Button
          variant="outlined"
          size="small"
          fullWidth
          disabled={!hasActiveFilters}
          startIcon={<FilterAltOffIcon />}
          onClick={onReset}
        >
          Сбросить фильтры
        </Button>
      </div>
    </Paper>
  );
}
