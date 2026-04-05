import { Divider, Skeleton } from '@mui/material';
import styles from './AdEditSkeleton.module.css';

export function AdEditSkeleton() {
  return (
    <div className={styles.root}>
      <div className={styles.column}>
        <Skeleton width={300} height={40} />
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} height={40} />
        ))}
        <Divider />
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} height={40} />
        ))}
        <Divider />
        <Skeleton height={120} />
        <Skeleton width={200} height={40} />
      </div>
      <Skeleton height={200} sx={{ borderRadius: 2 }} />
    </div>
  );
}
