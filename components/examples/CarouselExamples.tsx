'use client';

import React from 'react';
import { Carousel, CardWithImage, Card, CardContent, Typography, Button } from '@/components';

export const CarouselExamples = () => {
  // Sample image carousel
  const imageSlides = [
    <CardWithImage
      key="nature-1"
      imageSrc="https://picsum.photos/id/1018/1200/800"
      imageAlt="Mountain landscape"
      imageAspectRatio="16:9"
      heading="Mountain Adventure"
      subheading="Explore breathtaking views"
      body={<Typography variant="body">Discover the beauty of mountain landscapes and hiking trails.</Typography>}
      footerContent={<Button size="sm">Learn More</Button>}
    />,
    <CardWithImage
      key="nature-2"
      imageSrc="https://picsum.photos/id/1025/1200/800"
      imageAlt="Forest path"
      imageAspectRatio="16:9"
      heading="Forest Trails"
      subheading="Walk through nature"
      body={<Typography variant="body">Experience peaceful walks through ancient forest paths.</Typography>}
      footerContent={<Button variant="outline" size="sm">Explore</Button>}
    />,
    <CardWithImage
      key="nature-3"
      imageSrc="https://picsum.photos/id/1035/1200/800"
      imageAlt="Ocean waves"
      imageAspectRatio="16:9"
      heading="Ocean Views"
      subheading="Coastal adventures"
      body={<Typography variant="body">Relax by the ocean and enjoy stunning coastal scenery.</Typography>}
      footerContent={<Button variant="secondary" size="sm">Discover</Button>}
    />,
  ];

  // Content carousel without images
  const contentSlides = [
    <Card key="feature-1" variant="elevated" padding="lg">
      <CardContent>
        <Typography variant="h3" className="mb-4 text-primary-accent">Feature 1</Typography>
        <Typography variant="body" className="mb-4">
          This is the first feature description. It demonstrates how carousel can work
          with different types of content, not just images.
        </Typography>
        <Button variant="primary">Get Started</Button>
      </CardContent>
    </Card>,
    <Card key="feature-2" variant="elevated" padding="lg">
      <CardContent>
        <Typography variant="h3" className="mb-4 text-primary-accent">Feature 2</Typography>
        <Typography variant="body" className="mb-4">
          Second feature with different content. Each slide can contain any React
          component or content structure you need.
        </Typography>
        <Button variant="outline">Learn More</Button>
      </CardContent>
    </Card>,
    <Card key="feature-3" variant="elevated" padding="lg">
      <CardContent>
        <Typography variant="h3" className="mb-4 text-primary-accent">Feature 3</Typography>
        <Typography variant="body" className="mb-4">
          Third feature showcasing the flexibility of the carousel component
          for various use cases and content types.
        </Typography>
        <Button variant="ghost">Explore</Button>
      </CardContent>
    </Card>,
  ];

  return (
    <div className="space-y-12">
      {/* Auto-playing image carousel */}
      <section>
        <Typography variant="h3" className="mb-4 text-primary-accent">
          Auto-playing Image Carousel
        </Typography>
        <Typography variant="body" className="mb-6 text-text-secondary">
          Carousel with auto-play enabled, 3-second intervals, indicators and arrows.
        </Typography>
        <Carousel
          slides={imageSlides}
          autoPlay={true}
          autoPlayIntervalMs={3000}
          showIndicators={true}
          showArrows={true}
        />
      </section>

      {/* Manual content carousel */}
      <section>
        <Typography variant="h3" className="mb-4 text-primary-accent">
          Manual Content Carousel
        </Typography>
        <Typography variant="body" className="mb-6 text-text-secondary">
          Carousel with auto-play disabled, manual navigation only.
        </Typography>
        <Carousel
          slides={contentSlides}
          autoPlay={false}
          showIndicators={true}
          showArrows={true}
        />
      </section>

      {/* Minimal carousel */}
      <section>
        <Typography variant="h3" className="mb-4 text-primary-accent">
          Minimal Carousel
        </Typography>
        <Typography variant="body" className="mb-6 text-text-secondary">
          Simple carousel without indicators or arrows.
        </Typography>
        <Carousel
          slides={imageSlides.slice(0, 2)}
          autoPlay={true}
          autoPlayIntervalMs={4000}
          showIndicators={false}
          showArrows={false}
        />
      </section>

      {/* Fast carousel */}
      <section>
        <Typography variant="h3" className="mb-4 text-primary-accent">
          Fast Auto-play Carousel
        </Typography>
        <Typography variant="body" className="mb-6 text-text-secondary">
          Rapid auto-play for quick content preview.
        </Typography>
        <Carousel
          slides={contentSlides}
          autoPlay={true}
          autoPlayIntervalMs={1500}
          showIndicators={true}
          showArrows={false}
        />
      </section>
    </div>
  );
};

export default CarouselExamples;