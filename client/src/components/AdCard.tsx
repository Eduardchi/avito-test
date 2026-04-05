import { Box, Card, CardActionArea, CardContent, Chip, Skeleton, Typography } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import { Link as RouterLink } from 'react-router-dom';
import type { ItemListItem } from '../types';
import { CATEGORY_LABELS } from '../constants';
import styles from './AdCard.module.css';

type Props = {
  item: ItemListItem;
};

export function AdCard({ item }: Props) {
  return (
    <Card variant="outlined" className={styles.card}>
      <CardActionArea component={RouterLink} to={`/ads/${item.id}`} className={styles.actionArea}>
        <Box
          className={styles.imagePlaceholder}
          sx={{ bgcolor: 'action.hover', color: 'action.disabled' }}
        >
          <ImageIcon />
        </Box>

        <CardContent className={styles.content}>
          <div className={styles.meta}>
            <Typography variant="caption" color="text.secondary">
              {CATEGORY_LABELS[item.category]}
            </Typography>
            {item.needsRevision && <Chip label="Требует доработок" color="warning" size="small" />}
          </div>

          <Typography variant="body1" fontWeight={500} className={styles.title}>
            {item.title}
          </Typography>

          <Typography variant="h6" fontWeight={700} color="primary" mt={0.5}>
            {item.price != null ? `${item.price.toLocaleString('ru-RU')} ₽` : 'Цена не указана'}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export function AdCardSkeleton() {
  return (
    <Card variant="outlined" className={styles.card}>
      <Skeleton variant="rectangular" height={160} />
      <CardContent className={styles.content}>
        <Skeleton width="40%" height={20} />
        <Skeleton width="90%" height={24} />
        <Skeleton width="60%" height={24} />
        <Skeleton width="35%" height={28} />
      </CardContent>
    </Card>
  );
}