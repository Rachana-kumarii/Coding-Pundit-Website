'use client';

import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

const LOAD_MARGIN = '400px';

export function useNearViewport(ref: RefObject<HTMLElement | null>): boolean {
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: LOAD_MARGIN },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  return isNear;
}
