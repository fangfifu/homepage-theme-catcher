'use client';

import React from 'react';
import '../../styles/github-theme.css';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Typography,
  Input,
  Textarea,
  Select,
  Header,
  Footer,
  Hero,
  Container,
  Navigation,
  Breadcrumb,
  Sidebar,
  Badge,
  Avatar,
  AvatarImage,
  AvatarFallback,
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  Alert,
  AlertTitle,
  AlertDescription,
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalContent,
  ModalFooter,
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Carousel,
  CardWithImage,
  AlertDialog,
  ConfirmDialog
} from '@/components';

const GitHubComponentsDemo = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false);
  const [isModelessConfirmOpen, setIsModelessConfirmOpen] = React.useState(false);
  
  React.useEffect(() => {
    document.body.classList.add('github-theme-body');
    return () => {
      document.body.classList.remove('github-theme-body');
    };
  }, []);

  return (
    <div className="github-theme-root min-h-screen bg-primary-background">
      {/* Demo Header */}
      <Header
        logo={
          <Typography variant="h3" className="text-primary-accent">
            GitHub Design System
          </Typography>
        }
        navigation={[
          { label: 'Repositories', href: '#repos', active: true },
          { label: 'Issues', href: '#issues' },
          { label: 'Pull Requests', href: '#pulls' },
          { label: 'Actions', href: '#actions' },
        ]}
      />

      <Container className="py-12 space-y-24">
        {/* Breadcrumb Demo */}
        <section className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Breadcrumb Navigation</Typography>
          </div>
          <Card variant="outline" padding="lg">
            <Breadcrumb
              items={[
                { label: 'GitHub', href: '/github' },
                { label: 'Components Demo', current: true },
              ]}
            />
          </Card>
        </section>

        {/* Typography Section */}
        <section id="typography" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Typography System</Typography>
          </div>
          
          <div className="grid gap-8">
            {/* Headings */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Headings</Typography>
              <div className="space-y-4">
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h1">Heading 1 - GitHub Design System</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h2">Heading 2 - Developer First</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h3">Heading 3 - System Fonts</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h4">Heading 4 - Clean & Readable</Typography>
                </div>
              </div>
            </Card>

            {/* Body Text */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Body Text</Typography>
              <div className="space-y-4">
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="body">
                    This is body text using system fonts for optimal readability 
                    across all operating systems and devices.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="secondary">
                    Secondary text for less prominent information and metadata.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="tertiary">
                    Tertiary text for subtle details and auxiliary information.
                  </Typography>
                </div>
              </div>
            </Card>

            {/* Links */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Links</Typography>
              <div className="p-4 bg-surface-card rounded space-y-3">
                <div><Typography variant="link" as="a" href="#">Primary Link</Typography></div>
                <div><Typography variant="link-secondary" as="a" href="#">Secondary Link</Typography></div>
                <div><Typography variant="link-nav" as="a" href="#">Navigation Link</Typography></div>
              </div>
            </Card>
          </div>
        </section>

        {/* Button Section */}
        <section id="buttons" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Button Components</Typography>
          </div>
          
          <div className="grid gap-8">
            {/* Button Variants */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Button Variants</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="card">Card Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="ghost">Danger Button</Button>
                </div>
              </div>
            </Card>

            {/* Button Sizes */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Button Sizes</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="default">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button size="xl">Extra Large</Button>
                </div>
              </div>
            </Card>

            {/* Button Radius */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Button Border Radius</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-4">
                  <Button radius="none">Sharp</Button>
                  <Button radius="default">Standard (6px)</Button>
                  <Button radius="primary">Rounded</Button>
                  <Button radius="full">Pill</Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Card Section */}
        <section id="cards" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Card Components</Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>GitHub Card</CardTitle>
                <CardDescription>
                  This is a GitHub-style card with clean borders and subtle shadows.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Card content with GitHub's signature clean design aesthetic.
                </Typography>
              </CardContent>
              <CardFooter>
                <Button size="sm">Star</Button>
              </CardFooter>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Repository Card</CardTitle>
                <CardDescription>
                  An elevated card mimicking GitHub repository listings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Perfect for displaying repository information and metadata.
                </Typography>
              </CardContent>
            </Card>

            <Card variant="outline">
              <CardHeader>
                <CardTitle>Issue Card</CardTitle>
                <CardDescription>
                  Outlined card variant for secondary content like issues.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Clean outline design for organizing different content types.
                </Typography>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Media Components */}
        <section id="media" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Media Components</Typography>
          </div>

          <div className="grid gap-8">
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Carousel</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Carousel
                  autoPlay
                  autoPlayIntervalMs={4000}
                  showIndicators
                  showArrows
                  slides={[
                    <CardWithImage
                      key="slide-1"
                      imageSrc="https://picsum.photos/id/1018/1200/800"
                      imageAlt="GitHub Sample 1"
                      imageAspectRatio="16:9"
                      heading="GitHub Actions"
                      subheading="Automate your workflow"
                      body={<Typography variant="body">Build, test, and deploy with GitHub Actions</Typography>}
                    />,
                    <CardWithImage
                      key="slide-2"
                      imageSrc="https://picsum.photos/id/1025/1200/800"
                      imageAlt="GitHub Sample 2"
                      imageAspectRatio="16:9"
                      heading="Codespaces"
                      subheading="Your instant dev environment"
                      body={<Typography variant="body">Code anywhere with cloud-powered development</Typography>}
                    />,
                    <CardWithImage
                      key="slide-3"
                      imageSrc="https://picsum.photos/id/1035/1200/800"
                      imageAlt="GitHub Sample 3"
                      imageAspectRatio="16:9"
                      heading="Copilot"
                      subheading="Your AI pair programmer"
                      body={<Typography variant="body">Write better code faster with AI assistance</Typography>}
                    />,
                  ]}
                />
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Card With Image</Typography>
              <div className="p-6 bg-surface-card rounded grid grid-cols-1 md:grid-cols-2 gap-6">
                <CardWithImage
                  imageSrc="https://picsum.photos/id/1018/1200/800"
                  imageAlt="Repository preview"
                  imageAspectRatio="16:9"
                  heading="Repository Card"
                  subheading="with image preview"
                  body={<Typography variant="body">A clean card design for showcasing repositories and projects.</Typography>}
                  footerContent={<Button size="sm">View Repo</Button>}
                />
                <CardWithImage
                  imageSrc="https://picsum.photos/id/1025/1200/800"
                  imageAlt="Project showcase"
                  imageAspectRatio="4:3"
                  heading="Project Showcase"
                  subheading="featured repositories"
                  body={<Typography variant="body">Highlight your best work with image-enhanced cards.</Typography>}
                  footerContent={<Button variant="outline" size="sm">Fork</Button>}
                />
              </div>
            </Card>
          </div>
        </section>

        {/* Form Section */}
        <section id="forms" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Form Elements</Typography>
          </div>
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>GitHub Issue Form</CardTitle>
              <CardDescription>
                GitHub-style form components for creating issues and pull requests
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Typography variant="h4" className="mb-2">Repository Owner</Typography>
                  <Input placeholder="Enter repository owner" />
                </div>
                <div>
                  <Typography variant="h4" className="mb-2">Repository Name</Typography>
                  <Input placeholder="Enter repository name" />
                </div>
              </div>
              
              <div>
                <Typography variant="h4" className="mb-2">Issue Title</Typography>
                <Input type="text" placeholder="Brief description of the issue" />
              </div>

              <div>
                <Typography variant="h4" className="mb-2">Issue Type</Typography>
                <Select>
                  <option value="">Select issue type</option>
                  <option value="bug">Bug Report</option>
                  <option value="feature">Feature Request</option>
                  <option value="enhancement">Enhancement</option>
                  <option value="documentation">Documentation</option>
                </Select>
              </div>

              <div>
                <Typography variant="h4" className="mb-2">Description</Typography>
                <Textarea 
                  placeholder="Describe the issue in detail..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input variant="outline" placeholder="Assignee" />
                <Input variant="ghost" placeholder="Labels" />
              </div>
            </CardContent>
            <CardFooter className="space-x-4">
              <Button variant="primary">Create Issue</Button>
              <Button variant="ghost">Cancel</Button>
            </CardFooter>
          </Card>
        </section>

        {/* Navigation Section */}
        <section id="navigation" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Navigation Components</Typography>
          </div>
          
          <div className="grid gap-8">
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Horizontal Navigation</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Navigation
                  items={[
                    { label: 'Code', href: '/', active: true },
                    { label: 'Issues', href: '/issues' },
                    { label: 'Pull requests', href: '/pulls' },
                    { label: 'Actions', href: '/actions' },
                  ]}
                />
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Vertical Navigation</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Navigation
                  variant="vertical"
                  items={[
                    { label: 'Overview', href: '/overview', active: true },
                    { label: 'Repositories', href: '/repositories' },
                    { label: 'Projects', href: '/projects' },
                    { label: 'Packages', href: '/packages' },
                  ]}
                />
              </div>
            </Card>
          </div>
        </section>

        {/* Hero Section Demo */}
        <section id="hero" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Hero Component</Typography>
          </div>
          <Hero
            subtitle="Developer Platform"
            title="Let's build from here"
            description="The world's leading AI-powered developer platform for building, scaling, and delivering secure software."
            actions={[
              { label: 'Start free trial', variant: 'primary' },
              { label: 'Contact Sales', variant: 'outline' },
            ]}
            size="compact"
          />
        </section>

        {/* Sidebar Demo */}
        <section id="sidebar">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Sidebar Component</Typography>
          </div>
          <div className="flex bg-surface-card rounded-lg overflow-hidden" style={{ height: '400px' }}>
            <Sidebar
              header={
                <Typography variant="h4" className="text-primary-accent">
                  Repository Navigation
                </Typography>
              }
              items={[
                {
                  label: 'Code',
                  href: '/code',
                  active: true,
                  icon: <div className="w-4 h-4 bg-primary-accent rounded" />,
                },
                {
                  label: 'Issues',
                  href: '/issues',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                  children: [
                    { label: 'Open Issues', href: '/issues/open' },
                    { label: 'Closed Issues', href: '/issues/closed' },
                  ],
                },
                {
                  label: 'Pull Requests',
                  href: '/pulls',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                },
                {
                  label: 'Settings',
                  href: '/settings',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                },
              ]}
              footer={
                <Typography variant="tertiary" className="text-center">
                  GitHub v2.0
                </Typography>
              }
            />
            <div className="flex-1 p-8">
              <Typography variant="h3" className="mb-4">Repository Content</Typography>
              <Typography variant="body">
                This is the main repository view with clean, developer-focused navigation. 
                GitHub's design emphasizes functionality and clarity.
              </Typography>
            </div>
          </div>
        </section>

        {/* Data Display Components */}
        <section id="data-display" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Data Display</Typography>
          </div>
          
          <div className="grid gap-8">
            {/* Badges */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Labels</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-4">
                  <Badge>open</Badge>
                  <Badge variant="secondary">draft</Badge>
                  <Badge variant="success">merged</Badge>
                  <Badge variant="destructive">closed</Badge>
                  <Badge variant="warning">review required</Badge>
                  <Badge variant="info">good first issue</Badge>
                  <Badge variant="outline">help wanted</Badge>
                  <Badge variant="ghost">documentation</Badge>
                </div>
                <div className="flex flex-wrap gap-4 mt-4">
                  <Badge size="sm">Small</Badge>
                  <Badge size="default">Medium</Badge>
                  <Badge size="lg">Large</Badge>
                </div>
              </div>
            </Card>

            {/* Avatars */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Avatars</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar size="sm">
                    <AvatarFallback size="sm">GH</AvatarFallback>
                  </Avatar>
                  <Avatar size="default">
                    <AvatarFallback>DEV</AvatarFallback>
                  </Avatar>
                  <Avatar size="lg">
                    <AvatarFallback size="lg">HUB</AvatarFallback>
                  </Avatar>
                  <Avatar size="xl">
                    <AvatarFallback size="xl">ORG</AvatarFallback>
                  </Avatar>
                  <Avatar size="2xl">
                    <AvatarFallback size="2xl">CO</AvatarFallback>
                  </Avatar>
                </div>
                <Typography variant="tertiary">Developer profile avatars with multiple size options</Typography>
              </div>
            </Card>

            {/* Table */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Repository Table</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Repository</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Language</TableHead>
                      <TableHead className="text-right">Stars</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">awesome-project</TableCell>
                      <TableCell><Badge variant="success">active</Badge></TableCell>
                      <TableCell>TypeScript</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">⭐ 234</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">legacy-app</TableCell>
                      <TableCell><Badge variant="warning">archived</Badge></TableCell>
                      <TableCell>JavaScript</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">⭐ 45</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">new-experiment</TableCell>
                      <TableCell><Badge variant="destructive">private</Badge></TableCell>
                      <TableCell>Python</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">⭐ 0</Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </div>
        </section>

        {/* Form Controls */}
        <section id="form-controls" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Form Controls</Typography>
          </div>
          
          <div className="grid gap-8">
            {/* Checkboxes */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Checkboxes</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Checkbox label="Watch this repository" />
                <Checkbox label="Enable GitHub Actions" defaultChecked />
                <Checkbox label="Allow auto-merge" />
                <div className="flex items-center space-x-4">
                  <Checkbox size="sm" label="Small" />
                  <Checkbox size="default" label="Medium" />
                  <Checkbox size="lg" label="Large" />
                </div>
              </div>
            </Card>

            {/* Radio Buttons */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Visibility Settings</Typography>
              <div className="p-6 bg-surface-card rounded">
                <RadioGroup>
                  <Radio name="visibility" value="public" label="Public repository" />
                  <Radio name="visibility" value="private" label="Private repository" defaultChecked />
                  <Radio name="visibility" value="internal" label="Internal repository" />
                </RadioGroup>
              </div>
            </Card>

            {/* Switches */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Repository Settings</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Switch label="Issues" defaultChecked />
                <Switch label="Projects" />
                <Switch label="Wiki" />
                <div className="flex items-center space-x-4">
                  <Switch size="sm" label="Small" />
                  <Switch size="default" label="Medium" />
                  <Switch size="lg" label="Large" />
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Feedback Components */}
        <section id="feedback" className="border-b border-text-tertiary pb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Feedback</Typography>
          </div>
          
          <div className="grid gap-8">
            {/* Alerts */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Alerts</Typography>
              <div className="space-y-4">
                <Alert>
                  <AlertTitle>Repository Status</AlertTitle>
                  <AlertDescription>
                    This repository has been updated with the latest security patches.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="success">
                  <AlertTitle>Action completed!</AlertTitle>
                  <AlertDescription>
                    Your pull request has been successfully merged into main branch.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="warning">
                  <AlertTitle>Security Advisory</AlertTitle>
                  <AlertDescription>
                    A vulnerability has been detected in one of your dependencies.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="destructive">
                  <AlertTitle>Build Failed</AlertTitle>
                  <AlertDescription>
                    The GitHub Actions workflow failed. Check the logs for details.
                  </AlertDescription>
                </Alert>
              </div>
            </Card>

            {/* Modal / AlertDialog / ConfirmDialog */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Dialogs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                  <Button variant="secondary" onClick={() => setIsAlertOpen(true)}>Open Alert</Button>
                  <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>Open Confirm</Button>
                  <Button variant="ghost" onClick={() => setIsModelessConfirmOpen(true)}>Open Modeless</Button>
                </div>
                
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                  <ModalHeader>
                    <ModalTitle>Create Repository</ModalTitle>
                    <ModalDescription>
                      Set up a new repository with GitHub's clean, developer-focused interface.
                    </ModalDescription>
                  </ModalHeader>
                  <ModalContent>
                    <Typography variant="body">
                      GitHub modals provide clear actions and information with 
                      minimal visual clutter and maximum functionality.
                    </Typography>
                  </ModalContent>
                  <ModalFooter>
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                      Create Repository
                    </Button>
                  </ModalFooter>
                </Modal>

                <AlertDialog
                  isOpen={isAlertOpen}
                  onClose={() => setIsAlertOpen(false)}
                  title="GitHub Notification"
                  description="This is a GitHub-style alert dialog with clean typography and clear actions."
                  actionLabel="Acknowledge"
                />

                <ConfirmDialog
                  isOpen={isConfirmOpen}
                  onCancel={() => setIsConfirmOpen(false)}
                  onConfirm={() => setIsConfirmOpen(false)}
                  title="Delete Repository"
                  description="Are you sure you want to delete this repository? This action cannot be undone."
                  confirmLabel="Delete"
                  cancelLabel="Cancel"
                />

                <ConfirmDialog
                  isOpen={isModelessConfirmOpen}
                  onCancel={() => setIsModelessConfirmOpen(false)}
                  onConfirm={() => setIsModelessConfirmOpen(false)}
                  title="GitHub Modeless Dialog"
                  description="This dialog allows interaction with the background repository interface."
                  confirmLabel="Continue"
                  cancelLabel="Close"
                  modeless
                />
              </div>
            </Card>
          </div>
        </section>

        {/* Layout Components */}
        <section id="layout-components">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-8 bg-primary-accent rounded"></div>
            <Typography variant="h2">Layout Components</Typography>
          </div>
          
          <div className="grid gap-8">
            {/* Tabs */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">GitHub Tabs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Tabs defaultValue="tab1">
                  <TabsList>
                    <TabsTrigger value="tab1">Code</TabsTrigger>
                    <TabsTrigger value="tab2">Issues</TabsTrigger>
                    <TabsTrigger value="tab3">Pull Requests</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1">
                    <Typography variant="body" className="mt-4">
                      Browse the repository code with GitHub's clean file tree 
                      and syntax highlighting interface.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab2">
                    <Typography variant="body" className="mt-4">
                      Track bugs and feature requests with GitHub's 
                      comprehensive issue management system.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab3">
                    <Typography variant="body" className="mt-4">
                      Review code changes and collaborate with team members 
                      through GitHub's pull request workflow.
                    </Typography>
                  </TabsContent>
                </Tabs>
              </div>
            </Card>
          </div>
        </section>
      </Container>

      {/* Demo Footer */}
      <Footer />
    </div>
  );
};

export default GitHubComponentsDemo;