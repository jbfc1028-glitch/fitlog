
# 🏋️ FitLog

나만의 운동을 기록하고 성장하는 과정을 확인할 수 있는 운동 관리 웹 애플리케이션입니다.

React와 Supabase를 기반으로 개발했으며, 운동 기록 관리뿐만 아니라 맞춤형 운동 루틴, 세트별 완료 체크, 휴식 타이머, 운동 달력 및 성장 분석 기능을 제공합니다.

## 🔗 배포 주소

- 서비스: https://fitlog-seven-cyan.vercel.app/
- GitHub: https://github.com/jbfc1028-glitch/fitlog

## 1. 프로젝트 소개

### 개발 목적

평소 운동하면서 중량, 반복 횟수, 세트 수를 기록하고 이전 운동 기록과 비교할 수 있는 서비스를 만들고 싶었습니다.

단순한 운동 기록 CRUD를 넘어 실제 운동 중에도 사용할 수 있는 편리한 운동 관리 서비스를 구현하는 것을 목표로 개발했습니다.

### 주요 특징

- 사용자별 독립적인 운동 기록 관리
- 맞춤형 운동 루틴 생성 및 관리
- 이전 운동 기록을 활용한 편리한 입력
- 세트 완료 체크 및 자동 휴식 타이머
- 운동 달력과 통계를 활용한 성장 분석
- PC 및 모바일 반응형 화면

## 2. 기술 스택

| 구분 | 기술 |
| --- | --- |
| Frontend | React, JavaScript, HTML, CSS |
| Build Tool | Vite |
| Routing | React Router |
| Database | Supabase, PostgreSQL |
| Authentication | Supabase Auth |
| Security | Row Level Security (RLS) |
| Chart | Recharts |
| Testing | Node.js Test Runner |
| Code Quality | ESLint |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## 3. 주요 기능

### 3-1. 회원가입 및 로그인

- 이메일 기반 회원가입
- 이메일 인증
- 로그인 및 로그아웃
- 로그인 상태 유지
- 비로그인 사용자의 보호된 페이지 접근 제한
- 사용자별 데이터 접근 권한 분리

### 3-2. 개인 홈 대시보드

- 오늘의 운동 완료 여부
- 이번 달 운동 요약
- 최근 7일 운동 현황
- 최근 운동 기록
- 주요 기능 바로가기
- 비로그인 사용자 전용 홈 화면

### 3-3. 운동 기록 관리

- 운동 기록 등록, 조회, 수정, 삭제
- 운동 날짜 및 부위 선택
- 운동 종목 입력
- 중량, 반복 횟수, 세트 수 입력
- 여러 세트 그룹 등록
- 운동 메모 작성
- 총 운동 볼륨 자동 계산
- 운동 부위별 필터링
- 날짜별 운동 기록 그룹화

운동 볼륨은 다음과 같이 계산합니다.

중량 × 반복 횟수 × 세트 수

### 3-4. 맞춤형 운동 루틴

- 운동 부위별 기본 운동 템플릿 제공
- 여러 운동 부위 선택
- 운동 종목 추가 및 삭제
- 개인 운동 루틴 저장, 조회, 수정, 삭제
- 저장된 루틴 불러오기
- 이전 운동 기록 불러오기
- 세트별 완료 체크
- 완료한 세트 및 운동 볼륨 계산

루틴에는 운동 부위와 종목을 저장하며, 중량과 반복 횟수는 이전 운동 기록을 불러오거나 당일 컨디션에 맞게 직접 입력할 수 있습니다.

### 3-5. 휴식 타이머

- 세트 완료 시 자동 휴식 타이머 시작
- 60초, 90초, 120초, 180초, 300초 설정
- 타이머 일시정지 및 재개
- 휴식 시간 30초 추가
- 타이머 초기화
- 플로팅 타이머 제공

### 3-6. 운동 달력

- 월별 운동 기록 확인
- 이전 달 및 다음 달 이동
- 오늘 날짜 바로가기
- 날짜별 운동 부위 표시
- 선택한 날짜의 운동 기록 조회
- 월간 운동 일수 및 운동 볼륨 확인
- 월간 운동 출석률 계산

### 3-7. 운동 통계 및 성장 분석

- 전체 운동 기록 수
- 총 운동 일수
- 총 세트 수
- 총 운동 볼륨
- 운동 부위별 운동 비율
- 운동 종목별 최고 중량
- 중량 변화 및 성장률 계산
- 중량 변화 라인 차트
- 운동 볼륨 바 차트
- 1개월, 3개월, 6개월, 전체 기간 필터

## 4. 페이지 및 라우팅

React Router를 사용하여 SPA 구조를 구현했습니다.

| 경로 | 페이지 | 로그인 필요 |
| --- | --- | --- |
| / | 홈 | X |
| /login | 로그인 및 회원가입 | X |
| /workouts | 운동 기록 목록 및 달력 | O |
| /workouts/new | 운동 기록 등록 | O |
| /workouts/:id | 운동 기록 상세 | O |
| /workouts/:id/edit | 운동 기록 수정 | O |
| /routine | 운동 루틴 | O |
| /stats | 운동 통계 | O |
| * | 404 페이지 | X |

동적 라우팅을 활용하여 운동 기록 ID에 따라 상세 및 수정 페이지를 표시합니다.

## 5. 프로젝트 구조

```text

fitlog/
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── DailyWorkoutCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── ErrorState.jsx
│   │   ├── FloatingRestTimer.jsx
│   │   ├── Header.jsx
│   │   ├── Input.jsx
│   │   ├── Loading.jsx
│   │   ├── PreviousWorkout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── RestTimer.jsx
│   │   ├── Select.jsx
│   │   ├── SetChecklist.jsx
│   │   ├── WorkoutCalendar.jsx
│   │   ├── WorkoutCard.jsx
│   │   ├── WorkoutForm.jsx
│   │   └── WorkoutProgress.jsx
│   ├── contexts/
│   │   ├── AuthContext.js
│   │   └── AuthProvider.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── usePreviousWorkouts.js
│   │   ├── useRoutines.js
│   │   └── useWorkouts.js
│   ├── lib/
│   │   ├── calendarUtils.js
│   │   ├── errorUtils.js
│   │   ├── mockWorkouts.js
│   │   ├── progressUtils.js
│   │   ├── routineApi.js
│   │   ├── supabase.js
│   │   ├── workoutApi.js
│   │   ├── workoutTemplates.js
│   │   └── workoutUtils.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── Stats.jsx
│   │   ├── WorkoutCreate.jsx
│   │   ├── WorkoutDetail.jsx
│   │   ├── WorkoutEdit.jsx
│   │   ├── WorkoutList.jsx
│   │   └── WorkoutRoutine.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── progressUtils.test.js
├── .env.example
├── .gitignore
├── vercel.json
├── package.json
└── README.md

```

주요 파일을 기준으로 작성한 프로젝트 구조입니다.

- components: 재사용 가능한 UI 컴포넌트
- pages: 페이지 단위 컴포넌트
- hooks: 인증 및 데이터 조회 로직
- lib: API 요청 및 공통 계산 로직
- tests: 자동화 테스트 코드

## 6. 설치 및 실행 방법

### 저장소 복제

```bash
git clone https://github.com/jbfc1028-glitch/fitlog.git
cd fitlog
```

### 패키지 설치

```bash
npm install
```

### 환경변수 설정

프로젝트 최상위에 `.env.local` 파일을 생성합니다.

`.env.example` 파일을 참고하여 Supabase 프로젝트 정보를 입력합니다.

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

별도의 Supabase 프로젝트를 사용하는 경우 workouts, routines 테이블과 인증 및 RLS 정책을 설정해야 합니다.

실제 환경변수 파일은 Git에 업로드하지 않도록 관리합니다.

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 에 접속합니다.

### 프로덕션 빌드

```bash
npm run build
```

### 빌드 결과 미리보기

```bash
npm run preview
```

### 코드 검사

```bash
npm run lint
```

### 자동화 테스트

```bash
node --test
```

Windows PowerShell에서 npm 실행 정책 오류가 발생하는 경우 npm 대신 npm.cmd를 사용할 수 있습니다.

## 7. 데이터베이스 및 인증

Supabase를 사용하여 운동 기록과 개인 루틴을 저장합니다.

### workouts 테이블

| 컬럼 | 설명 |
| --- | --- |
| id | 운동 기록 ID |
| user_id | 사용자 ID |
| date | 운동 날짜 |
| body_part | 운동 부위 |
| exercise | 운동 종목 |
| set_groups | 중량, 반복 횟수, 세트 정보 |
| memo | 운동 메모 |
| created_at | 생성 시간 |

### routines 테이블

| 컬럼 | 설명 |
| --- | --- |
| id | 루틴 ID |
| user_id | 사용자 ID |
| name | 루틴 이름 |
| body_parts | 운동 부위 목록 |
| exercises | 운동 종목 목록 |
| created_at | 생성 시간 |

세트 그룹과 루틴의 운동 종목 목록은 JSONB 형식으로 저장합니다.

Supabase Auth와 RLS 정책을 적용하여 로그인한 사용자가 자신의 운동 기록과 루틴에만 접근할 수 있도록 구현했습니다.

## 8. React 상태 관리 및 데이터 흐름

### Props

Button, Input, WorkoutForm 등의 공통 컴포넌트에 Props를 전달하여 여러 페이지에서 재사용할 수 있도록 구현했습니다.

### State

useState를 활용하여 입력값, 운동 기록, 선택한 운동 부위, 완료한 세트, 타이머 및 화면 상태를 관리합니다.

### useEffect

인증 상태 확인, 서버 데이터 조회, 휴식 타이머 등 외부 시스템과의 동기화에 사용했습니다.

### Custom Hook

- useAuth: 로그인 상태 관리
- useWorkouts: 운동 기록 조회
- useRoutines: 저장된 루틴 조회
- usePreviousWorkouts: 이전 운동 기록 조회

### 이벤트와 상태 변화

| 사용자 이벤트 | 상태 변화 | 화면 변화 |
| --- | --- | --- |
| 운동 부위 선택 | 선택한 운동 부위 변경 | 해당 부위의 운동 목록 표시 |
| 중량 및 반복 횟수 입력 | 세트 그룹 입력값 변경 | 운동 볼륨 재계산 |
| 세트 완료 체크 | 완료 세트 및 타이머 상태 변경 | 완료율 표시 및 휴식 타이머 시작 |
| 달력 날짜 선택 | 선택 날짜 변경 | 해당 날짜 운동 기록 표시 |
| 통계 기간 선택 | 선택 기간 변경 | 성장 그래프 및 통계 갱신 |

## 9. 사용자 경험 및 오류 처리

- 필수 입력값 및 숫자 입력 유효성 검사
- 비밀번호 길이 검사
- 데이터 요청 중 로딩 화면 표시
- 데이터가 없는 경우 빈 상태 화면 표시
- 네트워크 오류 발생 시 한국어 오류 메시지 제공
- 데이터 조회 실패 시 다시 시도 기능 제공
- 저장 중 중복 제출 방지
- 운동 기록 삭제 전 사용자 확인
- 저장 실패 시 기존 입력값 유지
- ErrorBoundary를 활용한 렌더링 오류 대응
- PC 및 모바일 반응형 디자인

## 10. 성능 최적화

React.lazy와 Suspense를 활용하여 페이지 단위 코드 스플리팅을 적용했습니다.

모든 페이지를 처음부터 불러오는 대신 필요한 페이지에 접근할 때 해당 코드를 불러오도록 개선했습니다.

또한 비동기 데이터 요청 시 이전 요청의 응답이 최신 상태를 덮어쓰지 않도록 처리했습니다.

## 11. 테스트 결과

### 자동화 테스트

Node.js Test Runner를 활용하여 운동 성장률 및 기간 필터 계산을 검증했습니다.

- 중량 증가 및 감소
- 초기 중량이 0인 경우
- 운동 기록이 없는 경우
- 운동 기록이 하나인 경우
- 기간별 데이터 필터링
- 월말 및 윤년 날짜 계산
- 미래 날짜 제외

총 14개 자동화 테스트를 통과했습니다.

### 실제 배포 환경 수동 테스트

| 검사 항목 | 결과 |
| --- | --- |
| 기본 기능 및 라우팅 | 22/22 PASS |
| 운동 기록 CRUD | 17/17 PASS |
| 운동 루틴 및 휴식 타이머 | 20/20 PASS |
| 실제 모바일 환경 | 18/18 PASS |
| 회원가입 및 이메일 인증 | 8/8 PASS |
| 합계 | 85/85 PASS |

별도의 테스트 계정을 사용하여 사용자별 운동 기록 분리 및 CRUD 동작을 확인했습니다.

네트워크 연결 실패, 오류 메시지, 재시도 및 입력값 유지 기능도 개발 환경에서 추가로 검증했습니다.

위 결과는 직접 수행한 테스트 범위에 대한 결과이며, 모든 환경 및 보안 상황에 대한 검증을 의미하지는 않습니다.

## 12. 배포

Vercel을 사용하여 React SPA를 배포했습니다.

- GitHub 저장소 연동
- 배포 환경변수 설정
- SPA 새로고침 오류 방지를 위한 vercel.json 설정
- Supabase 인증 리다이렉트 URL 설정
- 실제 PC 및 모바일 환경 동작 확인

## 13. 개발 과정에서 해결한 문제

### 사용자별 데이터 분리

Supabase Auth와 RLS를 활용하여 다른 사용자의 운동 기록에 접근할 수 없도록 데이터 접근 정책을 구성했습니다.

### 네트워크 오류 처리

API 요청 실패 시 한국어 오류 메시지를 표시하고, 사용자가 다시 시도할 수 있도록 개선했습니다.

### 비동기 요청 응답 순서

이전 요청의 응답이 최신 화면 상태를 덮어쓰지 않도록 요청 식별자 및 정리 로직을 적용했습니다.

### 초기 번들 크기 개선

페이지 단위 코드 스플리팅을 적용하여 초기 JavaScript 번들 크기를 줄였습니다.

### SPA 새로고침 문제

Vercel의 rewrite 설정을 활용하여 하위 경로에서도 새로고침 및 직접 접속이 가능하도록 구성했습니다.

## 14. 향후 발전 방향

FitLog 1.0은 개인 운동 기록 및 관리 기능을 중심으로 개발했습니다.

향후에는 친구들과 함께 운동 기록을 공유하고 서로 동기부여를 받을 수 있는 운동 SNS 서비스로 발전시키고 싶습니다.

- 개인 프로필 및 친구 추가
- 오운완 사진 인증
- 친구별 운동 기록 및 루틴 공유
- 좋아요 및 댓글
- 그룹 운동 챌린지
- PWA 및 모바일 앱 지원

## 15. 개발 소감

이번 프로젝트를 통해 React의 컴포넌트 구조와 Props, State, Hook, 라우팅을 실제 서비스에 적용해 볼 수 있었습니다.

Supabase를 활용하여 데이터베이스와 사용자 인증을 연결하고, GitHub와 Vercel을 통해 실제 웹서비스를 배포하는 과정도 경험했습니다.

단순히 기능을 구현하는 것에서 끝나지 않고 오류 처리, 사용자 경험, 모바일 환경, 성능 개선까지 고려하면서 개발하는 것이 중요하다는 점을 배웠습니다.

앞으로도 실제 사용자의 피드백을 반영하여 지속적으로 발전시키고 싶은 프로젝트입니다.

## 보너스 과제 구현

### 전역 상태 관리

- React Context API를 활용한 전역 인증 상태 관리
- AuthProvider에서 사용자 정보, 로딩 상태, 로그아웃 함수 관리
- useAuth 커스텀 훅과 useContext를 통해 공통 인증 정보 사용
- App, Header, Home, ProtectedRoute에서 인증 상태 공유
- 불필요한 인증 관련 Props 전달 제거

### 성능 최적화

- useCallback을 활용한 로그아웃 함수 참조 유지
- useMemo를 활용한 Context value 객체 참조 유지
- React.lazy와 Suspense를 활용한 페이지 단위 코드 스플리팅
- 메인 JavaScript 번들 크기 971.02 kB에서 494.85 kB로 약 49.0% 감소

### 사용자 인증

- Supabase Auth 기반 회원가입, 이메일 인증, 로그인 및 로그아웃
- 새로고침 시 로그인 상태 유지
- ProtectedRoute를 통한 비로그인 사용자의 페이지 접근 제한
- RLS 정책을 통한 사용자별 데이터 접근 제한

### Context 적용 후 추가 테스트

| 테스트 항목 | 결과 |
|---|---|
| 기본 인증 테스트 | 12/12 통과 |
| 기존 기능 유지 테스트 | 15/15 통과 |
| 계정별 데이터 분리 테스트 | 16/16 통과 |
| 자동화 테스트 | 14/14 통과 |
| ESLint | 오류 및 경고 0개 |
| 프로덕션 빌드 | 성공 |

Context 적용 후 로컬 프로덕션 빌드 환경에서 총 43개의 수동 테스트를 진행하여 모두 통과하였다. 기존 서비스 기능과 디자인을 유지하면서 전역 인증 상태 관리 구조를 개선하였다.