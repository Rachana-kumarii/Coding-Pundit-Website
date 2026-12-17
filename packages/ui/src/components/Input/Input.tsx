import type { InputHTMLAttributes } from 'react';

import { cn } from '../../lib/cn/cn';

import { FIELD_CLASSES } from './Input.constants';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(FIELD_CLASSES, className)} {...props} />;
}
