import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import pageMeta from "../content/pageMeta.json";
import HtmlContent from "./HtmlContent.jsx";

// src/content/pages 의 본문 HTML 들. 글을 열 때 하나씩 불러와요.
const bodies = import.meta.glob("../content/pages/*.html", { query: "?raw", import: "default" });

// 글 화면: 뒤로가기 링크, 아이콘·분류·제목, 본문
export default function PostPage() {
  const { slug } = useParams();
  const { hash } = useLocation();
  const meta = Object.hasOwn(pageMeta, slug) ? pageMeta[slug] : null;
  const [html, setHtml] = useState(null);

  useEffect(() => {
    document.title = meta ? `${meta.title} · 새내기 꿀팁` : "찾을 수 없는 글 · 새내기 꿀팁";
  }, [meta]);

  useEffect(() => {
    setHtml(null);
    if (!meta) return undefined;
    let current = true;
    bodies[`../content/pages/${slug}.html`]().then((text) => current && setHtml(text));
    return () => { current = false; };
  }, [slug, meta]);

  // 본문이 그려진 뒤 #앵커 위치로 이동
  useEffect(() => {
    if (html && hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [html, hash]);

  if (!meta) {
    return (
      <>
        <Link className="back" to="/">← 목록으로</Link>
        <p className="empty">찾을 수 없는 글이에요.</p>
      </>
    );
  }

  return (
    <>
      <Link className="back" to={meta.back.to}>{meta.back.label}</Link>

      <div className="page-head">
        <span className="page-icon" aria-hidden="true">{meta.icon}</span>
        {meta.tag && <span className="tag" style={{ "--c": meta.tag.color }}>{meta.tag.text}</span>}
        <h1>{meta.title}</h1>
      </div>

      {html !== null && <HtmlContent html={html} />}
    </>
  );
}
