import type { RefObject } from 'react';

import { MOTION_OK_QUERY } from './gsap.constants';
import { gsap, useGSAP } from './gsap';

type ContextSafe = (callback: () => void) => () => void;

type MotionSetup = (contextSafe: ContextSafe) => void | (() => void);

export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: MotionSetup,
  query: string = MOTION_OK_QUERY,
) {
  useGSAP(
    () => {
      const media = gsap.matchMedia(scope.current ?? undefined);
      media.add(query, (_context, contextSafe) =>
        setup((callback) => {
          if (!contextSafe) return callback;
          const safeCallback = contextSafe(callback);
          return () => {
            safeCallback();
          };
        }),
      );
      return () => media.revert();
    },
    { scope },
  );
}
