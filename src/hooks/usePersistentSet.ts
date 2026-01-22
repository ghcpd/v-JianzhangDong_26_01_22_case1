import { useEffect, useState } from 'react';

// Small helper hook for toggling ids with localStorage persistence.
export function usePersistentSet(key: string) {
  const [ids, setIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return new Set();
      const parsed: string[] = JSON.parse(raw);
      return new Set(parsed);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  }, [ids, key]);

  const toggle = (id: string) => {
    setIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const has = (id: string) => ids.has(id);

  return { ids, toggle, has };
}
