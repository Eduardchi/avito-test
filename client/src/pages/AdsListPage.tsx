import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Skeleton,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { AdCard, AdCardSkeleton } from '../components/AdCard';
import { FiltersPanel } from '../components/FiltersPanel';
import { useItems } from '../hooks/useItems';
import { useAdsListParams } from '../hooks/useAdsListParams';
import { useDebounce } from '../hooks/useDebounce';
import type { ItemCategory, ItemSortColumn, SortDirection } from '../types';

type SortOption = { label: string; column: ItemSortColumn; direction: SortDirection };

const SORT_OPTIONS: SortOption[] = [
  { label: 'Сначала новые', column: 'createdAt', direction: 'desc' },
  { label: 'Сначала старые', column: 'createdAt', direction: 'asc' },
  { label: 'По названию А–Я', column: 'title', direction: 'asc' },
  { label: 'По названию Я–А', column: 'title', direction: 'desc' },
];

function getSortValue(column: ItemSortColumn, direction: SortDirection): string {
  return `${column}_${direction}`;
}

export default function AdsListPage() {
  const { params, setParam, reset, skip, pageSize } = useAdsListParams();

  // локальное состояние строки поиска, с дебаунсом
  const [searchInput, setSearchInput] = useState(params.q);
  const debouncedQ = useDebounce(searchInput, 400);
  const paramsQRef = useRef(params.q);
  paramsQRef.current = params.q;

  // синхронизируем дебаунс → URL
  const queryParams = {
    q: debouncedQ,
    categories: params.categories,
    needsRevision: params.needsRevision,
    sortColumn: params.sortColumn,
    sortDirection: params.sortDirection,
    limit: pageSize,
    skip,
  };

  // обновляем q в URL когда меняется дебаунс
  const { data, isLoading, isError } = useItems(queryParams);

  // при изменении дебаунса синхронизируем в URL
  useEffect(() => {
    if (debouncedQ !== paramsQRef.current) {
      setParam({ q: debouncedQ });
    }
  }, [debouncedQ, setParam]);

  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;
  const currentSort = getSortValue(params.sortColumn, params.sortDirection);

  function handleSortChange(value: string) {
    const opt = SORT_OPTIONS.find((o) => getSortValue(o.column, o.direction) === value);
    if (opt) setParam({ sortColumn: opt.column, sortDirection: opt.direction });
  }

  function handleCategoriesChange(categories: ItemCategory[]) {
    setParam({ categories });
  }

  function handleNeedsRevisionChange(value: boolean) {
    setParam({ needsRevision: value });
  }

  function handleReset() {
    setSearchInput('');
    reset();
  }

  return (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
      {/* Боковая панель фильтров */}
      <Box sx={{ width: 220, flexShrink: 0 }}>
        <FiltersPanel
          selectedCategories={params.categories}
          needsRevision={params.needsRevision}
          onCategoriesChange={handleCategoriesChange}
          onNeedsRevisionChange={handleNeedsRevisionChange}
          onReset={handleReset}
        />
      </Box>

      {/* Основной контент */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {/* Шапка */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h5" fontWeight={700} component="h1">
              Мои объявления
              {data && (
                <Typography
                  component="span"
                  variant="h6"
                  color="text.secondary"
                  fontWeight={400}
                  ml={1}
                >
                  {data.total}
                </Typography>
              )}
              {isLoading && (
                <Skeleton
                  component="span"
                  width={40}
                  sx={{ display: 'inline-block', ml: 1, verticalAlign: 'middle' }}
                />
              )}
            </Typography>
          </Box>

          {/* Поиск */}
          <TextField
            size="small"
            placeholder="Поиск по названию..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            sx={{ width: 280 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Сортировка */}
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Сортировка</InputLabel>
            <Select
              label="Сортировка"
              value={currentSort}
              onChange={(e) => handleSortChange(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem
                  key={getSortValue(opt.column, opt.direction)}
                  value={getSortValue(opt.column, opt.direction)}
                >
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Ошибка */}
        {isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Не удалось загрузить объявления. Проверьте, что сервер запущен.
          </Alert>
        )}

        {/* Сетка карточек */}
        <Grid container spacing={2}>
          {isLoading &&
            Array.from({ length: pageSize }).map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <AdCardSkeleton />
              </Grid>
            ))}

          {!isLoading && data?.items.length === 0 && (
            <Grid size={12}>
              <Alert severity="info">Объявления не найдены. Попробуйте изменить фильтры.</Alert>
            </Grid>
          )}

          {!isLoading &&
            data?.items.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <AdCard item={item} />
              </Grid>
            ))}
        </Grid>

        {/* Пагинация — показываем когда данные загружены, disabled при 0-1 страницах */}
        {!!data && !isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination
              count={Math.max(totalPages, 1)}
              page={params.page}
              onChange={(_, page) => setParam({ page })}
              color="primary"
              showFirstButton
              showLastButton
              disabled={totalPages <= 1}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
}
