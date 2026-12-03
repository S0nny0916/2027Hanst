import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import site from "../content.js";
import ThemeToggle from "./ThemeToggle.jsx";

// 다른 글로 이동하면 맨 위로 올려요. (#주소가 있으면 그 위치로)
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}

// 모든 화면에 보이는 위쪽 막대
export default function Layout() {
  useScrollOnNavigate();
  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">{site.appName}</Link>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
