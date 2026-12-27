// The list of pages the site search looks through.

const siteSearchIndex = [
  {
    titleKey: "search.homeTitle",
    bodyKey: "search.homeBody",
    url: "/",
    keywords: {
      ko: "home 공식 첫 화면 first prize games 프로필 응급 대응 소개 신뢰 포털",
      en: "home official first screen first prize games profile emergency response trust portal",
    },
  },
  {
    titleKey: "search.portalTitle",
    bodyKey: "search.portalBody",
    url: "/portal",
    keywords: {
      ko: "portal 포털 기존 home 공유 구독 업데이트 피드백 빠른 이동",
      en: "portal old home share subscribe updates feedback quick navigation",
    },
  },
  {
    titleKey: "search.discoverTitle",
    bodyKey: "search.discoverBody",
    url: "/discover",
    keywords: {
      ko: "discover 둘러보기 추천 프로젝트 최신 업데이트 커뮤니티 탐색",
      en: "discover featured projects latest updates community explore browse",
    },
  },
  {
    titleKey: "search.creatorTitle",
    bodyKey: "search.creatorBody",
    url: "/learn",
    keywords: {
      ko: "배우기 learn creator unity 유니티 게임 개발 c# 스크립트 씬 가격 요금제 pricing personal pro enterprise industry",
      en: "learn creator unity game development c# script scene pricing personal pro enterprise industry",
    },
  },
  {
    titleKey: "search.baldiModsTitle",
    bodyKey: "search.baldiModsBody",
    url: "/projects/baldi-mods",
    keywords: {
      ko: "baldi mods 발디 모드 creator 팬 프로젝트 배포 설치 호환성 릴리스",
      en: "baldi mods creator fan project release install compatibility distribution",
    },
  },
  {
    titleKey: "search.newRobloxTitle",
    bodyKey: "search.newRobloxBody",
    url: "/projects/new-roblox-experience",
    keywords: {
      ko: "new roblox experience 로블록스 게임 creator 프로젝트 공개 접속 기기 지원",
      en: "new roblox experience creator project public access device support game",
    },
  },
  {
    titleKey: "search.uiuxTitle",
    bodyKey: "search.uiuxBody",
    url: "/projects/ui-ux",
    keywords: {
      ko: "ui ux 디자인 사용자 경험 인터페이스 반응형 접근성 정보 구조 디자인 시스템 사례",
      en: "ui ux design user experience interface responsive accessibility information architecture design system case study",
    },
  },
  {
    titleKey: "search.bioTitle",
    bodyKey: "search.bioBody",
    url: "/Bio",
    keywords: {
      ko: "bio 자기소개 좋아하는 것 게임 ui ux roblox baldi bbq",
      en: "bio about favorite things game ui ux roblox baldi bbq",
    },
  },
  {
    titleKey: "search.aboutTitle",
    bodyKey: "search.aboutBody",
    url: "/about",
    keywords: {
      ko: "about first prizegames 소개 게임 크리에이터 운영 원칙 접근성 개인정보 브라우저 저장 구글 로그인 외부 서비스 피드백",
      en: "about first prizegames games creator principles accessibility privacy browser storage google sign in external services feedback",
    },
  },
  {
    titleKey: "search.faqTitle",
    bodyKey: "search.faqBody",
    url: "/FAQ",
    keywords: {
      ko: "faq emt paramedic 미국 응급구조사 게임 개발자 배포 문의 개인정보",
      en: "faq emt paramedic united states game developer deployment contact privacy",
    },
  },
  {
    titleKey: "search.updatesTitle",
    bodyKey: "search.updatesBody",
    url: "/updates",
    keywords: {
      ko: "최신 업데이트 변경 사항 릴리스 구글 로그인 사용량 결제 상태 개인정보 쿠키 화면 안정성",
      en: "latest updates changes release notes google sign in usage checkout status privacy cookies interface reliability",
    },
  },
  {
    titleKey: "search.activityTitle",
    bodyKey: "search.activityBody",
    url: "/activity",
    keywords: {
      ko: "activity 활동 최근 방문 기록 타임라인 검색 공유 로컬 저장소 지우기",
      en: "activity recent visits actions timeline search share local storage clear",
    },
  },
  {
    titleKey: "search.sitemapTitle",
    bodyKey: "search.sitemapBody",
    url: "/sitemap",
    keywords: {
      ko: "sitemap 사이트맵 전체 페이지 링크 구조 검색엔진 xml 정책 설정 도구",
      en: "sitemap site map all pages links structure search engine xml policy settings tools",
    },
  },
  {
    titleKey: "search.serverErrorTitle",
    bodyKey: "search.serverErrorBody",
    url: "/500",
    keywords: {
      ko: "500 서버 오류 server error 장애 복구 상태 status 피드백",
      en: "500 server error outage recovery status feedback",
    },
  },
  {
    titleKey: "search.maintenanceTitle",
    bodyKey: "search.maintenanceBody",
    url: "/maintenance",
    keywords: {
      ko: "maintenance 점검 서비스 정비 업데이트 상태 status 기업 안내",
      en: "maintenance planned service update status company notice",
    },
  },
  {
    titleKey: "search.comingSoonTitle",
    bodyKey: "search.comingSoonBody",
    url: "/coming-soon",
    keywords: {
      ko: "coming soon 준비 중 새 기능 베타 업데이트 출시 예정 미리보기",
      en: "coming soon planned feature beta updates upcoming preview",
    },
  },
  {
    titleKey: "search.trustTitle",
    bodyKey: "search.trustBody",
    url: "/trust",
    keywords: {
      ko: "trust center 신뢰 센터 보안 개인정보 접근성 상태 법적 안내 기업 사이트",
      en: "trust center security privacy accessibility status legal company site",
    },
  },
  {
    titleKey: "search.statusTitle",
    bodyKey: "search.statusBody",
    url: "/trust#status",
    keywords: {
      ko: "status 상태 운영 라우트 알림 저장소 공유 메타 점검 operational",
      en: "status operational routes notifications storage sharing metadata health check",
    },
  },
  {
    titleKey: "search.securityTitle",
    bodyKey: "search.securityBody",
    url: "/trust#security",
    keywords: {
      ko: "security 보안 쿠키 로컬 저장소 알림 권한 외부 서비스",
      en: "security cookies local storage notifications permissions external services",
    },
  },
  {
    titleKey: "search.settingsTitle",
    bodyKey: "search.settingsBody",
    url: "/settings",
    keywords: {
      ko: "settings 설정 테마 언어 우클릭 메뉴 캐시 저장용량 kid mode 접근성 사이드바 내비게이션",
      en: "settings theme language context menu cache storage kid mode accessibility sidebar navigation",
    },
  },
  {
    titleKey: "search.accessibilityTitle",
    bodyKey: "search.accessibilityBody",
    url: "/trust#accessibility",
    keywords: {
      ko: "accessibility 접근성 키보드 포커스 색 대비 언어 움직임 감소",
      en: "accessibility keyboard focus contrast language mobile display standards",
    },
  },
  {
    titleKey: "search.privacyTitle",
    bodyKey: "search.privacyBody",
    url: "/trust#privacy",
    keywords: {
      ko: "privacy 개인정보처리방침 로컬 저장소 localstorage 외부 링크 피드백",
      en: "privacy policy localstorage local preferences external links feedback",
    },
  },
  {
    titleKey: "search.licenseTitle",
    bodyKey: "search.licenseBody",
    url: "/trust#license",
    keywords: {
      ko: "license 오픈소스 라이선스 mit 코드 이미지 로고 저작권",
      en: "license open source mit code images logo copyright",
    },
  },
  {
    titleKey: "search.brandTitle",
    bodyKey: "search.brandBody",
    url: "/trust#brand",
    keywords: {
      ko: "brand 브랜드 안내 로고 색상 글꼴 폰트 이름 상표 허가 사칭 가이드라인",
      en: "brand guidelines logo colors fonts name trademark permission impersonation",
    },
  },
  {
    titleKey: "search.termsTitle",
    bodyKey: "search.termsBody",
    url: "/trust#terms",
    keywords: {
      ko: "terms 이용약관 약관 사용 조건 피드백 로컬 설정",
      en: "terms terms of use conditions feedback local settings",
    },
  },
  {
    titleKey: "search.feedbackTitle",
    bodyKey: "search.feedbackBody",
    url: "/feedback",
    keywords: {
      ko: "feedback 피드백 버그 문의 개선 google forms",
      en: "feedback bug report contact improvement google forms",
    },
  },
  {
    titleKey: "search.communityTitle",
    bodyKey: "search.communityBody",
    url: "/community",
    keywords: {
      ko: "community 커뮤니티 공개 질문 아이디어 댓글 giscus github discussions",
      en: "community public questions ideas comments giscus github discussions",
    },
  },
];
