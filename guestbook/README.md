# 한 줄 방명록 (React + Firebase)

React + Firebase Firestore로 만든 실시간 한 줄 방명록입니다.

## 기능

- 방명록 글 등록 (Create)
- 등록된 글 실시간 목록 (Read, `onSnapshot`)
- 글 수정 (Update)
- 글 삭제 (Delete)

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. Firebase 설정

`.env.example`을 참고해 프로젝트 루트에 `.env.local`을 만들고 본인의 Firebase 프로젝트 값을 채워주세요.

```bash
cp .env.example .env.local
```

`.env.local`:

```
REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=...
REACT_APP_FIREBASE_PROJECT_ID=...
REACT_APP_FIREBASE_STORAGE_BUCKET=...
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
REACT_APP_FIREBASE_APP_ID=...
```

Firebase Console > 프로젝트 설정 > 일반 > 내 앱 > SDK 설정 및 구성 에서 값을 확인할 수 있습니다.

### 3. 실행

```bash
npm start
```

기본 포트 3000으로 열립니다. 다른 포트를 쓰려면:

```bash
PORT=3002 npm start
```

## 구조

```
src/
├── App.js        # 메인 컴포넌트 (CRUD 로직 포함)
├── firebase.js   # Firebase 초기화 (env 변수 사용)
├── index.js      # 엔트리 포인트
└── index.css     # 전역 스타일
```
