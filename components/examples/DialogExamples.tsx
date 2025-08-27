'use client';

import React from 'react';
import { AlertDialog, ConfirmDialog, Button, Typography, Card, CardContent, Badge } from '@/components';

export const DialogExamples = () => {
  const [alertOpen, setAlertOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [modelessOpen, setModelessOpen] = React.useState(false);
  const [successAlert, setSuccessAlert] = React.useState(false);
  const [warningConfirm, setWarningConfirm] = React.useState(false);
  const [actionResult, setActionResult] = React.useState<string>('');

  const handleConfirm = () => {
    setActionResult('Action confirmed!');
    setConfirmOpen(false);
  };

  const handleCancel = () => {
    setActionResult('Action cancelled.');
    setConfirmOpen(false);
  };

  const handleWarningConfirm = () => {
    setActionResult('Destructive action performed!');
    setWarningConfirm(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <Typography variant="h3" className="mb-4 text-primary-accent">
          Dialog Components Examples
        </Typography>
        <Typography variant="body" className="mb-6 text-text-secondary">
          Various dialog patterns including alerts, confirmations, and modeless dialogs.
        </Typography>
      </div>

      {/* Action Result Display */}
      {actionResult && (
        <Card variant="elevated" padding="lg">
          <CardContent>
            <div className="flex items-center gap-3">
              <Badge variant="success">Result</Badge>
              <Typography variant="body">{actionResult}</Typography>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setActionResult('')}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Basic Examples */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card variant="elevated" padding="lg">
          <CardContent>
            <Typography variant="h4" className="mb-3 text-primary-accent">
              Simple Alert Dialog
            </Typography>
            <Typography variant="body" className="mb-4 text-text-secondary">
              Basic alert with single action button.
            </Typography>
            <Button onClick={() => setAlertOpen(true)}>
              Show Alert
            </Button>
          </CardContent>
        </Card>

        <Card variant="elevated" padding="lg">
          <CardContent>
            <Typography variant="h4" className="mb-3 text-primary-accent">
              Confirmation Dialog
            </Typography>
            <Typography variant="body" className="mb-4 text-text-secondary">
              Dialog with confirm and cancel actions.
            </Typography>
            <Button variant="outline" onClick={() => setConfirmOpen(true)}>
              Show Confirm
            </Button>
          </CardContent>
        </Card>

        <Card variant="elevated" padding="lg">
          <CardContent>
            <Typography variant="h4" className="mb-3 text-primary-accent">
              Success Alert
            </Typography>
            <Typography variant="body" className="mb-4 text-text-secondary">
              Success message with custom styling.
            </Typography>
            <Button variant="secondary" onClick={() => setSuccessAlert(true)}>
              Show Success
            </Button>
          </CardContent>
        </Card>

        <Card variant="elevated" padding="lg">
          <CardContent>
            <Typography variant="h4" className="mb-3 text-primary-accent">
              Modeless Dialog
            </Typography>
            <Typography variant="body" className="mb-4 text-text-secondary">
              Non-blocking dialog that allows interaction.
            </Typography>
            <Button variant="ghost" onClick={() => setModelessOpen(true)}>
              Show Modeless
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Advanced Examples */}
      <section>
        <Typography variant="h4" className="mb-4 text-primary-accent">
          Advanced Dialog Patterns
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="outline" padding="lg">
            <CardContent>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="warning">Warning</Badge>
                <Typography variant="h4" className="text-primary-accent">
                  Destructive Action
                </Typography>
              </div>
              <Typography variant="body" className="mb-4 text-text-secondary">
                Confirmation for potentially harmful actions.
              </Typography>
              <Button 
                variant="outline" 
                onClick={() => setWarningConfirm(true)}
                className="border-semantic-warning text-semantic-warning hover:bg-semantic-warning hover:text-surface-default"
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>

          <Card variant="outline" padding="lg">
            <CardContent>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="info">Info</Badge>
                <Typography variant="h4" className="text-primary-accent">
                  Multiple Actions
                </Typography>
              </div>
              <Typography variant="body" className="mb-4 text-text-secondary">
                Dialog with multiple action buttons.
              </Typography>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => setAlertOpen(true)}>
                  Info
                </Button>
                <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
                  Confirm
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Dialog Components */}
      <AlertDialog
        isOpen={alertOpen}
        onClose={() => setAlertOpen(false)}
        title="Information"
        description="This is a simple alert dialog example. It provides information to the user with a single action."
        actionLabel="Got it"
      />

      <AlertDialog
        isOpen={successAlert}
        onClose={() => setSuccessAlert(false)}
        title="✅ Success!"
        description="Your action was completed successfully. Everything worked as expected."
        actionLabel="Continue"
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        title="Confirm Action"
        description="Are you sure you want to proceed with this action? This will make changes to your settings."
        confirmLabel="Yes, proceed"
        cancelLabel="Cancel"
      />

      <ConfirmDialog
        isOpen={warningConfirm}
        onConfirm={handleWarningConfirm}
        onCancel={() => setWarningConfirm(false)}
        title="⚠️ Delete Account"
        description="This action cannot be undone. All your data will be permanently deleted."
        confirmLabel="Delete Forever"
        cancelLabel="Keep Account"
      />

      <ConfirmDialog
        isOpen={modelessOpen}
        onConfirm={() => {
          setActionResult('Modeless action confirmed!');
          setModelessOpen(false);
        }}
        onCancel={() => setModelessOpen(false)}
        title="Modeless Dialog"
        description="This dialog is modeless - you can interact with the page behind it. Click outside to close."
        confirmLabel="Confirm"
        cancelLabel="Close"
        modeless={true}
      />
    </div>
  );
};

export default DialogExamples;