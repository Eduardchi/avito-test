import { act, renderHook } from '@testing-library/react';
import { useDraft } from '../../hooks/useDraft';
import { useDraftsStore } from '../../stores/useDraftsStore';

describe('useDraft', () => {
  beforeEach(() => {
    localStorage.clear();
    useDraftsStore.setState({ drafts: {} });
  });

  it('возвращает null если черновика нет', () => {
    const { result } = renderHook(() => useDraft<string>(1));
    expect(result.current.draft).toBeNull();
  });

  it('восстанавливает черновик из стора', () => {
    useDraftsStore.setState({ drafts: { 1: 'saved value' } });
    const { result } = renderHook(() => useDraft<string>(1));
    expect(result.current.draft).toBe('saved value');
  });

  it('setDraft сохраняет значение в state и стор', () => {
    const { result } = renderHook(() => useDraft<string>(1));

    act(() => { result.current.setDraft('new value'); });

    expect(result.current.draft).toBe('new value');
    expect(useDraftsStore.getState().drafts['1']).toBe('new value');
  });

  it('clearDraft удаляет значение из state и стора', () => {
    const { result } = renderHook(() => useDraft<string>(1));

    act(() => { result.current.setDraft('value'); });
    act(() => { result.current.clearDraft(); });

    expect(result.current.draft).toBeNull();
    expect('1' in useDraftsStore.getState().drafts).toBe(false);
  });

  it('не сохраняет в стор при монтировании', () => {
    renderHook(() => useDraft<string>(42));
    expect('42' in useDraftsStore.getState().drafts).toBe(false);
  });

  it('изолирует черновики разных объявлений по id', () => {
    const { result: r1 } = renderHook(() => useDraft<string>(1));
    const { result: r2 } = renderHook(() => useDraft<string>(2));

    act(() => { r1.current.setDraft('draft for 1'); });

    expect(r1.current.draft).toBe('draft for 1');
    expect(r2.current.draft).toBeNull();
  });

  it('сохраняет объекты', () => {
    const { result } = renderHook(() => useDraft<{ name: string; value: number }>(1));
    const obj = { name: 'test', value: 42 };

    act(() => { result.current.setDraft(obj); });

    expect(result.current.draft).toEqual(obj);
    expect(useDraftsStore.getState().drafts['1']).toEqual(obj);
  });

  it('несколько черновиков сосуществуют независимо', () => {
    const { result: r1 } = renderHook(() => useDraft<string>(10));
    const { result: r2 } = renderHook(() => useDraft<string>(20));

    act(() => { r1.current.setDraft('a'); });
    act(() => { r2.current.setDraft('b'); });
    act(() => { r1.current.clearDraft(); });

    expect(r1.current.draft).toBeNull();
    expect(r2.current.draft).toBe('b');
  });
});