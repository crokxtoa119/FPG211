// Right-click menu: its markup and the early fallback.

const createContextMenuFallback = () => {
  const menu = document.createElement("div");
  menu.className = "context-menu";
  menu.dataset.contextMenu = "";
  menu.hidden = true;
  menu.innerHTML = `
    <button type="button" data-context-action="close">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      <span data-i18n="context.close">닫기</span><kbd class="context-shortcut">Esc</kbd>
    </button>
    <div class="context-menu-separator" role="separator" aria-hidden="true"></div>
    <button type="button" data-context-action="open-link" hidden>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7" /><path d="M8 7h9v9" /><path d="M5 5h6" /><path d="M5 5v14h14v-6" /></svg>
      <span data-i18n="context.openLink">새 탭에서 링크 열기</span>
    </button>
    <button type="button" data-context-action="copy-link" hidden>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" /><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" /></svg>
      <span data-i18n="context.copyLink">링크 주소 복사</span>
    </button>
    <button type="button" data-context-action="save-image" disabled aria-disabled="true">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>
      <span data-i18n="context.saveImage">이미지 저장</span>
    </button>
    <button type="button" data-context-action="copy-selection" hidden>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 7h8" /><path d="M8 12h8" /><path d="M8 17h5" /><rect x="4" y="3" width="16" height="18" rx="2" /></svg>
      <span data-i18n="context.copySelection">선택한 텍스트 복사</span><kbd class="context-shortcut">Ctrl+C</kbd>
    </button>
    <button type="button" data-context-action="paste" disabled aria-disabled="true">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 4h6" /><path d="M10 2h4v4h-4z" /><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" /><path d="M9 14h6" /><path d="M12 11v6" /></svg>
      <span data-i18n="context.paste">붙여넣기</span><kbd class="context-shortcut">Ctrl+V</kbd>
    </button>
    <div class="context-menu-separator" role="separator" aria-hidden="true"></div>
    <button type="button" data-context-action="copy">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" /><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" /></svg>
      <span data-i18n="context.copy">페이지 링크 복사</span><kbd class="context-shortcut">Ctrl+Shift+C</kbd>
    </button>
    <button type="button" data-context-action="copy-title">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7V5h16v2" /><path d="M9 20h6" /><path d="M12 5v15" /></svg>
      <span data-i18n="context.copyTitle">페이지 제목 복사</span>
    </button>
    <button type="button" data-context-action="share">
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-4.2" /><path d="m8.6 13.4 6.8 4.2" /></svg>
      <span data-i18n="context.share">공유 열기</span><kbd class="context-shortcut">Ctrl+Shift+S</kbd>
    </button>
    <button type="button" data-context-action="qr">
      <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3" /><path d="M21 14v7h-7" /><path d="M17 17h4" /></svg>
      <span data-i18n="context.qr">QR 코드 만들기</span><kbd class="context-shortcut">Ctrl+Shift+Q</kbd>
    </button>
    <div class="context-menu-separator" role="separator" aria-hidden="true"></div>
    <button type="button" data-context-action="search">
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></svg>
      <span data-i18n="context.search">사이트 검색</span><kbd class="context-shortcut">Ctrl+K</kbd>
    </button>
    <button type="button" data-context-action="print">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9V3h12v6" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 14h12v7H6z" /><path d="M18 12h.01" /></svg>
      <span data-i18n="context.print">인쇄</span><kbd class="context-shortcut">Ctrl+P</kbd>
    </button>
    <button type="button" data-context-action="source">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m8 9-4 3 4 3" /><path d="m16 9 4 3-4 3" /><path d="m14 5-4 14" /></svg>
      <span data-i18n="context.source">페이지 소스 보기</span><kbd class="context-shortcut">Ctrl+U</kbd>
    </button>
    <div class="context-menu-separator" role="separator" aria-hidden="true"></div>
    <button type="button" data-context-action="back">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg>
      <span data-i18n="context.back">뒤로 가기</span><kbd class="context-shortcut">Alt+Left</kbd>
    </button>
    <button type="button" data-context-action="forward">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
      <span data-i18n="context.forward">앞으로 가기</span><kbd class="context-shortcut">Alt+Right</kbd>
    </button>
    <button type="button" data-context-action="refresh">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-15.3 6.4" /><path d="M3 12A9 9 0 0 1 18.3 5.6" /><path d="M18 2v4h4" /><path d="M6 22v-4H2" /></svg>
      <span data-i18n="context.refresh">새로고침</span><kbd class="context-shortcut">Ctrl+R</kbd>
    </button>
    <button type="button" data-context-action="top">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5 5 12" /><path d="m12 5 7 7" /><path d="M12 6v13" /></svg>
      <span data-i18n="context.top">맨 위로 이동</span><kbd class="context-shortcut">Home</kbd>
    </button>
    <div class="context-menu-separator" role="separator" aria-hidden="true"></div>
    <button type="button" data-context-action="creator">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 14 9 5 9-5" /><path d="m3 11 9 5 9-5" /></svg>
      <span data-i18n="context.creator">Creator 열기</span>
    </button>
    <button type="button" data-context-action="feedback">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" /><path d="M8 9h8" /><path d="M8 13h5" /></svg>
      <span data-i18n="context.feedback">Feedback 열기</span>
    </button>
    <button type="button" data-context-action="settings">
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3h.1A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6h.1a1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1A1.7 1.7 0 0 0 20.9 10h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></svg>
      <span data-i18n="context.settings">설정 열기</span>
    </button>`;
  document.body.append(menu);
  return menu;
};

const enhanceContextMenuActions = (menu) => {
  if (!menu) return menu;

  const hasContextAction = (action) => Boolean(
    menu.querySelector(`[data-context-action="${action}"]`) ||
    document.querySelector(`[data-context-more-menu] [data-context-action="${action}"]`),
  );

  if (!hasContextAction("cut")) {
    const copySelectionButton = menu.querySelector('[data-context-action="copy-selection"]');
    copySelectionButton?.insertAdjacentHTML(
      "afterend",
      `
      <button type="button" data-context-action="cut" hidden>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.1 15.9" /><path d="M14.5 14.5 20 20" /></svg>
        <span data-i18n="context.cut">잘라내기</span><kbd class="context-shortcut">Ctrl+X</kbd>
      </button>
    `,
    );
  }

  if (!hasContextAction("select-all")) {
    const copySelectionButton = menu.querySelector('[data-context-action="copy-selection"]');
    copySelectionButton?.insertAdjacentHTML(
      "beforebegin",
      `
      <button type="button" data-context-action="select-all">
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 9h8" /><path d="M8 13h8" /><path d="M8 17h5" /></svg>
        <span data-i18n="context.selectAll">모두 선택</span><kbd class="context-shortcut">Ctrl+A</kbd>
      </button>
    `,
    );
  }

  if (!hasContextAction("cast")) {
    const qrButton = menu.querySelector('[data-context-action="qr"]');
    qrButton?.insertAdjacentHTML(
      "afterend",
      `
      <button type="button" data-context-action="cast" disabled aria-disabled="true">
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M5 16.5a3.5 3.5 0 0 1 3.5 3.5" /><path d="M5 13a7 7 0 0 1 7 7" /><path d="M5 19.5v.5" /></svg>
        <span data-i18n="context.cast">Cast</span>
      </button>
    `,
    );
  }

  if (!hasContextAction("clipboard")) {
    const copyTitleButton = menu.querySelector('[data-context-action="copy-title"]');
    copyTitleButton?.insertAdjacentHTML(
      "afterend",
      `
      <button type="button" data-context-action="clipboard">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 4h6" /><path d="M10 2h4v4h-4z" /><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" /><path d="M8 13h8" /><path d="M8 17h5" /></svg>
        <span data-i18n="context.clipboard">Clipboard Center</span>
      </button>
    `,
    );
  }

  if (!hasContextAction("text-copy")) {
    const copyButton = menu.querySelector('[data-context-action="copy"]');
    copyButton?.insertAdjacentHTML(
      "afterend",
      `
      <button type="button" data-context-action="text-copy">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h14" /><path d="M7 8h10" /><path d="M7 12h10" /><path d="M7 16h7" /><path d="M5 20h9" /></svg>
        <span data-i18n="context.textCopy">Text copy</span>
      </button>
    `,
    );
  }

  const sortLabels = {
    back: "Back",
    cast: "Cast",
    clipboard: "Clipboard Center",
    close: "Close",
    "copy-link": "Copy link address",
    copy: "Copy page link",
    "copy-title": "Copy page title",
    "copy-selection": "Copy selected text",
    creator: "Creator",
    cut: "Cut",
    feedback: "Feedback",
    forward: "Forward",
    "open-link": "Open link in new tab",
    paste: "Paste",
    print: "Print",
    qr: "QR Code",
    refresh: "Refresh",
    "save-image": "Save image",
    search: "Search",
    "select-all": "Select all",
    settings: "Settings",
    source: "Source",
    "text-copy": "Text copy",
    top: "Top",
  };
  const closeButton = menu.querySelector('[data-context-action="close"]');
  const sortedButtons = [...menu.querySelectorAll("[data-context-action]")]
    .filter((button) => button !== closeButton)
    .sort((first, second) => {
    const firstLabel = sortLabels[first.dataset.contextAction] || first.dataset.contextAction || "";
    const secondLabel = sortLabels[second.dataset.contextAction] || second.dataset.contextAction || "";
    return firstLabel.localeCompare(secondLabel, "en", { sensitivity: "base" });
    });

  const primaryActions = new Set(["copy", "share", "search", "print", "settings"]);
  const contextualActions = new Set(["open-link", "copy-link", "save-image", "copy-selection", "cut", "paste"]);
  const primaryButtons = [];
  const contextualButtons = [];
  const secondaryButtons = [];

  sortedButtons.forEach((button) => {
    const action = button.dataset.contextAction;
    button.removeAttribute("data-context-secondary");
    if (primaryActions.has(action)) {
      primaryButtons.push(button);
    } else if (contextualActions.has(action)) {
      contextualButtons.push(button);
    } else {
      button.dataset.contextSecondary = "true";
      secondaryButtons.push(button);
    }
  });

  let moreToggle = menu.querySelector("[data-context-more-toggle]");
  if (!moreToggle) {
    moreToggle = document.createElement("button");
    moreToggle.type = "button";
    moreToggle.dataset.contextMoreToggle = "true";
    moreToggle.setAttribute("aria-expanded", "false");
    moreToggle.innerHTML = `
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg>
      <span data-i18n="context.more">More actions</span>
    `;
  }

  let moreMenu = document.querySelector("[data-context-more-menu]");
  if (!moreMenu) {
    moreMenu = document.createElement("div");
    moreMenu.className = "context-menu-flyout";
    moreMenu.dataset.contextMoreMenu = "true";
    moreMenu.setAttribute("aria-label", "More actions");
    moreMenu.hidden = true;
    document.body.append(moreMenu);
  }

  menu.querySelectorAll(".context-menu-separator").forEach((separator) => separator.remove());
  moreMenu.querySelectorAll(".context-menu-separator").forEach((separator) => separator.remove());
  primaryButtons.forEach((button) => menu.append(button));
  contextualButtons.forEach((button) => menu.append(button));
  menu.append(moreToggle);
  secondaryButtons.forEach((button) => moreMenu.append(button));
  if (closeButton) {
    const separator = document.createElement("div");
    separator.className = "context-menu-separator";
    separator.setAttribute("role", "separator");
    separator.setAttribute("aria-hidden", "true");
    menu.append(separator, closeButton);
  }

  if (menu.dataset.contextMoreReady !== "true") {
    menu.dataset.contextMoreReady = "true";
    menu.addEventListener("click", (event) => {
      const toggle = event.target.closest?.("[data-context-more-toggle]");
      if (!toggle) return;
      const isOpen = menu.classList.toggle("is-more-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      moreMenu.hidden = !isOpen;
      if (isOpen) {
        const menuRect = menu.getBoundingClientRect();
        const flyoutRect = moreMenu.getBoundingClientRect();
        const gap = 10;
        const x = menuRect.right + gap + flyoutRect.width <= window.innerWidth - gap
          ? menuRect.right + gap
          : menuRect.left - flyoutRect.width - gap;
        const y = Math.min(Math.max(gap, menuRect.top), window.innerHeight - flyoutRect.height - gap);
        moreMenu.style.left = `${Math.max(gap, x)}px`;
        moreMenu.style.top = `${Math.max(gap, y)}px`;
      }
      updateContextMenuSeparators();
    });
  }

  return menu;
};

const ensureContextMenu = () => enhanceContextMenuActions(document.querySelector("[data-context-menu]") || createContextMenuFallback());

const setupContextMenuEarlyRecovery = () => {
  const menu = ensureContextMenu();
  if (!menu || menu.dataset.earlyContextRecovery === "true") return;
  menu.dataset.earlyContextRecovery = "true";
  let earlyCloseTimeoutId = 0;
  let earlyTargetElement = null;
  let earlyTargetLink = null;
  let earlyTargetImage = null;

  const hideMenu = () => {
    window.clearTimeout(earlyCloseTimeoutId);
    menu.hidden = true;
    menu.classList.remove("is-closing");
    earlyTargetLink = null;
    earlyTargetImage = null;
  };

  const readBooleanSetting = (value, fallback = true) => {
    if (value === true || value === "true" || value === "1" || value === "on") return true;
    if (value === false || value === "false" || value === "0" || value === "off") return false;
    return fallback;
  };
  const canUseCustomMenu = () =>
    window.matchMedia?.("(max-width: 760px)").matches !== true &&
    readBooleanSetting(localStorage.getItem("profile-setting-custom-context-menu"), true);
  const isNativeTarget = (target) =>
    Boolean(target?.closest?.("select, .share-link-field, .share-link-field *"));
  const isEditableTarget = (target) =>
    Boolean(target?.matches?.("input:not([type]), input[type='text'], input[type='search'], input[type='email'], input[type='url'], input[type='tel'], textarea, [contenteditable='true']"));
  const getEditableText = (target) =>
    isEditableTarget(target) && typeof target.selectionStart === "number"
      ? target.value.slice(target.selectionStart, target.selectionEnd).trim()
      : "";
  const getImageTarget = (target) => {
    const image = target?.closest?.("img");
    return image && !image.closest(".brand-logo") ? image : null;
  };
  const showEarlyToast = (message) => {
    let toast = document.querySelector("[data-copy-toast]");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "copy-toast";
      toast.dataset.copyToast = "";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
  };
  const writeText = async (text) => {
    if (!text) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.append(textArea);
        textArea.select();
        document.execCommand?.("copy");
        textArea.remove();
      }
      showEarlyToast("Copied");
    } catch {
      showEarlyToast("Copy was blocked");
    }
  };
  const getPageText = () =>
    (document.querySelector("main")?.innerText || document.body.innerText || "").replace(/\s+\n/g, "\n").trim();
  const selectAllText = () => {
    if (isEditableTarget(earlyTargetElement)) {
      earlyTargetElement.focus?.();
      earlyTargetElement.select?.();
      return;
    }
    const range = document.createRange();
    range.selectNodeContents(document.querySelector("main") || document.body);
    const selection = window.getSelection?.();
    selection?.removeAllRanges();
    selection?.addRange(range);
  };
  const cutEditableSelection = () => {
    if (!isEditableTarget(earlyTargetElement)) return;
    const start = earlyTargetElement.selectionStart;
    const end = earlyTargetElement.selectionEnd;
    const value = earlyTargetElement.value;
    if (typeof start !== "number" || typeof end !== "number" || start === end) return;
    writeText(value.slice(start, end)).catch(() => {});
    earlyTargetElement.value = `${value.slice(0, start)}${value.slice(end)}`;
    earlyTargetElement.setSelectionRange?.(start, start);
    earlyTargetElement.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const pasteIntoEditable = async () => {
    if (!isEditableTarget(earlyTargetElement) || !navigator.clipboard?.readText) return;
    try {
      const text = await navigator.clipboard.readText();
      const start = earlyTargetElement.selectionStart ?? earlyTargetElement.value.length;
      const end = earlyTargetElement.selectionEnd ?? start;
      const value = earlyTargetElement.value;
      earlyTargetElement.focus?.();
      earlyTargetElement.value = `${value.slice(0, start)}${text}${value.slice(end)}`;
      earlyTargetElement.setSelectionRange?.(start + text.length, start + text.length);
      earlyTargetElement.dispatchEvent(new Event("input", { bubbles: true }));
      showEarlyToast("Pasted");
    } catch {
      showEarlyToast("Paste was blocked");
    }
  };
  const saveEarlyImage = () => {
    if (!earlyTargetImage) return;
    const link = document.createElement("a");
    link.href = earlyTargetImage.currentSrc || earlyTargetImage.src;
    link.download = "image";
    document.body.append(link);
    link.click();
    link.remove();
  };
  const refreshSeparators = () => {
    let hasVisibleActionBefore = false;
    let pendingSeparator = null;
    Array.from(menu.children).forEach((item) => {
      if (item.classList?.contains("context-menu-separator")) {
        item.hidden = true;
        pendingSeparator = item;
        return;
      }
      const isVisibleAction = item.matches?.("button") && !item.hidden;
      if (!isVisibleAction) return;
      if (pendingSeparator && hasVisibleActionBefore) pendingSeparator.hidden = false;
      pendingSeparator = null;
      hasVisibleActionBefore = true;
    });
  };

  document.addEventListener(
    "contextmenu",
    (event) => {
      if (window.__fpgFullContextMenuReady === true) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target || event.defaultPrevented || !canUseCustomMenu() || isNativeTarget(target)) return;

      event.preventDefault();
      window.clearTimeout(earlyCloseTimeoutId);
      earlyTargetElement = target;
      earlyTargetLink = target.closest?.("a[href]") || null;
      earlyTargetImage = getImageTarget(target);

      const selectedText = getEditableText(earlyTargetElement) || window.getSelection?.().toString().trim() || "";
      const copySelectionButton = menu.querySelector('[data-context-action="copy-selection"]');
      const cutButton = menu.querySelector('[data-context-action="cut"]');
      const openLinkButton = menu.querySelector('[data-context-action="open-link"]');
      const copyLinkButton = menu.querySelector('[data-context-action="copy-link"]');
      const saveImageButton = menu.querySelector('[data-context-action="save-image"]');
      const pasteButton = menu.querySelector('[data-context-action="paste"]');
      if (copySelectionButton) copySelectionButton.hidden = selectedText.length === 0;
      if (cutButton) cutButton.hidden = getEditableText(earlyTargetElement).length === 0;
      if (openLinkButton) openLinkButton.hidden = !earlyTargetLink;
      if (copyLinkButton) copyLinkButton.hidden = !earlyTargetLink;
      if (saveImageButton) {
        saveImageButton.hidden = !earlyTargetImage;
        saveImageButton.disabled = !earlyTargetImage;
        saveImageButton.setAttribute("aria-disabled", String(!earlyTargetImage));
      }
      if (pasteButton) {
        const canPaste = isEditableTarget(earlyTargetElement) && Boolean(navigator.clipboard?.readText);
        pasteButton.disabled = !canPaste;
        pasteButton.setAttribute("aria-disabled", String(!canPaste));
      }

      menu.hidden = false;
      menu.classList.remove("is-closing");
      const rect = menu.getBoundingClientRect();
      const margin = 10;
      menu.style.left = `${Math.max(margin, Math.min(event.clientX, window.innerWidth - rect.width - margin))}px`;
      menu.style.top = `${Math.max(margin, Math.min(event.clientY, window.innerHeight - rect.height - margin))}px`;
      refreshSeparators();
    },
    true,
  );

  menu.addEventListener(
    "click",
    (event) => {
      if (window.__fpgFullContextMenuReady === true) return;
      const target = event.target instanceof Element ? event.target : null;
      const button = target?.closest?.("[data-context-action]");
      if (!button) return;
      const action = button.dataset.contextAction;
      if (action === "close") {
        hideMenu();
        return;
      }
      if (action === "copy") {
        writeText(window.location.href).catch(() => {});
        hideMenu();
        return;
      }
      if (action === "copy-selection") {
        const text = getEditableText(earlyTargetElement) || window.getSelection?.().toString().trim() || "";
        writeText(text).catch(() => {});
        hideMenu();
        return;
      }
      if (action === "copy-link" && earlyTargetLink) {
        writeText(earlyTargetLink.href).catch(() => {});
        hideMenu();
        return;
      }
      if (action === "copy-title") {
        writeText(document.title || window.location.href).catch(() => {});
        hideMenu();
        return;
      }
      if (action === "text-copy") {
        writeText(getPageText()).catch(() => {});
        hideMenu();
        return;
      }
      if (action === "select-all") {
        selectAllText();
        hideMenu();
        return;
      }
      if (action === "cut") {
        cutEditableSelection();
        hideMenu();
        return;
      }
      if (action === "paste") {
        pasteIntoEditable().catch(() => {});
        hideMenu();
        return;
      }
      if (action === "open-link" && earlyTargetLink) {
        window.open(earlyTargetLink.href, "_blank", "noopener,noreferrer");
        hideMenu();
        return;
      }
      if (action === "save-image") {
        saveEarlyImage();
        hideMenu();
        return;
      }
      if (action === "share") {
        if (navigator.share) {
          navigator.share({ title: document.title, url: window.location.href }).catch(() => {});
        } else {
          writeText(window.location.href).catch(() => {});
        }
        hideMenu();
        return;
      }
      if (action === "search") {
        window.location.href = "/search";
        return;
      }
      if (action === "qr") {
        writeText(window.location.href).catch(() => {});
        hideMenu();
        return;
      }
      if (action === "print") {
        window.print();
        hideMenu();
        return;
      }
      if (action === "source") {
        window.open(`view-source:${window.location.href}`, "_blank", "noopener,noreferrer");
        hideMenu();
        return;
      }
      if (action === "clipboard") {
        showEarlyToast("Clipboard center is available after the page finishes loading.");
        hideMenu();
        return;
      }
      if (action === "cast") {
        if ("PresentationRequest" in window) {
          const request = new PresentationRequest([window.location.href]);
          request.start?.().catch(() => {});
        } else {
          showEarlyToast("Cast is not available in this browser.");
        }
        hideMenu();
        return;
      }
      if (action === "back") {
        window.history.back();
        hideMenu();
        return;
      }
      if (action === "forward") {
        window.history.forward();
        hideMenu();
        return;
      }
      if (action === "refresh") {
        window.location.reload();
        return;
      }
      if (action === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        hideMenu();
        return;
      }
      if (action === "creator") {
        window.location.href = "/#projects";
        return;
      }
      if (action === "feedback") {
        window.location.href = "/feedback";
        return;
      }
      if (action === "settings") {
        if (!openSettingsDialog()) window.location.href = "/settings";
      }
    },
    true,
  );

  document.addEventListener("click", (event) => {
    if (window.__fpgFullContextMenuReady === true) return;
    const target = event.target instanceof Element ? event.target : null;
    if (menu.hidden || target?.closest?.("[data-context-menu]")) return;
    hideMenu();
  });
};

setupContextMenuEarlyRecovery();
