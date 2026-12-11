/* =====================================================
   main.js — "이벤트 → 상태 변경 → 화면 업데이트" 흐름으로 작성
   ===================================================== */

/* ---------- 0. 기준값 (README에 명시) ---------- */
const NAV_SCROLL_Y = 60;          // 이 값(px) 이상 스크롤하면 헤더 배경이 바뀜
const SCROLL_TOP_Y = 300;         // 이 값(px) 이상 스크롤하면 맨 위로 버튼이 나타남
const OBSERVER_THRESHOLD = 0.2;   // 요소가 20% 이상 보이면 등장 애니메이션 시작
const THEME_KEY = 'theme';        // localStorage에 저장할 이름

/* ---------- 1. 요소 선택 (querySelector / querySelectorAll) ---------- */
const html = document.documentElement;                 // <html> 태그
const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const fadeTargets = document.querySelectorAll('.fade-in');
const form = document.querySelector('.contact-form');
const formFields = form.querySelectorAll('input, textarea');
const successMsg = document.querySelector('.form-success');

/* =====================================================
   2. 햄버거 메뉴
   클릭(이벤트) → 메뉴 열림 여부(상태) → .active 클래스(화면)
   ===================================================== */
const setMenu = (isOpen) => {
    navMenu.classList.toggle('active', isOpen);
    hamburger.textContent = isOpen ? '✕' : '☰';
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', () => {
    setMenu(!navMenu.classList.contains('active'));    // 열려 있으면 닫고, 닫혀 있으면 연다
});

/* =====================================================
   3. 부드러운 스크롤
   링크 클릭 → 기본 이동(순간이동) 막기 → 부드럽게 이동
   ===================================================== */
anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (targetId.length < 2) return;               // href="#" 만 있는 링크는 무시

        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();                        // 브라우저의 기본 동작(순간이동) 방지
        target.scrollIntoView({ behavior: 'smooth' });
        setMenu(false);                                // 모바일에서 메뉴가 열려 있었다면 닫기
    });
});

/* =====================================================
   4. 스크롤 감지: 네비 배경 변경 + 스크롤 탑 버튼
   스크롤(이벤트) → 현재 스크롤 위치(상태) → 클래스 추가/제거(화면)
   ===================================================== */
const handleScroll = () => {
    const { scrollY } = window;                        // 구조분해 할당: window.scrollY를 꺼냄
    header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_Y);
    scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_Y);
};

window.addEventListener('scroll', handleScroll);
handleScroll();                                        // 새로고침했을 때 이미 스크롤된 상태도 반영

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =====================================================
   5. 다크 모드
   버튼 클릭(이벤트) → theme 변수(상태) → data-theme 속성(화면)
   ===================================================== */
let theme = 'light';                                   // ★ 상태: 'light' 또는 'dark'

const loadTheme = () => {
    try {
        return localStorage.getItem(THEME_KEY);
    } catch {
        return null;                                   // 저장소를 못 쓰는 환경이면 기본값 사용
    }
};

const saveTheme = (value) => {
    try {
        localStorage.setItem(THEME_KEY, value);
    } catch {
        /* 저장 실패해도 화면 전환은 계속 동작 */
    }
};

// 상태(theme)를 보고 화면을 그리는 함수
const renderTheme = () => {
    html.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? '라이트 모드 전환' : '다크 모드 전환'
    );
};

theme = loadTheme() === 'dark' ? 'dark' : 'light';     // 저장된 값 불러오기
renderTheme();

themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';       // 1) 상태 변경
    saveTheme(theme);                                  // 2) 새로고침해도 유지되게 저장
    renderTheme();                                     // 3) 화면 업데이트
});

/* =====================================================
   6. 스크롤 애니메이션 (Intersection Observer)
   요소가 화면에 들어옴(이벤트) → .visible 클래스(화면)
   ===================================================== */
const observer = new IntersectionObserver(
    (entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);               // 한 번 나타났으면 더 감시하지 않음
        });
    },
    { threshold: OBSERVER_THRESHOLD }
);

fadeTargets.forEach((target) => observer.observe(target));

/* =====================================================
   7. 폼 유효성 검사
   입력/제출(이벤트) → 검사 결과(상태) → 에러 문구 표시/숨김(화면)
   ===================================================== */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    // 글자@글자.글자 모양인지 검사

// 입력칸의 name 속성 → 검사 함수. 문제가 없으면 '' , 있으면 에러 문구를 돌려줌
const validators = {
    name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
    email: (value) => {
        if (value.trim() === '') return '이메일을 입력해 주세요.';
        if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다.';
        return '';
    },
    message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

// 에러 문구를 입력칸 근처에 보여주거나(문구 있음) 숨김(빈 문구)
const showError = (field, message) => {
    const group = field.closest('.form-group');
    group.classList.toggle('invalid', message !== '');
    group.querySelector('.error-message').textContent = message;
};

// 입력칸 하나를 검사하고, 통과하면 true를 돌려줌
const validateField = (field) => {
    const { name, value } = field;                     // 구조분해 할당
    const message = validators[name](value);
    showError(field, message);
    return message === '';
};

// 입력 중: 이미 에러가 떠 있는 칸만 다시 검사 → 고치는 즉시 에러가 사라짐
formFields.forEach((field) => {
    field.addEventListener('input', () => {
        successMsg.textContent = '';
        if (field.closest('.form-group').classList.contains('invalid')) {
            validateField(field);
        }
    });
});

// 제출
form.addEventListener('submit', (event) => {
    event.preventDefault();                            // 페이지가 새로고침되는 기본 동작 방지

    const results = [...formFields].map(validateField);   // 모든 칸을 검사 (하나 틀려도 전부 확인)
    const isValid = results.every(Boolean);               // 전부 true여야 통과

    if (!isValid) {
        successMsg.textContent = '';
        form.querySelector('.form-group.invalid input, .form-group.invalid textarea')?.focus();
        return;
    }

    const [nameField] = formFields;                    // 배열 구조분해: 첫 번째 칸(이름)
    successMsg.textContent = `${nameField.value.trim()}님, 메시지가 전송되었습니다! (연습용 폼이라 실제로 발송되지는 않아요)`;
    form.reset();
});
