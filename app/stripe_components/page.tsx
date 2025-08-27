'use client';

import React from 'react';
import '../../styles/stripe-theme.css';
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

const StripeComponentsDemo = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false);
  
  React.useEffect(() => {
    // Stripe 테마 적용 (기존 body 클래스 보존)
    document.body.classList.add('stripe-theme-body');
    return () => {
      document.body.classList.remove('stripe-theme-body');
    };
  }, []);

  return (
    <div className="stripe-theme-root">
      {/* 헤더 */}
      <header style={{ padding: '20px 0', borderBottom: '1px solid var(--stripe-border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h4" style={{ color: 'var(--stripe-accent)' }}>
              Stripe Design System
            </Typography>
            <div style={{ display: 'flex', gap: '32px' }}>
              <a href="#components" style={{ color: 'var(--stripe-accent)', textDecoration: 'none' }}>Components</a>
              <a href="#design" style={{ color: 'var(--stripe-text-secondary)', textDecoration: 'none' }}>Design</a>
              <a href="#docs" style={{ color: 'var(--stripe-text-secondary)', textDecoration: 'none' }}>Documentation</a>
            </div>
          </nav>
        </div>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* 히어로 섹션 */}
        <section style={{ textAlign: 'center', padding: '80px 0' }}>
          <Typography variant="secondary" className="mb-4">Stripe Design System</Typography>
          <Typography variant="h1" className="mb-6">결제의 미래를 디자인하다</Typography>
          <Typography variant="body" className="mb-8" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            Stripe.com에서 영감을 받은 모던하고 전문적인 디자인 시스템입니다. 
            글로벌 결제 플랫폼의 정교한 UI/UX를 완벽하게 재현합니다.
          </Typography>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Button variant="primary" size="lg">시작하기</Button>
            <Button variant="outline" size="lg">더 알아보기</Button>
          </div>
        </section>

        {/* 버튼 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Buttons</Typography>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <Card>
              <CardHeader>
                <CardTitle>Button Variants</CardTitle>
                <CardDescription>Stripe's clean and professional button styles</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                  <Button variant="primary">Get Started</Button>
                  <Button variant="secondary">Learn More</Button>
                  <Button variant="outline">Contact Sales</Button>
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
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Badges & Status</Typography>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Status Badges</CardTitle>
              <CardDescription>Stripe-style status indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Badge variant="default">Live</Badge>
                <Badge variant="success">Succeeded</Badge>
                <Badge variant="warning">Pending</Badge>
                <Badge variant="destructive">Failed</Badge>
                <Badge variant="secondary">Test Mode</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 아바타 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Avatars</Typography>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>User Avatars</CardTitle>
              <CardDescription>Stripe-style user profiles</CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Avatar size="sm">
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar size="default">
                  <AvatarFallback>PC</AvatarFallback>
                </Avatar>
                <Avatar size="lg">
                  <AvatarFallback>Stripe</AvatarFallback>
                </Avatar>
                <Avatar size="xl">
                  <AvatarFallback>Pro</AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 폼 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Form Elements</Typography>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <Card>
              <CardHeader>
                <CardTitle>Payment Form</CardTitle>
                <CardDescription>Connect with Stripe</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Input placeholder="Business Name" />
                  <Input type="email" placeholder="Email Address" />
                  <Select>
                    <option>Select Country</option>
                    <option>United States</option>
                    <option>South Korea</option>
                    <option>Japan</option>
                  </Select>
                  <Textarea placeholder="Tell us about your business" rows={4} />
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="primary" style={{ width: '100%' }}>Create Account</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Configure your payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h4">Email Notifications</Typography>
                    <Switch />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h4">Test Mode</Typography>
                    <Switch />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="h4">Webhook Endpoints</Typography>
                    <Switch defaultChecked />
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Checkbox id="terms" />
                    <label htmlFor="terms">I agree to Stripe's Terms of Service</label>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Typography variant="h4">Currency</Typography>
                    <RadioGroup defaultValue="usd">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Radio value="usd" id="usd" />
                        <label htmlFor="usd">USD - US Dollar</label>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Radio value="krw" id="krw" />
                        <label htmlFor="krw">KRW - Korean Won</label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 알림 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Alerts & Notifications</Typography>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Alert variant="default">
              <AlertTitle>API Keys Updated</AlertTitle>
              <AlertDescription>
                Your API keys have been successfully updated. Please update your integration accordingly.
              </AlertDescription>
            </Alert>

            <Alert variant="success">
              <AlertTitle>Payment Successful</AlertTitle>
              <AlertDescription>
                Your payment of $99.00 has been processed successfully and your subscription is now active.
              </AlertDescription>
            </Alert>

            <Alert variant="warning">
              <AlertTitle>Webhook Endpoint Down</AlertTitle>
              <AlertDescription>
                We're unable to deliver events to your webhook endpoint. Please check your server status.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <AlertTitle>Payment Failed</AlertTitle>
              <AlertDescription>
                Your payment could not be processed. Please check your payment method and try again.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* 인터랙티브 요소 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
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
                    Open Dashboard
                  </Button>
                  <Button variant="secondary" onClick={() => setIsAlertOpen(true)} style={{ width: '100%' }}>
                    Show Alert
                  </Button>
                  <Button variant="outline" onClick={() => setIsConfirmOpen(true)} style={{ width: '100%' }}>
                    Delete Account
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Supported payment options</CardDescription>
              </CardHeader>
              <CardContent>
                <Carousel
                  autoPlay
                  autoPlayIntervalMs={5000}
                  showIndicators
                  showArrows
                  slides={[
                    <CardWithImage
                      key="cards"
                      imageSrc="https://picsum.photos/id/1/400/300"
                      imageAlt="Credit Cards"
                      imageAspectRatio="4:3"
                      heading="Credit Cards"
                      subheading="Visa, Mastercard, Amex"
                      body={<Typography variant="body">Accept all major credit cards</Typography>}
                    />,
                    <CardWithImage
                      key="wallets"
                      imageSrc="https://picsum.photos/id/2/400/300"
                      imageAlt="Digital Wallets"
                      imageAspectRatio="4:3"
                      heading="Digital Wallets"
                      subheading="Apple Pay, Google Pay"
                      body={<Typography variant="body">One-click payments</Typography>}
                    />
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 테이블 섹션 */}
        <section style={{ padding: '40px 0', borderBottom: '1px solid var(--stripe-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Payment Data</Typography>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your recent payment activity</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>pi_1A2B3C4D</TableCell>
                    <TableCell>$99.00</TableCell>
                    <TableCell>Succeeded</TableCell>
                    <TableCell>john@example.com</TableCell>
                    <TableCell>2025-01-19</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>pi_5E6F7G8H</TableCell>
                    <TableCell>$299.00</TableCell>
                    <TableCell>Succeeded</TableCell>
                    <TableCell>jane@example.com</TableCell>
                    <TableCell>2025-01-18</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>pi_9I0J1K2L</TableCell>
                    <TableCell>$49.00</TableCell>
                    <TableCell>Failed</TableCell>
                    <TableCell>bob@example.com</TableCell>
                    <TableCell>2025-01-17</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* 탭 섹션 */}
        <section style={{ padding: '40px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
            <div style={{ width: '8px', height: '32px', backgroundColor: 'var(--stripe-accent)', borderRadius: '4px' }}></div>
            <Typography variant="h2">Payment Dashboard</Typography>
          </div>
          
          <Card>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Typography variant="h3">Payment Overview</Typography>
                  <Typography variant="body">
                    Stripe provides a complete payments infrastructure designed for the internet. 
                    Accept payments from anywhere in the world with support for all major payment methods.
                  </Typography>
                </div>
              </TabsContent>
              <TabsContent value="transactions" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Typography variant="h3">Transaction History</Typography>
                  <Typography variant="body">
                    View and manage all your payment transactions in one place. 
                    Export data, issue refunds, and track payment performance.
                  </Typography>
                </div>
              </TabsContent>
              <TabsContent value="settings" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Typography variant="h3">Payment Settings</Typography>
                  <Typography variant="body">
                    Configure your payment processing settings, webhook endpoints, 
                    and notification preferences to match your business needs.
                  </Typography>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </section>
      </div>

      {/* 푸터 */}
      <footer style={{ backgroundColor: 'var(--stripe-bg-primary)', borderTop: '1px solid var(--stripe-border)', padding: '48px 0', marginTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <Typography variant="secondary">
            © 2025 Stripe Design System. All rights reserved.
          </Typography>
        </div>
      </footer>

      {/* Modals */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ModalHeader>
          <ModalTitle>Stripe Dashboard</ModalTitle>
          <ModalDescription>Welcome to your Stripe dashboard</ModalDescription>
        </ModalHeader>
        <ModalContent>
          <Typography variant="body">
            Manage your payments, view analytics, and configure your payment processing 
            settings all in one place.
          </Typography>
        </ModalContent>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => setIsModalOpen(false)}>
            Continue
          </Button>
        </ModalFooter>
      </Modal>

      <AlertDialog
        isOpen={isAlertOpen}
        onClose={() => setIsAlertOpen(false)}
        title="Webhook Configuration"
        description="Your webhook endpoint configuration has been updated. Please test the integration."
        actionLabel="Test Webhook"
      />

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onConfirm={() => setIsConfirmOpen(false)}
        onCancel={() => setIsConfirmOpen(false)}
        title="Delete Account"
        description="Are you sure you want to delete your Stripe account? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </div>
  );
};

export default StripeComponentsDemo;