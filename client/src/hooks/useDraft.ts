import { useCallback } from 'react';
import { useDraftsStore } from '../stores/useDraftsStore';

export function useDraft<T>(id: number) {
  const { drafts, setDraft: _setDraft, clearDraft: _clearDraft } = useDraftsStore();

  const draft = String(id) in drafts ? (drafts[String(id)] as T) : null;

  const setDraft = useCallback(
    (value: T) => _setDraft(id, value),
    [_setDraft, id],
  );

  const clearDraft = useCallback(() => _clearDraft(id), [_clearDraft, id]);

  return { draft, setDraft, clearDraft };
}