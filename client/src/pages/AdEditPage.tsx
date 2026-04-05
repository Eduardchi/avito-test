import { useState } from 'react';
import { Alert, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router-dom';
import { isAxiosError } from 'axios';
import type { Item } from '../types';
import type { FormValues } from '../types/form';
import { useItem } from '../hooks/useItem';
import { useUpdateItem } from '../hooks/useUpdateItem';
import { useDraft } from '../hooks/useDraft';
import { useNotificationStore } from '../stores/useNotificationStore';
import { itemToForm } from '../utils/itemToForm';
import { formToPayload } from '../utils/formToPayload';
import { AdEditForm, AdEditSkeleton } from '../components/AdEdit';

export default function AdEditPage() {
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

  if (isLoading) return <AdEditSkeleton />;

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
        {is404 ? 'Объявление не найдено.' : 'Не удалось загрузить объявление.'}
      </Alert>
    );
  }

  if (!item) return null;

  return <AdEditContent item={item} id={numericId} />;
}

// Отдельный компонент монтируется только когда item загружен,
// поэтому useState инициализируется с реальными данными без useEffect.
function AdEditContent({ item, id }: { item: Item; id: number }) {
  const navigate = useNavigate();
  const { draft, setDraft, clearDraft } = useDraft<FormValues>(id);
  const { mutateAsync: save, isPending: isSaving } = useUpdateItem(id);
  const { showNotification } = useNotificationStore();

  const [formValues, setFormValues] = useState<FormValues>(() => draft ?? itemToForm(item));

  function handleChange(values: FormValues) {
    setFormValues(values);
    setDraft(values);
  }

  async function handleSubmit() {
    try {
      await save(formToPayload(formValues));
      clearDraft();
      showNotification('Объявление сохранено', 'success');
      navigate(`/ads/${id}`);
    } catch {
      showNotification('Не удалось сохранить объявление. Попробуйте ещё раз.', 'error');
    }
  }

  function handleCancel() {
    clearDraft();
    navigate(`/ads/${id}`);
  }

  return (
    <AdEditForm
      values={formValues}
      isSaving={isSaving}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
}