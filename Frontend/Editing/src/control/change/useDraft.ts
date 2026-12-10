import { useCallback, useState } from 'react';

/**
 * What is typed in the box, kept for the tab while the owner looks at another
 * section: a request half written is not something to lose to a click.
 */
export function useDraft(lambda: string): [string, (text: string) => void] {
  const key = `lambda-change-draft:${lambda}`;

  const [draft, setDraft] = useState(() => {
    try {
      return sessionStorage.getItem(key) ?? '';
    } catch {
      return '';
    }
  });

  const keep = useCallback((text: string) => {
    setDraft(text);

    try {
      if (text.trim() === '') {
        sessionStorage.removeItem(key);
      } else {
        sessionStorage.setItem(key, text);
      }
    } catch {
      // nothing kept, nothing lost but the draft
    }
  }, [key]);

  return [draft, keep];
}
