import { Typography } from '@mui/material';
import styles from './ItemDescription.module.css';

type Props = {
  description: string | undefined;
};

export function ItemDescription({ description }: Props) {
  return (
    <div className={styles.root}>
      <Typography variant="subtitle1" fontWeight={600}>
        Описание
      </Typography>
      {description ? (
        <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
          {description}
        </Typography>
      ) : (
        <Typography variant="body2" color="text.disabled">
          Описание не заполнено
        </Typography>
      )}
    </div>
  );
}
