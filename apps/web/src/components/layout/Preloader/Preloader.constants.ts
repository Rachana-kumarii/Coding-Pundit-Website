import { MOTION_OK_QUERY } from '@/lib/gsap/gsap.constants';

export const PRELOADER_STORAGE_KEY = 'pundit:intro-seen';

export const PRELOADER_SCRIPT = `try{var d=document.documentElement;if(matchMedia('${MOTION_OK_QUERY}').matches){d.dataset.intro=sessionStorage.getItem('${PRELOADER_STORAGE_KEY}')?'hero':'pending'}}catch(e){}`;

export const PRELOADER_LINES = [
  { id: 'boot', text: '> booting pundit', delayMs: 0 },
  { id: 'modules', text: '> loading modules: learn · build · lead', delayMs: 200 },
  { id: 'ready', text: '> ready', delayMs: 400 },
] as const;
