# AURA 월페이퍼 — 모던 풍수 아이폰 배경화면 마켓 (PWA)

- 배포 주소: https://ilwooshop.github.io/wallpapers/
- 원본 소스: `work/2026-12-19_wallpaper_market/site/`
- 정적 사이트(HTML/CSS/JS) · 의존성 없음 · GitHub Pages(`ilwooshop.github.io` 저장소의 `wallpapers/` 폴더)에서 서빙

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 랜딩 + 배경화면 그리드 + 잠금화면 미리보기 모달 + 풀팩 안내/구매 CTA |
| `styles.css` | 럭셔리 다크/골드 테마, 모바일 퍼스트 (아이폰 잠금화면 UI 포함) |
| `app.js` | 카드 렌더링, 미리보기 모달, 잠금화면 토글, 무료 다운로드, 구매 CTA |
| `manifest.json`, `sw.js`, `icons/` | PWA (홈 화면에 추가, 오프라인 캐시) |
| `img/` | 웹용 배경화면 1290×2796 JPEG + 썸네일 |

## 결제 링크 연결 (1줄 교체)

`app.js` 맨 위:

```js
const PURCHASE_URL = ""; // 스마트스토어·Gumroad 링크를 여기에 넣으면 구매 버튼이 바로 열립니다
```

- 비어 있으면 "결제 오픈 준비 중 · 문의 @ilwooshop" 안내 시트가 뜹니다.
- 링크를 넣으면 모든 구매 버튼(풀팩 구매하기, 풀팩 미리보기의 구매 버튼)이 새 탭으로 해당 URL을 엽니다.
- 문의 링크/핸들은 `CONTACT_URL`, `CONTACT_HANDLE`에서 바꿀 수 있습니다.

## 풀팩 구성 현황

- 현재 생성된 이미지: **4종** (무료 2종 + 풀팩 미리보기 2종). 나머지 8종은 아직 없으며 사이트에는 "풀팩 전용 디자인 8종 추가" 안내 카드만 있습니다.
- 8종을 추가로 생성한 뒤 `img/`에 넣고 `app.js`의 `WALLPAPERS` 배열과 `sw.js`의 `ASSETS`에 추가하면 됩니다.

## 수정 후 배포

`work/2026-12-19_wallpaper_market/site/`에서 수정 → `pages_repo/wallpapers/`로 복사 → 커밋/푸시.
CSS/JS를 바꾸면 `index.html`의 `?v=` 값과 `sw.js`의 `CACHE` 이름을 함께 올려 주세요(캐시 무효화).
