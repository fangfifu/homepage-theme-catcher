'use client';

import React from 'react';
import '../../styles/notion-theme.css';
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

const NotionComponentsDemo = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false);
  const [isModelessConfirmOpen, setIsModelessConfirmOpen] = React.useState(false);
  
  React.useEffect(() => {
    document.body.classList.add('notion-theme-body');
    return () => {
      document.body.classList.remove('notion-theme-body');
    };
  }, []);

  return (
    <div className="notion-theme-root min-h-screen bg-primary-background">
      {/* Demo Header */}
      <Header
        logo={
          <Typography variant="h3" className="text-primary-accent">
            Notion Design System
          </Typography>
        }
        navigation={[
          { label: 'Templates', href: '#templates', active: true },
          { label: 'Database', href: '#database' },
          { label: 'AI', href: '#ai' },
          { label: 'Calendar', href: '#calendar' },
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
                { label: 'Workspace', href: '/workspace' },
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
                  <Typography variant="h1">Heading 1 - Notion Design System</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h2">Heading 2 - Productivity First</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h3">Heading 3 - Focus & Clarity</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h4">Heading 4 - Inter Font System</Typography>
                </div>
              </div>
            </Card>

            {/* Body Text */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Body Text</Typography>
              <div className="space-y-4">
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="body">
                    This is body text using Inter font for optimal readability and focus. 
                    Notion's design emphasizes clarity and distraction-free content consumption.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="secondary">
                    Secondary text for metadata and less prominent information.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="tertiary">
                    Tertiary text for subtle details and auxiliary content.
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
                  <Button variant="ghost">Text Button</Button>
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
                  <Button radius="default">Standard (3px)</Button>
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
                <CardTitle>Notion Card</CardTitle>
                <CardDescription>
                  This is a Notion-style card with minimal design and subtle shadows.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Card content designed for productivity and focus with clean typography.
                </Typography>
              </CardContent>
              <CardFooter>
                <Button size="sm">Add to Workspace</Button>
              </CardFooter>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Page Card</CardTitle>
                <CardDescription>
                  An elevated card representing a Notion page or database.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Perfect for organizing information in a hierarchical structure.
                </Typography>
              </CardContent>
            </Card>

            <Card variant="outline">
              <CardHeader>
                <CardTitle>Template Card</CardTitle>
                <CardDescription>
                  Outlined card variant for templates and secondary content.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Clean outline design maintaining focus on content readability.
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Carousel</Typography>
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
                      imageAlt="Notion Sample 1"
                      imageAspectRatio="16:9"
                      heading="AI Writing"
                      subheading="Write with AI assistance"
                      body={<Typography variant="body">Generate, edit, and improve your content with AI</Typography>}
                    />,
                    <CardWithImage
                      key="slide-2"
                      imageSrc="https://picsum.photos/id/1025/1200/800"
                      imageAlt="Notion Sample 2"
                      imageAspectRatio="16:9"
                      heading="Databases"
                      subheading="Organize everything"
                      body={<Typography variant="body">Create powerful databases to organize any type of content</Typography>}
                    />,
                    <CardWithImage
                      key="slide-3"
                      imageSrc="https://picsum.photos/id/1035/1200/800"
                      imageAlt="Notion Sample 3"
                      imageAspectRatio="16:9"
                      heading="Collaboration"
                      subheading="Work together seamlessly"
                      body={<Typography variant="body">Real-time collaboration with comments and mentions</Typography>}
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
                  imageAlt="Page preview"
                  imageAspectRatio="16:9"
                  heading="Page Card"
                  subheading="with cover image"
                  body={<Typography variant="body">A clean card design for showcasing pages with visual previews.</Typography>}
                  footerContent={<Button size="sm">Open Page</Button>}
                />
                <CardWithImage
                  imageSrc="https://picsum.photos/id/1025/1200/800"
                  imageAlt="Template showcase"
                  imageAspectRatio="4:3"
                  heading="Template Gallery"
                  subheading="productivity templates"
                  body={<Typography variant="body">Discover templates designed to boost your productivity.</Typography>}
                  footerContent={<Button variant="outline" size="sm">Use Template</Button>}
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
              <CardTitle>Create New Page</CardTitle>
              <CardDescription>
                Notion-style form components for creating pages and content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Typography variant="h4" className="mb-2">Page Title</Typography>
                  <Input placeholder="Enter page title" />
                </div>
                <div>
                  <Typography variant="h4" className="mb-2">Icon</Typography>
                  <Input placeholder="📄 Choose an emoji" />
                </div>
              </div>
              
              <div>
                <Typography variant="h4" className="mb-2">Template</Typography>
                <Select>
                  <option value="">Select a template</option>
                  <option value="blank">Blank Page</option>
                  <option value="meeting">Meeting Notes</option>
                  <option value="project">Project Plan</option>
                  <option value="database">Database</option>
                </Select>
              </div>

              <div>
                <Typography variant="h4" className="mb-2">Page Type</Typography>
                <Select>
                  <option value="">Select page type</option>
                  <option value="page">Page</option>
                  <option value="database">Database</option>
                  <option value="wiki">Wiki</option>
                  <option value="doc">Document</option>
                </Select>
              </div>

              <div>
                <Typography variant="h4" className="mb-2">Description</Typography>
                <Textarea 
                  placeholder="Add a description for this page..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input variant="outline" placeholder="Tags" />
                <Input variant="ghost" placeholder="Location" />
              </div>
            </CardContent>
            <CardFooter className="space-x-4">
              <Button variant="primary">Create Page</Button>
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
                    { label: 'All', href: '/', active: true },
                    { label: 'Pages', href: '/pages' },
                    { label: 'Databases', href: '/databases' },
                    { label: 'Templates', href: '/templates' },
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
                    { label: 'Workspace', href: '/workspace', active: true },
                    { label: 'Getting Started', href: '/getting-started' },
                    { label: 'Team Space', href: '/team-space' },
                    { label: 'Private Pages', href: '/private' },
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
            subtitle="All-in-one workspace"
            title="Write, plan, organize"
            description="Notion is the connected workspace where better, faster work happens. Write, plan, and get organized in one place."
            actions={[
              { label: 'Get Notion free', variant: 'primary' },
              { label: 'See how it works', variant: 'outline' },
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
                  Workspace Navigation
                </Typography>
              }
              items={[
                {
                  label: 'Getting Started',
                  href: '/getting-started',
                  active: true,
                  icon: <div className="w-4 h-4 bg-primary-accent rounded" />,
                },
                {
                  label: 'Team Space',
                  href: '/team-space',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                  children: [
                    { label: 'Projects', href: '/team-space/projects' },
                    { label: 'Meeting Notes', href: '/team-space/meetings' },
                  ],
                },
                {
                  label: 'Templates',
                  href: '/templates',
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
                  Notion v2.0
                </Typography>
              }
            />
            <div className="flex-1 p-8">
              <Typography variant="h3" className="mb-4">Page Content</Typography>
              <Typography variant="body">
                This is the main content area with Notion's clean, distraction-free design. 
                The sidebar provides organized access to all workspace content.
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Tags</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-4">
                  <Badge>draft</Badge>
                  <Badge variant="secondary">in review</Badge>
                  <Badge variant="success">published</Badge>
                  <Badge variant="destructive">archived</Badge>
                  <Badge variant="warning">needs update</Badge>
                  <Badge variant="info">important</Badge>
                  <Badge variant="outline">template</Badge>
                  <Badge variant="ghost">personal</Badge>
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Avatars</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar size="sm">
                    <AvatarFallback size="sm">NT</AvatarFallback>
                  </Avatar>
                  <Avatar size="default">
                    <AvatarFallback>ION</AvatarFallback>
                  </Avatar>
                  <Avatar size="lg">
                    <AvatarFallback size="lg">WS</AvatarFallback>
                  </Avatar>
                  <Avatar size="xl">
                    <AvatarFallback size="xl">TM</AvatarFallback>
                  </Avatar>
                  <Avatar size="2xl">
                    <AvatarFallback size="2xl">AI</AvatarFallback>
                  </Avatar>
                </div>
                <Typography variant="tertiary">User profile avatars for workspace collaboration</Typography>
              </div>
            </Card>

            {/* Table */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Database View</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Page</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead className="text-right">Last Edited</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">📋 Project Plan</TableCell>
                      <TableCell><Badge variant="success">published</Badge></TableCell>
                      <TableCell>Sarah Kim</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">2 hours ago</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">📝 Meeting Notes</TableCell>
                      <TableCell><Badge variant="warning">draft</Badge></TableCell>
                      <TableCell>Alex Chen</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">1 day ago</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">📊 Q1 Analytics</TableCell>
                      <TableCell><Badge variant="destructive">archived</Badge></TableCell>
                      <TableCell>Jordan Smith</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">1 week ago</Button>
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Checkboxes</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Checkbox label="Enable AI writing assistant" />
                <Checkbox label="Show page analytics" defaultChecked />
                <Checkbox label="Allow public sharing" />
                <div className="flex items-center space-x-4">
                  <Checkbox size="sm" label="Small" />
                  <Checkbox size="default" label="Medium" />
                  <Checkbox size="lg" label="Large" />
                </div>
              </div>
            </Card>

            {/* Radio Buttons */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Page Permissions</Typography>
              <div className="p-6 bg-surface-card rounded">
                <RadioGroup>
                  <Radio name="permissions" value="private" label="Private to you" />
                  <Radio name="permissions" value="workspace" label="Shared with workspace" defaultChecked />
                  <Radio name="permissions" value="public" label="Public on the web" />
                </RadioGroup>
              </div>
            </Card>

            {/* Switches */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Workspace Settings</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Switch label="AI Features" defaultChecked />
                <Switch label="Page Analytics" />
                <Switch label="Email Notifications" />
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Alerts</Typography>
              <div className="space-y-4">
                <Alert>
                  <AlertTitle>Page Status</AlertTitle>
                  <AlertDescription>
                    This page has been successfully synced across all devices.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="success">
                  <AlertTitle>Template Created!</AlertTitle>
                  <AlertDescription>
                    Your custom template has been saved and is now available to the team.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="warning">
                  <AlertTitle>Storage Limit</AlertTitle>
                  <AlertDescription>
                    You're approaching your workspace storage limit. Consider upgrading.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="destructive">
                  <AlertTitle>Sync Failed</AlertTitle>
                  <AlertDescription>
                    Unable to sync your changes. Please check your internet connection.
                  </AlertDescription>
                </Alert>
              </div>
            </Card>

            {/* Modal / AlertDialog / ConfirmDialog */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Dialogs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                  <Button variant="secondary" onClick={() => setIsAlertOpen(true)}>Open Alert</Button>
                  <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>Open Confirm</Button>
                  <Button variant="ghost" onClick={() => setIsModelessConfirmOpen(true)}>Open Modeless</Button>
                </div>
                
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                  <ModalHeader>
                    <ModalTitle>Create New Workspace</ModalTitle>
                    <ModalDescription>
                      Set up a new workspace with Notion's clean, productivity-focused interface.
                    </ModalDescription>
                  </ModalHeader>
                  <ModalContent>
                    <Typography variant="body">
                      Notion modals provide focused interactions with minimal design 
                      that keeps you concentrated on the task at hand.
                    </Typography>
                  </ModalContent>
                  <ModalFooter>
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                      Create Workspace
                    </Button>
                  </ModalFooter>
                </Modal>

                <AlertDialog
                  isOpen={isAlertOpen}
                  onClose={() => setIsAlertOpen(false)}
                  title="Notion Notification"
                  description="This is a Notion-style alert dialog with clean typography and subtle design."
                  actionLabel="Got it"
                />

                <ConfirmDialog
                  isOpen={isConfirmOpen}
                  onCancel={() => setIsConfirmOpen(false)}
                  onConfirm={() => setIsConfirmOpen(false)}
                  title="Delete Page"
                  description="Are you sure you want to delete this page? It will be moved to trash."
                  confirmLabel="Delete"
                  cancelLabel="Cancel"
                />

                <ConfirmDialog
                  isOpen={isModelessConfirmOpen}
                  onCancel={() => setIsModelessConfirmOpen(false)}
                  onConfirm={() => setIsModelessConfirmOpen(false)}
                  title="Notion Modeless Dialog"
                  description="This dialog allows you to continue working with other content in the background."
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Notion Tabs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Tabs defaultValue="tab1">
                  <TabsList>
                    <TabsTrigger value="tab1">All</TabsTrigger>
                    <TabsTrigger value="tab2">Pages</TabsTrigger>
                    <TabsTrigger value="tab3">Databases</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1">
                    <Typography variant="body" className="mt-4">
                      View all your content in one organized place with 
                      Notion's clean and distraction-free interface.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab2">
                    <Typography variant="body" className="mt-4">
                      Browse all your pages with rich content, organized 
                      hierarchically for easy navigation and access.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab3">
                    <Typography variant="body" className="mt-4">
                      Manage your databases with powerful filtering, sorting, 
                      and view options for maximum productivity.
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

export default NotionComponentsDemo;