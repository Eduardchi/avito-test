import type { ItemCategory } from '../types';

const CATEGORY_LABELS: Record<string, string> = {
  auto: 'Транспорт',
  real_estate: 'Недвижимость',
  electronics: 'Электроника',
};

export type LLMItemContext = {
  title?: string;
  category?: ItemCategory;
  price?: number | null;
  description?: string;
  params?: Record<string, unknown>;
};

function buildItemContext(item: LLMItemContext): string {
  const lines: string[] = [];

  if (item.title) lines.push(`Название: ${item.title}`);
  if (item.category) lines.push(`Категория: ${CATEGORY_LABELS[item.category] ?? item.category}`);
  if (item.price != null) lines.push(`Цена: ${item.price} ₽`);
  if (item.description) lines.push(`Текущее описание: ${item.description}`);

  if (item.params) {
    const paramLines = Object.entries(item.params)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${k}: ${v}`);
    if (paramLines.length) lines.push(`Характеристики:\n${paramLines.join('\n')}`);
  }

  return lines.join('\n');
}

async function callOllama(prompt: string, signal?: AbortSignal): Promise<string> {
  const baseUrl = import.meta.env.VITE_OLLAMA_URL ?? 'http://localhost:11434';
  const model = import.meta.env.VITE_OLLAMA_MODEL ?? 'llama3';

  const response = await fetch(`${baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, prompt, stream: false }),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.response as string;
}

export async function generateDescription(
  item: LLMItemContext,
  signal?: AbortSignal
): Promise<string> {
  const context = buildItemContext(item);
  const hasDescription = Boolean(item.description?.trim());

  const prompt = hasDescription
    ? `Ты помогаешь продавцу на Авито улучшить описание объявления. Напиши улучшенное, привлекательное и информативное описание на русском языке. Используй живой язык, подчеркни преимущества товара. Верни только текст описания, без заголовков и пояснений.

Данные объявления:
${context}`
    : `Ты помогаешь продавцу на Авито написать описание объявления. Напиши привлекательное и информативное описание на русском языке на основе данных объявления. Используй живой язык, подчеркни преимущества товара. Верни только текст описания, без заголовков и пояснений.

Данные объявления:
${context}`;

  return callOllama(prompt, signal);
}

export async function estimatePrice(
  item: LLMItemContext,
  signal?: AbortSignal
): Promise<string> {
  const context = buildItemContext(item);

  const prompt = `Ты помогаешь продавцу на Авито оценить рыночную стоимость товара. На основе данных объявления предложи актуальную рыночную цену в рублях. Объясни кратко, от чего зависит цена. Верни ответ на русском языке в формате: "Рекомендуемая цена: X ₽" и краткое обоснование.

Данные объявления:
${context}`;

  return callOllama(prompt, signal);
}