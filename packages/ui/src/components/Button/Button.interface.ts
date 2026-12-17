import type { ButtonHTMLAttributes } from 'react';

import type { ButtonVariantProps } from './Button.types';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonVariantProps {}
