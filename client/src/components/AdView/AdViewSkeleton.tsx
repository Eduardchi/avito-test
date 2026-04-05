import { Divider, Skeleton } from '@mui/material';
import styles from './AdViewSkeleton.module.css';

export function AdViewSkeleton() {
  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <Skeleton variant="rectangular" height={340} sx={{ borderRadius: 2 }} />
        <Skeleton width={200} height={40} />
      </div>

      <div className={styles.right}>
        <Skeleton width={100} height={28} />
        <Skeleton width="70%" height={52} />
        <Skeleton width={160} height={24} />

        <Divider />

        <Skeleton width={140} height={24} />
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} height={20} />
        ))}

        <Divider />

        <Skeleton width={100} height={24} />
        <Skeleton height={80} />
      </div>
    </div>
  );
}
