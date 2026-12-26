// Element references and shared state used by the files after this one.

const navLinks = [...document.querySelectorAll(".nav-links a")];
const themeChoices = [...document.querySelectorAll("[data-theme-choice]")];
const languageChoices = [...document.querySelectorAll("[data-language-choice]")];
const themeSelect = document.querySelector("[data-theme-select]");
const themeTrigger = document.querySelector("[data-theme-trigger]");
const themeMenu = document.querySelector("[data-theme-menu]");
const themeLabel = document.querySelector("[data-theme-label]");
const languageSelect = document.querySelector("[data-language-select]");
const languageTrigger = document.querySelector("[data-language-trigger]");
const languageMenu = document.querySelector("[data-language-menu]");
const languageLabel = document.querySelector("[data-language-label]");
const clearCacheButton = document.querySelector("[data-clear-cache]");
const clearCacheWarning = document.querySelector("[data-clear-cache-warning]");
const clearCacheCancel = document.querySelector("[data-clear-cache-cancel]");
const clearCacheConfirm = document.querySelector("[data-clear-cache-confirm]");
const clearCacheNote = document.querySelector("[data-clear-cache-note]");
const storageMeter = document.querySelector("[data-storage-meter]");
const storagePercents = [...document.querySelectorAll("[data-storage-percent]")];
const themeStatuses = [...document.querySelectorAll("[data-theme-status]")];
const storageBar = document.querySelector("[data-storage-bar]");
const storageUsage = document.querySelector("[data-storage-usage]");
const shareLinkButton = document.querySelector("[data-share-link]");
let shareDialog = document.querySelector("[data-share-dialog]");
let shareClose = document.querySelector("[data-share-close]");
let shareCopy = document.querySelector("[data-share-copy]");
let shareUrl = document.querySelector("[data-share-url]");
let shareStatus = document.querySelector("[data-share-status]");
let shareTargets = [...document.querySelectorAll("[data-share-target]")];
let qrDialog = document.querySelector("[data-qr-dialog]");
let qrClose = document.querySelector("[data-qr-close]");
let qrOpenImage = document.querySelector("[data-qr-open-image]");
let qrCopy = document.querySelector("[data-qr-copy]");
let qrImage = document.querySelector("[data-qr-image]");
let qrUrl = document.querySelector("[data-qr-url]");
let qrStatus = document.querySelector("[data-qr-status]");
let sourceDialog = document.querySelector("[data-source-dialog]");
let sourceClose = document.querySelector("[data-source-close]");
let sourceCopy = document.querySelector("[data-source-copy]");
let sourceCode = document.querySelector("[data-source-code]");
let sourceMeta = document.querySelector("[data-source-meta]");
let sourceStatus = document.querySelector("[data-source-status]");
let printDialog = document.querySelector("[data-print-dialog]");
let printClose = document.querySelector("[data-print-close]");
let printConfirm = document.querySelector("[data-print-confirm]");
let clipboardDialog = document.querySelector("[data-clipboard-dialog]");
let clipboardCloseButtons = [...document.querySelectorAll("[data-clipboard-close]")];
let clipboardList = document.querySelector("[data-clipboard-list]");
let clipboardStatus = document.querySelector("[data-clipboard-status]");
let clipboardClear = document.querySelector("[data-clipboard-clear]");
let clipboardWarningDialog = document.querySelector("[data-clipboard-warning-dialog]");
let clipboardWarningCloseButtons = [...document.querySelectorAll("[data-clipboard-warning-close]")];
let clipboardWarningContinue = document.querySelector("[data-clipboard-warning-continue]");
const adblockBait = document.querySelector(".adblock-bait");
const adblockNotice = document.querySelector("[data-adblock-notice]");
const adblockDismiss = document.querySelector("[data-adblock-dismiss]");
const settingToggles = [...document.querySelectorAll("[data-toggle-key]")];
const contextModeOpen = document.querySelector("[data-context-menu-open]");
const contextModeDialog = document.querySelector("[data-context-mode-dialog]");
const contextModeCloseButtons = [...document.querySelectorAll("[data-context-mode-close]")];
const contextModeChoices = [...document.querySelectorAll("[data-context-menu-choice]")];
const kidModeChoices = [...document.querySelectorAll("[data-kid-mode-choice]")];
const cookieSettingsOpen = document.querySelector("[data-cookie-settings-open]");
const cookieSettingsDialog = document.querySelector("[data-cookie-settings-dialog]");
const cookieSettingsCloseButtons = [...document.querySelectorAll("[data-cookie-settings-close]")];
const cookiePreferenceToggle = document.querySelector("[data-cookie-preference-toggle]");
const cookieSettingsStatus = document.querySelector("[data-cookie-settings-status]");
const cookieSettingsSave = document.querySelector("[data-cookie-settings-save]");
const cookieSettingsEssential = document.querySelector("[data-cookie-settings-essential]");
const homeTabs = [...document.querySelectorAll("[data-home-tab]")];
const homePanels = [...document.querySelectorAll("[data-home-panel]")];
const infoTabs = [...document.querySelectorAll("[data-info-tab]")];
const infoPanels = [...document.querySelectorAll("[data-info-panel]")];
const loadingBar = document.querySelector(".loading-bar");
const scrollProgress = document.querySelector(".scroll-progress");
const ensureScrollActions = () => {
  const existingControls = document.querySelector("[data-scroll-actions]");
  if (existingControls) {
    existingControls.setAttribute("role", "region");
    return existingControls;
  }

  const controls = document.createElement("div");
  controls.className = "scroll-actions";
  controls.setAttribute("role", "region");
  controls.dataset.scrollActions = "";
  controls.setAttribute("aria-label", "Page actions");
  controls.setAttribute("data-i18n-aria-label", "aria.pageActions");
  controls.innerHTML = `
    <button type="button" data-scroll-to="top" aria-label="맨 위로 이동" data-i18n-aria-label="aria.scrollTop">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5 5 12"></path><path d="m12 5 7 7"></path><path d="M12 6v13"></path></svg>
    </button>
    <button type="button" data-scroll-to="bottom" aria-label="맨 아래로 이동" data-i18n-aria-label="aria.scrollBottom">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 19 5 12"></path><path d="m12 19 7-7"></path><path d="M12 18V5"></path></svg>
    </button>
  `;
  document.body.appendChild(controls);
  return controls;
};
const scrollActions = ensureScrollActions();
const scrollActionButtons = [...document.querySelectorAll("[data-scroll-to]")];
const actionButtons = [...document.querySelectorAll("[data-go-url]")];
const contextMenu = ensureContextMenu();
const contextMoreMenu = document.querySelector("[data-context-more-menu]");
const contextMenuActions = [...document.querySelectorAll("[data-context-action]")];
const mobileMenuButton = document.querySelector("[data-mobile-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const officialHomeMenu = document.querySelector("[data-official-home-menu]");
const officialMenuItems = [...document.querySelectorAll(".official-menu-item")];
const brandLogoImage = document.querySelector(".brand-logo img");
const desktopSidebarQuery = window.matchMedia("(min-width: 1024px)");
const feedbackOpenButtons = [...document.querySelectorAll("[data-feedback-open]")];
const feedbackWarning = document.querySelector("[data-feedback-warning]");
const feedbackCancel = document.querySelector("[data-feedback-cancel]");
const feedbackConfirm = document.querySelector("[data-feedback-confirm]");
const feedbackFormUrl = "https://forms.gle/4B7C5gK2NEvpzc1v7";
let contextMenuCloseTimeoutId = 0;
let copyToastTimeoutId = 0;
let copyEventSuppressedUntil = 0;
let lastNativeCopyToastKey = "";
let lastNativeCopyToastAt = 0;
let contextMenuAudioContext = null;
let contextClipboardText = "";
let contextClipboardCheckId = 0;
let contextTargetElement = null;
let contextTargetLink = null;
let contextTargetImage = null;
const highlightTargets = [
  ...document.querySelectorAll(
    ".mobile-menu-button, .button, .feedback-cta, .contact-links a, .icon-button, .adblock-notice button, .settings-sidebar a, .currency-switch button, .setting-select-trigger, .setting-select-menu button, .share-socials button, .scroll-actions button, .context-menu button, .nav-search-button, .top-search-button, .nav-flyout-trigger, .nav-flyout-panel a",
  ),
];
const sections = navLinks
  .filter((link) => link.getAttribute("href")?.startsWith("#"))
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
