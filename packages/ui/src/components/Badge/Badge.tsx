import { cn } from '../../lib/cn/cn';

import { badgeVariants } from './Badge.constants';
import type { BadgeProps } from './Badge.interface';

export function Badge({ variant, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
