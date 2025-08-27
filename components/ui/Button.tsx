import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-surface-elevated text-text-primary hover:bg-opacity-80 border-0',
        secondary: 'bg-transparent text-text-secondary hover:text-text-primary border-0',
        card: 'bg-surface-card text-text-primary hover:bg-opacity-80 border-0',
        outline: 'border border-text-secondary text-text-secondary hover:border-text-primary hover:text-text-primary bg-transparent',
        ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        default: 'h-12 px-6 text-base',
        lg: 'h-14 px-8 text-lg',
        xl: 'h-16 px-10 text-xl',
      },
      radius: {
        default: 'rounded-button-secondary',
        primary: 'rounded-button-primary',
        full: 'rounded-full',
        none: 'rounded-none',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
      radius: 'primary',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, radius, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, radius, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };