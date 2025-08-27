# 🎨 새로운 테마 추가 가이드

CSS 오버라이드 방식을 사용하여 5단계로 간편하게 새 테마를 추가할 수 있습니다.

## 📋 5단계 테마 추가 프로세스

### 1️⃣ 테마 JSON 파일 생성

`themes_json/[테마명]_theme.json` 파일을 생성합니다.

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

### 2️⃣ 테마 CSS 파일 생성

`styles/[테마명]-theme.css` 파일을 생성합니다.

```css
/* [테마명] Theme - 완전 독립적인 CSS */

/* Body-level 테마 override */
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
  --[테마명]-success: rgb(40, 167, 69);
  --[테마명]-warning: rgb(255, 193, 7);
  --[테마명]-error: rgb(220, 53, 69);
  
  /* 기본 스타일 */
  background-color: var(--[테마명]-bg-primary);
  color: var(--[테마명]-text-primary);
  font-family: "테마 폰트", sans-serif;
}

/* Linear 컴포넌트 오버라이드 */

/* 버튼 스타일 오버라이드 */
.[테마명]-theme-root button,
.[테마명]-theme-body button {
  border-radius: 8px !important; /* 테마별 border-radius */
  font-family: "테마 폰트", sans-serif !important;
  font-weight: 500 !important;
  transition: all 0.2s ease !important;
}

/* Tailwind 토큰 remap */
.[테마명]-theme-root .bg-surface-elevated,
.[테마명]-theme-body .bg-surface-elevated { 
  background-color: var(--[테마명]-bg-elevated) !important; 
}
.[테마명]-theme-root .text-text-primary,
.[테마명]-theme-body .text-text-primary { 
  color: var(--[테마명]-text-primary) !important; 
}
.[테마명]-theme-root .text-primary-accent,
.[테마명]-theme-body .text-primary-accent { 
  color: var(--[테마명]-accent) !important; 
}

/* 카드 스타일 오버라이드 */
.[테마명]-theme-root .card,
.[테마명]-theme-body .card {
  background-color: var(--[테마명]-bg-primary) !important;
  border: 1px solid var(--[테마명]-border) !important;
  border-radius: 12px !important; /* 테마별 border-radius */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
}

/* 뱃지 스타일 오버라이드 */
.[테마명]-theme-root .badge-default {
  background-color: var(--[테마명]-accent) !important;
  color: white !important;
}

.[테마명]-theme-root .badge-success {
  background-color: var(--[테마명]-success) !important;
  color: white !important;
}

/* 추가적인 컴포넌트 스타일들... */
```

### 3️⃣ 테마 등록

`lib/themes.ts`에 새 테마를 추가합니다.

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
      background: 'rgb(255, 255, 255)',
      text: 'rgb(0, 0, 0)',
      accent: 'rgb(0, 123, 255)'
    },
    features: ['Feature 1', 'Feature 2'],
    componentsPath: '/[테마명]_components',
    jsonPath: '/themes_json/[테마명]_theme.json',
    theme: newTheme as any,
  },
];
```

### 4️⃣ 컴포넌트 데모 페이지 생성

`app/[테마명]_components/page.tsx` 파일을 생성합니다.

```typescript
'use client';

import React from 'react';
import '../../styles/[테마명]-theme.css';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  // 필요한 모든 컴포넌트 import
} from '@/components';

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
      {/* 헤더 */}
      <header style={{ padding: '20px 0', borderBottom: '1px solid var(--[테마명]-border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h4" style={{ color: 'var(--[테마명]-accent)' }}>
              테마 이름
            </Typography>
          </nav>
        </div>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* 히어로 섹션 */}
        <section style={{ textAlign: 'center', padding: '80px 0' }}>
          <Typography variant="h1" className="mb-6">테마 타이틀</Typography>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Button variant="primary" size="lg">시작하기</Button>
            <Button variant="outline" size="lg">더 알아보기</Button>
          </div>
        </section>

        {/* 컴포넌트 섹션들 - Apple/Stripe 페이지를 참고하여 추가 */}
      </div>
    </div>
  );
};

export default [테마명]ComponentsDemo;
```

### 5️⃣ 메인 페이지에서 테스트

1. 개발 서버 실행: `npm run dev`
2. 메인 페이지에서 새 테마 확인: http://localhost:3000
3. 테마 컴포넌트 페이지 확인: http://localhost:3000/[테마명]_components

## 🎯 테마별 차이점 비교

현재 구현된 3개 테마를 비교해보세요:

| 테마 | URL | 특징 |
|------|-----|------|
| **Linear** | `/linear_components` | 다크 모드, Inter 폰트, 30px/8px 버튼 반경 |
| **Apple** | `/apple_components` | 화이트 모드, SF Pro Display, 12px 버튼 반경 |
| **Stripe** | `/stripe_components` | 화이트 모드, 시스템 폰트, 6px 버튼 반경 |

## 🛠️ 추천 테마 아이디어

- **Google Material**: Material Design 3.0 스타일
- **GitHub**: GitHub.com의 모던한 디자인
- **Notion**: 노션의 클린한 인터페이스
- **Discord**: 다크 모드 기반 게이밍 UI
- **Figma**: 디자인 툴의 세련된 인터페이스

## 🔧 팁 & 주의사항

### ✅ 해야 할 것
- CSS 변수를 활용하여 색상 일관성 유지
- `!important`를 사용하여 기존 스타일 오버라이드
- 모든 Tailwind 토큰을 테마 색상으로 리맵핑
- 테마별 고유한 폰트와 border-radius 적용

### ❌ 하지 말아야 할 것
- 새로운 컴포넌트 파일 생성 (기존 Linear 컴포넌트 재사용)
- Tailwind 클래스 직접 수정
- CSS 파일에서 절대 경로 사용

## 📦 완료 체크리스트

- [ ] 테마 JSON 파일 생성
- [ ] 테마 CSS 파일 생성 및 모든 컴포넌트 스타일 오버라이드
- [ ] `lib/themes.ts`에 테마 등록
- [ ] 컴포넌트 데모 페이지 생성
- [ ] 메인 페이지에서 테마 카드 확인
- [ ] 모든 컴포넌트가 테마에 맞게 스타일링되는지 확인
- [ ] 다른 테마로 전환해도 충돌 없는지 테스트

이 가이드를 따르면 **30분 이내**에 새로운 테마를 추가할 수 있습니다! 🚀