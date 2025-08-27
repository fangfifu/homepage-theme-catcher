'use client';

import React from 'react';
import '../../styles/google-material-theme.css';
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

const GoogleMaterialComponentsDemo = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false);
  const [isModelessConfirmOpen, setIsModelessConfirmOpen] = React.useState(false);
  
  React.useEffect(() => {
    document.body.classList.add('google-material-theme-body');
    return () => {
      document.body.classList.remove('google-material-theme-body');
    };
  }, []);

  return (
    <div className="google-material-theme-root min-h-screen bg-primary-background">
      {/* Demo Header */}
      <Header
        logo={
          <Typography variant="h3" className="text-primary-accent">
            Google Material Design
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
                { label: 'Material Demo', current: true },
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
                  <Typography variant="h1">Heading 1 - Google Material Design</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h2">Heading 2 - Material You</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h3">Heading 3 - Dynamic Color</Typography>
                </div>
                <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                  <Typography variant="h4">Heading 4 - Google Sans</Typography>
                </div>
              </div>
            </Card>

            {/* Body Text */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Body Text</Typography>
              <div className="space-y-4">
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="body">
                    This is body text using the Google Sans font family. It demonstrates 
                    excellent readability with Material Design 3.0 principles.
                  </Typography>
                </div>
                <div className="p-4 bg-surface-card rounded">
                  <Typography variant="secondary">
                    Secondary text in muted color following Material guidelines.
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
                  <Button variant="primary">Filled Button</Button>
                  <Button variant="secondary">Tonal Button</Button>
                  <Button variant="card">Card Button</Button>
                  <Button variant="outline">Outlined Button</Button>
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
                  <Button size="default">Standard</Button>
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
                  <Button radius="default">Standard (20px)</Button>
                  <Button radius="primary">Full Radius</Button>
                  <Button radius="full">Pill Button</Button>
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
                <CardTitle>Material Card</CardTitle>
                <CardDescription>
                  This is a Material Design card with elevated surface.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Card content with proper Material spacing and typography.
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
                  A card with higher elevation following Material guidelines.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  This card uses Material elevation tokens for depth.
                </Typography>
              </CardContent>
            </Card>

            <Card variant="outline">
              <CardHeader>
                <CardTitle>Outlined Card</CardTitle>
                <CardDescription>
                  A card with outline variant for subtle emphasis.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Typography variant="body">
                  Perfect for secondary content organization.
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Carousel</Typography>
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
                      imageAlt="Material Sample 1"
                      imageAspectRatio="16:9"
                      heading="Material Design"
                      subheading="Dynamic color system"
                      body={<Typography variant="body">Beautiful, adaptive interfaces</Typography>}
                    />,
                    <CardWithImage
                      key="slide-2"
                      imageSrc="https://picsum.photos/id/1025/1200/800"
                      imageAlt="Material Sample 2"
                      imageAspectRatio="16:9"
                      heading="Material You"
                      subheading="Personalized design"
                      body={<Typography variant="body">Tailored to individual preferences</Typography>}
                    />,
                    <CardWithImage
                      key="slide-3"
                      imageSrc="https://picsum.photos/id/1035/1200/800"
                      imageAlt="Material Sample 3"
                      imageAspectRatio="16:9"
                      heading="Accessibility First"
                      subheading="Inclusive by design"
                      body={<Typography variant="body">Building for everyone</Typography>}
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
                  imageAlt="Material design"
                  imageAspectRatio="16:9"
                  heading="Material UI Card"
                  subheading="with image header"
                  body={<Typography variant="body">A Material Design card with integrated image support.</Typography>}
                  footerContent={<Button size="sm">Learn More</Button>}
                />
                <CardWithImage
                  imageSrc="https://picsum.photos/id/1025/1200/800"
                  imageAlt="Interface design"
                  imageAspectRatio="4:3"
                  heading="Aspect 4:3"
                  subheading="flexible ratios"
                  body={<Typography variant="body">Adaptable image ratios for different content types.</Typography>}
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
              <CardTitle>Material Contact Form</CardTitle>
              <CardDescription>
                Material Design form components with proper validation states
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
                <Typography variant="h4" className="mb-2">Company Size</Typography>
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
                    { label: 'Products', href: '/products' },
                    { label: 'Design', href: '/design' },
                    { label: 'Develop', href: '/develop' },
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
                    { label: 'Material Design', href: '/material', active: true },
                    { label: 'Components', href: '/components' },
                    { label: 'Patterns', href: '/patterns' },
                    { label: 'Guidelines', href: '/guidelines' },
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
            subtitle="Material Design 3.0"
            title="Beautiful & Adaptive"
            description="Experience the power of Material Design with dynamic color systems, personalized interfaces, and accessibility-first approach."
            actions={[
              { label: 'Get Started', variant: 'primary' },
              { label: 'View Guidelines', variant: 'outline' },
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
                  Material Navigation
                </Typography>
              }
              items={[
                {
                  label: 'Design Tokens',
                  href: '/tokens',
                  active: true,
                  icon: <div className="w-4 h-4 bg-primary-accent rounded" />,
                },
                {
                  label: 'Components',
                  href: '/components',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                  children: [
                    { label: 'Buttons', href: '/components/buttons' },
                    { label: 'Cards', href: '/components/cards' },
                  ],
                },
                {
                  label: 'Patterns',
                  href: '/patterns',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                },
                {
                  label: 'Guidelines',
                  href: '/guidelines',
                  icon: <div className="w-4 h-4 bg-text-secondary rounded" />,
                },
              ]}
              footer={
                <Typography variant="tertiary" className="text-center">
                  Material 3.0
                </Typography>
              }
            />
            <div className="flex-1 p-8">
              <Typography variant="h3" className="mb-4">Main Content Area</Typography>
              <Typography variant="body">
                This is the main content area showcasing Material Design navigation. 
                The sidebar follows Material guidelines for hierarchy and interaction.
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Badges</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-4">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="destructive">Error</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="info">Info</Badge>
                  <Badge variant="outline">Outlined</Badge>
                  <Badge variant="ghost">Text</Badge>
                </div>
                <div className="flex flex-wrap gap-4 mt-4">
                  <Badge size="sm">Small</Badge>
                  <Badge size="default">Standard</Badge>
                  <Badge size="lg">Large</Badge>
                </div>
              </div>
            </Card>

            {/* Avatars */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Avatars</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar size="sm">
                    <AvatarFallback size="sm">SM</AvatarFallback>
                  </Avatar>
                  <Avatar size="default">
                    <AvatarFallback>MD</AvatarFallback>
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
                <Typography variant="tertiary">Material Design avatar system with various sizes</Typography>
              </div>
            </Card>

            {/* Table */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Tables</Typography>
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
                      <TableCell className="font-medium">Alex Smith</TableCell>
                      <TableCell><Badge variant="success">Active</Badge></TableCell>
                      <TableCell>UX Designer</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Maria Garcia</TableCell>
                      <TableCell><Badge variant="warning">Review</Badge></TableCell>
                      <TableCell>Product Manager</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">David Wilson</TableCell>
                      <TableCell><Badge variant="destructive">Inactive</Badge></TableCell>
                      <TableCell>Developer</TableCell>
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Checkboxes</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Checkbox label="Accept Material Design guidelines" />
                <Checkbox label="Enable dynamic color" defaultChecked />
                <Checkbox label="Use accessibility features" />
                <div className="flex items-center space-x-4">
                  <Checkbox size="sm" label="Small" />
                  <Checkbox size="default" label="Standard" />
                  <Checkbox size="lg" label="Large" />
                </div>
              </div>
            </Card>

            {/* Radio Buttons */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Radio Buttons</Typography>
              <div className="p-6 bg-surface-card rounded">
                <RadioGroup>
                  <Radio name="theme" value="material" label="Material Theme" />
                  <Radio name="theme" value="material-you" label="Material You" defaultChecked />
                  <Radio name="theme" value="custom" label="Custom Theme" />
                </RadioGroup>
              </div>
            </Card>

            {/* Switches */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Switches</Typography>
              <div className="p-6 bg-surface-card rounded space-y-4">
                <Switch label="Dark Theme" />
                <Switch label="Dynamic Color" defaultChecked />
                <Switch label="High Contrast" />
                <div className="flex items-center space-x-4">
                  <Switch size="sm" label="Small" />
                  <Switch size="default" label="Standard" />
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Alerts</Typography>
              <div className="space-y-4">
                <Alert>
                  <AlertTitle>Material Alert</AlertTitle>
                  <AlertDescription>
                    This is a standard Material Design alert component.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="success">
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Your Material Design settings have been applied successfully.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="warning">
                  <AlertTitle>Warning</AlertTitle>
                  <AlertDescription>
                    Please check your dynamic color settings before continuing.
                  </AlertDescription>
                </Alert>
                
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    Failed to apply Material theme. Please try again.
                  </AlertDescription>
                </Alert>
              </div>
            </Card>

            {/* Modal / AlertDialog / ConfirmDialog */}
            <Card variant="elevated" padding="lg">
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Dialogs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                  <Button variant="secondary" onClick={() => setIsAlertOpen(true)}>Open Alert</Button>
                  <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>Open Confirm</Button>
                  <Button variant="ghost" onClick={() => setIsModelessConfirmOpen(true)}>Open Modeless</Button>
                </div>
                
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                  <ModalHeader>
                    <ModalTitle>Material Modal</ModalTitle>
                    <ModalDescription>
                      This is a Material Design modal following elevation and spacing guidelines.
                    </ModalDescription>
                  </ModalHeader>
                  <ModalContent>
                    <Typography variant="body">
                      Material modals provide focused interaction with elevated surfaces 
                      and proper backdrop scrimming for clear hierarchy.
                    </Typography>
                  </ModalContent>
                  <ModalFooter>
                    <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                      Apply
                    </Button>
                  </ModalFooter>
                </Modal>

                <AlertDialog
                  isOpen={isAlertOpen}
                  onClose={() => setIsAlertOpen(false)}
                  title="Material Alert"
                  description="This is a Material Design alert dialog with proper spacing and typography."
                  actionLabel="Got it"
                />

                <ConfirmDialog
                  isOpen={isConfirmOpen}
                  onCancel={() => setIsConfirmOpen(false)}
                  onConfirm={() => setIsConfirmOpen(false)}
                  title="Apply Material Theme"
                  description="Are you sure you want to switch to Material Design theme?"
                  confirmLabel="Apply"
                  cancelLabel="Cancel"
                />

                <ConfirmDialog
                  isOpen={isModelessConfirmOpen}
                  onCancel={() => setIsModelessConfirmOpen(false)}
                  onConfirm={() => setIsModelessConfirmOpen(false)}
                  title="Material Modeless Dialog"
                  description="This dialog allows interaction with background content."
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
              <Typography variant="h3" className="mb-6 text-primary-accent">Material Tabs</Typography>
              <div className="p-6 bg-surface-card rounded">
                <Tabs defaultValue="tab1">
                  <TabsList>
                    <TabsTrigger value="tab1">Design</TabsTrigger>
                    <TabsTrigger value="tab2">Develop</TabsTrigger>
                    <TabsTrigger value="tab3">Guidelines</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1">
                    <Typography variant="body" className="mt-4">
                      Material Design provides comprehensive design guidelines 
                      and components for creating beautiful, functional interfaces.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab2">
                    <Typography variant="body" className="mt-4">
                      Material components are built with accessibility, performance, 
                      and developer experience in mind.
                    </Typography>
                  </TabsContent>
                  <TabsContent value="tab3">
                    <Typography variant="body" className="mt-4">
                      Follow Material Design 3.0 guidelines for consistent 
                      and intuitive user experiences.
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

export default GoogleMaterialComponentsDemo;