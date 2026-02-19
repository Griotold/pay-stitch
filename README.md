# pay-stitch

Google Stitch에서 디자인한 UI를 Claude Code + MCP로 Next.js 컴포넌트로 변환한 실습 프로젝트.

---

## 개요

Stitch MCP를 Claude Code에 연결해 디자인 스크린을 직접 읽고, Next.js + Tailwind CSS v4 코드로 변환하는 워크플로우를 실습한다.

```
Stitch 디자인 → Claude Code (MCP) → Next.js 컴포넌트
```

---

## 페이지 구성

| 경로 | 스크린 | 설명 |
|------|--------|------|
| `/` | 카드 결제 페이지 | 카드 정보 입력, 결제 수단 선택, 약관 동의 |
| `/complete` | 결제 완료 페이지 | 결제 영수증, 인쇄 기능, 초록색 성공 테마 |
| `/dashboard` | 결제 관리 대시보드 | 사이드바 레이아웃, 거래 내역 테이블, 통계 카드 |

---

## 주요 기능

- **라이트/다크 모드** — 클래스 기반 전환 (`dark` class on `<html>`), localStorage에 설정 저장, 새로고침 시 깜빡임(flash) 없음
- **반응형 레이아웃** — 모바일/태블릿/데스크탑 대응
- **영수증 인쇄** — `/complete` 페이지에서 `window.print()`, `print:hidden`으로 불필요한 UI 숨김
- **실시간 검색 필터** — 대시보드 거래 테이블에서 항목명/설명 검색
- **모바일 사이드바** — 대시보드에서 오버레이 방식의 모바일 사이드바 토글

---

## 기술 스택

| 항목 | 내용 |
|------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Font | Manrope, Noto Sans KR (next/font/google) |
| Icons | Material Symbols Outlined |
| Design | Google Stitch |

---

## 프로젝트 구조

```
app/
├── components/
│   └── ThemeProvider.tsx   # 다크모드 Context + useTheme 훅
├── complete/
│   └── page.tsx            # 결제 완료 페이지
├── dashboard/
│   └── page.tsx            # 결제 관리 대시보드
├── globals.css             # Tailwind v4 테마 설정, 다크모드 variant
├── layout.tsx              # 폰트, Material Symbols, ThemeProvider 적용
└── page.tsx                # 카드 결제 페이지
docs/
└── STITCH_SETUP.md         # Stitch MCP 연결 세팅 가이드
```

---

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인.

---

## Stitch MCP 세팅

Claude Code에서 Stitch를 MCP로 연결하는 방법은 아래 가이드를 참고한다.

**[docs/STITCH_SETUP.md](./docs/STITCH_SETUP.md)**

gcloud CLI 설치, Google 인증, API 키 발급, MCP 등록, 트러블슈팅까지 전체 과정이 정리되어 있다.

---

## 다크모드 구현 방식

Tailwind CSS v4에서 클래스 기반 다크모드를 사용하려면 `@custom-variant` 설정이 필요하다.

```css
/* globals.css */
@custom-variant dark (&:is(.dark *));
```

새로고침 시 테마 깜빡임을 막기 위해 `layout.tsx`의 `<head>`에 동기 스크립트를 삽입한다.

```ts
// layout.tsx
<script dangerouslySetInnerHTML={{
  __html: `
    try {
      const saved = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (saved === 'dark' || (!saved && prefersDark)) {
        document.documentElement.classList.add('dark');
      }
    } catch {}
  `,
}} />
```
