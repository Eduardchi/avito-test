import { TextField, Typography } from '@mui/material';
import styles from './DescriptionField.module.css';

const MAX_LENGTH = 3000;

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function DescriptionField({ value, onChange }: Props) {
  return (
    <div className={styles.root}>
      <TextField
        label="Описание"
        multiline
        minRows={4}
        maxRows={12}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        slotProps={{ htmlInput: { maxLength: MAX_LENGTH } }}
        fullWidth
        size="small"
      />
      <Typography
        variant="caption"
        color={value.length >= MAX_LENGTH ? 'error' : 'text.secondary'}
        className={styles.counter}
      >
        {value.length} / {MAX_LENGTH}
      </Typography>
    </div>
  );
}
