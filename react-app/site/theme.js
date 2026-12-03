// 밝은 화면 / 어두운 화면 전환. 모든 페이지가 함께 사용해요.
(() => {
  const root = document.documentElement;

  // 저장이 막힌 환경에서도 버튼은 동작하도록 try 로 감싸요.
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch { /* 저장된 값 없이 진행 */ }

  document.getElementById("theme").addEventListener("click", () => {
    const isDark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch { /* 저장 안 함 */ }
  });
})();
