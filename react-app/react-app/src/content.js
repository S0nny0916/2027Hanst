/* =========================================================
   ✏️ 첫 화면(목록)을 고치는 파일이에요. 저장하면 브라우저가 바로 새로고침돼요.

   글의 본문은 src/content/pages 폴더의 HTML 파일, 글의 제목·아이콘·분류는
   src/content/pageMeta.json 에서 고칩니다.

   [새 글 추가]
     1. src/content/pages 에 새이름.html 을 만들고 본문을 적기
     2. src/content/pageMeta.json 에 같은 이름으로 icon, title, tag, back 추가
     3. 아래 posts 에 { ... }, 한 덩어리를 붙여넣고 slug 를 새이름으로 바꾸기

   [검색어 추가]  keywords: "기숙사 택배" 처럼 한 줄을 더 쓰면
                 그 단어로도 검색돼요.
   ========================================================= */

const site = {
  appName: "🌷 새내기 꿀팁",
  title: "새내기 NOTION 페이지.",
  intro:
    "입학 준비부터 수강신청, 한스트까지. 필요한 안내를 찾아보세요.",
  cover: "/images/welcome.png",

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
      slug: "todo",
    },
    {
      category: "새내기",
      icon: "💳",
      title: "대학교 학생증 발급 안내",
      short: "학생증 발급",
      slug: "student-card",
    },
    {
      category: "새내기",
      icon: "📰",
      title: "결핵검사 업로드 방법",
      short: "결핵검사",
      slug: "tb-test",
    },

    {
      category: "새내기",
      icon: "✉️",
      title: "교수님께 메일 쓰는 법",
      slug: "professor-email",
      keywords: "이메일 메일 교수 결석 상담 수강 문의",
    },

    // ---------------- 학교 졸업 과정 정보 ----------------
    {
      category: "학교 졸업 과정 정보",
      icon: "📝",
      title: "GLS 교양교육과정 이수 원칙 정리",
      short: "GLS 이수 원칙",
      slug: "gls-rules",
    },
    {
      category: "학교 졸업 과정 정보",
      icon: "📔",
      title: "어떤 수업을 들어야하나요?",
      short: "어떤 수업?",
      slug: "classes",
    },
    {
      category: "학교 졸업 과정 정보",
      icon: "📚",
      title: "수강신청 길라잡이",
      short: "수강신청",
      slug: "course-guide",
    },
    {
      category: "학교 졸업 과정 정보",
      icon: "ℹ️",
      title: "GLS 교육 과정",
      short: "GLS 과정",
      slug: "gls-curriculum",
    },

    // ---------------- 한스트 기간 정보 ----------------
    {
      category: "한스트 기간 정보",
      icon: "🎨",
      title: "데코 스팟",
      slug: "deco-spot",
    },
    {
      category: "한스트 기간 정보",
      icon: "🧊",
      title: "아이스브레이킹",
      short: "아이스 브레이킹",
      slug: "ice-breaking",
    },
    {
      category: "한스트 기간 정보",
      icon: "🎟️",
      title: "동아리 정보",
      short: "동아리",
      slug: "clubs",
    },
  ],

  // 글 안에 들어 있는 글. 첫 화면에는 안 보이고, 검색하면 나와요.
  // (동아리 목록 같은 카드는 글 본문 HTML 안에도 있으니 새 글은 두 곳에 추가하세요.)
  subpages: [
    { category: "한스트 기간 정보", icon: "☁️", title: "밸런스 게임", slug: "ice-balance-game", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "💙", title: "첫만남 대화 주제", slug: "ice-first-meeting", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "🏫", title: "앞으로의 학교 생활에 대한 대화", slug: "ice-school-life", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "💌", title: "새내기들은 어떤 것을 궁금해할까?", slug: "ice-questions", group: "아이스브레이킹" },
    { category: "한스트 기간 정보", icon: "⭐", title: "동아리 안내", slug: "club-guide", group: "동아리 정보" },
    { category: "한스트 기간 정보", icon: "📷", title: "V.A.M", slug: "club-vam", group: "전시분과" },
    { category: "한스트 기간 정보", icon: "🕹️", title: "HAC", slug: "club-hac", group: "전시분과" },
    { category: "한스트 기간 정보", icon: "🎨", title: "캔버스", slug: "club-canvas", group: "전시분과" },
    { category: "한스트 기간 정보", icon: "🎭", title: "꾼들", slug: "club-kkundeul", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎵", title: "네오", slug: "club-neo", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎸", title: "레버리", slug: "club-reverie", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎹", title: "리퀴드", slug: "club-liquid", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "✨", title: "미르", slug: "club-mir", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "👑", title: "어메이징 스토리", slug: "club-amazing-story", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "😎", title: "어미션", slug: "club-amission", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🌱", title: "피치파이프", slug: "club-pitchpipe", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🌸", title: "하늘을 향한 춤", slug: "club-sky-dance", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎻", title: "한동 오케스트라", slug: "club-orchestra", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎺", title: "즉새두", slug: "club-jeuksaedu", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🥳", title: "한동대학교 응원단", slug: "club-cheer", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🥁", title: "한풍", slug: "club-hanpung", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🖤", title: "MIC", slug: "club-mic", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🌍", title: "G.O", slug: "club-go", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🙌🏼", title: "SOUL", slug: "club-soul", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🎤", title: "God’s fellows", slug: "club-gods-fellows", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "🕺🏼", title: "Zizzy", slug: "club-zizzy", group: "공연분과" },
    { category: "한스트 기간 정보", icon: "⚾", title: "한방스윙스", slug: "club-hanbang-swings", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "👊🏼", title: "천풍해세", slug: "club-cheonpung", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🗡️", title: "한검", slug: "club-hangeom", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🥋", title: "한마지로", slug: "club-hanmajiro", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🏈", title: "홀리램스", slug: "club-holyrams", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "⚽", title: "H-MILAN", slug: "club-h-milan", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "⚽", title: "FC 차요차요", slug: "club-fc-chayochayo", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🎾", title: "그랜드슬램", slug: "club-grandslam", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🥋", title: "SWEEP", slug: "club-sweep", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🕹️", title: "덜지니어스", slug: "club-the-genius", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🏋🏼‍♂️", title: "삼손", slug: "club-samson", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "🏓", title: "SMASH", slug: "club-smash", group: "체육분과" },
    { category: "한스트 기간 정보", icon: "⌨️", title: "슬기짜기", slug: "club-seulgi", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "👻", title: "고스트(GHOST)", slug: "club-ghost", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "🖥️", title: "CRA", slug: "club-cra", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "🖱️", title: "리눅스해커스", slug: "club-linux-hackers", group: "전산분과" },
    { category: "한스트 기간 정보", icon: "✝️", title: "NiBC", slug: "club-NiBC", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🤍", title: "SFC(Student For Christ, 학생신앙운동)", slug: "club-sfc", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "📖", title: "B2B(Back to the Bible)", slug: "club-b2b", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🙏🏼", title: "북한중보기도모임", slug: "club-nk-prayer", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🌎", title: "비전선교단", slug: "club-vision-mission", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🫂", title: "CCC(Campus Crusade for Christ)", slug: "club-ccc", group: "종교분과" },
    { category: "한스트 기간 정보", icon: "🌿", title: "피스메이커", slug: "club-peacemaker", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🌲", title: "기빙트리", slug: "club-givingtree", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🖌️", title: "팔레트", slug: "club-palette", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "💡", title: "LAMP", slug: "club-lamp", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🏫", title: "청소년 자유학교", slug: "club-youth-free-school", group: "봉사분과" },
    { category: "한스트 기간 정보", icon: "🌐", title: "쉐바흐", slug: "club-shebach", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "📚", title: "IVF", slug: "club-ivf", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🇮🇱", title: "오르", slug: "club-orr", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "💌", title: "아가청", slug: "club-agacheong", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🌏", title: "맛보아 알지어다", slug: "club-taste-and-see", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🏐", title: "SPIKE", slug: "club-spike", group: "아기동아리" },
    { category: "한스트 기간 정보", icon: "🖊️", title: "펜통", slug: "club-pentong", group: "학술분과" },
    { category: "한스트 기간 정보", icon: "🌍", title: "두두스", slug: "club-dudus", group: "학술분과" },
    { category: "한스트 기간 정보", icon: "🦁", title: "멋쟁이사자처럼", slug: "club-likelion", group: "학술분과" },
  ],
};

export default site;
