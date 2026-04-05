import { Box } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import styles from './ItemImagePlaceholder.module.css';

type Props = {
  height?: number;
};

export function ItemImagePlaceholder({ height = 320 }: Props) {
  return (
    <Box
      className={styles.placeholder}
      style={{ height }}
      sx={{ bgcolor: 'action.hover', color: 'action.disabled' }}
    >
      <ImageIcon />
    </Box>
  );
}