import { Link } from "react-router-dom";

// 글 하나의 정사각형 아이콘. 누르면 /slug 로 이동해요.
// content.js 에 short 를 쓰면 아이콘 아래에는 그 짧은 이름이 보여요.
export default function PostTile({ post, color }) {
  return (
    <li className="tile" style={{ "--c": color }}>
      <Link className="tile-link" to={`/${post.slug}`} title={post.title}>
        <span className="tile-icon" aria-hidden="true">{post.icon}</span>
        <span className="tile-title">{post.short || post.title}</span>
      </Link>
    </li>
  );
}
