// 기존 HTML 사이트(../site)의 글을 React 앱이 쓰는 형태로 바꾸는 일회용 스크립트예요.
//   node scripts/convert-pages.mjs
// - site/pages/*.html  →  src/content/pages/<이름>.html (본문만)  +  src/content/pageMeta.json (제목·아이콘·분류·뒤로가기)
// - site/content.js    →  src/content.js (page: "pages/x.html" 를 slug: "x" 로 바꿈)
// 이미 변환된 파일을 덮어쓰니, 변환 후에 글을 고쳤다면 다시 실행하지 마세요.

import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = join(root, "..", "site");
const pagesOut = join(root, "src", "content", "pages");
mkdirSync(pagesOut, { recursive: true });

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
   .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
const strip = (s) => decode(s.replace(/<[^>]+>/g, "")).trim();

// 본문 안의 주소를 React 앱에서 쓰는 주소로 바꿔요.
function fixLinks(html) {
  return html
    .replace(/(href|src)="\.\.\/index\.html"/g, '$1="/"')
    .replace(/(href|src)="\.\.\/(images|files)\//g, '$1="/$2/')
    .replace(/href="([\w-]+)\.html(#[^"]*)?"/g, 'href="/$1$2"');
}

const meta = {};
for (const file of readdirSync(join(siteDir, "pages")).filter((f) => f.endsWith(".html"))) {
  const slug = file.replace(/\.html$/, "");
  const src = readFileSync(join(siteDir, "pages", file), "utf8");

  const back = src.match(/<a class="back" href="([^"]*)">([^<]*)<\/a>/);
  const icon = src.match(/<span class="page-icon"[^>]*>([^<]*)<\/span>/);
  const tag = src.match(/<span class="tag" style="--c: ([^"]*)">([^<]*)<\/span>/);
  const title = src.match(/<h1>([\s\S]*?)<\/h1>/);
  const body = src.match(/<article class="content">([\s\S]*?)<\/article>/);
  if (!back || !icon || !title || !body) throw new Error(`${file}: 예상한 구조가 아니에요`);

  const backHref = back[1] === "../index.html" ? "/" : "/" + back[1].replace(/\.html$/, "");
  meta[slug] = {
    icon: icon[1],
    title: strip(title[1]),
    tag: tag ? { color: tag[1], text: decode(tag[2]) } : null,
    back: { to: backHref, label: decode(back[2]) },
  };
  writeFileSync(join(pagesOut, `${slug}.html`), fixLinks(body[1]).trim() + "\n");
}
writeFileSync(join(root, "src", "content", "pageMeta.json"), JSON.stringify(meta, null, 2) + "\n");

// content.js → ES 모듈
let content = readFileSync(join(siteDir, "content.js"), "utf8");
content = content.slice(content.indexOf("window.SITE = {"));
content = content
  .replace("window.SITE = {", "const site = {")
  .replace(/page: "pages\/([\w-]+)\.html"/g, 'slug: "$1"')
  .replace('cover: "images/welcome.png"', 'cover: "/images/welcome.png"')
  .replace(/\(목록 화면의 카드는 각 HTML 파일에 있으니 새 글은 두 곳에 추가하세요\.\)/, "(동아리 목록 같은 카드는 글 본문 HTML 안에도 있으니 새 글은 두 곳에 추가하세요.)");
const header = `/* =========================================================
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

`;
writeFileSync(join(root, "src", "content.js"), header + content.trimEnd() + "\n\nexport default site;\n");

console.log(`글 ${Object.keys(meta).length}개 변환 완료`);
