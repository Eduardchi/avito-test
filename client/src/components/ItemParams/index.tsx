import type { Item } from '../../types';
import { AutoParams } from './AutoParams';
import { RealEstateParams } from './RealEstateParams';
import { ElectronicsParams } from './ElectronicsParams';

export function ItemParams({ item }: { item: Item }) {
  if (item.category === 'auto') return <AutoParams params={item.params} />;
  if (item.category === 'real_estate') return <RealEstateParams params={item.params} />;
  if (item.category === 'electronics') return <ElectronicsParams params={item.params} />;
  return null;
}
