'use client';

import React, { useState } from 'react';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface SidebarItem {
  label: string;
  href?: string;
  active?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children?: SidebarItem[];
  collapsible?: boolean;
}

export interface SidebarProps {
  className?: string;
  items: SidebarItem[];
  collapsed?: boolean;
  onToggle?: () => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ 
    className, 
    items, 
    collapsed = false, 
    onToggle,
    header,
    footer,
    ...props 
  }, ref) => {
    return (
      <aside
        ref={ref}
        className={cn(
          'flex flex-col bg-surface-elevated border-r border-text-tertiary transition-all duration-300',
          collapsed ? 'w-16' : 'w-64',
          className
        )}
        {...props}
      >
        {/* Header */}
        {header && (
          <div className={cn(
            'p-4 border-b border-text-tertiary flex items-center',
            collapsed && 'justify-center'
          )}>
            {collapsed ? (
              <div className="w-8 h-8 bg-primary-accent rounded flex items-center justify-center">
                <span className="text-text-white text-sm font-bold">L</span>
              </div>
            ) : (
              header
            )}
          </div>
        )}

        {/* Toggle Button */}
        {onToggle && (
          <div className={cn(
            'p-4 border-b border-text-tertiary',
            collapsed && 'flex justify-center'
          )}>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className={collapsed ? 'w-8 h-8 p-0' : 'w-full justify-start'}
            >
              {collapsed ? '→' : '← Collapse'}
            </Button>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1">
          {items.map((item, index) => (
            <SidebarItem
              key={index}
              item={item}
              collapsed={collapsed}
            />
          ))}
        </nav>

        {/* Footer */}
        {footer && (
          <div className={cn(
            'p-4 border-t border-text-tertiary',
            collapsed && 'flex justify-center'
          )}>
            {footer}
          </div>
        )}
      </aside>
    );
  }
);
Sidebar.displayName = 'Sidebar';

interface SidebarItemProps {
  item: SidebarItem;
  collapsed: boolean;
  level?: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  item, 
  collapsed, 
  level = 0 
}) => {
  const [isExpanded, setIsExpanded] = useState(item.active || false);
  const hasChildren = item.children && item.children.length > 0;

  const handleToggle = () => {
    if (hasChildren && item.collapsible !== false) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div>
      <div
        className={cn(
          'flex items-center rounded-lg transition-all duration-200 group',
          'hover:bg-surface-card cursor-pointer',
          item.active && 'bg-surface-card text-primary-accent',
          item.disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          collapsed ? 'justify-center p-2' : 'p-3',
          level > 0 && !collapsed && 'ml-4'
        )}
        onClick={item.href ? undefined : handleToggle}
      >
        {/* Icon */}
        {item.icon && (
          <div className={cn(
            'flex-shrink-0',
            !collapsed && 'mr-3'
          )}>
            {item.icon}
          </div>
        )}

        {/* Label */}
        {!collapsed && (
          <>
            {item.href ? (
              <Typography
                as="a"
                href={item.href}
                variant="link-secondary"
                className={cn(
                  'flex-1 text-left transition-colors duration-200',
                  item.active && 'text-primary-accent font-medium',
                  'group-hover:text-text-primary'
                )}
              >
                {item.label}
              </Typography>
            ) : (
              <Typography
                variant="secondary"
                className={cn(
                  'flex-1 text-left transition-colors duration-200',
                  item.active && 'text-primary-accent font-medium',
                  'group-hover:text-text-primary'
                )}
              >
                {item.label}
              </Typography>
            )}

            {/* Expand/Collapse Indicator */}
            {hasChildren && item.collapsible !== false && (
              <span className={cn(
                'text-text-tertiary transition-transform duration-200',
                isExpanded && 'rotate-90'
              )}>
                ▶
              </span>
            )}
          </>
        )}
      </div>

      {/* Children */}
      {hasChildren && isExpanded && !collapsed && (
        <div className="mt-1 space-y-1">
          {item.children!.map((child, childIndex) => (
            <SidebarItem
              key={childIndex}
              item={child}
              collapsed={collapsed}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export { Sidebar };