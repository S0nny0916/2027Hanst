/* =========================================================
   ✏️ 첫 화면(목록)을 고치는 파일이에요.
   고친 뒤 저장하고 브라우저에서 새로고침(F5) 하세요.

   글의 본문은 site/pages 폴더의 HTML 파일에서 고칩니다.

   [새 글 추가]
     1. site/pages 의 HTML 파일 하나를 복사해 새 이름으로 저장
     2. 아래 posts 에 { ... }, 한 덩어리를 복사해 붙여넣고
        page 를 새 파일 이름으로 바꾸기
   ========================================================= */

window.SITE = {
  appName: "🌷 새내기 꿀팁",
  title: "새내기 NOTION 페이지.",
  intro:
    "입학 준비부터 수강신청, 한스트까지. 필요한 안내를 찾아보세요.",
  cover: "images/welcome.png",

  // 분류: 여기 적은 순서대로 화면에 나와요. color 는 카드 왼쪽 띠 색.
  categories: [
    { name: "새내기", color: "#e66a9a" },
    { name: "학교 졸업 과정 정보", color: "#4a98d9" },
    { name: "한스트 기간 정보", color: "#4fa876" },
  ],

  posts: [
    // ---------------- 새내기 ----------------
    {
      category: "새내기",
      icon: "❓",
      title: "뭐해야되나요?",
      short: "뭐해야 되나요?",
      page: "pages/todo.html",
    },
    {
      category: "새내기",
      icon: "💳",
      title: "대학교 학생증 발급 안내",
      short: "학생증 발급",
      page: "pages/student-card.html",
    },
    {
      category: "새내기",
      icon: "📰",
      title: "결핵검사 업로드 방법",
      short: "결핵검사",
      page: "pages/tb-test.html",
    },

    {
      category: "새내기",
      icon: "✉️",
      title: "교수님께 메일 쓰는 법",
      page: "pages/professor-email.html",
    },

    // ---------------- 학교 졸업 과정 정보 ----------------
    {
      category: "학교 졸업 과정 정보",
      icon: "📝",
      title: "GLS 교양교육과정 이수 원칙 정리",
      short: "GLS 이수 원칙",
      page: "pages/gls-rules.html",
    },
    {
      category: "학교 졸업 과정 정보",
      icon: "📔",
      title: "어떤 수업을 들어야하나요?",
      short: "어떤 수업?",
      page: "pages/classes.html",
    },
    {
      category: "학교 졸업 과정 정보",
      icon: "📚",
      title: "수강신청 길라잡이",
      short: "수강신청",
      page: "pages/course-guide.html",
    },
    {
      category: "학교 졸업 과정 정보",
      icon: "ℹ️",
      title: "GLS 교육 과정",
      short: "GLS 과정",
      page: "pages/gls-curriculum.html",
    },

    // ---------------- 한스트 기간 정보 ----------------
    {
      category: "한스트 기간 정보",
      icon: "🎨",
      title: "데코 스팟",
      page: "pages/deco-spot.html",
    },
    {
      category: "한스트 기간 정보",
      icon: "🧊",
      title: "아이스브레이킹",
      short: "아이스 브레이킹",
      page: "pages/ice-breaking.html",
    },
    {
      category: "한스트 기간 정보",
      icon: "🎟️",
      title: "동아리 정보",
      short: "동아리",
      page: "pages/clubs.html",
    },
  ],
};
