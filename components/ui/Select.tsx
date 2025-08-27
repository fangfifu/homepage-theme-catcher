import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const selectVariants = cva(
  'flex h-12 w-full bg-surface-elevated border border-text-tertiary px-3 py-2 text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-accent focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-surface-elevated border-text-tertiary',
        outline: 'bg-transparent border-text-secondary',
        ghost: 'bg-transparent border-transparent hover:bg-surface-elevated',
      },
      size: {
        sm: 'h-8 px-2 text-sm',
        default: 'h-12 px-3',
        lg: 'h-14 px-4 text-lg',
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        default: 'rounded-button-secondary',
        lg: 'rounded-lg',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',
    },
  }
);

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
    VariantProps<typeof selectVariants> {}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, variant, size, radius, children, ...props }, ref) => {
    return (
      <select
        className={cn(selectVariants({ variant, size, radius, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </select>
    );
  }
);
Select.displayName = 'Select';

export { Select, selectVariants };