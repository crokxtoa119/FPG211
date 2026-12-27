# 차세대 사이트 설계서 (1단계)

방향: 프로젝트와 게임이 앞, 담백하고 또렷한 말투, 긴 한 페이지 중심.
이 문서는 코드 변경이 없는 설계안입니다. 승인되면 2단계부터 만듭니다.

## 1. 구조

25쪽을 6쪽과 프로젝트 상세 3쪽으로 줄입니다.

| 새 주소 | 역할 |
|---|---|
| `/` | 긴 홈. 프로젝트 → 소식 → 만든 사람 → 함께하기 → 신뢰 요약 |
| `/projects/baldi-mods` | 프로젝트 상세 |
| `/projects/new-roblox-experience` | 프로젝트 상세 |
| `/projects/ui-ux` | 프로젝트 상세 |
| `/learn` | Unity 제작 입문 7단계, 요금제, 공식 자료 |
| `/updates` | 날짜별 변경 기록 |
| `/trust` | 개인정보, 보안, 약관, 라이선스, 접근성, 상태, 브랜드를 구역으로 묶은 한 페이지 |
| 설정, 검색 | 어디서든 여는 패널. 활동 기록은 설정 안으로 |

오류·점검·오프라인 페이지(404, 500, maintenance, offline, coming-soon)는 유지하고 문구만 고칩니다.

## 2. 옛 주소 → 새 주소 (`vercel.json` 301)

| 옛 주소 | 새 주소 |
|---|---|
| `/portal`, `/about`, `/Bio`, `/discover`, `/community`, `/feedback`, `/FAQ`, `/sitemap` | `/` 의 해당 구역 (`/#projects`, `/#about`, `/#maker`, `/#together` …) |
| `/Creator` | `/#projects` |
| `/Creator/baldimods` | `/projects/baldi-mods` |
| `/Creator/newrobloxexperience` | `/projects/new-roblox-experience` |
| `/Creator/uiux` | `/projects/ui-ux` |
| `/updates`, `/activity` | `/updates`, `/#settings` 패널 |
| `/trust`, `/security`, `/privacy`, `/terms`, `/license`, `/accessibility`, `/status`, `/brand` | `/trust#…` 각 구역 |
| `/settings`, `/search` | 홈으로 보낸 뒤 해당 패널을 엽니다 (`/?panel=settings`) |

구역 앵커는 `#projects #news #maker #together #trust` 로 고정합니다.

## 3. 문구 원칙

1. 한 문장에 사실 하나. 20자 안팎에서 끝냅니다.
2. "운영 공간", "경험을 만듭니다", "투명하게 안내합니다" 같은 장식어를 쓰지 않습니다.
3. 지금 사실과 다른 말은 쓰지 않습니다. 준비 중이면 "준비 중", 미공개면 "미공개".
4. 버튼은 동사로: "프로젝트 보기", "의견 보내기".
5. 한국어와 영어는 같은 구조, 같은 길이감으로 씁니다. 번역투를 피합니다.
6. 숫자와 날짜는 있는 그대로 씁니다.

현재 번역 키 1,496개 → 목표 500개 안팎.

## 4. 홈 구역별 초안

### 히어로
- ko: **First PrizeGames** / 직접 만드는 게임과 도구. / [프로젝트 보기] [소식 보기]
- en: **First PrizeGames** / Games and tools, made by hand. / [See projects] [Read the news]

### 프로젝트 (`#projects`)
세 장의 카드. 상태는 배지 하나로만 표시합니다.

| 프로젝트 | 상태 | ko 한 줄 | en 한 줄 |
|---|---|---|---|
| Baldi Mods | 준비 중 · 미공개 | 비공식 팬 모드. 검증된 빌드가 나오면 올립니다. | An unofficial fan mod. Builds go up once verified. |
| New Roblox Experience | 준비 중 · 미공개 | Roblox 게임. 공식 링크는 테스트가 끝난 뒤에 엽니다. | A Roblox game. The official link opens after testing. |
| UI/UX Design | 개선 중 | 이 사이트를 만든 과정과 디자인 규칙. | How this site was designed, and the rules behind it. |

배우고 싶은 분을 위한 줄: "Unity로 첫 게임을 만드는 법은 [배우기]에 정리했습니다."

### 소식 (`#news`)
최신 3건만. 날짜 + 제목 한 줄 + [전체 기록].
- ko 예: 2026년 6월 3일 · 설정에서 표시 보조 3단계를 고를 수 있습니다.
- en 예: Jun 3, 2026 · Display assistance now has three levels in Settings.

### 만든 사람 (`#maker`)
구급대원 이야기는 이 구역에만, 짧게 둡니다. 현재 Bio의 "현장 기록" 메모와 원칙 4개는 정리합니다.
- ko: 게임과 도구를 만드는 사람입니다. 본업은 구급대원입니다. 현장에서 배운 침착함과 기록하는 습관을 만드는 일에도 가져옵니다.
- en: I make games and tools. My day job is paramedic work. I bring the same calm and the habit of keeping records to what I build.

(문장은 본인이 확인해 주세요. 사실과 다르면 바로 고칩니다.)

### 함께하기 (`#together`)
세 칸: 의견 보내기 (Google Forms) · 대화하기 (GitHub Discussions 댓글) · 자주 묻는 질문 (5문항으로 축소).
- FAQ 유지 문항: 문의 위치, 피드백 방법, 개인정보, 로그인, 오프라인.
- 삭제: 배포 방법(1번), "Codex로 개발 가능?"(4번) — 방문자에게 필요 없는 내부 이야기.
- EMT 진로·게임 입문 FAQ는 `/learn` 의 "자주 묻는 질문"으로 옮깁니다. 확인 필요(질문 3 참고).

### 신뢰 요약 (`#trust`)
세 줄과 [자세히 보기](`/trust`).
- ko: 비밀번호는 저장하지 않습니다. 설정은 이 브라우저에만 남습니다. 광고·분석 쿠키는 쓰지 않습니다.
- en: No passwords are stored. Settings stay in this browser. No ad or analytics cookies.

## 5. 페이지별 요점

- **프로젝트 상세**: 현재 3쪽이 공통 틀(상태·공개·플랫폼·유형, 공개될 내용 4칸, 비공식 안내)을 씁니다. 틀은 유지, 문구만 절반으로. "아직 없는 것"을 나열하는 칸은 한 줄로 줄입니다.
- **배우기**: Unity 7단계 본문은 내용을 유지하고 문장만 다듬습니다. 요금제는 "2026년 기준, 공식 페이지 확인 필요"를 맨 위에 둡니다.
- **소식**: 지금 76개 키의 변경 기록을 날짜별 목록으로. 항목당 제목 한 줄 + 설명 한 줄.
- **신뢰**: 7개 문서를 구역으로 합칩니다. 각 구역은 고유 앵커와 "마지막 업데이트" 날짜를 가집니다. 법적 문구(약관, 라이선스, 개인정보)는 의미가 바뀌지 않게 최소한만 고칩니다.

## 6. 그대로 가져가는 것

디자인 토큰, 빌드 도구 3종, 테마·언어 전환, 표시 보조 3단계, Giscus 댓글, Google 로그인, 오프라인 캐시, 컨텍스트 메뉴·스크롤 버튼, 설정·검색·공유 등 대화상자.

## 7. 새로 쓰는 것과 쓰는 기법

- 홈 긴 페이지 레이아웃 (구역 + 현재 구역 표시 내비게이션)
- 헤더: 홈 구역 링크 + 배우기·소식·신뢰, 좁은 화면에서는 팝오버 메뉴
- 페이지 전환: 문서 간 View Transition (모션 줄이기 설정 시 끔)
- 구역 진입 효과: 스크롤 기반 애니메이션 (미지원 브라우저는 효과 없이 표시)
- 현재 구역 하이라이트: `scroll-target-group` + `:target-current` (미지원은 IntersectionObserver)

## 8. 확정된 결정

1. **영문**: 한국어와 영어를 함께 완성합니다. 영문 초안은 제가 쓰고 확인을 받습니다.
2. **EMT 진로 FAQ**: 새 사이트에서 뺍니다. 게임 입문 FAQ는 `/learn` 으로 옮깁니다.
3. **회원 전용 새 소식**: 코드(`site-notifications.js`)가 있어 유지합니다. **Pro Checkout**: 결제 코드가 없어 업데이트 기록에서 뺍니다 (`releaseCheckout`, 사용량·Team 관련 문구 포함 점검).
4. **구독 입력란**: 서버 발송이 없어 새 홈에서 뺍니다.

## 9. 완료 기록 (5단계 기준)

최종 구조는 계획과 아래가 다릅니다.

- `/feedback`, `/community`, `/settings`, `/search`, `/activity` 는 기능이 있는 페이지라 홈 구역이나 패널로 바꾸지 않고 그대로 두었습니다. (홈 "함께하기"가 `/feedback`, `/community` 로 연결됩니다.)
- 옛 `/portal`, `/about`, `/Bio`, `/discover`, `/FAQ`, `/sitemap` 은 홈의 구역(`/#maker`, `/#projects`, `/#together`)이나 `/` 로 301 이동합니다.
- 신뢰 7개 문서는 `/trust#privacy`, `#security`, `#terms`, `#license`, `#brand`, `#accessibility`, `#status` 로 이동합니다.
- 번역 키는 1,554개에서 1,060개로 줄었습니다. 목표 500개는 설정·대화상자·소식 기록의 실제 사용 키가 많아 도달하지 못했습니다.
- 페이지 전환 효과는 `@view-transition` 으로 넣었으나, 사이드바를 스크립트가 만들기 때문에 스크립트가 늦으면 브라우저가 건너뜁니다. 사이드바를 HTML에 미리 넣으면 안정됩니다.
