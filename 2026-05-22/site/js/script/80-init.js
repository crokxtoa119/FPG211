// Start-up: runs the setup functions and attaches the page-wide listeners.

setActiveLink();
registerOfflineWorker();
window.addEventListener("scroll", setActiveLink, { passive: true });
updateScrollProgress();
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
setupPageSummary();
setupHomeSections();
updateScrollActions();
window.addEventListener("scroll", updateScrollActions, { passive: true });
window.addEventListener("resize", updateScrollActions);

showLoadingBar();
window.addEventListener("load", finishLoadingBar);
window.addEventListener("pageshow", (event) => {
  if (event.persisted) finishLoadingBar();
});
window.setTimeout(finishLoadingBar, 2600);

createShareDialog();
createSiteSearchDialog();
createQrDialog();
createSourceDialog();
createPrintDialog();
createClipboardDialog();
createClipboardWarningDialog();
createWelcomeDialog();
createMobileQuickActions();
setupCookieNotice();
setLanguage(currentLanguagePreference);
setupComments();
setupWelcomeDialog();
if (homeTabs.length) {
  const activeHomeTab =
    homeTabs.find((button) => button.classList.contains("is-active"))?.dataset.homeTab ||
    homeTabs[0].dataset.homeTab;
  selectHomeTab(activeHomeTab);
}
setupSiteSearch();
setupMobileQuickActions();
setupSearchPage();
setTheme(getInitialTheme());
systemLightQuery.addEventListener?.("change", () => {
  if (document.documentElement.dataset.themePreference === "system") setTheme("system");
});
setupSettingToggles();
setupContextMenuModeDialog();
setupCookieSettingsDialog();
setupUserProfileDialog();
setupToggleRightTrack();
setupOfficialHomeMenus();
setupBrandLogo();
setKidMode(localStorage.getItem("profile-setting-kid-mode") || "off");
setupKidModeChoices();
updateStorageEstimate();

themeChoices.forEach((button) => {
  button.addEventListener("click", () => {
    setTheme(button.dataset.themeChoice);
    showCopyToast("settings.saved");
    setSettingSelectOpen(themeSelect, themeTrigger, themeMenu, false);
  });
});

languageChoices.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.languageChoice);
    showCopyToast("settings.saved");
    setSettingSelectOpen(languageSelect, languageTrigger, languageMenu, false);
  });
});

themeTrigger?.addEventListener("click", () => {
  setSettingSelectOpen(languageSelect, languageTrigger, languageMenu, false);
  setSettingSelectOpen(themeSelect, themeTrigger, themeMenu, !themeSelect?.classList.contains("is-open"));
});

languageTrigger?.addEventListener("click", () => {
  setSettingSelectOpen(themeSelect, themeTrigger, themeMenu, false);
  setSettingSelectOpen(
    languageSelect,
    languageTrigger,
    languageMenu,
    !languageSelect?.classList.contains("is-open"),
  );
});

homeTabs.forEach((tab) => {
  tab.addEventListener("click", () => selectHomeTab(tab.dataset.homeTab));
});

window.addEventListener("resize", positionOpenSelectMenus);
window.addEventListener("scroll", positionOpenSelectMenus, { passive: true });
desktopSidebarQuery.addEventListener("change", syncNavigationToggleLabel);

// Tell assistive technology which list of links the menu button opens
// (or, on desktop, collapses into the sidebar's icon rail).
const linkMenuButtonToMenu = () => {
  if (!mobileMenuButton) return;
  const menu = mobileMenuButton.closest(".topbar")?.querySelector("[data-mobile-menu]") || mobileMenu;
  if (!menu) return;
  if (!menu.id) menu.id = "site-menu";
  mobileMenuButton.setAttribute("aria-controls", menu.id);
};

linkMenuButtonToMenu();

mobileMenuButton?.addEventListener("click", () => {
  if (
    desktopSidebarQuery.matches &&
    document.documentElement.dataset.navLayout === "sidebar"
  ) {
    toggleSidebarCollapsed();
    return;
  }

  const topbar = mobileMenuButton.closest(".topbar");
  setMobileMenuOpen(!topbar?.classList.contains("is-open"));
});

document.addEventListener("click", (event) => {
  const topbar = mobileMenuButton?.closest(".topbar");

  if (!topbar?.classList.contains("is-open")) return;
  if (event.target instanceof Element && topbar.contains(event.target)) return;

  setMobileMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  setMobileMenuOpen(false);
  closeOfficialMenus();
  closeKeyboardShortcutsDialog();
});

mobileMenu?.querySelectorAll("a, .nav-search-button, .nav-flyout-panel a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenuOpen(false));
});

clearCacheButton?.addEventListener("click", showClearCacheWarning);
clearCacheCancel?.addEventListener("click", () => {
  closeClearCacheWarning();
});
clearCacheConfirm?.addEventListener("click", clearSiteCache);
clearCacheWarning?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === clearCacheWarning) closeClearCacheWarning();
});
feedbackOpenButtons.forEach((button) => {
  button.addEventListener("click", showFeedbackWarning);
});
feedbackCancel?.addEventListener("click", closeFeedbackWarning);
feedbackConfirm?.addEventListener("click", openFeedbackForm);
feedbackWarning?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === feedbackWarning) closeFeedbackWarning();
});
shareLinkButton?.addEventListener("click", showShareDialog);
shareClose?.addEventListener("click", closeShareDialog);
shareCopy?.addEventListener("click", copyShareLink);
shareTargets.forEach((button) => {
  button.addEventListener("click", () => {
    shareToExternalTarget(button.dataset.shareTarget).catch(() => {});
  });
});
shareDialog?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === shareDialog) closeShareDialog();
});
qrClose?.addEventListener("click", closeQrDialog);
qrOpenImage?.addEventListener("click", openQrImageInNewTab);
qrCopy?.addEventListener("click", copyQrLink);
qrDialog?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === qrDialog) closeQrDialog();
});
sourceClose?.forEach?.((button) => {
  button.addEventListener("click", closeSourceDialog);
});
sourceCopy?.addEventListener("click", () => {
  copySourceCode().catch(() => {});
});
sourceDialog?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === sourceDialog) closeSourceDialog();
});
printClose?.addEventListener("click", closePrintDialog);
printConfirm?.addEventListener("click", runPrintFlow);
printDialog?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === printDialog) closePrintDialog();
});
clipboardCloseButtons.forEach((button) => {
  button.addEventListener("click", closeClipboardDialog);
});
clipboardClear?.addEventListener("click", clearClipboardHistory);
clipboardList?.addEventListener("click", (event) => {
  const button = event.target.closest?.("[data-clipboard-copy]");
  if (!button) return;
  copyClipboardHistoryItem(button.dataset.clipboardCopy).catch(() => {});
});
clipboardDialog?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === clipboardDialog) closeClipboardDialog();
});
clipboardWarningCloseButtons.forEach((button) => {
  button.addEventListener("click", closeClipboardWarningDialog);
});
clipboardWarningContinue?.addEventListener("click", continueToClipboardCenter);
clipboardWarningDialog?.addEventListener("click", (event) => {
  if (event.button === 0 && event.target === clipboardWarningDialog) closeClipboardWarningDialog();
});
scrollActionButtons.forEach((button) => {
  button.addEventListener("click", () => scrollPageTo(button.dataset.scrollTo));
});
actionButtons.forEach((button) => {
  button.addEventListener("click", () => goToActionUrl(button));
});
contextMenuActions.forEach((button) => {
  button.addEventListener("click", () => {
    if (!button.disabled && button.getAttribute("aria-disabled") !== "true") {
      playContextMenuClickSound();
    }
    handleContextMenuAction(button.dataset.contextAction).catch(() => {});
  });
});
adblockDismiss?.addEventListener("click", () => {
  localStorage.setItem("adblock-notice-dismissed", "true");
  if (adblockNotice) adblockNotice.hidden = true;
});

document.addEventListener("contextmenu", showContextMenu);
window.__fpgFullContextMenuReady = true;

document.addEventListener("click", (event) => {
  if (!contextMenu?.contains(event.target) && !contextMoreMenu?.contains(event.target)) closeContextMenu();
  if (!themeSelect?.contains(event.target)) {
    setSettingSelectOpen(themeSelect, themeTrigger, themeMenu, false);
  }
  if (!languageSelect?.contains(event.target)) {
    setSettingSelectOpen(languageSelect, languageTrigger, languageMenu, false);
  }

  const link = event.target.closest?.("a[href]");
  if (
    event.button === 0 &&
    !event.defaultPrevented &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    isInternalPageLink(link)
  ) {
    showLoadingBar();
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const hasCtrlOrMeta = event.ctrlKey || event.metaKey;
  const isTyping = isKeyboardInputTarget(event.target);

  if (event.key === "Escape") {
    closeContextMenu();
    closeSettingsDialog();
    closeSiteSearchDialog();
    closeShareDialog();
    closeQrDialog();
    closeSourceDialog();
    closePrintDialog();
    closeClipboardDialog();
    closeClipboardWarningDialog();
    closeContextMenuModeDialog();
    closeCookieSettingsDialog();
    closeClearCacheWarning();
    closeFeedbackWarning();
    return;
  }

  if (!areSiteKeyboardShortcutsEnabled()) return;

  if (isTyping) return;

  if (key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    closeContextMenu();
    showSiteSearchDialog();
    return;
  }

  if (hasCtrlOrMeta && key === "k" && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    closeContextMenu();
    showSiteSearchDialog();
    return;
  }

  if (hasCtrlOrMeta && event.shiftKey && key === "c" && !event.altKey) {
    event.preventDefault();
    closeContextMenu();
    copyPageLink().catch(() => {});
    return;
  }

  if (hasCtrlOrMeta && event.shiftKey && key === "s" && !event.altKey) {
    event.preventDefault();
    closeContextMenu();
    showShareDialog();
    return;
  }

  if (hasCtrlOrMeta && event.shiftKey && key === "q" && !event.altKey) {
    event.preventDefault();
    closeContextMenu();
    showQrDialog();
    return;
  }

  if (event.key === "Home" && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
    event.preventDefault();
    closeContextMenu();
    scrollPageTo("top");
    return;
  }

  if (event.key === "End" && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
    event.preventDefault();
    closeContextMenu();
    scrollPageTo("bottom");
  }
});

document.addEventListener("copy", (event) => {
  if (Date.now() < copyEventSuppressedUntil) return;

  const messageKey = getNativeCopyToastKey(event);
  const selectedText = getEditableSelectionText(event.target) || window.getSelection?.().toString().trim() || "";
  if (selectedText) rememberClipboardItem(selectedText, "manual");
  showNativeCopyToastSoon(messageKey);
});

document.addEventListener("selectionchange", () => {
  rememberNativeCopyTarget();
});

document.addEventListener("pointerup", (event) => {
  rememberNativeCopyTarget(event.target);
});

document.addEventListener(
  "keydown",
  (event) => {
    const key = event.key.toLowerCase();
    const hasCopyModifier = event.ctrlKey || event.metaKey;
    if (!hasCopyModifier || key !== "c" || event.altKey || event.defaultPrevented) return;
    if (event.shiftKey) return;

    rememberNativeCopyTarget(event.target);
    const messageKey = getCurrentNativeCopyToastKey(event.target);
    showNativeCopyToastSoon(messageKey);
  },
  true,
);
