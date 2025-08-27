'use client';

import React from 'react';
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

const ComponentsDemo = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false);
  const [isModelessConfirmOpen, setIsModelessConfirmOpen] = React.useState(false);
  
  return (
    <div className="min-h-screen bg-primary-background">
      {/* Demo Header */}
      <Header
        logo={
          <Typography variant="h3" className="text-primary-accent">
            Component Demo
          </Typography>
        }
        navigation={[
          { label: 'UI Components', href: '#ui', active: true },
          { label: 'Layout', href: '#layout' },
          { label: 'Forms', href: '#forms' },
          { label: 'Navigation', href: '#navigation' },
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
                { label: 'Components', href: '/components' },
                { label: 'Demo Page', current: true },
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
                  <Typography variant="h1">Heading 1 - Linear Design System</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h2">Heading 2 - Modern Typography</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h3">Heading 3 - Clean and Readable</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h4">Heading 4 - Accent Color</Typography>
                </div>
              </div>
            </Card>

            {/* Body Text */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Body Text</Typography>
              <div className="space-y-4">
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="body">
                    This is body text using the Inter Variable font family. It demonstrates 
                    excellent readability with proper line height and spacing.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="secondary">
                    Secondary text in muted color for less prominent information.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="tertiary">
                    Tertiary text for subtle details and metadata.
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
                  <Button variant="ghost">Ghost Button</Button>
                </div>
              </div>
            </Card>

            {/* Button Sizes */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Button Sizes</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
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
                  <Button radius="none">No Radius</Button>
                  <Button radius="default">Default</Button>
                  <Button radius="primary">Primary (30px)</Button>
                  <Button radius="full">Full Radius</Button>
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
                <CardTitle>Default Card</CardTitle>
                <CardDescription>
                  This is a default card with standard styling from the Linear theme.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Card content goes here. This demonstrates the proper spacing and typography.
                </Typography>
              </CardContent>
              <CardFooter>
                <Button size="sm">Action</Button>
              </CardFooter>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
                <CardDescription>
                  An elevated card with a different background color.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  This card uses the elevated surface color from the theme.
                </Typography>
              </CardContent>
            </Card>

            <Card variant="outline">
              <CardHeader>
                <CardTitle>Outline Card</CardTitle>
                <CardDescription>
                  A card with transparent background and border.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Perfect for subtle content separation.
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Carousel</Typography>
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
                      imageAlt="Sample 1"
                      imageAspectRatio="16:9"
                      heading="First Slide"
                      subheading="This is the first slide description"
                      body={<Typography variant="body">Slide 1 content</Typography>}
                    />,
                    <CardWithImage
                      key="slide-2"
                      imageSrc="https://picsum.photos/id/1025/1200/800"
                      imageAlt="Sample 2"
                      imageAspectRatio="16:9"
                      heading="Second Slide"
                      subheading="This is the second slide description"
                      body={<Typography variant="body">Slide 2 content</Typography>}
                    />,
                    <CardWithImage
                      key="slide-3"
                      imageSrc="https://picsum.photos/id/1035/1200/800"
                      imageAlt="Sample 3"
                      imageAspectRatio="16:9"
                      heading="Third Slide"
                      subheading="This is the third slide description"
                      body={<Typography variant="body">Slide 3 content</Typography>}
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
                  imageAlt="Product image"
                  imageAspectRatio="16:9"
                  heading="Modern UI Card"
                  subheading="with image header"
                  body={<Typography variant="body">A simple card composed with an image header and content.</Typography>}
                  footerContent={<Button size="sm">Learn More</Button>}
                />
                <CardWithImage
                  imageSrc="https://picsum.photos/id/1025/1200/800"
                  imageAlt="Landscape"
                  imageAspectRatio="4:3"
                  heading="Aspect 4:3"
                  subheading="different aspect ratio"
                  body={<Typography variant="body">You can switch aspect ratios based on your needs.</Typography>}
                  footerContent={<Button variant="outline" size="sm">Action</Button>}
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
              <CardTitle>Contact Form</CardTitle>
              <CardDescription>
                Demo form showcasing all input components
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Typography variant="h4" className="mb-2">First Name</Typography>
                  <Input placeholder="Enter your first name" />
                </div>
                <div>
                  <Typography variant="h4" className="mb-2">Last Name</Typography>
                  <Input placeholder="Enter your last name" />
                </div>
              </div>
              
              <div>
                <Typography variant="h4" className="mb-2">Email</Typography>
                <Input type="email" placeholder="your@email.com" />
              </div>

              <div>
                <Typography variant="h4" className="mb-2">Company</Typography>
                <Select>
                  <option value="">Select your company size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="200+">200+ employees</option>
                </Select>
              </div>

              <div>
                <Typography variant="h4" className="mb-2">Message</Typography>
                <Textarea 
                  placeholder="Tell us about your project requirements..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input variant="outline" placeholder="Outline input" />
                <Input variant="ghost" placeholder="Ghost input" />
              </div>
            </CardContent>
            <CardFooter className="space-x-4">
              <Button variant="primary">Send Message</Button>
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
                    { label: 'Home', href: '/', active: true },
                    { label: 'About', href: '/about' },
                    { label: 'Services', href: '/services' },
                    { label: 'Contact', href: '/contact' },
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
                    { label: 'Dashboard', href: '/dashboard', active: true },
                    { label: 'Projects', href: '/projects' },
                    { label: 'Team', href: '/team' },
                    { label: 'Settings', href: '/settings' },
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
            subtitle="Component Showcase"
            title="Beautiful UI Components"
            description="Experience the power of our Linear-inspired design system with these carefully crafted components."
            actions={[
              { label: 'Get Started', variant: 'primary' },
              { label: 'View Documentation', variant: 'outline' },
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
                  Navigation
                </Typography>
              }
              items={[
                {
                  label: 'Dashboard',
                  href: '/dashboard',
                  active: true,
                  icon: <div className="w-4 h-4 bg-primary-accent rounded" />,
                },
                {
                  label: 'Projects',
                  href: '/projects',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                  children: [
                    { label: 'Active Projects', href: '/projects/active' },
                    { label: 'Completed', href: '/projects/completed' },
                  ],
                },
                {
                  label: 'Team',
                  href: '/team',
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
                  v1.0.0
                </Typography>
              }
            />
            <div className="flex-1 p-8">
              <Typography variant="h3" className="mb-4">Main Content Area</Typography>
              <Typography variant="body">
                This is the main content area next to the sidebar. 
                The sidebar component is fully functional with collapsible sections.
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Badges</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-4">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="destructive">Error</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="ghost">Ghost</Badge>
                </div>
                <div className="flex flex-wrap gap-4 mt-4">
                  <Badge size="sm">Small</Badge>
                  <Badge size="default">Default</Badge>
                  <Badge size="lg">Large</Badge>
                </div>
              </div>
            </Card>

            {/* Avatars */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Avatars</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar size="sm">
                    <AvatarFallback size="sm">SM</AvatarFallback>
                  </Avatar>
                  <Avatar size="default">
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Avatar size="lg">
                    <AvatarFallback size="lg">LG</AvatarFallback>
                  </Avatar>
                  <Avatar size="xl">
                    <AvatarFallback size="xl">XL</AvatarFallback>
                  </Avatar>
                  <Avatar size="2xl">
                    <AvatarFallback size="2xl">2X</AvatarFallback>
                  </Avatar>
                </div>
                <Typography variant="tertiary">Fallback avatars with different sizes</Typography>
              </div>
            </Card>

            {/* Table */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Tables</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">John Doe</TableCell>
                      <TableCell><Badge variant="success">Active</Badge></TableCell>
                      <TableCell>Developer</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Jane Smith</TableCell>
                      <TableCell><Badge variant="warning">Pending</Badge></TableCell>
                      <TableCell>Designer</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Mike Johnson</TableCell>
                      <TableCell><Badge variant="destructive">Inactive</Badge></TableCell>
                      <TableCell>Manager</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Checkboxes</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Checkbox label="Accept terms and conditions" />
                <Checkbox label="Subscribe to newsletter" defaultChecked />
                <Checkbox label="Enable notifications" />
                <div className="flex items-center space-x-4">
                  <Checkbox size="sm" label="Small" />
                  <Checkbox size="default" label="Default" />
                  <Checkbox size="lg" label="Large" />
                </div>
              </div>
            </Card>

            {/* Radio Buttons */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Radio Buttons</Typography>
              <div className="p-6 bg-surface-card rounded">
                <RadioGroup>
                  <Radio name="plan" value="free" label="Free Plan" />
                  <Radio name="plan" value="pro" label="Pro Plan" defaultChecked />
                  <Radio name="plan" value="enterprise" label="Enterprise Plan" />
                </RadioGroup>
              </div>
            </Card>

            {/* Switches */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Switches</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Switch label="Dark Mode" />
                <Switch label="Email Notifications" defaultChecked />
                <Switch label="Push Notifications" />
                <div className="flex items-center space-x-4">
                  <Switch size="sm" label="Small" />
                  <Switch size="default" label="Default" />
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Alerts</Typography>
              <div className="space-y-4">
                <Alert>
                  <AlertTitle>Default Alert</AlertTitle>
                  <AlertDescription>
                    This is a default alert with normal styling.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="success">
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Your changes have been saved successfully.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="warning">
                  <AlertTitle>Warning</AlertTitle>
                  <AlertDescription>
                    Please review your settings before continuing.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    Something went wrong. Please try again.
                  </AlertDescription>
                </Alert>
              </div>
            </Card>

            {/* Modal / AlertDialog / ConfirmDialog */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Dialogs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                  <Button variant="secondary" onClick={() => setIsAlertOpen(true)}>Open Alert</Button>
                  <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>Open Confirm</Button>
                  <Button variant="ghost" onClick={() => setIsModelessConfirmOpen(true)}>Open Modeless Confirm</Button>
                </div>
                
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                  <ModalHeader>
                    <ModalTitle>Confirm Action</ModalTitle>
                    <ModalDescription>
                      Are you sure you want to continue? This action cannot be undone.
                    </ModalDescription>
                  </ModalHeader>
                  <ModalContent>
                    <Typography variant="body">
                      This is the modal content area. You can place any content here 
                      such as forms, additional information, or other components.
                    </Typography>
                  </ModalContent>
                  <ModalFooter>
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                      Confirm
                    </Button>
                  </ModalFooter>
                </Modal>

                <AlertDialog
                  isOpen={isAlertOpen}
                  onClose={() => setIsAlertOpen(false)}
                  title="알림"
                  description="이것은 간단한 Alert 대화상자입니다."
                  actionLabel="확인"
                />

                <ConfirmDialog
                  isOpen={isConfirmOpen}
                  onCancel={() => setIsConfirmOpen(false)}
                  onConfirm={() => setIsConfirmOpen(false)}
                  title="확인"
                  description="이 작업을 진행하시겠습니까?"
                  confirmLabel="진행"
                  cancelLabel="취소"
                />

                <ConfirmDialog
                  isOpen={isModelessConfirmOpen}
                  onCancel={() => setIsModelessConfirmOpen(false)}
                  onConfirm={() => setIsModelessConfirmOpen(false)}
                  title="Modeless 확인"
                  description="백드롭 차단 없이 겹쳐서 동작합니다."
                  confirmLabel="확인"
                  cancelLabel="닫기"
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Tabs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Tabs defaultValue="tab1">
                  <TabsList>
                    <TabsTrigger value="tab1">Overview</TabsTrigger>
                    <TabsTrigger value="tab2">Analytics</TabsTrigger>
                    <TabsTrigger value="tab3">Settings</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1">
                    <Typography variant="body" className="mt-4">
                      This is the Overview tab content. Here you can display 
                      summary information and key metrics.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab2">
                    <Typography variant="body" className="mt-4">
                      This is the Analytics tab content. Charts and detailed 
                      analytics would be displayed here.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab3">
                    <Typography variant="body" className="mt-4">
                      This is the Settings tab content. Configuration options 
                      and preferences would be shown here.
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

export default ComponentsDemo;