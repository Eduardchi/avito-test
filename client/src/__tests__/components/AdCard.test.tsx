import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AdCard } from '../../components/AdCard';
import type { ItemListItem } from '../../types';

const baseItem: ItemListItem = {
  id: 42,
  category: 'electronics',
  title: 'iPhone 15 Pro',
  price: 99990,
  needsRevision: false,
  createdAt: '2024-01-01T00:00:00.000Z',
};

const renderCard = (item: ItemListItem) =>
  render(<MemoryRouter><AdCard item={item} /></MemoryRouter>);

describe('AdCard', () => {
  it('отображает название объявления', () => {
    renderCard(baseItem);
    expect(screen.getByText('iPhone 15 Pro')).toBeInTheDocument();
  });

  it('отображает цену в формате с пробелами и знаком ₽', () => {
    renderCard(baseItem);
    expect(screen.getByText(/99\s*990\s*₽/)).toBeInTheDocument();
  });

  it('отображает "Цена не указана" если price null', () => {
    renderCard({ ...baseItem, price: null });
    expect(screen.getByText('Цена не указана')).toBeInTheDocument();
  });

  it('отображает категорию "Электроника"', () => {
    renderCard(baseItem);
    expect(screen.getByText('Электроника')).toBeInTheDocument();
  });

  it('отображает категорию "Транспорт"', () => {
    renderCard({ ...baseItem, category: 'auto' });
    expect(screen.getByText('Транспорт')).toBeInTheDocument();
  });

  it('отображает категорию "Недвижимость"', () => {
    renderCard({ ...baseItem, category: 'real_estate' });
    expect(screen.getByText('Недвижимость')).toBeInTheDocument();
  });

  it('не показывает бейдж "Требует доработок" если needsRevision false', () => {
    renderCard(baseItem);
    expect(screen.queryByText('Требует доработок')).not.toBeInTheDocument();
  });

  it('показывает бейдж "Требует доработок" если needsRevision true', () => {
    renderCard({ ...baseItem, needsRevision: true });
    expect(screen.getByText('Требует доработок')).toBeInTheDocument();
  });

  it('содержит ссылку на /ads/:id', () => {
    renderCard(baseItem);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/ads/42');
  });
});