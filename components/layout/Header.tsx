'use client';

import React from 'react';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface HeaderProps {
  className?: string;
  logo?: React.ReactNode;
  navigation?: Array<{
    label: string;
    href: string;
    active?: boolean;
  }>;
  actions?: React.ReactNode;
  transparent?: boolean;
  sticky?: boolean;
}

const Header = React.forwardRef<HTMLElement, HeaderProps>(
  ({ 
    className, 
    logo, 
    navigation = [], 
    actions, 
    transparent = false, 
    sticky = true,
    ...props 
  }, ref) => {
    return (
      <header
        ref={ref}
        className={cn(
          'w-full z-50 transition-all duration-200',
          sticky && 'sticky top-0',
          transparent 
            ? 'bg-surface-overlay backdrop-blur-linear' 
            : 'bg-primary-background',
          className
        )}
        {...props}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            {logo || (
              <Typography variant="h3" as="div" className="text-text-white font-medium">
                Logo
              </Typography>
            )}
          </div>

          {/* Navigation */}
          {navigation.length > 0 && (
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item, index) => (
                <Typography
                  key={index}
                  as="a"
                  href={item.href}
                  variant="link-nav"
                  className={cn(
                    'transition-colors duration-200',
                    item.active && 'text-primary-accent'
                  )}
                >
                  {item.label}
                </Typography>
              ))}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {actions || (
              <>
                <Button variant="ghost" size="sm">
                  Login
                </Button>
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
    );
  }
);
Header.displayName = 'Header';

export { Header };