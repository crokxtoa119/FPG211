// Applying theme and language; setting toggles; display assistance.

const syncQuickSettingsControls = () => {};

const systemLightQuery = window.matchMedia("(prefers-color-scheme: light)");

const setTheme = (theme) => {
  const themeLabelKeys = {
    dark: "settings.themeDark",
    light: "settings.themeLight",
    "lights-off": "settings.lightsOff",
    system: "settings.themeSystem",
  };
  // "system" is stored as the preference; the page itself always gets a concrete theme.
  const preference = normalizeTheme(theme) || "dark";
  const resolvedTheme = preference === "system" ? (systemLightQuery.matches ? "light" : "dark") : preference;

  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themePreference = preference;
  localStorage.setItem("profile-theme", preference);

  themeChoices.forEach((button) => {
    const isActive = button.dataset.themeChoice === preference;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  if (themeLabel) themeLabel.textContent = translate(themeLabelKeys[preference] || "settings.themeDark");
  themeStatuses.forEach((status) => {
    status.textContent = translate(themeLabelKeys[preference] || "settings.themeDark");
    status.dataset.themeState = resolvedTheme;
  });
  syncQuickSettingsControls();
};

const setLanguage = (language) => {
  const languageLabelKeys = {
    auto: "settings.languageAuto",
    ko: "settings.languageKorean",
    en: "settings.languageEnglish",
  };
  const languagePreference = normalizeLanguagePreference(language) || "auto";
  const resolvedLanguage = getResolvedLanguage(languagePreference);

  requestedLanguagePreference = languagePreference;
  if (!translations[resolvedLanguage]) {
    // Fetch this language's text, then apply it, unless another choice was made meanwhile.
    loadTranslations(resolvedLanguage).then((loaded) => {
      if (requestedLanguagePreference !== languagePreference) return;
      if (loaded) {
        setLanguage(languagePreference);
      } else if (translations[currentLanguage]) {
        // The text could not be fetched: keep the language that is showing, and put the controls back.
        setLanguage(currentLanguagePreference);
      } else {
        // Nothing could be fetched at all: show the page's own text instead of leaving it hidden.
        document.documentElement.dataset.i18nReady = "true";
      }
    });
    return;
  }

  currentLanguagePreference = languagePreference;
  currentLanguage = resolvedLanguage;
  document.documentElement.lang = resolvedLanguage;
  localStorage.setItem("profile-language", languagePreference);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });

  document.querySelectorAll("[data-sidebar-label-key]").forEach((element) => {
    element.textContent = translate(element.dataset.sidebarLabelKey);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });

  document.querySelectorAll("[data-mobile-quick-actions]").forEach((element) => {
    element.setAttribute("aria-label", translate("quickActions.label"));
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
  });

  if (clipboardDialog && !clipboardDialog.hidden) renderClipboardCenter();

  languageChoices.forEach((button) => {
    const isActive = button.dataset.languageChoice === languagePreference;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  if (languageLabel) {
    languageLabel.textContent = translate(languageLabelKeys[languagePreference] || "settings.languageAuto");
  }

  document.documentElement.dataset.i18nReady = "true";
  syncNavigationToggleLabel();

  setTheme(document.documentElement.dataset.themePreference || getInitialTheme());
  setKidMode(document.documentElement.dataset.kidMode || "off");
  settingToggles.forEach((button) => {
    // The display-assistance switch mirrors the stored mode, not its (possibly not yet synced) class.
    const isOn = button.dataset.toggleKey === "kid-mode"
      ? document.documentElement.dataset.kidMode !== "off"
      : button.classList.contains("is-on");
    updateSettingToggle(button, isOn);
  });
  updateCookiePreferenceControls(getCookiePreferences().preferences);
  updateStorageEstimate();
  syncQuickSettingsControls();
  syncUserProfileUI();
  window.dispatchEvent(new CustomEvent("profile-language-change", { detail: { language: resolvedLanguage } }));
};

const getToggleLabelKey = (key, isOn) => {
  const labels = {
    "kid-mode": isOn ? "settings.kidModeOn" : "settings.kidModeOff",
    "keyboard-shortcuts": isOn ? "settings.keyboardShortcutsOn" : "settings.keyboardShortcutsOff",
    "custom-context-menu": isOn ? "settings.contextMenuOn" : "settings.contextMenuOff",
  };

  return labels[key];
};

const updateSettingToggle = (button, isOn) => {
  button.classList.toggle("is-on", isOn);
  button.setAttribute("aria-pressed", String(isOn));

  if (button.dataset.toggleKey === "kid-mode") {
    setKidMode(isOn ? "strong" : "off");
  }

  const labelKey = getToggleLabelKey(button.dataset.toggleKey, isOn);
  if (labelKey) button.setAttribute("aria-label", translate(labelKey));

  syncQuickSettingsControls();
};

const setupSettingToggles = () => {
  settingToggles.forEach((button) => {
    const storageKey = `profile-setting-${button.dataset.toggleKey}`;
    const savedValue = localStorage.getItem(storageKey);
    let isOn = normalizeBooleanSetting(savedValue, button.classList.contains("is-on"));
    // setKidMode stores the mode name ("strong"/"soft") under the same key; treat it as on.
    if (button.dataset.toggleKey === "kid-mode" && ["strong", "soft"].includes(savedValue)) isOn = true;

    updateSettingToggle(button, isOn);
    localStorage.setItem(storageKey, String(isOn));

    button.addEventListener("click", () => {
      let nextValue = !button.classList.contains("is-on");

      localStorage.setItem(storageKey, String(nextValue));
      if (button.dataset.toggleKey === "kid-mode") {
        setKidMode(nextValue ? "strong" : "off");
      }
      updateSettingToggle(button, nextValue);
      showCopyToast("settings.saved");
    });
  });
};

const updateContextMenuModeControls = (mode) => {
  const resolvedMode = mode === "native" ? "native" : "custom";

  contextModeChoices.forEach((button) => {
    const isActive = button.dataset.contextMenuChoice === resolvedMode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
};

const setContextMenuMode = (mode) => {
  const resolvedMode = mode === "native" ? "native" : "custom";
  localStorage.setItem("profile-setting-custom-context-menu", String(resolvedMode === "custom"));
  updateContextMenuModeControls(resolvedMode);
};

const showContextMenuModeDialog = () => {
  if (!contextModeDialog) return;

  const currentMode = normalizeBooleanSetting(
    localStorage.getItem("profile-setting-custom-context-menu"),
    true,
  )
    ? "custom"
    : "native";
  updateContextMenuModeControls(currentMode);
  contextModeDialog.classList.remove("is-closing");
  contextModeDialog.hidden = false;
};

const closeContextMenuModeDialog = () => {
  if (!contextModeDialog || contextModeDialog.hidden) return;

  contextModeDialog.classList.add("is-closing");
  window.setTimeout(() => {
    contextModeDialog.hidden = true;
    contextModeDialog.classList.remove("is-closing");
  }, 170);
};

const setupContextMenuModeDialog = () => {
  const initialMode = normalizeBooleanSetting(
    localStorage.getItem("profile-setting-custom-context-menu"),
    true,
  )
    ? "custom"
    : "native";
  updateContextMenuModeControls(initialMode);
  localStorage.setItem("profile-setting-custom-context-menu", String(initialMode === "custom"));

  contextModeOpen?.addEventListener("click", showContextMenuModeDialog);
  contextModeCloseButtons.forEach((button) => {
    button.addEventListener("click", closeContextMenuModeDialog);
  });
  contextModeDialog?.addEventListener("click", (event) => {
    if (event.button === 0 && event.target === contextModeDialog) closeContextMenuModeDialog();
  });
  contextModeChoices.forEach((button) => {
    button.addEventListener("click", () => {
      setContextMenuMode(button.dataset.contextMenuChoice);
      showCopyToast("settings.saved");
    });
  });
};

const setupUserProfileDialog = () => {
  syncUserProfileUI();

  document.querySelectorAll("[data-profile-save]").forEach((button) => {
    button.addEventListener("click", saveUserProfileName);
  });
  document.querySelectorAll("[data-profile-reset]").forEach((button) => {
    button.addEventListener("click", resetUserProfile);
  });
  document.querySelectorAll("[data-profile-avatar-reset]").forEach((button) => {
    button.addEventListener("click", resetUserProfileAvatar);
  });
  document.querySelectorAll("[data-profile-visibility-toggle]").forEach((button) => {
    button.addEventListener("click", toggleUserProfileVisibility);
  });
  document.querySelectorAll("[data-profile-name-input]").forEach((input) => {
    input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") saveUserProfileName();
  });
  });
  document.querySelectorAll("[data-profile-avatar-input]").forEach((input) => {
    input.addEventListener("change", (event) => {
    readUserProfileAvatar(event.target.files?.[0]);
  });
  });
};

const normalizeKidMode = (mode) => {
  if (mode === "true") return "strong";
  if (mode === "soft" || mode === "strong") return mode;
  return "off";
};

const setKidMode = (mode) => {
  const resolvedMode = normalizeKidMode(mode);

  document.documentElement.dataset.kidMode = resolvedMode;
  localStorage.setItem("profile-setting-kid-mode", resolvedMode);
};
