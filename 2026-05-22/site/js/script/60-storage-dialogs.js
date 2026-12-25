// Clearing site data, storage estimate, select menus, closing dialogs.

const clearSiteCache = () => {
  closeClearCacheWarning();

  [
    "profile-theme",
    "profile-user-name",
    "profile-user-avatar",
    "profile-language",
    "profile-currency",
    "profile-setting-profile-public",
    "profile-sidebar-collapsed",
    "profile-setting-kid-mode",
    "profile-setting-custom-context-menu",
    "profile-welcome-seen",
    "profile-cookie-preferences",
    "profile-browser-usage-total-ms",
    "profile-browser-usage-used-ms",
    "profile-browser-usage-window-start-ms",
    "profile-browser-usage-week-start-ms",
    "profile-browser-usage-week-used-ms",
    "profile-browser-usage-month-start-ms",
    "profile-browser-usage-month-used-ms",
    "profile-browser-usage-reset-week-start-ms",
    "profile-browser-usage-reset-week-count",
    "profile-browser-usage-accounting-version",
    "profile-browser-usage-auth-started",
    "profile-activity-log",
    "profile-home-email-subscription",
  ].forEach((key) => localStorage.removeItem(key));
  clearStorageConsent();
  if (window.caches?.keys) {
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith("profile-offline-")).map((key) => caches.delete(key))),
      )
      .then(updateStorageEstimate)
      .catch(() => {});
  }

  document.documentElement.dataset.theme = "dark";
  document.documentElement.dataset.kidMode = "off";
  document.documentElement.dataset.navLayout = "sidebar";
  setLanguage("en");
  setContextMenuMode("custom");
  setKidMode("off");

  settingToggles.forEach((button) => {
    const defaultOn = button.dataset.toggleKey === "kid-mode" ? false : button.classList.contains("is-on");
    localStorage.setItem(`profile-setting-${button.dataset.toggleKey}`, String(defaultOn));
    updateSettingToggle(button, defaultOn);
  });

  if (!clearCacheNote) return;
  clearCacheNote.hidden = false;
  window.clearTimeout(clearSiteCache.timeoutId);
  clearSiteCache.timeoutId = window.setTimeout(() => {
    clearCacheNote.hidden = true;
  }, 2600);
  updateStorageEstimate();
};

const formatBytes = (bytes) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";

  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  const maximumFractionDigits = value >= 10 || unitIndex === 0 ? 0 : 1;
  return `${value.toLocaleString(undefined, { maximumFractionDigits })} ${units[unitIndex]}`;
};

const updateStorageEstimate = async () => {
  if (!storageMeter) return;

  if (!navigator.storage?.estimate) {
    storageMeter.classList.add("is-unsupported");
    storagePercents.forEach((storagePercent) => {
      storagePercent.textContent = "--";
    });
    if (storageUsage) storageUsage.textContent = translate("settings.storageUsageUnsupported");
    if (storageBar) storageBar.style.transform = "scaleX(0)";
    return;
  }

  const estimate = await navigator.storage.estimate();
  const usage = estimate.usage || 0;
  const quota = estimate.quota || 0;
  const percent = quota > 0 ? Math.min((usage / quota) * 100, 100) : 0;

  storagePercents.forEach((storagePercent) => {
    storagePercent.textContent = `${percent.toFixed(percent < 1 ? 2 : 1)}%`;
  });
  if (storageUsage) storageUsage.textContent = `${formatBytes(usage)} / ${formatBytes(quota)}`;
  if (storageBar) storageBar.style.transform = `scaleX(${Math.max(percent / 100, usage > 0 ? 0.02 : 0)})`;
};

const showClearCacheWarning = () => {
  if (!clearCacheWarning) {
    clearSiteCache();
    return;
  }

  if (clearCacheNote) clearCacheNote.hidden = true;
  clearCacheWarning.hidden = false;
};

const showFeedbackWarning = (event) => {
  if (!feedbackWarning) return;

  event?.preventDefault();
  feedbackWarning.hidden = false;
};

const openFeedbackForm = () => {
  closeFeedbackWarning();
  window.open(feedbackFormUrl, "_blank", "noopener,noreferrer");
};

const positionSelectMenu = (select, menu) => {
  if (!select || !menu || menu.hidden) return;

  select.classList.remove("is-open-up");
  const selectRect = select.getBoundingClientRect();
  const menuHeight = menu.offsetHeight;
  const spaceBelow = window.innerHeight - selectRect.bottom;
  const spaceAbove = selectRect.top;
  select.classList.toggle("is-open-up", spaceBelow < menuHeight + 16 && spaceAbove > spaceBelow);
};

const positionOpenSelectMenus = () => {
  positionSelectMenu(themeSelect, themeMenu);
  positionSelectMenu(languageSelect, languageMenu);
};

const setSettingSelectOpen = (select, trigger, menu, isOpen) => {
  select?.classList.toggle("is-open", isOpen);
  trigger?.setAttribute("aria-expanded", String(isOpen));
  if (menu) menu.hidden = !isOpen;
  if (isOpen) positionSelectMenu(select, menu);
  else select?.classList.remove("is-open-up");
};

const closeClearCacheWarning = () => {
  if (!clearCacheWarning || clearCacheWarning.hidden) return;

  clearCacheWarning.classList.add("is-closing");
  window.setTimeout(() => {
    clearCacheWarning.hidden = true;
    clearCacheWarning.classList.remove("is-closing");
  }, 170);
};

const closeFeedbackWarning = () => {
  if (!feedbackWarning || feedbackWarning.hidden) return;

  feedbackWarning.classList.add("is-closing");
  window.setTimeout(() => {
    feedbackWarning.hidden = true;
    feedbackWarning.classList.remove("is-closing");
  }, 170);
};

const closeShareDialog = () => {
  if (!shareDialog || shareDialog.hidden) return;

  shareDialog.classList.add("is-closing");
  window.setTimeout(() => {
    shareDialog.hidden = true;
    shareDialog.classList.remove("is-closing");
  }, 170);
};

const closeQrDialog = () => {
  if (!qrDialog || qrDialog.hidden) return;

  qrDialog.classList.add("is-closing");
  window.setTimeout(() => {
    qrDialog.hidden = true;
    qrDialog.classList.remove("is-closing");
  }, 170);
};

const closeSourceDialog = () => {
  if (!sourceDialog || sourceDialog.hidden) return;

  sourceDialog.classList.add("is-closing");
  window.setTimeout(() => {
    sourceDialog.hidden = true;
    sourceDialog.classList.remove("is-closing");
  }, 170);
};

const closePrintDialog = () => {
  if (!printDialog || printDialog.hidden) return;

  printDialog.classList.add("is-closing");
  window.setTimeout(() => {
    printDialog.hidden = true;
    printDialog.classList.remove("is-closing");
  }, 170);
};

const showClipboardDialog = () => {
  if (!clipboardDialog) return;

  renderClipboardCenter();
  clipboardDialog.classList.remove("is-closing");
  clipboardDialog.hidden = false;
};

const showClipboardWarningDialog = () => {
  if (!clipboardWarningDialog) {
    showClipboardDialog();
    return;
  }

  clipboardWarningDialog.classList.remove("is-closing");
  clipboardWarningDialog.hidden = false;
};

const closeClipboardDialog = () => {
  if (!clipboardDialog || clipboardDialog.hidden) return;

  clipboardDialog.classList.add("is-closing");
  window.setTimeout(() => {
    clipboardDialog.hidden = true;
    clipboardDialog.classList.remove("is-closing");
  }, 170);
};

const closeClipboardWarningDialog = () => {
  if (!clipboardWarningDialog || clipboardWarningDialog.hidden) return;

  clipboardWarningDialog.classList.add("is-closing");
  window.setTimeout(() => {
    clipboardWarningDialog.hidden = true;
    clipboardWarningDialog.classList.remove("is-closing");
  }, 170);
};

const continueToClipboardCenter = () => {
  closeClipboardWarningDialog();
  window.setTimeout(showClipboardDialog, 180);
};

const copyClipboardHistoryItem = async (itemId) => {
  const item = getClipboardHistory().find((entry) => entry.id === itemId);
  if (!item) return;

  await writeClipboardText(item.text, item.kind === "title" ? "toast.copyTitle" : "toast.copyText", item.kind);
};

const clearClipboardHistory = () => {
  localStorage.removeItem(CLIPBOARD_HISTORY_KEY);
  renderClipboardCenter();
  showCopyToast("toast.clipboardCleared");
};
