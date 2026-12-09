import { useCallback, useState } from 'react';

/** Where the choice is kept: the same key on /build and in the editor's Change section, which ask the same. */
const ONLINE = 'lambda-change-online';

function remembered(): boolean {
  try {
    return localStorage.getItem(ONLINE) !== 'no';
  } catch {
    return true;
  }
}

/**
 * Whether a change goes online once it works, as the switch under the box
 * says: on unless this browser was told otherwise, and remembered for the
 * next message, on whichever page it is asked.
 */
export function useRememberedOnline(): [online: boolean, toggle: () => void] {
  const [online, setOnline] = useState(remembered);

  const toggle = useCallback(() => {
    setOnline((was) => {
      try {
        localStorage.setItem(ONLINE, was ? 'no' : 'yes');
      } catch {
        // a browser that keeps nothing asks every time, which is fine
      }

      return !was;
    });
  }, []);

  return [online, toggle];
}
