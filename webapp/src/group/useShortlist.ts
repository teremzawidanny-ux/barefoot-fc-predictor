import { useCallback, useEffect, useState } from 'react';
import { loadShortlistIds, persistShortlistIds, resolveShortlist, shortlistId, type ShortlistItem } from './shortlist';

const CHANGE = 'barefoot-shortlist';

export function useShortlist(): {
  items: ShortlistItem[];
  count: number;
  has: (slug: string, optionIndex: number) => boolean;
  toggle: (slug: string, optionIndex: number) => { stored: boolean; removed: boolean };
  remove: (id: string) => boolean;
  clear: () => boolean;
} {
  const [ids, setIds] = useState<string[]>(() => loadShortlistIds());

  const refresh = useCallback(() => {
    setIds(loadShortlistIds());
  }, []);

  useEffect(() => {
    window.addEventListener(CHANGE, refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CHANGE, refresh);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  function publish(next: string[]): boolean {
    const stored = persistShortlistIds(next);
    window.dispatchEvent(new Event(CHANGE));
    return stored;
  }

  return {
    items: resolveShortlist(ids),
    count: resolveShortlist(ids).length,
    has: (slug, optionIndex) => ids.includes(shortlistId(slug, optionIndex)),
    toggle: (slug, optionIndex) => {
      const id = shortlistId(slug, optionIndex);
      const current = loadShortlistIds();
      const removed = current.includes(id);
      const next = removed ? current.filter((item) => item !== id) : [...current, id];
      return { stored: publish(next), removed };
    },
    remove: (id) => publish(loadShortlistIds().filter((item) => item !== id)),
    clear: () => publish([]),
  };
}
