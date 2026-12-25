'use client';

import { createContext } from 'react';

export const GalleryLightboxContext = createContext<(index: number) => void>(() => undefined);
