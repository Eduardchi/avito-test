import { Button, Divider, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import type { Item } from '../../types';
import { ItemImagePlaceholder } from '../ItemImagePlaceholder';
import { RevisionWarning } from '../RevisionWarning';
import { ItemParams } from '../ItemParams';
import { getMissingFields } from '../../utils/missingFields';
import { ItemHeader } from './ItemHeader';
import { ItemDescription } from './ItemDescription';
import styles from './AdViewContent.module.css';

type Props = {
  item: Item;
};

export function AdViewContent({ item }: Props) {
  const navigate = useNavigate();
  const missingFields = getMissingFields(item);

  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <ItemImagePlaceholder height={340} />
        <div className={styles.actions}>
          <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate('/ads')}>
            К списку
          </Button>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/ads/${item.id}/edit`)}
          >
            Редактировать
          </Button>
        </div>
      </div>

      <div className={styles.right}>
        <ItemHeader item={item} />

        <RevisionWarning missingFields={missingFields} />

        <Divider />

        <div className={styles.section}>
          <Typography variant="subtitle1" fontWeight={600}>
            Характеристики
          </Typography>
          <ItemParams item={item} />
        </div>

        <Divider />

        <ItemDescription description={item.description} />
      </div>
    </div>
  );
}
