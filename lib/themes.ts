import { ThemeInfo, ThemeCategory } from '@/types/themes';
import linearTheme from '../themes_json/linear_theme.json';
import appleKoreaTheme from '../themes_json/apple_korea_theme.json';
import stripeTheme from '../themes_json/stripe_theme.json';
import googleMaterialTheme from '../themes_json/google_material_theme.json';
import githubTheme from '../themes_json/github_theme.json';
import notionTheme from '../themes_json/notion_theme.json';

// Available themes registry
export const THEMES: ThemeInfo[] = [
  {
    id: 'linear',
    name: 'Linear Design System',
    description: 'Linear.app의 디자인 시스템을 기반으로 한 모던하고 미니멀한 테마입니다. 높은 대비율과 깔끔한 타이포그래피가 특징입니다.',
    category: 'modern',
    preview: {
      primaryColor: 'rgb(8, 9, 10)',
      backgroundColor: 'rgb(15, 16, 17)',
      textColor: 'rgb(247, 248, 248)',
      accentColor: 'rgb(208, 214, 224)',
    },
    features: [
      '다크 테마 기반',
      '높은 대비율로 가독성 확보',
      'Inter 폰트 사용으로 모던한 느낌',
      '둥근 모서리와 부드러운 그림자 효과',
      '계층적 정보 구조',
      'Backdrop blur 효과'
    ],
    componentsPath: '/linear_components',
    jsonPath: '/themes_json/linear_theme.json',
    theme: linearTheme as any,
  },
  {
    id: 'apple',
    name: 'Apple Korea Design System',
    description: 'Apple.com/kr 웹사이트에서 실제로 크롤링하여 추출한 공식 디자인 시스템입니다. 한국 시장에 최적화된 Apple의 브랜드 언어를 완벽하게 재현합니다.',
    category: 'classic',
    preview: {
      primaryColor: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(247, 247, 247)',
      textColor: 'rgb(29, 29, 31)',
      accentColor: 'rgb(0, 113, 227)',
    },
    features: [
      '공식 Apple Korea 웹사이트 크롤링 데이터',
      'SF Pro Display 폰트 시스템',
      'Apple의 시그니처 12px border-radius',
      '높은 가독성을 위한 21px 본문 폰트',
      '프리미엄 브랜드 경험',
      '한국 시장 최적화 디자인'
    ],
    componentsPath: '/apple_components',
    jsonPath: '/themes_json/apple_korea_theme.json',
    theme: appleKoreaTheme as any,
  },
  {
    id: 'stripe',
    name: 'Stripe Design System',
    description: 'Stripe.com의 전문적이고 신뢰감 있는 디자인 시스템을 기반으로 한 테마입니다. 금융 서비스에 적합한 깔끔하고 모던한 스타일이 특징입니다.',
    category: 'corporate',
    preview: {
      primaryColor: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(248, 249, 251)',
      textColor: 'rgb(13, 16, 23)',
      accentColor: 'rgb(99, 91, 255)',
    },
    features: [
      '전문적이고 신뢰감 있는 디자인',
      'Camphor 폰트를 활용한 현대적 타이포그래피',
      '보라색 액센트 컬러 시스템',
      '깔끔한 카드 기반 레이아웃',
      '금융 서비스에 최적화된 UI',
      '높은 사용성과 접근성'
    ],
    componentsPath: '/stripe_components',
    jsonPath: '/themes_json/stripe_theme.json',
    theme: stripeTheme as any,
  },
  {
    id: 'google-material',
    name: 'Google Material Design',
    description: 'Google Material Design 3.0을 기반으로 한 모던하고 직관적인 디자인 시스템입니다. 동적인 색상 시스템과 개인화된 사용자 경험을 제공합니다.',
    category: 'modern',
    preview: {
      primaryColor: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(248, 250, 252)',
      textColor: 'rgb(33, 33, 33)',
      accentColor: 'rgb(26, 115, 232)',
    },
    features: [
      'Material Design 3.0 지원',
      'Google Sans 폰트 시스템',
      '동적 색상 시스템',
      'Material You 개인화',
      '고도 시스템 기반 그림자',
      '접근성 최적화'
    ],
    componentsPath: '/google-material_components',
    jsonPath: '/themes_json/google_material_theme.json',
    theme: googleMaterialTheme as any,
  },
  {
    id: 'github',
    name: 'GitHub Design System',
    description: 'GitHub.com의 클린하고 개발자 친화적인 디자인 시스템을 기반으로 한 테마입니다. 코드 중심의 인터페이스와 직관적인 네비게이션이 특징입니다.',
    category: 'modern',
    preview: {
      primaryColor: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(246, 248, 250)',
      textColor: 'rgb(31, 35, 40)',
      accentColor: 'rgb(9, 105, 218)',
    },
    features: [
      '개발자 친화적 디자인',
      '시스템 폰트 스택',
      'GitHub 블루 액센트',
      '깔끔한 보더 시스템',
      '코드 중심 인터페이스',
      '직관적인 네비게이션'
    ],
    componentsPath: '/github_components',
    jsonPath: '/themes_json/github_theme.json',
    theme: githubTheme as any,
  },
  {
    id: 'notion',
    name: 'Notion Design System',
    description: 'Notion.so의 미니멀하고 생산성 중심의 디자인 시스템을 기반으로 한 테마입니다. 읽기 편한 타이포그래피와 집중을 방해하지 않는 UI가 특징입니다.',
    category: 'minimal',
    preview: {
      primaryColor: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(251, 251, 250)',
      textColor: 'rgb(55, 53, 47)',
      accentColor: 'rgb(35, 131, 226)',
    },
    features: [
      '미니멀 디자인',
      'Inter 폰트 시스템',
      '생산성 중심 UI',
      'Subtle 그림자 효과',
      '읽기 편한 타이포그래피',
      '집중력 향상 디자인'
    ],
    componentsPath: '/notion_components',
    jsonPath: '/themes_json/notion_theme.json',
    theme: notionTheme as any,
  },
];

// Get theme by ID
export const getThemeById = (id: string): ThemeInfo | undefined => {
  return THEMES.find(theme => theme.id === id);
};

// Get themes by category
export const getThemesByCategory = (category: string): ThemeInfo[] => {
  return THEMES.filter(theme => theme.category === category);
};

// Get all theme categories with themes
export const getThemeCategories = (): ThemeCategory[] => {
  const categories: Record<string, ThemeCategory> = {};
  
  THEMES.forEach(theme => {
    if (!categories[theme.category]) {
      categories[theme.category] = {
        id: theme.category,
        name: getCategoryName(theme.category),
        description: getCategoryDescription(theme.category),
        themes: [],
      };
    }
    categories[theme.category].themes.push(theme);
  });

  return Object.values(categories);
};

// Helper functions for category metadata
const getCategoryName = (category: string): string => {
  const names: Record<string, string> = {
    modern: 'Modern',
    classic: 'Classic',
    minimal: 'Minimal',
    bold: 'Bold',
    corporate: 'Corporate',
    creative: 'Creative',
  };
  return names[category] || category;
};

const getCategoryDescription = (category: string): string => {
  const descriptions: Record<string, string> = {
    modern: '최신 디자인 트렌드를 반영한 현대적인 테마들',
    classic: '시간이 지나도 변하지 않는 클래식한 디자인',
    minimal: '불필요한 요소를 제거한 미니멀 디자인',
    bold: '강렬하고 임팩트 있는 디자인',
    corporate: '비즈니스와 기업 환경에 적합한 디자인',
    creative: '창의적이고 실험적인 디자인 접근',
  };
  return descriptions[category] || '';
};