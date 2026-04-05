import { Alert, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router-dom';
import { isAxiosError } from 'axios';
import { useItem } from '../hooks/useItem';
import { AdViewContent, AdViewSkeleton } from '../components/AdView';

export default function AdViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const numericId = Number(id);

  const { data: item, isLoading, isError, error } = useItem(numericId);

  if (isNaN(numericId)) {
    return (
      <Alert
        severity="warning"
        action={
          <Button
            color="inherit"
            size="small"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/ads')}
          >
            К списку
          </Button>
        }
      >
        Объявление не найдено.
      </Alert>
    );
  }

  if (isLoading) return <AdViewSkeleton />;

  if (isError) {
    const is404 = isAxiosError(error) && error.response?.status === 404;
    return (
      <Alert
        severity={is404 ? 'warning' : 'error'}
        action={
          <Button
            color="inherit"
            size="small"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/ads')}
          >
            К списку
          </Button>
        }
      >
        {is404 ? 'Объявление не найдено.' : 'Не удалось загрузить объявление. Попробуйте позже.'}
      </Alert>
    );
  }

  if (!item) return null;

  return <AdViewContent item={item} />;
}