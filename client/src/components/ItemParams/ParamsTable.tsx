import { Typography } from '@mui/material';
import styles from './ParamsTable.module.css';

export type ParamRow = {
  label: string;
  value: string | number | undefined | null;
};

export function ParamsTable({ rows }: { rows: ParamRow[] }) {
  return (
    <div className={styles.grid}>
      {rows.map(({ label, value }) => (
        <div key={label} className={styles.row}>
          <Typography variant="body2" color="text.secondary" noWrap>
            {label}
          </Typography>
          <Typography variant="body2" fontWeight={500}>
            {value ?? (
              <Typography component="span" variant="body2" color="text.disabled">
                —
              </Typography>
            )}
          </Typography>
        </div>
      ))}
    </div>
  );
}
