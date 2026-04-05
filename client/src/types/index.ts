export type AutoItemParams = {
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  transmission?: 'automatic' | 'manual';
  mileage?: number;
  enginePower?: number;
};

export type RealEstateItemParams = {
  type?: 'flat' | 'house' | 'room';
  address?: string;
  area?: number;
  floor?: number;
};

export type ElectronicsItemParams = {
  type?: 'phone' | 'laptop' | 'misc';
  brand?: string;
  model?: string;
  condition?: 'new' | 'used';
  color?: string;
};

export type ItemCategory = 'auto' | 'real_estate' | 'electronics';

export type Item = {
  id: number;
  title: string;
  description?: string;
  price: number | null;
  createdAt: string;
  updatedAt: string;
  needsRevision: boolean;
} & (
  | { category: 'auto'; params: AutoItemParams }
  | { category: 'real_estate'; params: RealEstateItemParams }
  | { category: 'electronics'; params: ElectronicsItemParams }
);

export type ItemListItem = {
  id: number;
  category: ItemCategory;
  title: string;
  price: number | null;
  needsRevision: boolean;
  createdAt: string;
};

export type ItemSortColumn = 'title' | 'createdAt';
export type SortDirection = 'asc' | 'desc';

export type GetItemsParams = {
  q?: string;
  limit?: number;
  skip?: number;
  categories?: ItemCategory[];
  needsRevision?: boolean;
  sortColumn?: ItemSortColumn;
  sortDirection?: SortDirection;
};

export type GetItemsResponse = {
  items: ItemListItem[];
  total: number;
};

export type ItemUpdatePayload = {
  category: ItemCategory;
  title: string;
  description?: string;
  price: number;
  params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};
