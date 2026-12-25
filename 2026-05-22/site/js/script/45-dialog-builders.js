// Share, search, QR, page source, print, clipboard and welcome dialogs.

const createShareDialog = () => {
  if (!document.querySelector("[data-share-dialog]")) {
    const dialog = document.createElement("div");
    dialog.className = "cache-dialog share-dialog";
    dialog.dataset.shareDialog = "";
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="cache-dialog-panel share-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="share-dialog-title">
        <button class="dialog-close-button" type="button" data-share-close aria-label="닫기" data-i18n-aria-label="share.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="share.eyebrow">Share</p>
        <h2 id="share-dialog-title" data-i18n="share.title">페이지 공유</h2>
        <p data-i18n="share.body">아래 링크를 복사해서 원하는 곳에 공유할 수 있습니다.</p>
        <label class="share-link-field">
          <span data-i18n="share.linkLabel">공유 링크</span>
          <input type="text" data-share-url readonly />
        </label>
        <div class="share-socials" aria-label="외부 공유" data-i18n-aria-label="aria.externalShare">
          <button type="button" data-share-target="native" data-i18n="share.native">기기 공유</button>
          <button type="button" data-share-target="x">X</button>
          <button type="button" data-share-target="facebook">Facebook</button>
          <button type="button" data-share-target="linkedin">LinkedIn</button>
          <button type="button" data-share-target="bluesky">Bluesky</button>
        </div>
        <p class="share-status" data-share-status hidden data-i18n="share.copied">페이지 링크 복사됨</p>
        <div class="cache-warning-actions">
          <button class="button cache-confirm-button share-copy-button" type="button" data-share-copy data-i18n="share.copy">페이지 링크 복사</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  shareDialog = document.querySelector("[data-share-dialog]");
  shareClose = document.querySelector("[data-share-close]");
  shareCopy = document.querySelector("[data-share-copy]");
  shareUrl = document.querySelector("[data-share-url]");
  shareStatus = document.querySelector("[data-share-status]");
  shareTargets = [...document.querySelectorAll("[data-share-target]")];
};

const createSiteSearchDialog = () => {
  if (document.querySelector("[data-site-search-dialog]")) return;

  const dialog = document.createElement("div");
  dialog.className = "cache-dialog search-dialog";
  dialog.dataset.siteSearchDialog = "";
  dialog.hidden = true;
  dialog.innerHTML = `
    <div class="cache-dialog-panel search-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title">
      <button class="dialog-close-button" type="button" data-site-search-close aria-label="닫기" data-i18n-aria-label="search.close">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
      <p class="eyebrow" data-i18n="search.eyebrow">Search</p>
      <h2 id="search-dialog-title" data-i18n="search.title">사이트 검색</h2>
      <label class="search-field">
        <span data-i18n="search.label">검색어</span>
        <input type="search" data-site-search-input data-i18n-placeholder="search.placeholder" placeholder="페이지, 설정, 정책 검색" autocomplete="off" />
      </label>
      <div class="search-results" data-site-search-results></div>
    </div>
  `;
  document.body.appendChild(dialog);
};

const createQrDialog = () => {
  if (!document.querySelector("[data-qr-dialog]")) {
    const dialog = document.createElement("div");
    dialog.className = "cache-dialog qr-dialog";
    dialog.dataset.qrDialog = "";
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="cache-dialog-panel qr-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="qr-dialog-title">
        <button class="dialog-close-button" type="button" data-qr-close aria-label="닫기" data-i18n-aria-label="qr.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="qr.eyebrow">QR Code</p>
        <h2 id="qr-dialog-title" data-i18n="qr.title">QR 코드 만들기</h2>
        <p data-i18n="qr.body">현재 페이지 링크를 스캔 가능한 QR 코드로 표시합니다.</p>
        <div class="qr-preview">
          <img data-qr-image alt="현재 페이지 링크 QR 코드" data-i18n-aria-label="qr.alt" />
        </div>
        <label class="share-link-field">
          <span data-i18n="share.linkLabel">공유 링크</span>
          <input type="text" data-qr-url readonly />
        </label>
        <p class="share-status" data-qr-status hidden data-i18n="qr.copied">QR 링크 복사됨</p>
        <div class="cache-warning-actions">
          <button class="button cache-confirm-button" type="button" data-qr-open-image data-i18n="qr.openImage">Open new tab image</button>
          <button class="button cache-confirm-button" type="button" data-qr-copy data-i18n="qr.copy">링크 복사</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  qrDialog = document.querySelector("[data-qr-dialog]");
  qrClose = document.querySelector("[data-qr-close]");
  qrOpenImage = document.querySelector("[data-qr-open-image]");
  qrCopy = document.querySelector("[data-qr-copy]");
  qrImage = document.querySelector("[data-qr-image]");
  qrUrl = document.querySelector("[data-qr-url]");
  qrStatus = document.querySelector("[data-qr-status]");
};

const createSourceDialog = () => {
  if (!document.querySelector("[data-source-dialog]")) {
    const dialog = document.createElement("div");
    dialog.className = "cache-dialog source-dialog";
    dialog.dataset.sourceDialog = "";
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="cache-dialog-panel source-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="source-dialog-title">
        <button class="dialog-close-button" type="button" data-source-close aria-label="닫기" data-i18n-aria-label="source.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="source.eyebrow">Source</p>
        <h2 id="source-dialog-title" data-i18n="source.title">페이지 소스</h2>
        <p data-i18n="source.body">현재 페이지의 HTML 소스를 사이트 안에서 확인합니다.</p>
        <div class="source-toolbar">
          <span data-source-meta data-i18n="source.meta">Current page</span>
          <p class="share-status" data-source-status hidden data-i18n="source.copied">소스가 복사되었습니다.</p>
        </div>
        <pre class="source-code" tabindex="0"><code data-source-code data-i18n="source.loading">소스를 불러오는 중입니다.</code></pre>
        <div class="cache-warning-actions">
          <button class="button cache-confirm-button" type="button" data-source-copy data-i18n="source.copy">소스 복사</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  sourceDialog = document.querySelector("[data-source-dialog]");
  sourceClose = document.querySelectorAll("[data-source-close]");
  sourceCopy = document.querySelector("[data-source-copy]");
  sourceCode = document.querySelector("[data-source-code]");
  sourceMeta = document.querySelector("[data-source-meta]");
  sourceStatus = document.querySelector("[data-source-status]");
};

const createPrintDialog = () => {
  if (!document.querySelector("[data-print-dialog]")) {
    const dialog = document.createElement("div");
    dialog.className = "cache-dialog print-dialog";
    dialog.dataset.printDialog = "";
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="cache-dialog-panel print-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="print-dialog-title">
        <button class="dialog-close-button" type="button" data-print-close aria-label="닫기" data-i18n-aria-label="source.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="print.eyebrow">Print</p>
        <h2 id="print-dialog-title" data-i18n="print.title">인쇄 설정</h2>
        <p data-i18n="print.body">인쇄 전용 레이아웃으로 버튼, 메뉴, 팝업을 숨기고 본문을 정리합니다.</p>
        <div class="print-options">
          <article>
            <strong data-i18n="print.optionCleanTitle">Clean layout</strong>
            <span data-i18n="print.optionCleanBody">내비게이션과 인터랙션 UI를 숨깁니다.</span>
          </article>
          <article>
            <strong data-i18n="print.optionReadableTitle">Readable text</strong>
            <span data-i18n="print.optionReadableBody">밝은 배경과 선명한 글자색으로 인쇄합니다.</span>
          </article>
          <article>
            <strong data-i18n="print.optionLinksTitle">Link friendly</strong>
            <span data-i18n="print.optionLinksBody">브라우저 인쇄 설정에서 PDF 저장도 가능합니다.</span>
          </article>
        </div>
        <div class="cache-warning-actions">
          <button class="button cache-confirm-button" type="button" data-print-confirm data-i18n="print.confirm">Print</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  printDialog = document.querySelector("[data-print-dialog]");
  printClose = document.querySelector("[data-print-close]");
  printConfirm = document.querySelector("[data-print-confirm]");
};

const createClipboardDialog = () => {
  if (!document.querySelector("[data-clipboard-dialog]")) {
    const dialog = document.createElement("div");
    dialog.className = "cache-dialog clipboard-dialog";
    dialog.dataset.clipboardDialog = "";
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="cache-dialog-panel clipboard-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="clipboard-dialog-title">
        <button class="dialog-close-button" type="button" data-clipboard-close aria-label="닫기" data-i18n-aria-label="clipboard.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="clipboard.eyebrow">Clipboard</p>
        <h2 id="clipboard-dialog-title" data-i18n="clipboard.title">Clipboard Center</h2>
        <p data-i18n="clipboard.body">이 사이트에서 복사한 링크, 제목, 텍스트만 이 브라우저에 임시로 저장합니다.</p>
        <p class="clipboard-status" data-clipboard-status></p>
        <div class="clipboard-list" data-clipboard-list></div>
        <div class="cache-warning-actions clipboard-actions">
          <button class="button cache-confirm-button" type="button" data-clipboard-clear data-i18n="clipboard.clear">전체 삭제</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  clipboardDialog = document.querySelector("[data-clipboard-dialog]");
  clipboardCloseButtons = [...document.querySelectorAll("[data-clipboard-close]")];
  clipboardList = document.querySelector("[data-clipboard-list]");
  clipboardStatus = document.querySelector("[data-clipboard-status]");
  clipboardClear = document.querySelector("[data-clipboard-clear]");
};

const createClipboardWarningDialog = () => {
  if (!document.querySelector("[data-clipboard-warning-dialog]")) {
    const dialog = document.createElement("div");
    dialog.className = "cache-dialog clipboard-warning-dialog";
    dialog.dataset.clipboardWarningDialog = "";
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="cache-dialog-panel clipboard-warning-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="clipboard-warning-title">
        <button class="dialog-close-button" type="button" data-clipboard-warning-close aria-label="닫기" data-i18n-aria-label="clipboard.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="clipboard.eyebrow">Clipboard</p>
        <h2 id="clipboard-warning-title" data-i18n="clipboard.warningTitle">민감정보 주의</h2>
        <p class="clipboard-warning" role="note" data-i18n="clipboard.warningBody">Clipboard Center는 이 브라우저의 로컬 저장소에 복사 기록을 남깁니다. 비밀번호, API 토큰, 결제 정보, 개인정보는 저장하지 않는 것이 좋습니다.</p>
        <div class="cache-warning-actions">
          <button class="button cache-cancel-button" type="button" data-clipboard-warning-close data-i18n="clipboard.close">닫기</button>
          <button class="button cache-confirm-button" type="button" data-clipboard-warning-continue data-i18n="clipboard.warningContinue">계속 열기</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  }

  clipboardWarningDialog = document.querySelector("[data-clipboard-warning-dialog]");
  clipboardWarningCloseButtons = [...document.querySelectorAll("[data-clipboard-warning-close]")];
  clipboardWarningContinue = document.querySelector("[data-clipboard-warning-continue]");
};

const createWelcomeDialog = () => {
  if (isSystemRecoveryPage) return;
  if (document.querySelector("[data-welcome-dialog]")) return;

  const dialog = document.createElement("div");
  dialog.className = "cache-dialog welcome-dialog";
  dialog.dataset.welcomeDialog = "";
  dialog.hidden = true;
  dialog.innerHTML = `
    <div class="cache-dialog-panel welcome-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="welcome-dialog-title">
      <button class="dialog-close-button" type="button" data-welcome-close aria-label="닫기" data-i18n-aria-label="share.close">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
      <p class="eyebrow" data-i18n="welcome.eyebrow">Welcome</p>
      <h2 id="welcome-dialog-title" data-i18n="welcome.title">First PrizeGames에 오신 것을 환영합니다</h2>
      <p data-i18n="welcome.body">처음 방문했다면 여기서 주요 페이지와 설정을 빠르게 둘러볼 수 있습니다.</p>
      <div class="welcome-feature-list" aria-label="Welcome highlights" data-i18n-aria-label="welcome.highlightsLabel">
        <article>
          ${navIconMarkup.updates}
          <div class="welcome-feature-copy">
            <strong data-i18n="welcome.updatesTitle">최신 업데이트</strong>
            <span data-i18n="welcome.updatesBody">최근 변경 사항과 새 기능을 확인합니다.</span>
          </div>
        </article>
        <article>
          ${navIconMarkup.settings}
          <div class="welcome-feature-copy">
            <strong data-i18n="welcome.settingsTitle">개인화 설정</strong>
            <span data-i18n="welcome.settingsBody">테마, 언어, 알림, 접근성 옵션을 조정합니다.</span>
          </div>
        </article>
        <article>
          ${navIconMarkup.trust}
          <div class="welcome-feature-copy">
            <strong data-i18n="welcome.trustTitle">신뢰 정보</strong>
            <span data-i18n="welcome.trustBody">개인정보, 보안, 상태 페이지로 바로 이동합니다.</span>
          </div>
        </article>
      </div>
      <div class="cache-warning-actions welcome-actions">
        <button class="button cache-cancel-button" type="button" data-welcome-close data-i18n="welcome.dismiss">나중에 보기</button>
        <a class="button cache-confirm-button" href="/updates" data-welcome-primary data-i18n="welcome.primary">둘러보기</a>
      </div>
    </div>
  `;
  document.body.appendChild(dialog);
};

const setupWelcomeDialog = () => {
  if (isSystemRecoveryPage) return;
  const welcomeSeenKey = "profile-welcome-seen";
  const dialog = document.querySelector("[data-welcome-dialog]");
  if (!dialog || localStorage.getItem(welcomeSeenKey) === "true") return;
  if (!document.body.classList.contains("landing-body")) {
    dialog.hidden = true;
    return;
  }
  if (!hasStorageConsent()) return;

  const closeWelcome = () => {
    localStorage.setItem(welcomeSeenKey, "true");
    document.body.classList.remove("welcome-dialog-open");
    dialog.classList.add("is-closing");
    window.setTimeout(() => {
      dialog.hidden = true;
      dialog.classList.remove("is-closing");
    }, 180);
  };

  dialog.querySelectorAll("[data-welcome-close]").forEach((button) => {
    button.addEventListener("click", closeWelcome);
  });

  dialog.querySelector("[data-welcome-primary]")?.addEventListener("click", () => {
    localStorage.setItem(welcomeSeenKey, "true");
    document.body.classList.remove("welcome-dialog-open");
  });

  dialog.addEventListener("click", (event) => {
    if (event.button === 0 && event.target === dialog) closeWelcome();
  });

  window.setTimeout(() => {
    if (localStorage.getItem(welcomeSeenKey) === "true") return;
    document.body.classList.add("welcome-dialog-open");
    dialog.hidden = false;
    dialog.querySelector("[data-welcome-close]")?.focus({ preventScroll: true });
  }, 900);
};
