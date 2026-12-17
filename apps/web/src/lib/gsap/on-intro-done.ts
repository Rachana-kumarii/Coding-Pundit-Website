import { INTRO_DONE_EVENT } from './gsap.constants';

export function onIntroDone(callback: () => void) {
  if (document.documentElement.dataset.intro !== 'pending') {
    callback();
    return () => undefined;
  }
  window.addEventListener(INTRO_DONE_EVENT, callback, { once: true });
  return () => window.removeEventListener(INTRO_DONE_EVENT, callback);
}
