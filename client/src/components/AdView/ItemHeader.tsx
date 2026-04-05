import { Chip, Typography } from '@mui/material';
import type { Item } from '../../types';
import { CATEGORY_LABELS } from '../../constants';
import styles from './ItemHeader.module.css';

type Props = {
  item: Item;
};

export function ItemHeader({ item }: Props) {
  const formattedDate = new Date(item.createdAt).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={styles.root}>
      <div className={styles.chips}>
        <Chip label={CATEGORY_LABELS[item.category]} size="small" variant="outlined" />
        {item.needsRevision && <Chip label="Требует доработок" color="warning" size="small" />}
      </div>

      <div className={styles.titleRow}>
        <Typography variant="h4" fontWeight={700} component="h1">
          {item.title}
        </Typography>
        <Typography variant="h4" fontWeight={700} color="primary" className={styles.price}>
          {item.price != null ? `${item.price.toLocaleString('ru-RU')} ₽` : 'Цена не указана'}
        </Typography>
      </div>

      <Typography variant="body2" color="text.secondary">
        Опубликовано: {formattedDate}
      </Typography>
    </div>
  );
}
