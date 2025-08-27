'use client';

import React from 'react';
import { Container, Typography, Card, CardHeader, CardTitle, CardContent, Tabs, TabsList, TabsTrigger, TabsContent } from '@/components';
import { CarouselExamples, DialogExamples } from '@/components/examples';

const ExamplesPage = () => {
  return (
    <div className="min-h-screen bg-primary-background">
      <Container className="py-12">
        <div className="mb-12">
          <Typography variant="h1" className="mb-4">
            Component Examples
          </Typography>
          <Typography variant="body" className="text-text-secondary max-w-3xl">
            Comprehensive examples showcasing various usage patterns and implementations 
            of the Homepage Theme Catcher component library. Each example demonstrates 
            real-world scenarios and best practices.
          </Typography>
        </div>

        <Tabs defaultValue="carousel" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="carousel">Carousel Examples</TabsTrigger>
            <TabsTrigger value="dialogs">Dialog Examples</TabsTrigger>
            <TabsTrigger value="validation">Validation System</TabsTrigger>
          </TabsList>

          <TabsContent value="carousel">
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle>Carousel Component Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <CarouselExamples />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dialogs">
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle>Dialog Component Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <DialogExamples />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="validation">
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle>Validation System Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Typography variant="h3" className="mb-3 text-primary-accent">
                    Zod Schema Validation
                  </Typography>
                  <Typography variant="body" className="mb-4 text-text-secondary">
                    All components and themes use Zod schemas for runtime validation in development mode.
                  </Typography>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-surface-card rounded border-l-4 border-primary-accent">
                      <Typography variant="h4" className="mb-2">Theme Validation</Typography>
                      <Typography variant="body" className="text-text-secondary text-sm">
                        Complete theme JSON structure validation including colors, typography, 
                        components, layout, and effects.
                      </Typography>
                    </div>

                    <div className="p-4 bg-surface-card rounded border-l-4 border-semantic-success">
                      <Typography variant="h4" className="mb-2">Component Props Validation</Typography>
                      <Typography variant="body" className="text-text-secondary text-sm">
                        Runtime prop validation for all components with detailed error reporting 
                        in development mode.
                      </Typography>
                    </div>

                    <div className="p-4 bg-surface-card rounded border-l-4 border-semantic-info">
                      <Typography variant="h4" className="mb-2">Type Safety</Typography>
                      <Typography variant="body" className="text-text-secondary text-sm">
                        TypeScript integration with inferred types from Zod schemas for 
                        compile-time and runtime safety.
                      </Typography>
                    </div>
                  </div>
                </div>

                <div>
                  <Typography variant="h3" className="mb-3 text-primary-accent">
                    Available Validation Schemas
                  </Typography>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'ThemeSchema',
                      'ButtonPropsSchema',
                      'CarouselPropsSchema',
                      'CardWithImagePropsSchema',
                      'AlertDialogPropsSchema',
                      'ConfirmDialogPropsSchema',
                      'BadgePropsSchema',
                      'AvatarPropsSchema',
                      'SwitchPropsSchema',
                      'TabsPropsSchema'
                    ].map((schema) => (
                      <div key={schema} className="p-3 bg-surface-elevated rounded">
                        <Typography variant="body" className="font-mono text-sm text-primary-accent">
                          {schema}
                        </Typography>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Typography variant="h3" className="mb-3 text-primary-accent">
                    Usage Example
                  </Typography>
                  <div className="p-4 bg-surface-card rounded border border-text-tertiary">
                    <pre className="text-sm text-text-secondary overflow-x-auto">
{`import { CarouselPropsSchema } from '@/lib/schemas';
import { useValidation } from '@/lib/validation';

export const Carousel = (props) => {
  // Validate props in development
  useValidation(CarouselPropsSchema, props, 'Carousel');
  
  // Component implementation...
};`}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Container>
    </div>
  );
};

export default ExamplesPage;