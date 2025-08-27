'use client';

import React from 'react';
import '../../styles/apple-theme.css';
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

const AppleComponentsDemo = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false);
  
  React.useEffect(() => {
    // Apple 테마 적용 (기존 body 클래스 보존)
    document.body.classList.add('apple-theme-body');
    return () => {
      document.body.classList.remove('apple-theme-body');
    };
  }, []);

  return (
    <div className="apple-theme-root">
      {/* 헤더 */}
      <header style={{ padding: '20px 0', borderBottom: '1px solid var(--apple-border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h4" style={{ color: 'var(--apple-accent)' }}>
              Apple Korea Design System
            </Typography>
            <div style={{ display: 'flex', gap: '32px' }}>
              <a href="#components" style={{ color: 'var(--apple-accent)', textDecoration: 'none' }}>Components</a>
              <a href="#design" style={{ color: 'var(--apple-text-secondary)', textDecoration: 'none' }}>Design</a>
              <a href="#docs" style={{ color: 'var(--apple-text-secondary)', textDecoration: 'none' }}>Documentation</a>
            </div>
          </nav>
        </div>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* 히어로 섹션 */}
        <section style={{ textAlign: 'center', padding: '80px 0' }}>
          <Typography variant="secondary" className="mb-4">Apple Korea Design System</Typography>
          <Typography variant="h1" className="mb-6">혁신을 디자인하다</Typography>
          <Typography variant="body" className="mb-8" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            Apple.com/kr 웹사이트에서 실제로 크롤링하여 추출한 공식 디자인 시스템입니다. 
            한국 시장에 최적화된 Apple의 브랜드 언어를 완벽하게 재현합니다.
          </Typography>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Button variant="primary" size="lg">시작하기</Button>
            <Button variant="outline" size="lg">더 알아보기</Button>
          </div>
        </section>

        {/* 버튼 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Buttons</Typography>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <Card>
              <CardHeader>
                <CardTitle>Button Variants</CardTitle>
                <CardDescription>Apple&apos;s signature rounded button styles</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                  <Button variant="primary">Buy Now</Button>
                  <Button variant="secondary">Learn More</Button>
                  <Button variant="outline">Compare</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Button Sizes</CardTitle>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="default">Default</Button>
                  <Button variant="primary" size="lg">Large</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 뱃지 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Badges & Status</Typography>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Status Badges</CardTitle>
              <CardDescription>Apple-style status indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Badge variant="default">New</Badge>
                <Badge variant="success">In Stock</Badge>
                <Badge variant="warning">Limited</Badge>
                <Badge variant="destructive">Sold Out</Badge>
                <Badge variant="secondary">Pre-order</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 아바타 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Avatars</Typography>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>User Avatars</CardTitle>
              <CardDescription>Apple-style user profiles</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Avatar size="sm">
                  <AvatarFallback>TC</AvatarFallback>
                </Avatar>
                <Avatar size="default">
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <Avatar size="lg">
                  <AvatarFallback>Apple</AvatarFallback>
                </Avatar>
                <Avatar size="xl">
                  <AvatarFallback>Pro</AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 폼 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Form Elements</Typography>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <Card>
              <CardHeader>
                <CardTitle>Contact Form</CardTitle>
                <CardDescription>Get in touch with Apple</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Input placeholder="Full Name" />
                  <Input type="email" placeholder="Email Address" />
                  <Select>
                    <option>Select a topic</option>
                    <option>Sales</option>
                    <option>Support</option>
                    <option>Press</option>
                  </Select>
                  <Textarea placeholder="How can we help you?" rows={4} />
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="primary" style={{ width: '100%' }}>Send Message</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Customize your experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h4">Notifications</Typography>
                    <Switch />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h4">Dark Mode</Typography>
                    <Switch />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h4">Analytics</Typography>
                    <Switch defaultChecked />
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Checkbox id="newsletter" />
                    <label htmlFor="newsletter">Subscribe to Apple newsletters</label>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Typography variant="h4">Language</Typography>
                    <RadioGroup defaultValue="english">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Radio value="english" id="english" />
                        <label htmlFor="english">English</label>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Radio value="korean" id="korean" />
                        <label htmlFor="korean">한국어</label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 알림 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Alerts & Notifications</Typography>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Alert variant="default">
              <AlertTitle>Software Update Available</AlertTitle>
              <AlertDescription>
                macOS Sonoma 14.1 is now available with new features and bug fixes.
              </AlertDescription>
            </Alert>

            <Alert variant="success">
              <AlertTitle>Order Confirmed</AlertTitle>
              <AlertDescription>
                Your iPhone 15 Pro order has been confirmed and will ship within 1-2 business days.
              </AlertDescription>
            </Alert>

            <Alert variant="warning">
              <AlertTitle>Limited Stock</AlertTitle>
              <AlertDescription>
                Only a few units of this configuration remain. Order soon to secure yours.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <AlertTitle>Service Unavailable</AlertTitle>
              <AlertDescription>
                Apple Store is temporarily unavailable. Please try again later.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* 인터랙티브 요소 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Interactive Elements</Typography>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <Card>
              <CardHeader>
                <CardTitle>Dialog Examples</CardTitle>
                <CardDescription>Modal dialogs and confirmations</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Button variant="primary" onClick={() => setIsModalOpen(true)} style={{ width: '100%' }}>
                    Open Modal
                  </Button>
                  <Button variant="secondary" onClick={() => setIsAlertOpen(true)} style={{ width: '100%' }}>
                    Show Alert
                  </Button>
                  <Button variant="outline" onClick={() => setIsConfirmOpen(true)} style={{ width: '100%' }}>
                    Confirm Action
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Showcase</CardTitle>
                <CardDescription>Featured Apple products</CardDescription>
              </CardHeader>
              <CardContent>
                <Carousel
                  autoPlay
                  autoPlayIntervalMs={5000}
                  showIndicators
                  showArrows
                  slides={[
                    <CardWithImage
                      key="iphone"
                      imageSrc="https://picsum.photos/id/96/400/300"
                      imageAlt="iPhone 15 Pro"
                      imageAspectRatio="4:3"
                      heading="iPhone 15 Pro"
                      subheading="Titanium Design"
                      body={<Typography variant="body">The most advanced iPhone ever</Typography>}
                    />,
                    <CardWithImage
                      key="macbook"
                      imageSrc="https://picsum.photos/id/129/400/300"
                      imageAlt="MacBook Air"
                      imageAspectRatio="4:3"
                      heading="MacBook Air"
                      subheading="M2 Chip"
                      body={<Typography variant="body">Supercharged performance</Typography>}
                    />
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 테이블 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--apple-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Data Tables</Typography>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Product Comparison</CardTitle>
              <CardDescription>Compare Apple devices</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Screen Size</TableHead>
                    <TableHead>Chip</TableHead>
                    <TableHead>Storage</TableHead>
                    <TableHead>Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>iPhone 15</TableCell>
                    <TableCell>6.1"</TableCell>
                    <TableCell>A16 Bionic</TableCell>
                    <TableCell>128GB</TableCell>
                    <TableCell>$799</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>iPhone 15 Pro</TableCell>
                    <TableCell>6.1"</TableCell>
                    <TableCell>A17 Pro</TableCell>
                    <TableCell>128GB</TableCell>
                    <TableCell>$999</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>iPhone 15 Pro Max</TableCell>
                    <TableCell>6.7"</TableCell>
                    <TableCell>A17 Pro</TableCell>
                    <TableCell>256GB</TableCell>
                    <TableCell>$1,199</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* 탭 섹션 */}
        <section style={{ padding: '40px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--apple-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Tabbed Content</Typography>
          </div>
          
          <Card>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specs">Tech Specs</TabsTrigger>
                <TabsTrigger value="compare">Compare</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Typography variant="h3">Product Overview</Typography>
                  <Typography variant="body">
                    Apple continues to push the boundaries of innovation with industry-leading 
                    technology and design. Each product is crafted with precision and attention to detail.
                  </Typography>
                </div>
              </TabsContent>
              <TabsContent value="specs" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Typography variant="h3">Technical Specifications</Typography>
                  <Typography variant="body">
                    Detailed technical specifications for all Apple products, including 
                    performance metrics, dimensions, and compatibility information.
                  </Typography>
                </div>
              </TabsContent>
              <TabsContent value="compare" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Typography variant="h3">Product Comparison</Typography>
                  <Typography variant="body">
                    Compare different Apple products side by side to find the perfect 
                    device for your needs and budget.
                  </Typography>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </section>
      </div>

      {/* 푸터 */}
      <footer style={{ backgroundColor: 'var(--apple-bg-primary)', borderTop: '1px solid var(--apple-border)', padding: '48px 0', marginTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <Typography variant="secondary">
            © 2025 Apple Korea Design System. All rights reserved.
          </Typography>
        </div>
      </footer>

      {/* Modals */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ModalHeader>
          <ModalTitle>Apple Store</ModalTitle>
          <ModalDescription>Welcome to the Apple Store experience</ModalDescription>
        </ModalHeader>
        <ModalContent>
          <Typography variant="body">
            Discover the latest Apple products and accessories. Experience innovation 
            like never before with our complete lineup of devices.
          </Typography>
        </ModalContent>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setIsModalOpen(false)}>
            Shop Now
          </Button>
        </ModalFooter>
      </Modal>

      <AlertDialog
        isOpen={isAlertOpen}
        onClose={() => setIsAlertOpen(false)}
        title="Software Update"
        description="A new system update is available. Would you like to download and install it now?"
        actionLabel="Update Now"
      />

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onConfirm={() => setIsConfirmOpen(false)}
        onCancel={() => setIsConfirmOpen(false)}
        title="Delete Item"
        description="Are you sure you want to delete this item? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </div>
  );
};

export default AppleComponentsDemo;