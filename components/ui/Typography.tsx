import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const typographyVariants = cva(
  'font-inter',
  {
    variants: {
      variant: {
        h1: 'text-heading-1 text-text-primary font-medium',
        h2: 'text-heading-2 text-text-primary font-medium',
        h3: 'text-heading-3 text-text-primary font-medium',
        h4: 'text-heading-4 text-primary-accent font-medium',
        body: 'text-body text-text-primary',
        secondary: 'text-body text-text-secondary',
        tertiary: 'text-sm text-text-tertiary',
        link: 'text-body text-text-primary hover:text-primary-accent transition-colors cursor-pointer',
        'link-secondary': 'text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer font-medium',
        'link-nav': 'text-sm text-text-white font-medium hover:text-primary-accent transition-colors cursor-pointer',
      },
      align: {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
      },
    },
    defaultVariants: {
      variant: 'body',
      align: 'left',
    },
  }
);

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'a';
  href?: string;
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant, align, as = 'p', href, ...props }, ref) => {
    const Component = as as any;
    
    return (
      <Component
        ref={ref}
        className={cn(typographyVariants({ variant, align, className }))}
        href={href}
        {...props}
      />
    );
  }
);
Typography.displayName = 'Typography';

export { Typography, typographyVariants };