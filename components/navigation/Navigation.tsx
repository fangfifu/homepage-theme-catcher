'use client';

import React from 'react';
import { Typography } from '@/components/ui/Typography';
import { cn } from '@/lib/utils';

export interface NavigationItem {
  label: string;
  href: string;
  active?: boolean;
  disabled?: boolean;
  children?: NavigationItem[];
}

export interface NavigationProps {
  className?: string;
  items: NavigationItem[];
  variant?: 'horizontal' | 'vertical';
  spacing?: 'default' | 'tight' | 'loose';
}

const Navigation = React.forwardRef<HTMLElement, NavigationProps>(
  ({ className, items, variant = 'horizontal', spacing = 'default', ...props }, ref) => {
    const spacingClasses = {
      tight: variant === 'horizontal' ? 'space-x-4' : 'space-y-1',
      default: variant === 'horizontal' ? 'space-x-6' : 'space-y-2',
      loose: variant === 'horizontal' ? 'space-x-8' : 'space-y-4',
    };

    const containerClasses = variant === 'horizontal' 
      ? `flex items-center ${spacingClasses[spacing]}`
      : `flex flex-col ${spacingClasses[spacing]}`;

    return (
      <nav
        ref={ref}
        className={cn(containerClasses, className)}
        {...props}
      >
        {items.map((item, index) => (
          <NavigationLink
            key={index}
            item={item}
            variant={variant}
          />
        ))}
      </nav>
    );
  }
);
Navigation.displayName = 'Navigation';

interface NavigationLinkProps {
  item: NavigationItem;
  variant: 'horizontal' | 'vertical';
}

const NavigationLink: React.FC<NavigationLinkProps> = ({ item, variant }) => {
  return (
    <div className="relative">
      <Typography
        as="a"
        href={item.href}
        variant="link-nav"
        className={cn(
          'transition-all duration-200 relative',
          item.active && 'text-primary-accent',
          item.disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          variant === 'vertical' && 'block py-1'
        )}
      >
        {item.label}
        {item.active && (
          <span className={cn(
            'absolute bg-primary-accent',
            variant === 'horizontal' 
              ? 'bottom-0 left-0 w-full h-0.5 -mb-1'
              : 'left-0 top-0 w-0.5 h-full'
          )} />
        )}
      </Typography>
      
      {item.children && item.children.length > 0 && (
        <div className={cn(
          'absolute z-10 bg-surface-elevated border border-text-tertiary rounded-lg shadow-lg py-2 min-w-48',
          variant === 'horizontal' 
            ? 'top-full left-0 mt-2'
            : 'left-full top-0 ml-2',
          'opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200'
        )}>
          {item.children.map((child, childIndex) => (
            <Typography
              key={childIndex}
              as="a"
              href={child.href}
              variant="link-secondary"
              className={cn(
                'block px-4 py-2 hover:bg-surface-card transition-colors duration-200',
                child.active && 'text-primary-accent bg-surface-card',
                child.disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
              )}
            >
              {child.label}
            </Typography>
          ))}
        </div>
      )}
    </div>
  );
};

export { Navigation };