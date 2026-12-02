// 밝은 화면 / 어두운 화면 전환. 고른 값은 브라우저에 저장돼요. (색은 styles.css 에 있어요)
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    // 저장이 막힌 환경에서도 버튼은 동작하도록 try 로 감싸요.
    try { localStorage.setItem("theme", root.dataset.theme); } catch { /* 저장 안 함 */ }
  }

  return (
    <button id="theme" className="icon-btn" type="button" aria-label="밝은 화면과 어두운 화면 전환" onClick={toggle}>
      🌓
    </button>
  );
}
