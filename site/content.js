/* =========================================================
   ✏️ 첫 화면(목록)을 고치는 파일이에요.
   고친 뒤 저장하고 브라우저에서 새로고침(F5) 하세요.

   글의 본문은 site/pages 폴더의 HTML 파일에서 고칩니다.

   [새 글 추가]
     1. site/pages 의 HTML 파일 하나를 복사해 새 이름으로 저장
     2. 아래 posts 에 { ... }, 한 덩어리를 복사해 붙여넣고
        page 를 새 파일 이름으로 바꾸기

   [검색어 추가]  keywords: "기숙사 택배" 처럼 한 줄을 더 쓰면
                 그 단어로도 검색돼요.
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
      keywords: "이메일 메일 교수 결석 상담 수강 문의",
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

  // 글 안에 들어 있는 글. 첫 화면에는 안 보이고, 검색하면 나와요.
  // (목록 화면의 카드는 각 HTML 파일에 있으니 새 글은 두 곳에 추가하세요.)
  subpages: [
    { category: "한스트 기간 정보", icon: "☁️", title: "밸런스 게임", page: "pages/ice-balance-game.html", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "💙", title: "첫만남 대화 주제", page: "pages/ice-first-meeting.html", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "🏫", title: "앞으로의 학교 생활에 대한 대화", page: "pages/ice-school-life.html", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "💌", title: "새내기들은 어떤 것을 궁금해할까?", page: "pages/ice-questions.html", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "⭐", title: "동아리 안내", page: "pages/club-guide.html", group: "동아리 정보" },
    { category: "한스트 기간 정보", icon: "📷", title: "V.A.M", page: "pages/club-vam.html", group: "전시분과" },
    { category: "한스트 기간 정보", icon: "🕹️", title: "HAC", page: "pages/club-hac.html", group: "전시분과" },
    { category: "한스트 기간 정보", icon: "🎨", title: "캔버스", page: "pages/club-canvas.html", group: "전시분과" },
    { category: "한스트 기간 정보", icon: "🎭", title: "꾼들", page: "pages/club-kkundeul.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎵", title: "네오", page: "pages/club-neo.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎸", title: "레버리", page: "pages/club-reverie.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎹", title: "리퀴드", page: "pages/club-liquid.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "✨", title: "미르", page: "pages/club-mir.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "👑", title: "어메이징 스토리", page: "pages/club-amazing-story.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "😎", title: "어미션", page: "pages/club-amission.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🌱", title: "피치파이프", page: "pages/club-pitchpipe.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🌸", title: "하늘을 향한 춤", page: "pages/club-sky-dance.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎻", title: "한동 오케스트라", page: "pages/club-orchestra.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎺", title: "즉새두", page: "pages/club-jeuksaedu.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🥳", title: "한동대학교 응원단", page: "pages/club-cheer.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🥁", title: "한풍", page: "pages/club-hanpung.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🖤", title: "MIC", page: "pages/club-mic.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🌍", title: "G.O", page: "pages/club-go.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🙌🏼", title: "SOUL", page: "pages/club-soul.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎤", title: "God’s fellows", page: "pages/club-gods-fellows.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🕺🏼", title: "Zizzy", page: "pages/club-zizzy.html", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "⚾", title: "한방스윙스", page: "pages/club-hanbang-swings.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "👊🏼", title: "천풍해세", page: "pages/club-cheonpung.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🗡️", title: "한검", page: "pages/club-hangeom.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🥋", title: "한마지로", page: "pages/club-hanmajiro.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🏈", title: "홀리램스", page: "pages/club-holyrams.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "⚽", title: "H-MILAN", page: "pages/club-h-milan.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "⚽", title: "FC 차요차요", page: "pages/club-fc-chayochayo.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🎾", title: "그랜드슬램", page: "pages/club-grandslam.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🥋", title: "SWEEP", page: "pages/club-sweep.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🕹️", title: "덜지니어스", page: "pages/club-the-genius.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🏋🏼‍♂️", title: "삼손", page: "pages/club-samson.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🏓", title: "SMASH", page: "pages/club-smash.html", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "⌨️", title: "슬기짜기", page: "pages/club-seulgi.html", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "👻", title: "고스트(GHOST)", page: "pages/club-ghost.html", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "🖥️", title: "CRA", page: "pages/club-cra.html", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "🖱️", title: "리눅스해커스", page: "pages/club-linux-hackers.html", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "✝️", title: "NiBC", page: "pages/club-NiBC.html", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🤍", title: "SFC(Student For Christ, 학생신앙운동)", page: "pages/club-sfc.html", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "📖", title: "B2B(Back to the Bible)", page: "pages/club-b2b.html", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🙏🏼", title: "북한중보기도모임", page: "pages/club-nk-prayer.html", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🌎", title: "비전선교단", page: "pages/club-vision-mission.html", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🫂", title: "CCC(Campus Crusade for Christ)", page: "pages/club-ccc.html", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🌿", title: "피스메이커", page: "pages/club-peacemaker.html", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🌲", title: "기빙트리", page: "pages/club-givingtree.html", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🖌️", title: "팔레트", page: "pages/club-palette.html", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "💡", title: "LAMP", page: "pages/club-lamp.html", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🏫", title: "청소년 자유학교", page: "pages/club-youth-free-school.html", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🌐", title: "쉐바흐", page: "pages/club-shebach.html", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "📚", title: "IVF", page: "pages/club-ivf.html", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🇮🇱", title: "오르", page: "pages/club-orr.html", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "💌", title: "아가청", page: "pages/club-agacheong.html", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🌏", title: "맛보아 알지어다", page: "pages/club-taste-and-see.html", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🏐", title: "SPIKE", page: "pages/club-spike.html", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🖊️", title: "펜통", page: "pages/club-pentong.html", group: "학술분과" },
    { category: "한스트 기간 정보", icon: "🌍", title: "두두스", page: "pages/club-dudus.html", group: "학술분과" },
    { category: "한스트 기간 정보", icon: "🦁", title: "멋쟁이사자처럼", page: "pages/club-likelion.html", group: "학술분과" },
  ],
};
