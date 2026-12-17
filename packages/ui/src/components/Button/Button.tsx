import { cn } from '../../lib/cn/cn';

import { buttonVariants } from './Button.constants';
import type { ButtonProps } from './Button.interface';

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
