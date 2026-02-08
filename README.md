# IEUM Website

IEUM 앱 소개를 위한 정적 웹사이트입니다.

## 기술 스택

- React 18
- TypeScript
- Vite

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## Vercel 배포

### 방법 1: Git 연동 (권장)

1. GitHub에 이 프로젝트를 푸시합니다
2. [Vercel](https://vercel.com)에 접속하여 로그인
3. "New Project" 클릭
4. GitHub 저장소 연결
5. Framework Preset: **Vite** 선택
6. "Deploy" 클릭

### 방법 2: Vercel CLI

```bash
# Vercel CLI 설치
npm install -g vercel

# 배포
vercel
```

## 프로젝트 구조

```
ieum-website/
├── public/
│   └── ieum-logo.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Screenshots.tsx
│   │   ├── TechStack.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 라이선스

MIT License


