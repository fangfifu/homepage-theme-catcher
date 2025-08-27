'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const modalVariants = cva(
  '',
  {
    variants: {
      mode: {
        modal: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-overlay backdrop-blur-linear',
        modeless: 'fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none',
      },
      size: {
        sm: 'max-w-sm',
        default: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-full',
      },
    },
    defaultVariants: {
      mode: 'modal',
      size: 'default',
    },
  }
);

const modalContentVariants = cva(
  'relative bg-surface-card rounded-lg shadow-lg border border-text-tertiary max-h-[90vh] overflow-hidden flex flex-col',
  {
    variants: {
      mode: {
        modal: '',
        modeless: 'pointer-events-auto',
      },
      size: {
        sm: 'w-full max-w-sm',
        default: 'w-full max-w-lg',
        lg: 'w-full max-w-2xl',
        xl: 'w-full max-w-4xl',
        full: 'w-full max-w-full m-4',
      },
    },
    defaultVariants: {
      mode: 'modal',
      size: 'default',
    },
  }
);

export interface ModalProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof modalVariants> {
  isOpen: boolean;
  onClose: () => void;
  mode?: 'modal' | 'modeless';
  closeOnBackdropClick?: boolean;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  ({ className, size, isOpen, onClose, children, mode = 'modal', closeOnBackdropClick = true, ...props }, ref) => {
    React.useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };

      if (isOpen && mode === 'modal') {
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
      }

      return () => {
        document.removeEventListener('keydown', handleEscape);
        if (mode === 'modal') {
          document.body.style.overflow = 'unset';
        }
      };
    }, [isOpen, onClose, mode]);

    if (!isOpen) return null;

    return (
      <div
        ref={ref}
        className={cn(modalVariants({ mode, className }))}
        onClick={(e) => {
          if (mode === 'modal' && closeOnBackdropClick && e.target === e.currentTarget) {
            onClose();
          }
        }}
        {...props}
      >
        <div className={cn(modalContentVariants({ mode, size }))}>
          {children}
        </div>
      </div>
    );
  }
);
Modal.displayName = 'Modal';

const ModalHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6 border-b border-text-tertiary', className)}
    {...props}
  />
));
ModalHeader.displayName = 'ModalHeader';

const ModalTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-lg font-semibold leading-none tracking-tight text-text-primary', className)}
    {...props}
  />
));
ModalTitle.displayName = 'ModalTitle';

const ModalDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-text-secondary', className)}
    {...props}
  />
));
ModalDescription.displayName = 'ModalDescription';

const ModalContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex-1 p-6 overflow-auto', className)}
    {...props}
  />
));
ModalContent.displayName = 'ModalContent';

const ModalFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center justify-end space-x-2 p-6 border-t border-text-tertiary', className)}
    {...props}
  />
));
ModalFooter.displayName = 'ModalFooter';

export { 
  Modal, 
  ModalHeader, 
  ModalTitle, 
  ModalDescription, 
  ModalContent, 
  ModalFooter 
};