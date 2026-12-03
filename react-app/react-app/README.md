# 새내기 꿀팁 (React)

`../site`의 HTML 사이트를 React(Vite)로 옮긴 버전입니다. 원본 `site/` 폴더는 그대로 두었어요.

## 실행

```powershell
cd "D:\Semesters\새섬\새내기들 꿀팁\react-app"
npm install    # 처음 한 번만
npm start      # http://localhost:3000
```

파일을 저장하면 브라우저가 바로 새로고침돼요. 배포용 파일은 `npm run build`로 `dist/`에 만들어져요.

## 어떤 파일을 고치나요?

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 첫 화면 문구, 글 목록, 분류 | `src/content.js` |
| 글 본문 | `src/content/pages/글이름.html` |
| 글의 제목·아이콘·분류 띠·뒤로가기 | `src/content/pageMeta.json` |
| 첫 화면 (검색, 분류 버튼) | `src/components/Home.jsx` |
| 글 화면 | `src/components/PostPage.jsx` |
| 위쪽 막대, 🌓 버튼 | `src/components/Layout.jsx`, `ThemeToggle.jsx` |
| 색상, 글자 크기, 배치 | `src/styles.css` |
| 사진, PDF | `public/images/글이름/`, `public/files/` |

주소는 `/글이름` 형태예요. (예: `/club-guide`)

## 알아둘 점

- 글 본문은 HTML 그대로 보여주기 때문에 글 안의 링크는 `href="/글이름"`처럼 적어요.
- `scripts/convert-pages.mjs`는 `site/`에서 처음 옮길 때 한 번 쓴 스크립트예요. 다시 실행하면 이후 수정이 덮어써져요.
- Vercel에 올릴 때는 `vercel.json`이 주소 이동(`/글이름`)을 처리해요.
