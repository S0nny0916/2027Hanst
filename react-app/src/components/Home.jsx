import { useEffect, useMemo, useState } from "react";
import site from "../content.js";
import PostTile from "./PostTile.jsx";

// content.js 의 categories 에 없는 분류를 쓴 글도 빠지지 않게 합쳐요
const categories = [...site.categories];
for (const post of site.posts) {
  if (!categories.some((c) => c.name === post.category)) {
    categories.push({ name: post.category, color: "#a39a93" });
  }
}
const colorOf = (name) => categories.find((c) => c.name === name).color;

// 첫 화면: 소개 상자, 검색창, 분류 버튼, 글 목록
export default function Home() {
  const [searchWord, setSearchWord] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("전체");

  useEffect(() => { document.title = site.title; }, []);

  const { found, inner } = useMemo(() => {
    const words = searchWord.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = (post) => {
      if (selectedCategory !== "전체" && post.category !== selectedCategory) return false;
      const target = `${post.title} ${post.category} ${post.group || ""} ${post.keywords || ""}`.toLowerCase();
      return words.every((word) => target.includes(word));
    };
    return {
      found: site.posts.filter(matches),
      // 안쪽 글(동아리 등)은 검색어를 입력했을 때만 보여줘요
      inner: words.length ? (site.subpages || []).filter(matches) : [],
    };
  }, [searchWord, selectedCategory]);

  return (
    <>
      <section className="hero">
        {site.cover && <img src={site.cover} alt="환영합니다" />}
        <div>
          <h1>{site.title}</h1>
          <p>{site.intro}</p>
        </div>
      </section>

      <div className="controls">
        <input
          type="search"
          className="search"
          placeholder="무엇이 궁금하세요? (예: 수강신청, 학생증, 동아리 이름)"
          aria-label="글 검색"
          value={searchWord}
          onChange={(event) => setSearchWord(event.target.value)}
        />
        <div className="chips" role="group" aria-label="분류">
          {["전체", ...categories.map((c) => c.name)].map((name) => (
            <button
              key={name}
              className="chip"
              type="button"
              aria-pressed={selectedCategory === name}
              onClick={() => setSelectedCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div id="list">
        {categories.map((category) => {
          const posts = found.filter((post) => post.category === category.name);
          if (posts.length === 0) return null;
          return (
            <section className="group" key={category.name}>
              <h2>{category.name}<small>{posts.length}</small></h2>
              <ul className="tiles">
                {posts.map((post) => <PostTile key={post.slug} post={post} color={category.color} />)}
              </ul>
            </section>
          );
        })}
        {inner.length > 0 && (
          <section className="group">
            <h2>글 안에서 찾은 결과<small>{inner.length}</small></h2>
            <ul className="tiles">
              {inner.map((post) => <PostTile key={post.slug} post={post} color={colorOf(post.category)} />)}
            </ul>
          </section>
        )}
        {found.length + inner.length === 0 && (
          <p className="empty">검색 결과가 없어요. 다른 단어로 찾아보세요.</p>
        )}
      </div>
    </>
  );
}
