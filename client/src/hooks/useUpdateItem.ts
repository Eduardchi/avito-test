import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateItem } from '../api/items';
import type { ItemUpdatePayload } from '../types';

export function useUpdateItem(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ItemUpdatePayload) => updateItem(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['item', id] });
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}
