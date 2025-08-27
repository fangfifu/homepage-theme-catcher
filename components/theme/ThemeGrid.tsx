import React from 'react';
import { ThemeInfo } from '@/types/themes';
import { ThemePreview } from './ThemePreview';
import { cn } from '@/lib/utils';

interface ThemeGridProps {
  themes: ThemeInfo[];
  className?: string;
  columns?: 1 | 2 | 3 | 4;
}

const ThemeGrid: React.FC<ThemeGridProps> = ({ 
  themes, 
  className,
  columns = 3 
}) => {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  return (
    <div className={cn(
      'grid gap-6',
      gridClasses[columns],
      className
    )}>
      {themes.map((theme) => (
        <ThemePreview
          key={theme.id}
          theme={theme}
        />
      ))}
    </div>
  );
};

export { ThemeGrid };