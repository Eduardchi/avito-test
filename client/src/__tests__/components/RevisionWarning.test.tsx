import { render, screen } from '@testing-library/react';
import { RevisionWarning } from '../../components/RevisionWarning';

describe('RevisionWarning', () => {
  it('ничего не рендерит если нет незаполненных полей', () => {
    const { container } = render(<RevisionWarning missingFields={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('показывает заголовок "Требуются доработки"', () => {
    render(<RevisionWarning missingFields={['Описание']} />);
    expect(screen.getByText('Требуются доработки')).toBeInTheDocument();
  });

  it('отображает каждое незаполненное поле', () => {
    render(<RevisionWarning missingFields={['Описание', 'Бренд', 'Модель']} />);
    expect(screen.getByText('Описание')).toBeInTheDocument();
    expect(screen.getByText('Бренд')).toBeInTheDocument();
    expect(screen.getByText('Модель')).toBeInTheDocument();
  });

  it('отображает одно поле', () => {
    render(<RevisionWarning missingFields={['Цена']} />);
    expect(screen.getByText('Цена')).toBeInTheDocument();
  });

  it('рендерит список с нужным количеством элементов', () => {
    const fields = ['Описание', 'Бренд', 'Цвет'];
    render(<RevisionWarning missingFields={fields} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(fields.length);
  });
});