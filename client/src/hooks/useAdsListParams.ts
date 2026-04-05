import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ItemCategory, ItemSortColumn, SortDirection } from '../types';

const PAGE_SIZE = 10;

export type AdsListParams = {
  q: string;
  categories: ItemCategory[];
  needsRevision: boolean;
  sortColumn: ItemSortColumn;
  sortDirection: SortDirection;
  page: number;
};

export function useAdsListParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') ?? '';
  const needsRevision = searchParams.get('needsRevision') === 'true';
  const sortColumn = (searchParams.get('sortColumn') as ItemSortColumn) || 'createdAt';
  const sortDirection = (searchParams.get('sortDirection') as SortDirection) || 'desc';
  const page = Math.max(1, Number(searchParams.get('page') ?? 1));

  const rawCategories = searchParams.get('categories') ?? '';
  const categories = rawCategories
    ? (rawCategories.split(',').filter(Boolean) as ItemCategory[])
    : [];

  const params: AdsListParams = { q, categories, needsRevision, sortColumn, sortDirection, page };

  const setParam = useCallback(
    (updates: Partial<AdsListParams>) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);

          if ('q' in updates) {
            if (updates.q) next.set('q', updates.q);
            else next.delete('q');
            next.set('page', '1');
          }
          if ('categories' in updates) {
            if (updates.categories?.length) next.set('categories', updates.categories.join(','));
            else next.delete('categories');
            next.set('page', '1');
          }
          if ('needsRevision' in updates) {
            if (updates.needsRevision) next.set('needsRevision', 'true');
            else next.delete('needsRevision');
            next.set('page', '1');
          }
          if ('sortColumn' in updates) {
            next.set('sortColumn', updates.sortColumn!);
            next.set('page', '1');
          }
          if ('sortDirection' in updates) {
            next.set('sortDirection', updates.sortDirection!);
            next.set('page', '1');
          }
          if ('page' in updates) {
            next.set('page', String(updates.page));
          }

          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const reset = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  const skip = (page - 1) * PAGE_SIZE;

  return { params, setParam, reset, skip, pageSize: PAGE_SIZE };
}
