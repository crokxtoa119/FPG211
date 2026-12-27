// Profile, keyboard shortcuts and settings dialogs; sidebar account and help menus.

const createUserProfileDialog = () => {
  if (document.querySelector("[data-user-profile-dialog]")) return;

  const dialog = document.createElement("section");
  dialog.className = "user-profile-dialog";
  dialog.dataset.userProfileDialog = "";
  dialog.hidden = true;
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "user-profile-title");
  dialog.innerHTML = `
    <div class="user-profile-panel">
      <button class="user-profile-close" type="button" data-user-profile-close aria-label="Close">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
      <div class="user-profile-head">
        <div class="user-profile-avatar-wrap">
          <img class="user-profile-avatar" src="/assets/well-avatar.webp" alt="" width="192" height="192" loading="lazy" decoding="async" data-profile-avatar-preview />
        </div>
        <div class="user-profile-summary">
          <p class="eyebrow" data-i18n="profileDialog.eyebrow">Profile</p>
          <h2 id="user-profile-title" data-profile-name>My name</h2>
          <p data-i18n="profileDialog.body">Name, photo, and visibility.</p>
          <span class="user-profile-plan-pill" data-profile-plan>Member</span>
        </div>
      </div>
      <div class="user-profile-section user-profile-auth-section">
        <div class="user-profile-section-copy">
          <h3 data-i18n="auth.sectionTitle">Google account</h3>
          <p data-profile-auth-status data-i18n="auth.signedOutBody">Sign in to use your Google name and profile photo on this device.</p>
        </div>
        <button class="user-profile-mini-button" type="button" data-profile-auth-action data-i18n="auth.signIn">Sign in with Google</button>
      </div>
      <div class="user-profile-section" data-profile-local-control>
        <div class="user-profile-section-copy">
          <h3 data-i18n="profileDialog.accountSection">Account details</h3>
        </div>
        <label class="user-profile-control">
          <span data-i18n="profileDialog.nameControl">User name</span>
          <input type="text" value="My name" maxlength="40" data-profile-name-input />
        </label>
      </div>
      <div class="user-profile-section" data-profile-local-control>
        <div class="user-profile-section-copy">
          <h3 data-i18n="profileDialog.photoSection">Profile photo</h3>
          <strong data-profile-avatar-status data-i18n="profileDialog.avatarDefault">Ambulance image</strong>
        </div>
        <div class="user-profile-photo-actions">
          <label class="user-profile-upload">
            <span data-i18n="profileDialog.photoControl">Add profile photo</span>
            <input type="file" accept="image/png,image/jpeg,image/webp" data-profile-avatar-input />
          </label>
          <button class="user-profile-mini-button" type="button" data-profile-avatar-reset data-profile-local-control data-i18n="profileDialog.photoReset">Reset photo</button>
        </div>
      </div>
      <div class="user-profile-section">
        <div class="user-profile-section-copy">
          <h3 data-i18n="profileDialog.privacySection">Privacy</h3>
        </div>
        <div class="user-profile-visibility-field">
          <span data-i18n="profileDialog.visibility">Profile visibility</span>
          <button class="user-profile-toggle" type="button" data-profile-visibility-toggle aria-pressed="true">
            <strong data-profile-visibility-status data-i18n="profileDialog.visibilityOn">Visible</strong>
          </button>
        </div>
      </div>
      <div class="user-profile-actions">
        <button class="button" type="button" data-profile-reset data-profile-local-control data-i18n="profileDialog.reset">Reset</button>
        <button class="button primary" type="button" data-profile-save data-profile-local-control data-i18n="profileDialog.save">Save</button>
      </div>
    </div>
  `;
  document.body.append(dialog);
};

const createKeyboardShortcutsDialog = () => {
  if (document.querySelector("[data-keyboard-shortcuts-dialog]")) return;

  const dialog = document.createElement("div");
  dialog.className = "cache-dialog keyboard-shortcuts-dialog";
  dialog.dataset.keyboardShortcutsDialog = "";
  dialog.hidden = true;
  dialog.innerHTML = `
    <div class="cache-dialog-panel keyboard-shortcuts-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="keyboard-shortcuts-title">
      <button class="dialog-close-button" type="button" data-keyboard-shortcuts-close aria-label="닫기" data-i18n-aria-label="share.close">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
      <p class="eyebrow" data-i18n="keyboardShortcuts.eyebrow">SHORTCUTS</p>
      <h2 id="keyboard-shortcuts-title" data-i18n="keyboardShortcuts.title">Keyboard shortcuts</h2>
      <p data-i18n="keyboardShortcuts.body">Use these shortcuts to move faster around the site.</p>
      <dl class="keyboard-shortcuts-list">
        <div><dt><kbd>Ctrl</kbd><kbd>K</kbd></dt><dd data-i18n="keyboardShortcuts.search">Open search</dd></div>
        <div><dt><kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>C</kbd></dt><dd data-i18n="keyboardShortcuts.copy">Copy page link</dd></div>
        <div><dt><kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>S</kbd></dt><dd data-i18n="keyboardShortcuts.share">Open share</dd></div>
        <div><dt><kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>Q</kbd></dt><dd data-i18n="keyboardShortcuts.qr">Create QR code</dd></div>
        <div><dt><kbd>Ctrl</kbd><kbd>P</kbd></dt><dd data-i18n="keyboardShortcuts.print">Open print options</dd></div>
        <div><dt><kbd>Esc</kbd></dt><dd data-i18n="keyboardShortcuts.close">Close popup or menu</dd></div>
      </dl>
    </div>
  `;
  document.body.append(dialog);
};

const createSettingsDialog = () => {
  if (document.body.classList.contains("settings-modal-body")) return;
  if (document.querySelector("[data-settings-dialog]")) return;

  const dialog = document.createElement("div");
  dialog.className = "settings-dialog";
  dialog.dataset.settingsDialog = "";
  dialog.hidden = true;
  dialog.innerHTML = `
    <section class="settings-modal" aria-labelledby="settings-dialog-title">
      <aside class="settings-modal-nav" aria-label="Settings sections">
        <button class="settings-modal-close" type="button" aria-label="Close settings" data-settings-dialog-close data-i18n-aria-label="share.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <button class="settings-modal-tab is-active" type="button" data-settings-modal-tab="general">
          ${navIconMarkup.settings}
          <span data-i18n="settings.generalTab">일반</span>
        </button>
        <button class="settings-modal-tab" type="button" data-settings-modal-tab="accessibility">
          ${navIconMarkup.accessibility}
          <span data-i18n="nav.accessibility">Accessibility</span>
        </button>
        <button class="settings-modal-tab" type="button" data-settings-modal-tab="keyboard">
          ${navIconMarkup.keyboard}
          <span data-i18n="settings.keyboardTab">키보드</span>
        </button>
        <button class="settings-modal-tab" type="button" data-settings-modal-tab="security">
          ${navIconMarkup.security}
          <span data-i18n="nav.security">Security</span>
        </button>
        <button class="settings-modal-tab" type="button" data-settings-modal-tab="profile">
          ${navIconMarkup.bio}
          <span data-settings-profile-tab-label data-i18n="settings.loginTab">로그인</span>
        </button>
        <button class="settings-modal-tab" type="button" data-settings-modal-tab="context">
          ${navIconMarkup.terms}
          <span data-i18n="settings.contextMenuTab">우클릭 메뉴</span>
        </button>
      </aside>

      <div class="settings-modal-content">
        <section class="settings-modal-panel is-active" data-settings-modal-panel="general" aria-labelledby="settings-dialog-title">
          <h2 id="settings-dialog-title" data-i18n="settings.generalTab">일반</h2>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.themeTitle">테마 모드</strong>
              <span data-i18n="settings.themeBody">프로필 화면을 다크 또는 밝기 끄기 모드로 관리합니다.</span>
            </div>
            <div class="setting-select" data-theme-select>
              <button class="setting-select-trigger" type="button" aria-expanded="false" data-theme-trigger>
                <span data-theme-label data-i18n="settings.themeDark">다크</span>
                <span class="setting-select-chevron" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></span>
              </button>
              <div class="setting-select-menu" role="listbox" data-theme-menu hidden>
                <button class="is-active" type="button" role="option" aria-selected="true" data-theme-choice="dark" data-i18n="settings.themeDark">다크</button>
                <button type="button" role="option" aria-selected="false" data-theme-choice="light" data-i18n="settings.themeLight">라이트</button>
                <button type="button" role="option" aria-selected="false" data-theme-choice="lights-off" data-i18n="settings.lightsOff">Lights Off</button>
                <button type="button" role="option" aria-selected="false" data-theme-choice="system" data-i18n="settings.themeSystem">시스템 설정</button>
              </div>
            </div>
          </div>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.languageTitle">언어</strong>
              <span data-i18n="settings.languageBody">프로필과 설정 화면에 표시되는 언어를 선택합니다.</span>
            </div>
            <div class="setting-select" data-language-select>
              <button class="setting-select-trigger" type="button" aria-expanded="false" data-language-trigger>
                <span data-language-label data-i18n="settings.languageAuto">자동 감지</span>
                <span class="setting-select-chevron" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></span>
              </button>
              <div class="setting-select-menu" role="listbox" data-language-menu hidden>
                <button class="is-active" type="button" role="option" aria-selected="true" data-language-choice="auto" data-i18n="settings.languageAuto">자동 감지</button>
                <button type="button" role="option" aria-selected="false" data-language-choice="ko" data-i18n="settings.languageKorean">한국어</button>
                <button type="button" role="option" aria-selected="false" data-language-choice="en" data-i18n="settings.languageEnglish">English</button>
              </div>
            </div>
          </div>
        </section>

        <section class="settings-modal-panel" data-settings-modal-panel="accessibility" hidden>
          <h2 data-i18n="nav.accessibility">Accessibility</h2>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.kidModeTitle">화면 표시 보조</strong>
              <span data-i18n="settings.kidModeBody">글자와 버튼을 키우고 흐린 글자를 진하게 하며, 일부 움직임을 줄입니다.</span>
            </div>
          </div>
          <div class="settings-modal-choice-list" role="listbox" aria-label="화면 표시 보조 단계" data-i18n-aria-label="aria.kidModeLevel">
            <button class="settings-modal-choice is-active" type="button" role="option" aria-selected="true" data-kid-mode-choice="off">
              <strong data-i18n="settings.kidModeOffTitle">끄기</strong>
              <span data-i18n="settings.kidModeOffBody">사이트의 기본 글자 크기와 색을 씁니다.</span>
            </button>
            <button class="settings-modal-choice" type="button" role="option" aria-selected="false" data-kid-mode-choice="soft">
              <strong data-i18n="settings.kidModeSoftTitle">약하게</strong>
              <span data-i18n="settings.kidModeSoftBody">글자와 버튼을 조금 키우고 흐린 글자를 조금 진하게 합니다.</span>
            </button>
            <button class="settings-modal-choice" type="button" role="option" aria-selected="false" data-kid-mode-choice="strong">
              <strong data-i18n="settings.kidModeStrongTitle">강하게</strong>
              <span data-i18n="settings.kidModeStrongBody">글자와 버튼을 더 키우고 흐린 글자를 더 진하게 합니다.</span>
            </button>
          </div>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.accessibilityTitle">접근성 안내</strong>
              <span data-i18n="settings.accessibilityBody">키보드 이동, 언어, 화면 표시 보조, 모바일 지원 범위를 확인합니다.</span>
            </div>
            <a class="settings-modal-link" href="/trust#accessibility" data-i18n="settings.accessibilityOpen">Accessibility 열기</a>
          </div>
        </section>

        <section class="settings-modal-panel" data-settings-modal-panel="keyboard" hidden>
          <h2 data-i18n="settings.keyboardTab">키보드</h2>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.keyboardShortcutsTitle">사이트 단축키</strong>
              <span data-i18n="settings.keyboardShortcutsBody">검색, 링크 복사, 공유 같은 사이트 전용 단축키를 사용합니다. 브라우저 기본 단축키는 그대로 유지됩니다.</span>
            </div>
            <button class="toggle is-on" type="button" aria-label="사이트 단축키 켜짐" aria-pressed="true" data-i18n-aria-label="settings.keyboardShortcutsOn" data-toggle-key="keyboard-shortcuts"></button>
          </div>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="keyboardShortcuts.title">키보드 단축키</strong>
              <span data-i18n="settings.keyboardShortcutsListBody">현재 사용할 수 있는 사이트 단축키를 확인합니다.</span>
            </div>
            <button class="settings-modal-button" type="button" data-keyboard-shortcuts-open data-i18n="settings.keyboardShortcutsOpen">단축키 보기</button>
          </div>
        </section>

        <section class="settings-modal-panel" data-settings-modal-panel="security" hidden>
          <h2 data-i18n="nav.security">Security</h2>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.cookieSettingsTitle">쿠키 설정</strong>
              <span data-i18n="settings.cookieSettingsBody">브라우저 저장 안내 쿠키를 팝업에서 켜거나 끕니다. 필수 항목은 사이트 기본 동작을 위해 유지됩니다.</span>
            </div>
            <button class="settings-modal-button" type="button" data-cookie-settings-open data-i18n="settings.cookieSettingsButton">Cookie settings</button>
          </div>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.siteDataTitle">사이트 데이터</strong>
              <span data-i18n="settings.siteDataBody">이 브라우저에 저장된 테마, 언어, 프로필, Activity, 쿠키 안내 선택을 삭제합니다.</span>
            </div>
            <button class="settings-modal-button is-danger" type="button" data-clear-cache data-i18n="settings.siteDataButton">Delete data</button>
          </div>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="nav.security">Security</strong>
              <span data-i18n="search.securityBody">브라우저 저장소, 쿠키, 알림 권한의 보안 경계를 확인합니다.</span>
            </div>
            <a class="settings-modal-link" href="/trust#security" data-i18n="nav.security">Security</a>
          </div>
        </section>

        <section class="settings-modal-panel" data-settings-modal-panel="profile" hidden>
          <h2 data-settings-profile-heading data-i18n="settings.loginTab">로그인</h2>
          <div class="settings-auth-view" data-settings-auth-signed-out>
            <div class="settings-auth-intro">
              <strong data-i18n="settings.loginTitle">Google 계정으로 계속하기</strong>
              <span data-i18n="settings.loginBody">로그인하면 프로필 관련 계정 기능을 사용할 수 있습니다.</span>
            </div>
            <div class="settings-modal-row">
              <div>
                <strong data-i18n="auth.sectionTitle">Google 계정</strong>
                <span data-profile-auth-status data-i18n="auth.signedOutBody">Google 계정으로 로그인하면 이 기기에서 이름과 프로필 사진을 사용할 수 있습니다.</span>
              </div>
              <button class="settings-modal-button is-primary" type="button" data-profile-auth-action data-i18n="auth.signIn">Google로 로그인</button>
            </div>
          </div>
          <div class="settings-auth-view" data-settings-auth-signed-in hidden>
            <div class="settings-modal-profile">
              <img class="settings-modal-avatar" src="/assets/well-avatar.webp" alt="" width="192" height="192" loading="lazy" decoding="async" data-profile-avatar-preview />
              <div>
                <strong data-profile-name>My name</strong>
              </div>
            </div>
            <div class="settings-modal-row">
              <div>
                <strong data-i18n="settings.profileAccountTitle">로그인된 프로필</strong>
                <span data-profile-auth-status data-i18n="settings.profileAccountBody">이름과 사진은 Google 계정에서 가져옵니다.</span>
              </div>
              <button class="settings-modal-button" type="button" data-profile-auth-action data-i18n="auth.signOut">로그아웃</button>
            </div>
            <div class="settings-modal-row">
              <div>
                <strong data-i18n="profileDialog.visibility">프로필 표시</strong>
                <span data-profile-visibility-status data-i18n="profileDialog.visibilityOn">표시 중</span>
              </div>
              <button class="toggle is-on" type="button" aria-label="프로필 표시: 표시 중" aria-pressed="true" data-i18n-aria-label="profileDialog.visibility" data-profile-visibility-toggle></button>
            </div>
          </div>
        </section>

        <section class="settings-modal-panel" data-settings-modal-panel="context" hidden>
          <h2 data-i18n="settings.contextMenuTab">우클릭 메뉴</h2>
          <div class="settings-modal-row">
            <div>
              <strong data-i18n="settings.contextMenuTitle">커스텀 우클릭 메뉴</strong>
              <span data-i18n="settings.contextMenuBody">빠른 작업을 담은 디자인 우클릭 메뉴를 사용합니다.</span>
            </div>
          </div>
          <div class="settings-modal-choice-list" role="listbox" aria-label="Context menu mode" data-i18n-aria-label="aria.contextMenuMode">
            <button class="settings-modal-choice is-active" type="button" role="option" aria-selected="true" data-context-menu-choice="custom">
              <strong data-i18n="settings.contextMenuCustomTitle">Custom menu</strong>
              <span data-i18n="settings.contextMenuCustomBody">Copy, share, QR code, search, print 같은 사이트 작업을 한 메뉴에서 엽니다.</span>
            </button>
            <button class="settings-modal-choice" type="button" role="option" aria-selected="false" data-context-menu-choice="native">
              <strong data-i18n="settings.contextMenuNativeTitle">Browser default</strong>
              <span data-i18n="settings.contextMenuNativeBody">브라우저가 제공하는 기본 우클릭 메뉴를 그대로 사용합니다.</span>
            </button>
          </div>
        </section>
      </div>
    </section>
    <div class="cache-dialog" data-clear-cache-warning hidden>
      <div class="cache-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="cache-dialog-title">
        <p class="eyebrow" data-i18n="settings.siteDataTab">Site data</p>
        <h2 id="cache-dialog-title" data-i18n="settings.siteDataDialogTitle">사이트 데이터 삭제</h2>
        <p data-i18n="settings.clearCacheWarning">
          이 브라우저에 저장된 사이트 설정, 프로필, Activity 기록, 쿠키 안내 선택이 삭제됩니다. 계속하시겠습니까?
        </p>
        <div class="cache-warning-actions">
          <button class="button cache-cancel-button" type="button" data-clear-cache-cancel data-i18n="settings.clearCacheCancel">취소</button>
          <button class="button cache-confirm-button site-data-confirm-button" type="button" data-clear-cache-confirm data-i18n="settings.siteDataConfirm">삭제하기</button>
        </div>
      </div>
    </div>
    <div class="cache-dialog cookie-settings-dialog" data-cookie-settings-dialog hidden>
      <div class="cache-dialog-panel cookie-settings-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="cookie-settings-dialog-title">
        <button class="dialog-close-button" type="button" data-cookie-settings-close aria-label="닫기" data-i18n-aria-label="share.close">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <p class="eyebrow" data-i18n="settings.storageTab">Storage</p>
        <h2 id="cookie-settings-dialog-title" data-i18n="settings.cookieDialogTitle">쿠키 설정</h2>
        <p data-i18n="settings.cookieDialogBody">
          이 사이트는 광고 또는 분석 쿠키를 사용하지 않습니다. 필수 기능은 유지되며, 브라우저 저장 안내 확인 여부를 기억할지 선택할 수 있습니다.
        </p>
        <p class="cookie-first-visit-note" data-i18n="settings.cookieFirstVisitNote">팝업을 닫으면 필수 기능만 사용합니다.</p>
        <div class="cookie-settings-links">
          <a href="/trust#privacy" data-i18n="nav.privacy">개인정보 처리방침</a>
          <a href="/trust#privacy" data-i18n="settings.cookieStorageDetails">브라우저 저장소 자세히 보기</a>
        </div>
        <div class="cookie-choice-list" role="group" aria-label="쿠키 종류 선택" data-i18n-aria-label="aria.cookieSettings">
          <div class="cookie-choice is-required">
            <span class="cookie-choice-copy">
              <strong data-i18n="settings.cookieEssentialTitle">필수 사이트 기능</strong>
              <small data-i18n="settings.cookieEssentialBody">보안과 기본 동작에 필요한 스크립트와 저장 기능입니다. 광고 프로필을 만들지 않습니다.</small>
            </span>
            <span class="cookie-required-status">
              <span class="cookie-required-dot" aria-hidden="true"></span>
              <span data-i18n="settings.cookieEssentialFixed">항상 켜짐</span>
            </span>
          </div>
          <div class="cookie-choice">
            <span class="cookie-choice-copy">
              <strong data-i18n="settings.cookiePreferenceTitle">설정 저장 쿠키</strong>
              <small data-i18n="settings.cookiePreferenceBody">브라우저 저장 안내를 확인했다는 선택을 이 브라우저에 저장합니다.</small>
            </span>
            <button class="cookie-switch" type="button" aria-label="설정 저장 쿠키 꺼짐" aria-pressed="false" data-i18n-aria-label="settings.cookiePreferenceOff" data-cookie-preference-toggle></button>
          </div>
        </div>
        <p class="cookie-settings-status" data-cookie-settings-status role="status" aria-live="polite"></p>
        <div class="cookie-settings-actions">
          <button class="button cookie-settings-essential" type="button" data-cookie-settings-essential data-i18n="settings.cookieEssentialOnly">필수 기능만 사용</button>
          <button class="button cookie-settings-save" type="button" data-cookie-settings-save data-i18n="settings.cookieSave">설정 저장</button>
        </div>
      </div>
    </div>
  `;
  document.body.append(dialog);
  const standaloneCookieDialog = dialog.querySelector("[data-cookie-settings-dialog]");
  if (standaloneCookieDialog) document.body.append(standaloneCookieDialog);
};

enhanceSidebarNavigation();
createContentToolbar();
createTopSearchButton();
createSidebarAccountMenu();
createUserProfileDialog();
createKeyboardShortcutsDialog();
createSettingsDialog();

createStandardFooter();

const openUserProfileDialog = () => {
  const dialog = document.querySelector("[data-user-profile-dialog]");
  if (!dialog) return;
  dialog.classList.remove("is-closing");
  dialog.hidden = false;
};

const closeUserProfileDialog = () => {
  const dialog = document.querySelector("[data-user-profile-dialog]");
  if (!dialog || dialog.hidden) return;
  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    dialog.hidden = true;
    dialog.classList.remove("is-closing");
  }, 140);
};

const openKeyboardShortcutsDialog = () => {
  const dialog = document.querySelector("[data-keyboard-shortcuts-dialog]");
  if (!dialog) return;
  dialog.classList.remove("is-closing");
  dialog.hidden = false;
  dialog.querySelector("[data-keyboard-shortcuts-close]")?.focus({ preventScroll: true });
};

const closeKeyboardShortcutsDialog = () => {
  const dialog = document.querySelector("[data-keyboard-shortcuts-dialog]");
  if (!dialog || dialog.hidden) return;
  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    dialog.hidden = true;
    dialog.classList.remove("is-closing");
  }, 160);
};

const openSettingsDialog = () => {
  const dialog = document.querySelector("[data-settings-dialog]");
  if (!dialog) return false;
  dialog.hidden = false;
  dialog.classList.remove("is-closing");
  document.body.classList.add("settings-dialog-open");
  closeSidebarHelpMenus();
  closeSidebarAccountMenus();
  closeContextMenu();
  dialog.querySelector("[data-settings-dialog-close]")?.focus({ preventScroll: true });
  return true;
};

const closeSettingsDialog = () => {
  const dialog = document.querySelector("[data-settings-dialog]");
  if (!dialog || dialog.hidden) return;
  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    dialog.hidden = true;
    dialog.classList.remove("is-closing");
    document.body.classList.remove("settings-dialog-open");
  }, 160);
};

const isSettingsRouteLink = (link) => {
  if (!(link instanceof HTMLAnchorElement)) return false;
  const url = new URL(link.href, window.location.href);
  return url.origin === window.location.origin && normalizeNavPath(url.pathname) === "/settings";
};

document.addEventListener("click", (event) => {
  const settingsLink = event.target.closest?.("a[href]");
  if (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    isSettingsRouteLink(settingsLink) &&
    !document.body.classList.contains("settings-modal-body")
  ) {
    event.preventDefault();
    openSettingsDialog();
    return;
  }

  if (event.target.closest?.("[data-settings-dialog-close]")) {
    closeSettingsDialog();
    return;
  }

  const settingsDialog = event.target.closest?.("[data-settings-dialog]");
  if (settingsDialog && event.target === settingsDialog) {
    closeSettingsDialog();
    return;
  }

  const accountTrigger = event.target.closest?.("[data-sidebar-account-trigger]");
  const account = event.target.closest?.(".sidebar-account");

  if (accountTrigger) {
    const activeAccount = accountTrigger.closest(".sidebar-account");
    const willOpen = !activeAccount?.classList.contains("is-open");
    closeSidebarAccountMenus(activeAccount);
    closeNavFlyouts();
    setSidebarAccountOpen(activeAccount, willOpen);
    return;
  }

  if (!account) {
    closeSidebarHelpMenus();
    closeSidebarAccountMenus();
  }
  if (event.target.closest?.(".sidebar-account-panel a")) closeSidebarAccountMenus();

  const accountAction = event.target.closest?.("[data-sidebar-account-action]");
  if (accountAction?.dataset.sidebarAccountAction === "profile") {
    closeSidebarAccountMenus();
    openUserProfileDialog();
    return;
  }

  if (accountAction?.dataset.sidebarAccountAction === "google-auth") {
    closeSidebarAccountMenus();
    window.dispatchEvent(new CustomEvent("profile-auth-request"));
    return;
  }

  if (event.target.closest?.("[data-keyboard-shortcuts-open]")) {
    closeSidebarHelpMenus();
    closeSidebarAccountMenus();
    openKeyboardShortcutsDialog();
    return;
  }

  if (event.target.closest?.("[data-keyboard-shortcuts-close]")) {
    closeKeyboardShortcutsDialog();
    return;
  }

  const keyboardShortcutsDialog = event.target.closest?.("[data-keyboard-shortcuts-dialog]");
  if (keyboardShortcutsDialog && event.target === keyboardShortcutsDialog) {
    closeKeyboardShortcutsDialog();
    return;
  }

  if (event.target.closest?.("[data-user-profile-close]")) {
    closeUserProfileDialog();
    return;
  }

  const profileDialog = event.target.closest?.("[data-user-profile-dialog]");
  if (profileDialog && event.target === profileDialog) {
    closeUserProfileDialog();
    return;
  }

  const flyoutTrigger = event.target.closest?.("[data-nav-flyout-trigger]");
  const flyout = event.target.closest?.(".nav-flyout");

  if (flyoutTrigger) {
    const activeFlyout = flyoutTrigger.closest(".nav-flyout");
    const willOpen = !activeFlyout?.classList.contains("is-open");
    closeNavFlyouts(activeFlyout);
    setNavFlyoutOpen(activeFlyout, willOpen);
    return;
  }

  if (!flyout) closeNavFlyouts();
  if (event.target.closest?.(".nav-flyout-panel a")) closeNavFlyouts();

  const trigger = event.target.closest?.(".nav-group-trigger");
  if (event.target.closest?.(".nav-group-menu")) return;
  document.querySelectorAll(".nav-menu-group.is-open").forEach((group) => {
    if (!trigger || group !== trigger.closest(".nav-menu-group")) {
      group.classList.remove("is-open");
      group.querySelector(".nav-group-trigger")?.setAttribute("aria-expanded", "false");
    }
  });

  if (!trigger) return;
  const group = trigger.closest(".nav-menu-group");
  const isOpen = group.classList.toggle("is-open");
  trigger.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeUserProfileDialog();
  closeKeyboardShortcutsDialog();
  closeSidebarHelpMenus();
  closeSidebarAccountMenus();
  closeNavFlyouts();
  document.querySelectorAll(".nav-menu-group.is-open").forEach((group) => {
    group.classList.remove("is-open");
    group.querySelector(".nav-group-trigger")?.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("resize", repositionOpenSidebarHelpMenus);
window.addEventListener("scroll", repositionOpenSidebarHelpMenus, true);
