import { useQuery } from '@tanstack/react-query';
import { getItem } from '../api/items';

export function useItem(id: number) {
  return useQuery({
    queryKey: ['item', id],
    queryFn: ({ signal }) => getItem(id, signal),
    enabled: !isNaN(id),
  });
}
