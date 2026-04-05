import { useQuery } from '@tanstack/react-query';
import { getItems } from '../api/items';
import type { GetItemsParams } from '../types';

export function useItems(params: GetItemsParams) {
  return useQuery({
    queryKey: ['items', params],
    queryFn: ({ signal }) => getItems(params, signal),
  });
}
