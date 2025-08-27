import React from 'react';

interface AppleCardProps {
  variant?: 'default' | 'elevated' | 'outline';
  children: React.ReactNode;
  className?: string;
}

export const AppleCard: React.FC<AppleCardProps> = ({
  variant = 'default',
  children,
  className = '',
}) => {
  return (
    <div className={`apple-card${variant !== 'default' ? `-${variant}` : ''} ${className}`}>
      {children}
    </div>
  );
};

interface AppleCardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const AppleCardHeader: React.FC<AppleCardHeaderProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`mb-4 ${className}`}>
      {children}
    </div>
  );
};

interface AppleCardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const AppleCardTitle: React.FC<AppleCardTitleProps> = ({
  children,
  className = '',
}) => {
  return (
    <h3 className={`apple-h4 mb-2 ${className}`}>
      {children}
    </h3>
  );
};

interface AppleCardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const AppleCardDescription: React.FC<AppleCardDescriptionProps> = ({
  children,
  className = '',
}) => {
  return (
    <p className={`apple-text-secondary ${className}`}>
      {children}
    </p>
  );
};

interface AppleCardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const AppleCardContent: React.FC<AppleCardContentProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

interface AppleCardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const AppleCardFooter: React.FC<AppleCardFooterProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`mt-4 ${className}`}>
      {children}
    </div>
  );
};