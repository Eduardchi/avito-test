import { Alert, Typography } from '@mui/material';
import styles from './RevisionWarning.module.css';

type Props = {
  missingFields: string[];
};

export function RevisionWarning({ missingFields }: Props) {
  if (missingFields.length === 0) return null;

  return (
    <Alert severity="warning">
      <Typography variant="body2" fontWeight={600} mb={0.5}>
        Требуются доработки
      </Typography>
      <ul className={styles.list}>
        {missingFields.map((field) => (
          <li key={field}>
            <Typography variant="body2">{field}</Typography>
          </li>
        ))}
      </ul>
    </Alert>
  );
}
