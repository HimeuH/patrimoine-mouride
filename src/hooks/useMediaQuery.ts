import { useEffect, useState } from 'react';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia(query);
    const handler = () => setMatches(mql.matches);
    try { mql.addEventListener('change', handler); } catch { mql.addListener(handler); }
    return () => {
      try { mql.removeEventListener('change', handler); } catch { mql.removeListener(handler); }
    };
  }, [query]);

  return matches;
}

export default useMediaQuery;

