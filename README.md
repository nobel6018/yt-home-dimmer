# YouTube Home Dimmer

유튜브 메인 페이지 추천 피드를 어둡고 흐리게 가려, 알고리즘에 빨려들어가지 않도록 돕는 크롬 확장.

홈 피드 자리에는 집중·성장·미래에 대한 짧은 문구가 매일 한 개씩 로테이션되어 표시됩니다.

## 기능

- `youtube.com` 메인 페이지에서만 동작 (영상 시청·검색 결과·구독 페이지는 영향 없음)
- 메인 피드만 dim + blur 처리, 검색창·사이드바·헤더는 그대로 사용 가능
- 추천 영상 영역 클릭 차단 (스크롤은 가능)
- 100개 문구 풀에서 로컬 자정마다 하나 선택, 화면 중앙 상단에 표시
- 툴바 아이콘 클릭 → 팝업에서 Dim(60–100), Blur(0.2–1.0) 슬라이더로 실시간 조정

## 설치 (개발자 모드)

1. 이 리포지토리를 클론 또는 다운로드
2. Chrome → `chrome://extensions`
3. 우상단 **개발자 모드** 활성화
4. **압축해제된 확장 프로그램을 로드합니다** → 리포지토리 폴더 선택

## 권한

- `storage`: dim/blur 설정값을 로컬에 저장 (외부 전송 없음)
- 호스트 권한: `*://www.youtube.com/*` 만

데이터를 외부로 전송하거나 수집하지 않습니다.

## 파일 구조

```
.
├── manifest.json     # MV3 manifest
├── content.js        # 100 quotes + DOM injection + storage 연동
├── styles.css        # overlay + sticky quote + CSS 변수
├── popup.html
├── popup.css
├── popup.js          # dim/blur 슬라이더, chrome.storage.local
└── icons/            # 16/32/48/128
```

## 라이선스

MIT
