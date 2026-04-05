import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DescriptionField } from '../../components/AdEdit/DescriptionField';

const renderField = (value = '', onChange = jest.fn()) =>
  render(<DescriptionField value={value} onChange={onChange} />);

describe('DescriptionField', () => {
  it('отображает label "Описание"', () => {
    renderField();
    expect(screen.getByLabelText('Описание')).toBeInTheDocument();
  });

  it('отображает счётчик символов', () => {
    renderField('Привет');
    expect(screen.getByText('6 / 3000')).toBeInTheDocument();
  });

  it('счётчик показывает 0 при пустом значении', () => {
    renderField('');
    expect(screen.getByText('0 / 3000')).toBeInTheDocument();
  });

  it('вызывает onChange при вводе', async () => {
    const onChange = jest.fn();
    renderField('', onChange);
    await userEvent.type(screen.getByLabelText('Описание'), 'Новый текст');
    expect(onChange).toHaveBeenCalled();
  });

  it('отображает переданное значение', () => {
    renderField('Текущее описание');
    expect(screen.getByDisplayValue('Текущее описание')).toBeInTheDocument();
  });
});