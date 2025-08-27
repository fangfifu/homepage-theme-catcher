'use client';

import React, { useState } from 'react';
import {
  Typography,
  Button,
  Hero,
  Container,
  Header,
  Footer,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components';
import { Carousel, CardWithImage } from '@/components';
import { ThemeGrid, CategoryFilter } from '@/components/theme';
import { THEMES, getThemesByCategory } from '@/lib/themes';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredThemes = selectedCategory 
    ? getThemesByCategory(selectedCategory)
    : THEMES;

  const totalThemes = THEMES.length;
  const categories = [...new Set(THEMES.map(theme => theme.category))];


  return (
    <div className="min-h-screen bg-primary-background">
      {/* Header */}
      <Header
        logo={
          <Typography variant="h3" className="text-primary-accent">
            Homepage Theme Catcher
          </Typography>
        }
        navigation={[
          { label: 'Themes', href: '#themes', active: true },
          { label: 'About', href: '#about' },
          { label: 'Documentation', href: '/docs' },
        ]}
      />

      {/* Hero Section */}
      <Hero
        subtitle="Design System Explorer"
        title="Discover Beautiful Homepage Themes"
        description="다양한 웹사이트의 디자인 시스템을 분석하고, 재사용 가능한 컴포넌트로 구현된 테마 컬렉션을 탐색해보세요. 각 테마는 완전한 컴포넌트 라이브러리와 JSON 형태의 디자인 토큰을 제공합니다."
        actions={[
          { label: 'Browse Themes', variant: 'primary' },
          { label: 'Get Started', variant: 'outline' },
        ]}
        size="large"
      />

      <Container className="py-16 space-y-16">
        {/* Featured Media */}
        <section id="featured-media">
          <Card variant="elevated" padding="lg">
            <CardHeader>
              <CardTitle>Featured Showcase</CardTitle>
              <CardDescription>
                Carousel과 이미지 포함 카드 컴포넌트 데모
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Carousel
                autoPlay
                autoPlayIntervalMs={4000}
                showIndicators
                showArrows
                slides={[
                  <CardWithImage
                    key="home-slide-1"
                    imageSrc="https://picsum.photos/id/1018/1200/800"
                    imageAlt="샘플 이미지 1"
                    imageAspectRatio="16:9"
                    heading="모던한 히어로"
                    subheading="선명한 비주얼과 간결한 타이포그래피"
                    body={<Typography variant="body">첫 번째 슬라이드 내용</Typography>}
                  />,
                  <CardWithImage
                    key="home-slide-2"
                    imageSrc="https://picsum.photos/id/1025/1200/800"
                    imageAlt="샘플 이미지 2"
                    imageAspectRatio="4:3"
                    heading="제품 강조 카드"
                    subheading="이미지 + 텍스트 조합"
                    body={<Typography variant="body">두 번째 슬라이드 내용</Typography>}
                  />,
                  <CardWithImage
                    key="home-slide-3"
                    imageSrc="https://picsum.photos/id/1035/1200/800"
                    imageAlt="샘플 이미지 3"
                    imageAspectRatio="1:1"
                    heading="갤러리 스타일"
                    subheading="정사각형 썸네일"
                    body={<Typography variant="body">세 번째 슬라이드 내용</Typography>}
                  />,
                ]}
              />
            </CardContent>
          </Card>
        </section>
        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="elevated" className="text-center">
            <CardContent className="pt-6">
              <Typography variant="h2" className="text-primary-accent mb-2">
                {totalThemes}
              </Typography>
              <Typography variant="h4">Available Themes</Typography>
              <Typography variant="secondary" className="mt-2">
                다양한 카테고리의 디자인 테마
              </Typography>
            </CardContent>
          </Card>

          <Card variant="elevated" className="text-center">
            <CardContent className="pt-6">
              <Typography variant="h2" className="text-primary-accent mb-2">
                {categories.length}
              </Typography>
              <Typography variant="h4">Categories</Typography>
              <Typography variant="secondary" className="mt-2">
                Modern, Classic, Minimal 등
              </Typography>
            </CardContent>
          </Card>

          <Card variant="elevated" className="text-center">
            <CardContent className="pt-6">
              <Typography variant="h2" className="text-primary-accent mb-2">
                100%
              </Typography>
              <Typography variant="h4">Component Ready</Typography>
              <Typography variant="secondary" className="mt-2">
                모든 테마가 컴포넌트로 구현됨
              </Typography>
            </CardContent>
          </Card>
        </section>

        {/* About Section */}
        <section id="about">
          <Typography variant="h2" className="mb-8 text-center">
            What is Homepage Theme Catcher?
          </Typography>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Typography variant="body" className="text-lg">
                Homepage Theme Catcher는 다양한 웹사이트의 디자인 시스템을 분석하고, 
                이를 재사용 가능한 React 컴포넌트로 구현한 테마 컬렉션입니다.
              </Typography>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-primary-accent text-xl">🎨</span>
                  <div>
                    <Typography variant="h4" className="mb-1">Design System Analysis</Typography>
                    <Typography variant="secondary">
                      실제 웹사이트의 디자인 패턴을 분석하여 체계적인 디자인 토큰으로 정리
                    </Typography>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-primary-accent text-xl">⚡</span>
                  <div>
                    <Typography variant="h4" className="mb-1">Ready-to-Use Components</Typography>
                    <Typography variant="secondary">
                      모든 테마가 완전한 React + TypeScript 컴포넌트로 구현되어 바로 사용 가능
                    </Typography>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-primary-accent text-xl">📱</span>
                  <div>
                    <Typography variant="h4" className="mb-1">Responsive Design</Typography>
                    <Typography variant="secondary">
                      모든 컴포넌트가 반응형으로 설계되어 다양한 디바이스에서 완벽하게 동작
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
            
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle>Featured: Linear Design System</CardTitle>
                <CardDescription>
                  Linear.app의 깔끔하고 모던한 디자인을 완벽하게 재현한 테마
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-primary-background rounded border border-text-tertiary" />
                    <Typography variant="secondary">Dark theme with high contrast</Typography>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-primary-accent rounded" />
                    <Typography variant="secondary">Inter Variable font family</Typography>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-surface-card rounded" />
                    <Typography variant="secondary">Backdrop blur effects</Typography>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View Linear Theme
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Themes Section */}
        <section id="themes">
          <div className="text-center mb-12">
            <Typography variant="h2" className="mb-4">
              Explore Our Theme Collection
            </Typography>
            <Typography variant="body" className="text-lg text-text-secondary max-w-3xl mx-auto">
              각 테마는 실제 웹사이트의 디자인 시스템을 세밀하게 분석하여 제작되었습니다. 
              컴포넌트 미리보기를 확인하고 JSON 파일을 다운로드하여 바로 프로젝트에 적용해보세요.
            </Typography>
          </div>

          {/* Category Filter */}
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            className="mb-12"
          />

          {/* Theme Grid */}
          <ThemeGrid themes={filteredThemes} />

          {/* Empty State */}
          {filteredThemes.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <Typography variant="h3" className="mb-4">
                  No themes found
                </Typography>
                <Typography variant="secondary" className="mb-6">
                  선택한 카테고리에 해당하는 테마가 없습니다.
                </Typography>
                <Button 
                  variant="primary" 
                  onClick={() => setSelectedCategory(null)}
                >
                  Show All Themes
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card variant="elevated" padding="xl">
            <CardContent>
              <Typography variant="h2" className="mb-4">
                Ready to Get Started?
              </Typography>
              <Typography variant="body" className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
                마음에 드는 테마를 찾으셨나요? 컴포넌트를 확인하고 JSON 파일을 다운로드하여 
                바로 프로젝트에 적용해보세요.
              </Typography>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg">
                  Browse All Themes
                </Button>
                <Button variant="outline" size="lg">
                  View Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </Container>

      {/* Footer */}
      <Footer />
    </div>
  );
}