# CLAUDE.md

이 파일은 Claude Code (claude.ai/code)가 이 저장소에서 작업할 때 참고할 가이드라인을 제공합니다.

## 프로젝트 개요

Homepage Theme Catcher는 다양한 웹사이트의 디자인 시스템을 분석하고, 이를 재사용 가능한 React 컴포넌트로 구현한 테마 컬렉션입니다. 각 테마는 완전한 컴포넌트 라이브러리와 JSON 형태의 디자인 토큰을 제공합니다.

## 기술 스택

- **프레임워크**: Next.js 14+ with App Router
- **언어**: TypeScript
- **스타일링**: Tailwind CSS + 독립적인 테마 CSS
- **상태 관리**: Zustand
- **컴포넌트 시스템**: Class Variance Authority (CVA)
- **테마 관리**: JSON 기반 디자인 토큰 + CSS 오버라이드

## 개발 명령어

```bash
# 개발 서버 시작
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start

# 린팅
npm run lint

# 타입 체킹
npx tsc --noEmit

# 의존성 설치
npm install
```

## 아키텍처 개요

### 멀티 테마 시스템 아키텍처

#### 테마 독립성 철학
각 테마는 완전히 독립적이며 교차 오염이 없습니다. 현재 지원하는 테마:
- **Linear 테마**: 다크 모던 디자인 (기본)
- **Apple Korea 테마**: Apple.com/kr에서 영감받은 화이트 디자인
- **Stripe 테마**: Stripe에서 영감받은 깔끔한 디자인
- **Google Material 테마**: Material Design 3.0 기반
- **GitHub 테마**: 개발자 친화적인 GitHub 스타일
- **Notion 테마**: 미니멀한 생산성 중심 디자인

#### 테마 격리 시스템
- **독립적인 CSS 파일**: 각 테마는 고유한 CSS 파일 (`styles/[theme]-theme.css`)
- **Linear 컴포넌트 재사용**: 모든 테마가 동일한 Linear 컴포넌트 사용
- **Body 레벨 오버라이드**: body 클래스 전환을 통한 완전 격리
- **제로 의존성**: 테마 간 스타일 공유 없음

### 프로젝트 구조
```
├── app/                     # Next.js App Router 페이지
│   ├── page.tsx            # 메인 테마 허브 페이지
│   └── [theme]_components/ # 테마별 컴포넌트 데모
├── components/             # 재사용 가능한 UI 컴포넌트
│   ├── ui/                 # Linear 테마 (기본) 컴포넌트
│   ├── layout/             # 레이아웃 컴포넌트
│   ├── navigation/         # 내비게이션 컴포넌트
│   └── theme/              # 테마 관리 컴포넌트
├── styles/                 # 테마별 CSS 파일
│   ├── apple-theme.css     # Apple Korea 테마 스타일
│   ├── stripe-theme.css    # Stripe 테마 스타일
│   ├── google-material-theme.css  # Google Material 테마 스타일
│   ├── github-theme.css    # GitHub 테마 스타일
│   └── notion-theme.css    # Notion 테마 스타일
├── stores/                 # Zustand 상태 저장소
├── lib/                    # 유틸리티 함수 및 설정
├── types/                  # TypeScript 타입 정의
├── themes_json/            # 테마 JSON 파일
└── public/                 # 정적 자산
```

## 🎨 새로운 테마 추가하기 (5단계 가이드)

### 1단계: 테마 JSON 파일 생성

`themes_json/[테마명]_theme.json` 파일을 생성합니다:

```json
{
  "theme": {
    "name": "테마 이름",
    "version": "1.0.0",
    "description": "테마 설명"
  },
  "colors": {
    "primary": {
      "background": "rgb(255, 255, 255)",
      "foreground": "rgb(0, 0, 0)",
      "accent": "rgb(0, 123, 255)"
    },
    "surface": {
      "default": "rgb(255, 255, 255)",
      "elevated": "rgb(248, 248, 248)",
      "card": "rgb(250, 250, 250)"
    },
    "text": {
      "primary": "rgb(0, 0, 0)",
      "secondary": "rgb(108, 117, 125)"
    },
    "semantic": {
      "success": "rgb(40, 167, 69)",
      "warning": "rgb(255, 193, 7)",
      "error": "rgb(220, 53, 69)"
    }
  }
}
```

### 2단계: 독립적인 CSS 시스템 생성

`styles/[테마명]-theme.css` 파일을 생성합니다:

```css
/* [테마명] Theme - 완전 독립적인 CSS */

/* Body 레벨 테마 오버라이드 */
.[테마명]-theme-body {
  font-family: "테마 폰트", sans-serif !important;
  background-color: rgb(255, 255, 255) !important;
  color: rgb(0, 0, 0) !important;
  margin: 0;
  padding: 0;
}

.[테마명]-theme-root,
.[테마명]-theme-body {
  /* 테마 색상 변수 */
  --[테마명]-bg-primary: rgb(255, 255, 255);
  --[테마명]-text-primary: rgb(0, 0, 0);
  --[테마명]-accent: rgb(0, 123, 255);
  --[테마명]-border: rgb(229, 231, 235);
  
  /* 기본 스타일 */
  background-color: var(--[테마명]-bg-primary);
  color: var(--[테마명]-text-primary);
  font-family: "테마 폰트", sans-serif;
}

/* Linear 컴포넌트 오버라이드 */
.[테마명]-theme-root button,
.[테마명]-theme-body button {
  border-radius: 8px !important;
  font-family: "테마 폰트", sans-serif !important;
  font-weight: 500 !important;
}

/* Tailwind 토큰 리맵핑 */
.[테마명]-theme-root .text-text-primary,
.[테마명]-theme-body .text-text-primary { 
  color: var(--[테마명]-text-primary) !important; 
}

/* 추가 컴포넌트 스타일들... */
```

### 3단계: lib/themes.ts에 테마 등록

```typescript
import newTheme from '../themes_json/[테마명]_theme.json';

export const THEMES: ThemeInfo[] = [
  // 기존 테마들...
  {
    id: '[테마명]',
    name: '테마 이름',
    description: '테마 설명',
    category: 'modern', // 또는 다른 카테고리
    preview: {
      primaryColor: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(248, 248, 248)',
      textColor: 'rgb(0, 0, 0)',
      accentColor: 'rgb(0, 123, 255)',
    },
    features: ['특징 1', '특징 2'],
    componentsPath: '/[테마명]_components',
    jsonPath: '/themes_json/[테마명]_theme.json',
    theme: newTheme as any,
  },
];
```

### 4단계: 컴포넌트 데모 페이지 생성

`app/[테마명]_components/page.tsx` 파일을 생성합니다:

```typescript
'use client';

import React from 'react';
import '../../styles/[테마명]-theme.css';
import { Button, Card, Typography, Input, Badge } from '@/components';

const [테마명]ComponentsDemo = () => {
  React.useEffect(() => {
    // 테마 적용
    document.body.classList.add('[테마명]-theme-body');
    return () => {
      document.body.classList.remove('[테마명]-theme-body');
    };
  }, []);

  return (
    <div className="[테마명]-theme-root">
      {/* 기존 Linear 컴포넌트들을 그대로 사용 */}
      <Typography variant="h1">테마 제목</Typography>
      <Button variant="primary">테스트 버튼</Button>
      {/* 더 많은 컴포넌트들... */}
    </div>
  );
};

export default [테마명]ComponentsDemo;
```

### 5단계: 테스트 및 확인

1. `npm run dev` 실행
2. http://localhost:3000 에서 새 테마 카드 확인
3. http://localhost:3000/[테마명]_components 에서 컴포넌트 확인

## 현재 지원하는 테마들

### Linear 디자인 시스템 (기본)
- 기본 배경: `rgb(8, 9, 10)` (거의 검정)
- 높은 표면: `rgb(20, 21, 22)`
- 기본 텍스트: `rgb(247, 248, 248)` (거의 흰색)
- 보조 텍스트: `rgb(138, 143, 152)` (흐림)
- 기본 폰트: Inter Variable 및 fallback
- 제목 굵기: 대부분 제목에 510 (medium)
- 버튼: 기본 액션 30px border-radius, 보조 8px
- 백드롭 블러 효과: `blur(20px)` 및 `0.8` 투명도

### Apple Korea 테마
- 기본 배경: `rgb(255, 255, 255)` (순백)
- 기본 텍스트: `rgb(29, 29, 31)` (Apple 다크 그레이)
- 보조 텍스트: `rgb(110, 110, 115)` (흐린 그레이)
- 액센트 색상: `rgb(0, 113, 227)` (Apple 블루)
- 기본 폰트: SF Pro Display 및 Apple fallback
- 버튼: 12px border-radius (Apple 시그니처 둥근 스타일)
- apple.com/kr에서 영감받은 깔끔하고 미니멀한 디자인

### Stripe 테마
- 기본 배경: `rgb(255, 255, 255)` (순백)
- 기본 텍스트: `rgb(13, 16, 23)` (진한 그레이)
- 액센트 색상: `rgb(99, 91, 255)` (보라색)
- 기본 폰트: 시스템 폰트 스택
- 버튼: 6px border-radius
- 전문적이고 신뢰감 있는 금융 서비스 디자인

### Google Material 테마
- 기본 배경: `rgb(255, 255, 255)` (순백)
- 기본 텍스트: `rgb(33, 33, 33)` (Material 다크 그레이)
- 액센트 색상: `rgb(26, 115, 232)` (Google 블루)
- 기본 폰트: Google Sans 및 Roboto
- 버튼: 8px border-radius, 고도 시스템 그림자
- Material Design 3.0 원칙 기반

### GitHub 테마
- 기본 배경: `rgb(255, 255, 255)` (순백)
- 기본 텍스트: `rgb(31, 35, 40)` (GitHub 다크 그레이)
- 액센트 색상: `rgb(9, 105, 218)` (GitHub 블루)
- 기본 폰트: 시스템 폰트 스택
- 버튼: 6px border-radius, 깔끔한 보더
- 개발자 친화적인 깔끔한 디자인

### Notion 테마
- 기본 배경: `rgb(255, 255, 255)` (순백)
- 기본 텍스트: `rgb(55, 53, 47)` (Notion 다크 그레이)
- 액센트 색상: `rgb(35, 131, 226)` (Notion 블루)
- 기본 폰트: Inter
- 버튼: 3px border-radius, subtle 그림자
- 미니멀하고 생산성 중심 디자인

## 사용 가능한 UI 컴포넌트

### 핵심 컴포넌트
- **Button**: 다양한 크기의 primary, secondary, outline, ghost 변형
- **Card**: 유연한 콘텐츠 섹션이 있는 default, elevated, outline 변형
- **Typography**: 의미론적 변형이 있는 포괄적인 텍스트 시스템
- **Input/Textarea/Select**: 일관된 스타일링이 있는 폼 컨트롤

### 데이터 표시
- **Badge**: 다양한 변형의 상태 표시기 (success, warning, error 등)
- **Avatar**: fallback 지원 및 다양한 크기의 사용자 아바타
- **Table**: header, body, footer 섹션이 있는 완전한 테이블 시스템

### 폼 컨트롤
- **Checkbox**: 라벨 지원이 있는 controlled/uncontrolled 체크박스
- **Radio/RadioGroup**: 적절한 상태 관리가 있는 라디오 버튼 그룹
- **Switch**: 크기 변형 및 적절한 a11y가 있는 토글 스위치

### 피드백
- **Alert**: title/description 변형이 있는 상황별 알림
- **Modal**: header, content, footer 섹션이 있는 기본 모달 컴포넌트
- **AlertDialog**: 단일 액션이 있는 간단한 알림 대화상자
- **ConfirmDialog**: confirm/cancel 액션 및 modeless 지원이 있는 확인 대화상자

### 레이아웃 및 내비게이션
- **Header/Footer**: 페이지 구조 컴포넌트
- **Navigation**: 활성 상태가 있는 수평 및 수직 내비게이션
- **Breadcrumb**: 내비게이션 breadcrumb
- **Sidebar**: 중첩 항목이 있는 접을 수 있는 사이드바
- **Hero**: 랜딩 페이지 히어로 섹션
- **Container**: max-width 제약이 있는 콘텐츠 래퍼
- **Tabs**: 다양한 변형이 있는 탭 시스템

### 미디어 및 구성
- **Carousel**: 표시기, 화살표, 키보드 내비게이션이 있는 자동 재생 캐러셀
- **CardWithImage**: Next.js Image 최적화가 통합된 향상된 카드 컴포넌트

## 유효성 검사 시스템

### Zod를 사용한 테마 유효성 검사
모든 테마 JSON 파일은 디자인 시스템 전반에 걸친 일관성과 정확성을 보장하기 위해 포괄적인 Zod 스키마를 사용하여 유효성을 검사합니다.

#### 핵심 유효성 검사 함수
```typescript
import { validateTheme, validateSafe, validateStrict } from '@/lib/schemas';
import { themeValidator } from '@/lib/theme-validator';
import { useValidation } from '@/lib/validation';

// 전체 테마 유효성 검사 (안전한 파싱)
const result = validateTheme(themeData);

// 엄격한 오류 던지기로 유효성 검사
const validTheme = validateStrict(ThemeSchema, themeData);

// 특정 테마 섹션 유효성 검사
const colorsResult = themeValidator.validateColors(themeData.colors);
const typographyResult = themeValidator.validateTypography(themeData.typography);
const componentsResult = themeValidator.validateComponents(themeData.components);
const layoutResult = themeValidator.validateLayout(themeData.layout);
const effectsResult = themeValidator.validateEffects(themeData.effects);
```

#### 테마 파일 유효성 검사
```typescript
import { validateThemeFile, formatValidationErrors } from '@/lib/validation';

// 상세한 오류 보고로 테마 파일 유효성 검사
const validation = validateThemeFile(themeData);
if (!validation.success) {
  const errors = formatValidationErrors(validation.error);
  console.error('테마 유효성 검사 실패:', errors);
}
```

### 컴포넌트 Prop 유효성 검사
컴포넌트에는 여러 접근 방식을 통한 개발 모드에서의 런타임 prop 유효성 검사가 포함됩니다:

#### React Hook 유효성 검사
```typescript
import { CarouselPropsSchema } from '@/lib/schemas';
import { useValidation } from '@/lib/validation';

// 컴포넌트에서 - prop을 유효성 검사하고 개발 중 경고 로그
function Carousel(props) {
  useValidation(CarouselPropsSchema, props, 'Carousel');
  // 컴포넌트 구현...
}
```

### 사용 가능한 스키마

#### 테마 구조 스키마
- `ThemeSchema`: 모든 섹션을 포함한 완전한 테마 구조 유효성 검사
- `Colors`: 의미론적 색상 그룹이 있는 색상 팔레트 유효성 검사
- `Typography`: 폰트 패밀리, 제목, 본문 텍스트, 링크 스타일
- `Components`: 컴포넌트별 스타일링 (버튼, 카드 등)
- `Layout`: 간격, 중단점, max-width 구성
- `Effects`: 그림자, 블러 효과, border radius 설정
- `Usage`: 테마 메타데이터 및 분류

#### 컴포넌트 Prop 스키마
- `ButtonPropsSchema`: 버튼 컴포넌트 prop (variant, size, radius, disabled)
- `CarouselPropsSchema`: 캐러셀 컴포넌트 prop (slides, autoPlay, indicators, arrows)
- `CardWithImagePropsSchema`: 향상된 카드 prop (image, content sections)
- `AlertDialogPropsSchema`: 알림 대화상자 prop (title, description, action)
- `ConfirmDialogPropsSchema`: 확인 대화상자 prop (confirm/cancel actions)
- `BadgePropsSchema`: 뱃지 컴포넌트 prop (variant, size)
- `AvatarPropsSchema`: 아바타 컴포넌트 prop (size variations)
- `SwitchPropsSchema`: 스위치 컴포넌트 prop (size, label, checked state)
- `TabsPropsSchema`: 탭 컴포넌트 prop (value, change handlers)

## 예제 컴포넌트

### 사용 예제
미리 구축된 예제 컴포넌트는 다양한 사용 패턴을 보여줍니다:

```typescript
import { CarouselExamples, DialogExamples } from '@/components/examples';

// 포괄적인 캐러셀 사용 패턴
<CarouselExamples />

// 대화상자 컴포넌트 패턴 및 상호작용
<DialogExamples />
```

## 개발 참고사항

### 컴포넌트 디자인 원칙
- **테마 독립성**: 테마 간 공유 스타일링 의존성 없음
- **컴포넌트 재사용**: 모든 테마가 동일한 Linear 컴포넌트 사용
- **CSS 스코핑**: 테마별 클래스 접두사 (`.linear-*`, `.apple-*`, `.stripe-*`)
- **TypeScript 인터페이스**: 테마 간 일관된 prop 인터페이스
- **반응형 디자인**: 모든 테마에 mobile-first 접근
- **접근성**: 적절한 의미론적 HTML 및 a11y 속성

### 개발 가이드라인
- 테마 JSON 파일은 확립된 TypeScript 인터페이스를 따르고 Zod 유효성 검사를 통과해야 함
- 테마 토큰 액세스를 위해 `getThemeColor()`, `getThemeSpacing()` 유틸리티 사용
- 컴포넌트 변형은 테마 디자인 철학과 일치해야 함
- 모든 컴포넌트에는 개발 시간 prop 유효성 검사 포함
- 모든 컴포넌트 데모에서 새 테마를 항상 테스트
- 일관된 명명 유지: 데모 페이지용 `[themeName]_components`
- 새 테마나 컴포넌트를 만들 때 유효성 검사 유틸리티 사용

### 색상 형식 유효성 검사
색상은 특정 형식을 따라야 합니다:
- RGB: `rgb(255, 255, 255)` 또는 `rgba(255, 255, 255, 0.8)`
- Hex: `#ffffff` 또는 `#fff`
- HSL: `hsl(360, 100%, 50%)` 또는 `hsla(360, 100%, 50%, 0.8)`
- CSS 변수: `var(--color-name)`

### 컴포넌트 유효성 검사 모범 사례
- 개발 중 런타임 prop 유효성 검사를 위해 `useValidation` 훅 사용
- 새 테마를 등록하기 전에 테마 파일 유효성 검사
- 테마 정확성이 중요할 때 엄격한 유효성 검사 (`validateStrict`) 사용
- 사용자 친화적 표시를 위해 유효성 검사 오류 형식 지정
- 성능을 위해 개발 환경에서만 유효성 검사 활성화

## 추천 테마 아이디어

향후 추가할 수 있는 테마들:
- **Discord**: 다크 모드 기반 게이밍 UI
- **Figma**: 디자인 툴의 세련된 인터페이스
- **Slack**: 팀 커뮤니케이션에 최적화된 디자인
- **Twitter/X**: 소셜 미디어 플랫폼 스타일
- **Airbnb**: 여행 및 숙박 서비스 디자인

새 테마를 추가할 때는 위의 5단계 가이드를 따르면 **30분 이내**에 완성할 수 있습니다! 🚀