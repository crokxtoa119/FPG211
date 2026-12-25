// Translations, language and theme preferences.

const translations = window.profileTranslations || { ko: {}, en: {} };
const normalizeTheme = (theme) => {
  if (["dark", "light", "lights-off", "system"].includes(theme)) return theme;
  if (theme === "dim" || theme === "dark-mode" || theme === "true") return "dark";
  if (theme === "lightsout" || theme === "lights-out" || theme === "black" || theme === "off") {
    return "lights-off";
  }
  return "";
};

const normalizeLanguage = (language) => {
  const value = String(language || "").toLowerCase();
  if (value.startsWith("ko")) return "ko";
  if (value.startsWith("en")) return "en";
  return "";
};

const normalizeLanguagePreference = (language) => {
  const value = String(language || "").toLowerCase();
  if (value === "auto" || value === "system" || value === "browser" || value === "detect") return "auto";
  return normalizeLanguage(value);
};

const detectBrowserLanguage = () => {
  const languages = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language];
  return languages.map(normalizeLanguage).find(Boolean) || "ko";
};

const normalizeBooleanSetting = (value, fallback = false) => {
  if (value === true || value === "true" || value === "1" || value === "on") return true;
  if (value === false || value === "false" || value === "0" || value === "off") return false;
  return fallback;
};

const SITE_KEYBOARD_SHORTCUTS_STORAGE_KEY = "profile-setting-keyboard-shortcuts";
const areSiteKeyboardShortcutsEnabled = () =>
  normalizeBooleanSetting(localStorage.getItem(SITE_KEYBOARD_SHORTCUTS_STORAGE_KEY), true);

const getInitialSidebarCollapsed = () =>
  normalizeBooleanSetting(localStorage.getItem("profile-sidebar-collapsed"), false);

const getInitialTheme = () => {
  const savedTheme = normalizeTheme(localStorage.getItem("profile-theme"));
  if (savedTheme) return savedTheme;
  return "dark";
};

const getResolvedLanguage = (preference) =>
  normalizeLanguagePreference(preference) === "auto"
    ? detectBrowserLanguage()
    : normalizeLanguage(preference) || detectBrowserLanguage();

const getInitialLanguagePreference = () => normalizeLanguagePreference(localStorage.getItem("profile-language")) || "auto";
const getInitialLanguage = () => getResolvedLanguage(getInitialLanguagePreference());

let currentLanguagePreference = getInitialLanguagePreference();
let currentLanguage = getResolvedLanguage(currentLanguagePreference);

const translate = (key) => translations[currentLanguage][key] || translations.ko[key] || key;
window.profileI18n = {
  translate: (key) => translate(key),
  getLanguage: () => currentLanguage,
};
