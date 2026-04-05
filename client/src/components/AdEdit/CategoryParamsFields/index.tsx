import type { ItemCategory } from '../../../types';
import type { FormParams } from '../../../types/form';
import { AutoParamsFields } from './AutoParamsFields';
import { RealEstateParamsFields } from './RealEstateParamsFields';
import { ElectronicsParamsFields } from './ElectronicsParamsFields';

type Props = {
  category: ItemCategory;
  params: FormParams;
  onChange: (key: string, value: string) => void;
};

export function CategoryParamsFields({ category, params, onChange }: Props) {
  if (category === 'auto') return <AutoParamsFields params={params} onChange={onChange} />;
  if (category === 'real_estate')
    return <RealEstateParamsFields params={params} onChange={onChange} />;
  if (category === 'electronics')
    return <ElectronicsParamsFields params={params} onChange={onChange} />;
  return null;
}
