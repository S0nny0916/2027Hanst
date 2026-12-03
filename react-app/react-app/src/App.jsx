import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import PostPage from "./components/PostPage.jsx";

// 주소 구조:  /  → 첫 화면,   /글이름  → src/content/pages/글이름.html
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path=":slug" element={<PostPage />} />
      </Route>
    </Routes>
  );
}
