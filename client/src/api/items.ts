import apiClient from './client';
import type { GetItemsParams, GetItemsResponse, Item, ItemUpdatePayload } from '../types';

export async function getItems(
  params: GetItemsParams,
  signal?: AbortSignal
): Promise<GetItemsResponse> {
  const query: Record<string, string> = {};

  if (params.q) query.q = params.q;
  if (params.limit !== undefined) query.limit = String(params.limit);
  if (params.skip !== undefined) query.skip = String(params.skip);
  if (params.categories?.length) query.categories = params.categories.join(',');
  if (params.needsRevision) query.needsRevision = 'true';
  if (params.sortColumn) query.sortColumn = params.sortColumn;
  if (params.sortDirection) query.sortDirection = params.sortDirection;

  const { data } = await apiClient.get<GetItemsResponse>('/items', {
    params: query,
    signal,
  });

  return data;
}

export async function getItem(id: number, signal?: AbortSignal): Promise<Item> {
  const { data } = await apiClient.get<Item>(`/items/${id}`, { signal });
  return data;
}

export async function updateItem(
  id: number,
  payload: ItemUpdatePayload,
  signal?: AbortSignal
): Promise<{ success: true }> {
  const { data } = await apiClient.put<{ success: true }>(`/items/${id}`, payload, { signal });
  return data;
}
