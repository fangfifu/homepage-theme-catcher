import React from 'react';

interface AppleTypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'secondary' | 'accent';
  children: React.ReactNode;
  className?: string;
}

export const AppleTypography: React.FC<AppleTypographyProps> = ({
  variant = 'body',
  children,
  className = '',
}) => {
  const variantClasses = {
    h1: 'apple-h1',
    h2: 'apple-h2',
    h3: 'apple-h3',
    h4: 'apple-h4',
    body: 'apple-body',
    secondary: 'apple-body apple-text-secondary',
    accent: 'apple-body apple-text-accent',
  };

  const Component = variant.startsWith('h') ? (variant as keyof React.JSX.IntrinsicElements) : 'p';

  return React.createElement(
    Component,
    { className: `${variantClasses[variant]} ${className}` },
    children
  );
};