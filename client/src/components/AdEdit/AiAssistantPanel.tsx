import { useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Divider, Typography } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SellIcon from '@mui/icons-material/Sell';
import { generateDescription, estimatePrice } from '../../api/llm';
import type { LLMItemContext } from '../../api/llm';
import type { FormValues } from '../../types/form';
import styles from './AiAssistantPanel.module.css';

type AiResult = { type: 'description'; text: string } | { type: 'price'; text: string };

type Props = {
  formValues: FormValues;
  onApplyDescription: (text: string) => void;
};

export function AiAssistantPanel({ formValues, onApplyDescription }: Props) {
  const [result, setResult] = useState<AiResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingDescription, setLoadingDescription] = useState(false);
  const [loadingPrice, setLoadingPrice] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => { abortRef.current?.abort(); }, []);

  const itemContext: LLMItemContext = {
    category: formValues.category,
    title: formValues.title,
    price: formValues.price ? Number(formValues.price) : null,
    description: formValues.description || undefined,
    params: formValues.params,
  };

  async function handleGenerateDescription() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setError(null);
    setLoadingDescription(true);
    try {
      const text = await generateDescription(itemContext, controller.signal);
      setResult({ type: 'description', text });
    } catch (e) {
      if ((e as Error).name !== 'AbortError') {
        setError('Не удалось получить ответ от AI. Проверьте, что Ollama запущена.');
      }
    } finally {
      setLoadingDescription(false);
    }
  }

  async function handleEstimatePrice() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setError(null);
    setLoadingPrice(true);
    try {
      const text = await estimatePrice(itemContext, controller.signal);
      setResult({ type: 'price', text });
    } catch (e) {
      if ((e as Error).name !== 'AbortError') {
        setError('Не удалось получить ответ от AI. Проверьте, что Ollama запущена.');
      }
    } finally {
      setLoadingPrice(false);
    }
  }

  const isLoading = loadingDescription || loadingPrice;

  return (
    <div className={styles.root}>
      <Typography variant="subtitle1" fontWeight={600}>
        AI-ассистент
      </Typography>

      <div className={styles.buttons}>
        <Button
          variant="outlined"
          size="small"
          startIcon={loadingDescription ? <CircularProgress size={14} /> : <AutoFixHighIcon />}
          onClick={handleGenerateDescription}
          disabled={isLoading || !formValues.title}
        >
          {formValues.description ? 'Улучшить описание' : 'Придумать описание'}
        </Button>

        <Button
          variant="outlined"
          size="small"
          startIcon={loadingPrice ? <CircularProgress size={14} /> : <SellIcon />}
          onClick={handleEstimatePrice}
          disabled={isLoading || !formValues.title}
        >
          Узнать рыночную цену
        </Button>
      </div>

      {error && <Alert severity="error">{error}</Alert>}

      {result && (
        <Box className={styles.result} sx={{ bgcolor: 'action.hover', border: 1, borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary">
            {result.type === 'description' ? 'Предложенное описание' : 'Оценка рыночной цены'}
          </Typography>
          <Divider />
          <Typography variant="body2" className={styles.resultText}>
            {result.text}
          </Typography>
          {result.type === 'description' && (
            <Button
              variant="contained"
              size="small"
              className={styles.applyButton}
              onClick={() => {
                onApplyDescription(result.text);
                setResult(null);
              }}
            >
              Применить
            </Button>
          )}
        </Box>
      )}
    </div>
  );
}