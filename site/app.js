/* =========================================================
   첫 화면(목록, 검색, 분류 버튼)을 그리는 코드예요.
   - 목록 내용은 content.js 에서 고치세요.
   - 글 본문은 pages 폴더의 HTML 파일에서 고치세요.
   ========================================================= */

const app = document.getElementById("app");
const site = window.SITE;

if (!site) {
  app.textContent = "content.js를 읽지 못했어요. 쉼표(,)나 따옴표(\")가 빠지지 않았는지 확인하세요.";
  throw new Error("window.SITE가 없습니다.");
}

let searchWord = "";
let selectedCategory = "전체";

// HTML 요소 만들기: el("a", { href: "#" }, "글자")
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined) continue;
    if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  }
  node.append(...children.filter(Boolean));
  return node;
}

// content.js 의 categories 에 없는 분류를 쓴 글도 빠지지 않게 합쳐요
const categories = [...site.categories];
for (const post of site.posts) {
  if (!categories.some((c) => c.name === post.category)) {
    categories.push({ name: post.category, color: "#a39a93" });
  }
}
const colorOf = (name) => categories.find((c) => c.name === name).color;

// 글 하나의 정사각형 아이콘. 누르면 post.page 의 HTML 파일로 이동해요.
// content.js 에 short 를 쓰면 아이콘 아래에는 그 짧은 이름이 보여요.
function makeTile(post) {
  return el("li", { class: "tile", style: `--c: ${colorOf(post.category)}` },
    el("a", { class: "tile-link", href: post.page, title: post.title },
      el("span", { class: "tile-icon", "aria-hidden": "true" }, post.icon),
      el("span", { class: "tile-title" }, post.short || post.title)));
}

// 검색어와 분류에 맞는 아이콘만 다시 그리기
function drawList() {
  const words = searchWord.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (post) => {
    if (selectedCategory !== "전체" && post.category !== selectedCategory) return false;
    const target = `${post.title} ${post.category} ${post.group || ""} ${post.keywords || ""}`.toLowerCase();
    return words.every((word) => target.includes(word));
  };
  const found = site.posts.filter(matches);
  // 안쪽 글(동아리 등)은 검색어를 입력했을 때만 보여줘요
  const inner = words.length ? (site.subpages || []).filter(matches) : [];

  const list = document.getElementById("list");
  list.replaceChildren();

  for (const category of categories) {
    const posts = found.filter((post) => post.category === category.name);
    if (posts.length === 0) continue;
    list.append(el("section", { class: "group" },
      el("h2", {}, category.name, el("small", {}, String(posts.length))),
      el("ul", { class: "tiles" }, ...posts.map(makeTile))));
  }
  if (inner.length > 0) {
    list.append(el("section", { class: "group" },
      el("h2", {}, "글 안에서 찾은 결과", el("small", {}, String(inner.length))),
      el("ul", { class: "tiles" }, ...inner.map(makeTile))));
  }
  if (found.length + inner.length === 0) {
    list.append(el("p", { class: "empty" }, "검색 결과가 없어요. 다른 단어로 찾아보세요."));
  }
}

function showHome() {
  document.title = site.title;
  document.getElementById("brand").textContent = site.appName;

  const chips = ["전체", ...categories.map((c) => c.name)].map((name) => el("button", {
    class: "chip", type: "button", "aria-pressed": String(selectedCategory === name),
    onclick: (event) => {
      selectedCategory = name;
      for (const chip of event.target.parentNode.children) {
        chip.setAttribute("aria-pressed", String(chip === event.target));
      }
      drawList();
    },
  }, name));

  app.replaceChildren(
    el("section", { class: "hero" },
      site.cover && el("img", { src: site.cover, alt: "환영합니다" }),
      el("div", {},
        el("h1", {}, site.title),
        el("p", {}, site.intro))),
    el("div", { class: "controls" },
      el("input", {
        type: "search", class: "search",
        placeholder: "무엇이 궁금하세요? (예: 수강신청, 학생증, 동아리 이름)", "aria-label": "글 검색",
        oninput: (event) => { searchWord = event.target.value; drawList(); },
      }),
      el("div", { class: "chips", role: "group", "aria-label": "분류" }, ...chips)),
    el("div", { id: "list" }));

  drawList();
}

showHome();
