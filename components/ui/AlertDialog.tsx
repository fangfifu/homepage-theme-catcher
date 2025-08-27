'use client';

import React from 'react';
import { Modal, ModalHeader, ModalTitle, ModalDescription, ModalContent, ModalFooter } from './Modal';
import { Button } from './Button';

export interface AlertDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actionLabel?: string;
}

export const AlertDialog: React.FC<AlertDialogProps> = ({
  isOpen,
  onClose,
  title = 'Alert',
  description,
  actionLabel = 'OK',
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" mode="modal">
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
        {description && <ModalDescription>{description}</ModalDescription>}
      </ModalHeader>
      <ModalContent />
      <ModalFooter>
        <Button variant="primary" onClick={onClose}>{actionLabel}</Button>
      </ModalFooter>
    </Modal>
  );
};

AlertDialog.displayName = 'AlertDialog';

export default AlertDialog;


