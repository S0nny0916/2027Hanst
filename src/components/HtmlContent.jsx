import { useNavigate } from "react-router-dom";

// 글 본문(HTML)을 그대로 보여줘요. 본문 안의 내부 링크는 페이지를 새로 불러오지 않고 앱 안에서 이동해요.
export default function HtmlContent({ html }) {
  const navigate = useNavigate();

  // 본문의 "예시 복사하기" 버튼: 바로 앞의 글을 복사해요.
  async function copyExample(button) {
    const text = button.previousElementSibling;
    try {
      await navigator.clipboard.writeText(text.textContent);
      button.textContent = "복사했어요";
    } catch {
      // 복사가 막힌 환경에서는 글을 선택해 줘요
      getSelection().selectAllChildren(text);
      button.textContent = "글을 선택했어요. 복사해 주세요";
    }
    setTimeout(() => { button.textContent = "예시 복사하기"; }, 2000);
  }

  function handleClick(event) {
    const copyButton = event.target.closest("button.copy");
    if (copyButton) {
      copyExample(copyButton);
      return;
    }
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a");
    if (!link || link.target === "_blank") return;
    const href = link.getAttribute("href");
    // "/글이름" 형태만 앱 안에서 이동. #앵커, 외부 주소, 사진/PDF 는 브라우저가 알아서 처리해요.
    if (!href || !href.startsWith("/") || /^\/(images|files)\//.test(href)) return;
    event.preventDefault();
    navigate(href);
  }

  return <article className="content" onClick={handleClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
