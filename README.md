# Wedding Mate

커뮤니티형 웨딩 정보 플랫폼 MVP입니다. 웨딩홀/스몰웨딩 장소 탐색과 예비부부 커뮤니티를 결합해, 포트폴리오에서 실무형 프론트엔드 설계와 구현 역량이 보이도록 만드는 것을 목표로 합니다.

## 기술 스택

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui 스타일 컴포넌트
- Supabase Auth / Database / Storage
- TanStack Query
- Zustand
- React Hook Form
- Zod
- date-fns
- Vercel

## 전체 프로젝트 구조 제안

```txt
src/
  app/
    page.tsx
    venues/
      page.tsx
      [id]/page.tsx
    compare/page.tsx
    community/
      page.tsx
      new/page.tsx
      [id]/page.tsx
    my/page.tsx
    admin/
      page.tsx
      venues/
      posts/
      reports/
    sign-in/page.tsx
    sign-up/page.tsx
  components/
    common/
    ui/
    venue/
    community/
    admin/
  features/
    auth/
    venues/
    community/
    compare/
    admin/
  lib/
    supabase/
    utils.ts
  stores/
  types/
supabase/
  schema.sql
```

## 1차 구현 범위

- Next.js App Router 기본 세팅
- Tailwind CSS 및 shadcn/ui 스타일 토큰 세팅
- Supabase 브라우저/서버 클라이언트 준비
- Supabase 테이블 SQL 초안 작성
- Venue / Community / Database 타입 정의
- 더미 venue 데이터 기반 메인 페이지 구현
- venue 목록 페이지 구현
- React Hook Form + Zod 기반 필터 폼
- TanStack Query 기반 venue 목록 로딩/에러/빈 상태
- URL query string과 필터 상태 동기화
- Zustand 비교함 스토어 초안

## 실행

```bash
npm install
npm run dev
```

PowerShell 실행 정책 때문에 `npm`이 막히면 Windows에서는 아래처럼 실행할 수 있습니다.

```bash
npm.cmd install
npm.cmd run dev
```

## 환경 변수

`.env.example`을 참고해 Supabase 프로젝트 값을 설정합니다.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## 다음 구현 후보

- 장소 상세 페이지와 예상 견적 계산기
- Supabase venue 조회 API 연결
- Supabase Auth 기반 로그인/회원가입
- 찜하기 낙관적 업데이트
- 비교함 페이지
- 커뮤니티 CRUD, 댓글, 좋아요
- 관리자 role 기반 접근 제한

## 트러블슈팅

### PowerShell에서 npm 실행이 막히는 경우

`npm.ps1` 실행 정책 문제일 수 있습니다. 프로젝트 작업 중에는 `npm.cmd`를 사용하면 동일한 npm 명령을 실행할 수 있습니다.

### Supabase 환경 변수가 없는 경우

현재 1차 화면은 더미 데이터를 사용하므로 실행 가능하지만, Supabase 클라이언트를 직접 호출하는 기능은 `.env.local` 설정 후 사용할 수 있습니다.
