# 정재욱 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
외부 라이브러리 없이 **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 구현하는 것을 목표로 했습니다.

## 링크

| 구분 | URL |
| --- | --- |
| 배포 사이트 | https://jjaeug.github.io/codyssey1-1/ |
| GitHub 저장소 | https://github.com/jjaeug/codyssey1-1 |

## 스크린샷

### 데스크톱

![데스크톱 화면](images/screenshots/desktop.png)

### 다크 모드

![다크 모드 화면](images/screenshots/dark-mode.png)

### 모바일

<img src="images/screenshots/mobile.png" alt="모바일 화면 (다크 모드)" width="320">

## 사용 기술

| 구분 | 기술 |
| --- | --- |
| 구조 | HTML5 (시맨틱 태그: header, nav, main, section, article, footer) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리) |
| 동작 | JavaScript (ES6+, fetch, async/await, Intersection Observer, localStorage) |
| 데이터 | GitHub REST API |
| 배포 | GitHub Pages |

외부 라이브러리(React, jQuery, Bootstrap 등)는 사용하지 않았습니다.

## 주요 기능

- **반응형 레이아웃**: 모바일 퍼스트로 작성하고 768px(태블릿), 1024px(데스크톱)에서 레이아웃이 바뀝니다.
- **햄버거 메뉴**: 모바일에서 ☰ 버튼으로 메뉴를 열고 닫습니다.
- **부드러운 스크롤**: 메뉴를 누르면 해당 섹션으로 부드럽게 이동합니다.
- **네비게이션 배경 변경**: 일정 높이 이상 스크롤하면 헤더 배경이 바뀝니다.
- **스크롤 탑 버튼**: 일정 높이 이상 스크롤하면 맨 위로 가는 버튼이 나타납니다.
- **다크 모드**: 🌙/☀️ 버튼으로 테마를 바꾸고, localStorage에 저장해 새로고침 후에도 유지됩니다.
- **스크롤 애니메이션**: 섹션이 화면에 들어오면 서서히 나타납니다.
- **폼 유효성 검사**: 빈 칸과 이메일 형식을 검사하고, 입력칸 아래에 에러 메시지를 보여 줍니다.
- **GitHub 프로젝트 목록**: GitHub API로 저장소를 불러와 카드로 보여 줍니다.

## 기준값

| 항목 | 값 |
| --- | --- |
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 |
| 스크롤 애니메이션 threshold | 0.2 (요소가 20% 이상 보이면 시작) |
| 반응형 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) |

## 상태 → 렌더링 흐름

| 흐름 | 이벤트 | 상태 | 화면 |
| --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 클릭 | `theme`: light ↔ dark | `<html data-theme>`가 바뀌며 전체 색 변경 |
| GitHub API | 페이지 접속, [다시 시도] 클릭 | `status`: loading / success / empty / error | 스피너, 카드 목록, 빈 상태 문구, 에러 문구 + 재시도 버튼 |
| 폼 검증 | 입력, 제출 | 칸별 에러 문구 | 입력칸 아래 에러 표시/숨김, 성공 메시지 |

### GitHub API 상태별 화면

| 상태 | 화면 |
| --- | --- |
| 로딩 | 스피너 + "로딩 중..." |
| 성공 | 저장소 카드 목록 |
| 빈 상태 | "표시할 프로젝트가 없습니다." |
| 에러 | "프로젝트를 불러올 수 없습니다." + [다시 시도] 버튼 (403 요청 제한 시 안내 문구 추가) |

## 폴더 구조

```text
portfolio/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 스타일, 반응형, 다크 모드
├── js/
│   └── main.js         # 인터랙션, 폼 검증, GitHub API
├── images/
│   └── screenshots/    # README 스크린샷
└── README.md
```

## 실행 방법

1. 저장소를 내려받습니다.
2. VS Code에서 폴더를 열고 `index.html`을 Live Server로 실행합니다.

GitHub API는 로그인 없이 1시간에 60회까지 호출할 수 있어서, 짧은 시간에 새로고침을 여러 번 하면 에러 화면이 나올 수 있습니다.
