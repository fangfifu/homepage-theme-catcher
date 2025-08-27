import React from 'react';
import Link from 'next/link';
import { ThemeInfo } from '@/types/themes';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';
import { cn } from '@/lib/utils';

interface ThemePreviewProps {
  theme: ThemeInfo;
  className?: string;
}

const ThemePreview: React.FC<ThemePreviewProps> = ({ theme, className }) => {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {theme.name}
          <span className={cn(
            'px-2 py-1 text-xs rounded-full',
            'bg-primary-accent text-surface-default'
          )}>
            {theme.category}
          </span>
        </CardTitle>
        <CardDescription>
          {theme.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* Theme Color Preview */}
        <div className="mb-4">
          <Typography variant="h4" className="mb-2">Color Palette</Typography>
          <div className="flex space-x-2">
            <div 
              className="w-8 h-8 rounded border border-text-tertiary"
              style={{ backgroundColor: theme.preview.primaryColor }}
              title="Primary Color"
            />
            <div 
              className="w-8 h-8 rounded border border-text-tertiary"
              style={{ backgroundColor: theme.preview.backgroundColor }}
              title="Background Color"
            />
            <div 
              className="w-8 h-8 rounded border border-text-tertiary"
              style={{ backgroundColor: theme.preview.textColor }}
              title="Text Color"
            />
            <div 
              className="w-8 h-8 rounded border border-text-tertiary"
              style={{ backgroundColor: theme.preview.accentColor }}
              title="Accent Color"
            />
          </div>
        </div>

        {/* Mini Component Preview */}
        <div className="mb-4">
          <Typography variant="h4" className="mb-2">Component Preview</Typography>
          <div 
            className="p-4 rounded-lg border border-text-tertiary space-y-2"
            style={{ 
              backgroundColor: theme.preview.backgroundColor,
              color: theme.preview.textColor
            }}
          >
            <div className="text-sm font-medium">Sample Header</div>
            <div className="text-xs opacity-75">Sample description text</div>
            <div 
              className="inline-block px-3 py-1 rounded text-xs"
              style={{ 
                backgroundColor: theme.preview.accentColor,
                color: theme.preview.primaryColor
              }}
            >
              Sample Button
            </div>
          </div>
        </div>

        {/* Features */}
        <div>
          <Typography variant="h4" className="mb-2">Key Features</Typography>
          <ul className="space-y-1">
            {theme.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-sm text-text-secondary flex items-start">
                <span className="text-primary-accent mr-2">•</span>
                {feature}
              </li>
            ))}
            {theme.features.length > 3 && (
              <li className="text-sm text-text-tertiary">
                +{theme.features.length - 3} more features
              </li>
            )}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="space-x-2">
        <Link 
          href={theme.componentsPath} 
          className="flex-1"
        >
          <Button variant="primary" className="w-full">
            View Components
          </Button>
        </Link>
        <Button 
          variant="outline" 
          size="default"
          onClick={() => {
            // JSON 다운로드 기능
            const dataStr = JSON.stringify(theme.theme, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${theme.id}_theme.json`;
            link.click();
            URL.revokeObjectURL(url);
          }}
        >
          Download JSON
        </Button>
      </CardFooter>
    </Card>
  );
};

export { ThemePreview };