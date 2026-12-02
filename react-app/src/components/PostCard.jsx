import { Link } from "react-router-dom";

// 글 하나의 카드. 누르면 /slug 로 이동해요.
export default function PostCard({ post, color }) {
  return (
    <li className="card" style={{ "--c": color }}>
      <Link className="card-link" to={`/${post.slug}`}>
        <span className="card-icon" aria-hidden="true">{post.icon}</span>
        <span className="card-title">{post.title}</span>
      </Link>
    </li>
  );
}
