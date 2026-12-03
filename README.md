# 새내기 꿀팁 웹앱

HTML, CSS, 자바스크립트만으로 만든 웹앱입니다. 설치나 빌드 없이 파일을 고치면 바로 반영됩니다.

## 어떤 파일을 고치나요?

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 글 본문 | `site/pages/*.html` |
| 첫 화면 문구, 글 목록, 분류, 검색에 나오는 글 | `site/content.js` |
| 색상, 글자 크기, 배치 | `site/styles.css` |
| 목록의 검색, 분류 버튼 동작 | `site/app.js` |
| 밝은/어두운 화면 전환 | `site/theme.js` |
| 사진 | `site/images/글이름/` |
| PDF | `site/files/` |

## 페이지 구성

```
index.html (첫 화면)
├─ todo.html              뭐해야되나요?
├─ student-card.html      대학교 학생증 발급 안내
├─ tb-test.html           결핵검사 업로드 방법
├─ professor-email.html   교수님께 메일 쓰는 법
├─ gls-rules.html         GLS 교양교육과정 이수 원칙 정리
├─ classes.html           어떤 수업을 들어야하나요?
├─ course-guide.html      수강신청 길라잡이
├─ gls-curriculum.html    GLS 교육 과정
├─ deco-spot.html         데코 스팟
├─ ice-breaking.html      아이스브레이킹
│   └─ ice-*.html         대화 주제 4개
└─ clubs.html             동아리 정보
    └─ club-guide.html    동아리 안내
        └─ club-*.html    동아리 57개
```

`index.html` 외의 파일은 모두 `site/pages/`에 있습니다.

## 고치고 확인하기

1. VS Code로 이 폴더를 엽니다.
2. `site/index.html`을 더블클릭해 브라우저로 엽니다.
3. 파일을 고치고 저장한 뒤 브라우저에서 새로고침(F5) 합니다.

## 새 글 추가

1. `site/pages/`의 비슷한 파일을 복사해 새 이름으로 저장하고 내용을 고칩니다.
2. 첫 화면에 보일 글은 `content.js`의 `posts`에 추가합니다.
3. 다른 글 안에 넣을 글은 그 글의 카드 목록에 `<li>`를 추가하고, `content.js`의 `subpages`에도 추가합니다.

## 알아둘 점

- 동아리 일부의 상단 사진(Unsplash)과 `GLS 교육 과정`의 문서(Google Drive)는 인터넷에서 불러옵니다.
- `source/`에는 Notion에서 내보낸 원본 zip이 보관되어 있습니다.

## Vercel 배포

```powershell
npx vercel site --prod
```

배포한 주소는 누구나 볼 수 있습니다. 글과 **사진 속에** 연락처·학번·단체 채팅방 QR 같은 정보가 있는지,
공개해도 되는 자료인지 먼저 확인하세요.
