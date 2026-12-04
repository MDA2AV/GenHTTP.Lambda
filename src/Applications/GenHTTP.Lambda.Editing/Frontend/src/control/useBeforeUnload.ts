import { useEffect } from 'react';

/**
 * Asks the browser to confirm before closing or reloading the tab while the
 * current view holds unsaved edits.
 */
export function useBeforeUnload(dirty: boolean) {
  useEffect(() => {
    if (!dirty) {
      return;
    }

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();

    window.addEventListener('beforeunload', warn);

    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
}
