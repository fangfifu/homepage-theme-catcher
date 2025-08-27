'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';
import { THEME_CATEGORIES } from '@/types/themes';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  className?: string;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange,
  className
}) => {
  const getCategoryLabel = (category: string): string => {
    const labels: Record<string, string> = {
      modern: 'Modern',
      classic: 'Classic',
      minimal: 'Minimal',
      bold: 'Bold',
      corporate: 'Corporate',
      creative: 'Creative',
    };
    return labels[category] || category;
  };

  return (
    <div className={cn('space-y-4', className)}>
      <Typography variant="h4">Filter by Category</Typography>
      
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === null ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => onCategoryChange(null)}
        >
          All Themes
        </Button>
        
        {THEME_CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => onCategoryChange(category)}
          >
            {getCategoryLabel(category)}
          </Button>
        ))}
      </div>
    </div>
  );
};

export { CategoryFilter };