// Storage consent and cookie settings.

const storageConsentKey = "profile-storage-consent";
const storageConsentCookieName = "profile_storage_consent";
const cookiePreferenceKey = "profile-cookie-preferences";

const getStorageConsentCookie = () =>
  document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${storageConsentCookieName}=`))
    ?.split("=")[1] || "";

const hasStorageConsent = () =>
  localStorage.getItem(storageConsentKey) === "accepted" ||
  getStorageConsentCookie() === "accepted";

const getCookiePreferences = () => {
  try {
    const savedPreferences = JSON.parse(localStorage.getItem(cookiePreferenceKey) || "{}");
    if (typeof savedPreferences.preferences === "boolean") {
      return { essential: true, preferences: savedPreferences.preferences };
    }
  } catch (error) {
    localStorage.removeItem(cookiePreferenceKey);
  }

  return { essential: true, preferences: hasStorageConsent() };
};

const saveCookiePreferences = (preferences) => {
  localStorage.setItem(
    cookiePreferenceKey,
    JSON.stringify({
      essential: true,
      preferences: Boolean(preferences.preferences),
    }),
  );
};

const setStorageConsent = () => {
  localStorage.setItem(storageConsentKey, "accepted");
  saveCookiePreferences({ preferences: true });
  document.cookie = `${storageConsentCookieName}=accepted; Max-Age=31536000; Path=/; SameSite=Lax`;
};

const clearStorageConsent = () => {
  localStorage.removeItem(storageConsentKey);
  document.cookie = `${storageConsentCookieName}=; Max-Age=0; Path=/; SameSite=Lax`;
};

const setupCookieNotice = () => {
  document.querySelector("[data-cookie-notice]")?.remove();
  if (isSystemRecoveryPage || hasStorageConsent() || localStorage.getItem(cookiePreferenceKey)) return;
  showCookieSettingsDialog({ firstVisit: true });
};

const updateCookiePreferenceControls = (isOn, { pending = false } = {}) => {
  cookiePreferenceToggle?.classList.toggle("is-on", isOn);
  cookiePreferenceToggle?.setAttribute("aria-pressed", String(isOn));
  cookiePreferenceToggle?.setAttribute(
    "aria-label",
    translate(isOn ? "settings.cookiePreferenceOn" : "settings.cookiePreferenceOff"),
  );
  if (cookieSettingsStatus) {
    cookieSettingsStatus.textContent = translate(
      pending
        ? "settings.cookieStatusPending"
        : isOn
          ? "settings.cookieStatusOn"
          : "settings.cookieStatusOff",
    );
  }
};

const setCookiePreference = (isOn) => {
  const nextValue = Boolean(isOn);

  if (nextValue) setStorageConsent();
  else clearStorageConsent();

  saveCookiePreferences({ preferences: nextValue });
  updateCookiePreferenceControls(nextValue);

};

const clearCookieFirstVisitState = () => {
  cookieSettingsDialog?.removeAttribute("data-cookie-first-visit");
  cookieSettingsDialog
    ?.querySelector(".cookie-settings-dialog-panel")
    ?.setAttribute("aria-modal", "true");
};

const showCookieSettingsDialog = ({ firstVisit = false } = {}) => {
  if (!cookieSettingsDialog) return;

  if (firstVisit) cookieSettingsDialog.setAttribute("data-cookie-first-visit", "true");
  else cookieSettingsDialog.removeAttribute("data-cookie-first-visit");
  cookieSettingsDialog
    .querySelector(".cookie-settings-dialog-panel")
    ?.setAttribute("aria-modal", firstVisit ? "false" : "true");
  updateCookiePreferenceControls(getCookiePreferences().preferences);
  cookieSettingsDialog.classList.remove("is-closing");
  cookieSettingsDialog.hidden = false;
};

const closeCookieSettingsDialog = () => {
  if (!cookieSettingsDialog || cookieSettingsDialog.hidden) return;

  if (cookieSettingsDialog.getAttribute("data-cookie-first-visit") === "true") {
    setCookiePreference(false);
    clearCookieFirstVisitState();
  }
  cookieSettingsDialog.classList.add("is-closing");
  window.setTimeout(() => {
    cookieSettingsDialog.hidden = true;
    cookieSettingsDialog.classList.remove("is-closing");
  }, 170);
};

const setupCookieSettingsDialog = () => {
  updateCookiePreferenceControls(getCookiePreferences().preferences);
  cookieSettingsOpen?.addEventListener("click", showCookieSettingsDialog);
  cookieSettingsCloseButtons.forEach((button) => {
    button.addEventListener("click", closeCookieSettingsDialog);
  });
  cookieSettingsDialog?.addEventListener("click", (event) => {
    if (event.button === 0 && event.target === cookieSettingsDialog) closeCookieSettingsDialog();
  });
  cookiePreferenceToggle?.addEventListener("click", () => {
    updateCookiePreferenceControls(!cookiePreferenceToggle.classList.contains("is-on"), {
      pending: true,
    });
  });
  cookieSettingsSave?.addEventListener("click", () => {
    setCookiePreference(Boolean(cookiePreferenceToggle?.classList.contains("is-on")));
    clearCookieFirstVisitState();
    showCopyToast("settings.saved");
    window.setTimeout(closeCookieSettingsDialog, 220);
  });
  cookieSettingsEssential?.addEventListener("click", () => {
    setCookiePreference(false);
    clearCookieFirstVisitState();
    showCopyToast("settings.saved");
    window.setTimeout(closeCookieSettingsDialog, 220);
  });
};
