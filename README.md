# 공동구매 모집 플랫폼

공동구매를 등록하고, 목록을 확인하고, 참여할 수 있는 풀스택 웹 애플리케이션입니다.

## 기술 스택

| 구분 | 기술 |
|------|------|
| Backend | Laravel (PHP 8.2+) + SQLite |
| Frontend | React 19 + Vite 8 + Tailwind CSS 4 |
| HTTP Client | Axios |
| Routing | React Router v7 |

## 사전 요구사항

- **PHP** 8.2 이상
- **Composer** 2.x
- **Node.js** 18 이상
- **npm** 9 이상

## 설치 및 실행

### 1. 저장소 클론

```bash
git clone https://github.com/kagla/group-buy-recruitment-platform.git
cd group-buy-recruitment-platform
```

### 2. 백엔드 설정

```bash
cd backend

# 의존성 설치
composer install

# 환경 설정 파일 복사
cp .env.example .env

# 앱 키 생성
php artisan key:generate

# SQLite 데이터베이스 파일 생성
touch database/database.sqlite

# 마이그레이션 실행 (더미 데이터 포함)
php artisan migrate --seed

# 개발 서버 실행
php artisan serve
```

백엔드 서버가 http://localhost:8000 에서 실행됩니다.

### 3. 프론트엔드 설정

새 터미널을 열고:

```bash
cd frontend

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

프론트엔드 개발 서버가 http://localhost:5173 에서 실행됩니다.

### 4. 접속

브라우저에서 http://localhost:5173 을 열면 애플리케이션을 사용할 수 있습니다.

> **참고**: 백엔드(8000)와 프론트엔드(5173) 서버가 모두 실행 중이어야 합니다.

## 사용법

### 공동구매 목록 보기

- 메인 페이지에서 등록된 공동구매 목록을 카드 형태로 확인할 수 있습니다.
- 각 카드에는 상품 이미지, 제목, 참여 현황(프로그레스 바), 마감일, 상태 배지가 표시됩니다.
- 상태 배지: **모집중**(초록), **마감**(회색), **성공**(파랑)

### 공동구매 등록하기

1. 목록 상단의 **"+ 새 공동구매 만들기"** 버튼을 클릭합니다.
2. 상품명, 설명, 이미지 URL(선택), 목표 인원, 마감일을 입력합니다.
3. **"공동구매 등록하기"** 버튼을 클릭하면 목록 페이지로 이동합니다.

### 공동구매 참여하기

1. 목록에서 참여하고 싶은 공동구매 카드를 클릭합니다.
2. 상세 페이지에서 정보를 확인하고 **"참여하기"** 버튼을 클릭합니다.
3. 참여 인원이 실시간으로 반영되며, 목표 인원 달성 시 자동으로 마감됩니다.

## API 엔드포인트

| Method | URL | 설명 |
|--------|-----|------|
| GET | `/api/group-buys` | 전체 목록 조회 (최신순, 마감일 자동 처리) |
| POST | `/api/group-buys` | 새 공동구매 생성 |
| GET | `/api/group-buys/{id}` | 특정 공동구매 상세 조회 |
| POST | `/api/group-buys/{id}/join` | 공동구매 참여 (인원 +1) |

### POST /api/group-buys 요청 예시

```json
{
  "title": "공동구매 상품명",
  "description": "상품 설명",
  "image_url": "https://example.com/image.jpg",
  "target_count": 10,
  "deadline": "2026-04-30"
}
```

## 프로젝트 구조

```
group-buy-recruitment-platform/
├── backend/                  # Laravel API 서버
│   ├── app/
│   │   ├── Http/Controllers/GroupBuyController.php
│   │   └── Models/GroupBuy.php
│   ├── database/
│   │   ├── migrations/       # group_buys 테이블 마이그레이션
│   │   └── seeders/          # 더미 데이터 시더
│   └── routes/api.php        # API 라우트 정의
├── frontend/                 # React SPA
│   ├── src/
│   │   ├── api/groupBuys.js  # Axios API 클라이언트
│   │   ├── components/
│   │   │   ├── GroupBuyList.jsx     # 목록 페이지
│   │   │   ├── GroupBuyDetail.jsx   # 상세 페이지
│   │   │   └── CreateGroupBuy.jsx   # 등록 폼
│   │   └── App.jsx           # 라우팅 설정
│   └── vite.config.js
└── README.md
```

## 주요 기능

- 공동구매 CRUD (등록 / 목록 조회 / 상세 조회 / 참여)
- 반응형 카드 그리드 레이아웃 (1~3열 자동 조절)
- 참여 현황 프로그레스 바 및 달성률 표시
- 마감일까지 남은 일수(D-day) 표시
- 목표 인원 달성 시 자동 마감 처리
- 마감일 경과 시 자동 상태 변경
- 폼 유효성 검사 (프론트엔드 + 백엔드)
