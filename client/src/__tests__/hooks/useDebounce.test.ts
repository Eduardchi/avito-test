import { act, renderHook } from '@testing-library/react';
import { useDebounce } from '../../hooks/useDebounce';

describe('useDebounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('возвращает начальное значение сразу', () => {
    const { result } = renderHook(() => useDebounce('initial', 400));
    expect(result.current).toBe('initial');
  });

  it('не обновляет значение до истечения задержки', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'b' });
    act(() => { jest.advanceTimersByTime(300); });

    expect(result.current).toBe('a');
  });

  it('обновляет значение после истечения задержки', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'b' });
    act(() => { jest.advanceTimersByTime(400); });

    expect(result.current).toBe('b');
  });

  it('сбрасывает таймер при частых изменениях', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'b' });
    act(() => { jest.advanceTimersByTime(200); });

    rerender({ value: 'c' });
    act(() => { jest.advanceTimersByTime(200); });

    // Итого 400ms с последнего изменения не прошло
    expect(result.current).toBe('a');

    act(() => { jest.advanceTimersByTime(200); });
    expect(result.current).toBe('c');
  });

  it('использует задержку по умолчанию 400ms', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'b' });
    act(() => { jest.advanceTimersByTime(399); });
    expect(result.current).toBe('a');

    act(() => { jest.advanceTimersByTime(1); });
    expect(result.current).toBe('b');
  });
});