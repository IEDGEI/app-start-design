# App Start Design

앱의 기능과 아이콘에 맞춰 디자인하는 프롬프트와, 바로 실행할 수 있는 휴식 타이머 예제입니다.

App-aware design prompts and a warm matte UI starter. Runs locally with plain HTML, CSS and JavaScript.

![휴식 타이머 데스크톱 예제](docs/preview-desktop.png)

참고 이미지의 둥근 형태, 무광 재질, 부드러운 그림자와 여백을 새 앱에 적용하기 위한 자료입니다.
색상과 시각 요소는 새 앱의 기능 또는 앱 아이콘에 맞춰 정하고, 판단이 어려우면 먼저 질문하도록 프롬프트에 명시했습니다.

## 사용 방법

1. [design-prompt.md](design-prompt.md)를 열고 만들 앱의 정보와 기능을 채웁니다.
2. AI에 프롬프트와 [example.html](example.html), [reference.png](reference.png)를 함께 전달합니다.
3. 만들 앱의 아이콘이나 로고가 있으면 함께 전달합니다.

## 예제 실행

GitHub에서 **Code → Download ZIP**으로 내려받고 압축을 풀거나 저장소를 복제하세요.

`RUN.cmd` 또는 `index.html`을 더블클릭하세요. 별도 설치 없이 브라우저에서 실행됩니다.
`RUN.cmd`는 Windows용이며, macOS와 Linux에서는 `index.html`을 브라우저로 여세요.
휴식 타이머는 5·10·15분 선택, 시작, 일시정지, 재개, 초기화를 지원합니다.
`example.html`도 더블클릭하면 실행됩니다. 이미지와 글꼴을 위해 `assets` 폴더를 함께 보관하세요.

## 파일 안내

- `design-prompt.md`: 다른 앱에 적용하는 최신 프롬프트
- `example.html`: HTML·CSS·JavaScript를 모은 참고 코드
- `reference.png`: 원본 스타일 참고 이미지
- `index.html`: 예제 화면 구조
- `theme.css`: 색상, 글꼴, 간격, 모서리와 반응형 스타일
- `app.js`: 타이머 동작
- `assets/`: 컵 이미지와 Outfit 글꼴, 글꼴 라이선스
- `build-example.cjs`: 소스 코드를 통합 예제로 다시 묶는 스크립트

`index.html`, `theme.css`, `app.js`를 수정한 뒤 통합 예제도 갱신하려면,
Node.js가 설치된 환경에서 이 폴더를 열고 `node build-example.cjs`를 실행하세요.

예제의 SLOW라는 이름과 휴식 타이머, 버건디·크림·산호색은 참고용입니다.
새 앱에서는 수정된 프롬프트에 따라 기능과 아이콘에 맞는 구성을 선택합니다.
컵은 PNG 이미지이며, 글꼴의 라이선스는 `assets/OFL.txt`에 있습니다.

## 모바일 화면

<img src="docs/preview-mobile.png" alt="휴식 타이머 모바일 화면" width="300">

## 예제의 범위

브라우저에서 실행되는 로컬 타이머입니다. 새로고침하면 타이머가 초기화됩니다.
계정, 서버, 기록 저장, 시스템 알림 기능은 포함하지 않습니다.
시작·일시정지·재개·초기화·완료 상태와 390px 및 1440px 화면을 확인했습니다.

## 라이선스와 출처

이 저장소의 앱 소스 코드, 빌드 스크립트와 문서는 [MIT License](LICENSE)로 제공합니다.
글꼴과 참고 이미지의 출처 및 적용 범위는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)를 확인하세요.
