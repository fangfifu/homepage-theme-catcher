import React from 'react';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface HeroAction {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  href?: string;
  onClick?: () => void;
}

export interface HeroProps {
  className?: string;
  title: string;
  subtitle?: string;
  description?: string;
  actions?: HeroAction[];
  backgroundImage?: string;
  backgroundOverlay?: boolean;
  centered?: boolean;
  size?: 'default' | 'large' | 'compact';
}

const Hero = React.forwardRef<HTMLElement, HeroProps>(
  ({ 
    className,
    title,
    subtitle,
    description,
    actions = [],
    backgroundImage,
    backgroundOverlay = true,
    centered = true,
    size = 'default',
    ...props 
  }, ref) => {
    const sizeClasses = {
      compact: 'py-12 lg:py-16',
      default: 'py-16 lg:py-24',
      large: 'py-24 lg:py-32',
    };

    return (
      <section
        ref={ref}
        className={cn(
          'relative w-full flex items-center',
          sizeClasses[size],
          backgroundImage && 'bg-cover bg-center bg-no-repeat',
          className
        )}
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
        {...props}
      >
        {/* Background Overlay */}
        {backgroundImage && backgroundOverlay && (
          <div className="absolute inset-0 bg-surface-overlay" />
        )}

        <div className={cn(
          'relative max-w-6xl mx-auto px-6 w-full',
          centered && 'text-center'
        )}>
          <div className={cn(
            'max-w-4xl',
            centered && 'mx-auto'
          )}>
            {/* Subtitle */}
            {subtitle && (
              <Typography 
                variant="h4" 
                className="mb-4 text-primary-accent"
              >
                {subtitle}
              </Typography>
            )}

            {/* Title */}
            <Typography 
              variant={size === 'large' ? 'h1' : 'h2'} 
              as={size === 'large' ? 'h1' : 'h2'}
              className="mb-6"
            >
              {title}
            </Typography>

            {/* Description */}
            {description && (
              <Typography 
                variant="body" 
                className="text-text-secondary mb-8 text-lg max-w-2xl"
              >
                {description}
              </Typography>
            )}

            {/* Actions */}
            {actions.length > 0 && (
              <div className={cn(
                'flex flex-wrap gap-4',
                centered ? 'justify-center' : 'justify-start'
              )}>
                {actions.map((action, index) => (
                  <Button
                    key={index}
                    variant={action.variant || 'primary'}
                    size="lg"
                    onClick={action.onClick}
                    {...(action.href && { as: 'a', href: action.href })}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
);
Hero.displayName = 'Hero';

export { Hero };