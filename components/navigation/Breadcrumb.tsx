import React from 'react';
import { Typography } from '@/components/ui/Typography';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface BreadcrumbProps {
  className?: string;
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  showHome?: boolean;
}

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator = '/', showHome = true, ...props }, ref) => {
    const allItems = showHome 
      ? [{ label: 'Home', href: '/' }, ...items]
      : items;

    return (
      <nav
        ref={ref}
        className={cn('flex items-center space-x-2', className)}
        aria-label="Breadcrumb"
        {...props}
      >
        <ol className="flex items-center space-x-2">
          {allItems.map((item, index) => (
            <li key={index} className="flex items-center space-x-2">
              {index > 0 && (
                <span className="text-text-tertiary select-none">
                  {separator}
                </span>
              )}
              {item.current ? (
                <Typography
                  variant="secondary"
                  className="text-text-primary font-medium"
                  aria-current="page"
                >
                  {item.label}
                </Typography>
              ) : item.href ? (
                <Typography
                  as="a"
                  href={item.href}
                  variant="link-secondary"
                  className="hover:text-text-primary transition-colors duration-200"
                >
                  {item.label}
                </Typography>
              ) : (
                <Typography variant="secondary">
                  {item.label}
                </Typography>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  }
);
Breadcrumb.displayName = 'Breadcrumb';

export { Breadcrumb };