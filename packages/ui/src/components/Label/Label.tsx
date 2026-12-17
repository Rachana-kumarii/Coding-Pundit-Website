import type { LabelHTMLAttributes } from 'react';

import { cn } from '../../lib/cn/cn';

export function Label({ className, htmlFor, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('text-foreground text-sm font-medium', className)}
      {...props}
    />
  );
}
