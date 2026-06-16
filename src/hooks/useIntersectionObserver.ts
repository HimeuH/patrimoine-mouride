import { useCallback, useEffect, useRef, useState } from 'react';

export function useIntersectionObserver<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [isIntersecting, setIntersecting] = useState(false);

  const setRef = useCallback((node: T | null) => {
    ref.current = node;
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(([entry]) => {
      setIntersecting(Boolean(entry?.isIntersecting));
    }, options);
    obs.observe(node);
    return () => obs.disconnect();
  }, [options]);

  return { ref: setRef, isIntersecting } as const;
}

export default useIntersectionObserver;
