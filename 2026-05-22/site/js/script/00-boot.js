// Route repair, page flags, early recovery for the settings page, page loader.

const routeDocumentGuards = [
  { path: "/settings", selector: ".settings-page", fallback: "/settings/index.html" },
];

const repairRouteDocumentMismatch = () => {
  const currentPath = window.location.pathname.replace(/\/index\.html$/i, "").replace(/\/+$/, "") || "/";
  const guard = routeDocumentGuards.find((item) => currentPath === item.path);
  if (!guard || document.querySelector(guard.selector)) return false;
  if (sessionStorage.getItem(`route-repair:${currentPath}`) === "true") return false;

  sessionStorage.setItem(`route-repair:${currentPath}`, "true");
  const repairUrl = `${guard.fallback}?v=20260721-member-news1`;
  window.location.replace(repairUrl);
  return true;
};

repairRouteDocumentMismatch();

const isOfflinePage =
  document.body.classList.contains("offline-body") ||
  window.location.pathname.replace(/\/index\.html$/i, "").replace(/\/+$/, "") === "/offline";
const isSystemRecoveryPage = isOfflinePage || document.body.classList.contains("error-body");
// 404/500 keep the full site layout; only the offline screen stays chromeless, since its links and sign-in need the network.
const skipsSiteChrome = isOfflinePage;

const setupSettingsPageEarlyRecovery = () => {
  if (!document.querySelector(".settings-page")) return;

  const selectConfigs = [
    {
      select: document.querySelector("[data-theme-select]"),
      trigger: document.querySelector("[data-theme-trigger]"),
      menu: document.querySelector("[data-theme-menu]"),
      triggerSelector: "[data-theme-trigger]",
      choiceSelector: "[data-theme-choice]",
      dataKey: "themeChoice",
      storageKey: "profile-theme",
      apply: (value) => setTheme(value),
    },
    {
      select: document.querySelector("[data-language-select]"),
      trigger: document.querySelector("[data-language-trigger]"),
      menu: document.querySelector("[data-language-menu]"),
      triggerSelector: "[data-language-trigger]",
      choiceSelector: "[data-language-choice]",
      dataKey: "languageChoice",
      storageKey: "profile-language",
      apply: (value) => {
        const preference = value === "auto" || value === "en" || value === "ko" ? value : "auto";
        const resolved = preference === "auto"
          ? ((((navigator.languages || [navigator.language]) || [])
              .map((language) => String(language || "").toLowerCase())
              .find((language) => language.startsWith("ko") || language.startsWith("en")) || "ko").startsWith("en")
              ? "en"
              : "ko")
          : preference;
        document.documentElement.lang = resolved;
        localStorage.setItem("profile-language", preference);
      },
    },
  ];

  const closeMenus = (except = null) => {
    selectConfigs.forEach(({ select, trigger, menu }) => {
      if (select === except) return;
      select?.classList.remove("is-open", "is-open-up");
      trigger?.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
    });
  };

  const openMenu = (config) => {
    const isOpen = Boolean(config.select?.classList.contains("is-open"));
    closeMenus(config.select);
    config.select?.classList.toggle("is-open", !isOpen);
    config.trigger?.setAttribute("aria-expanded", String(!isOpen));
    if (config.menu) config.menu.hidden = isOpen;
  };

  const setChoiceActive = (config, value) => {
    config.menu?.querySelectorAll(config.choiceSelector).forEach((button) => {
      const isActive = button.dataset[config.dataKey] === value;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
  };

  const openDialog = (selector) => {
    const dialog = document.querySelector(selector);
    if (!dialog) return;
    dialog.classList.remove("is-closing");
    dialog.hidden = false;
  };

  const closeDialog = (selector) => {
    const dialog = document.querySelector(selector);
    if (!dialog) return;
    dialog.classList.add("is-closing");
    window.setTimeout(() => {
      dialog.hidden = true;
      dialog.classList.remove("is-closing");
    }, 160);
  };

  const setContextMenuModeEarly = (mode) => {
    const resolved = mode === "native" ? "native" : "custom";
    localStorage.setItem("profile-setting-custom-context-menu", String(resolved === "custom"));
    document.querySelectorAll("[data-context-menu-choice]").forEach((button) => {
      const isActive = button.dataset.contextMenuChoice === resolved;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
  };

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const toggle = target.closest("[data-toggle-key]");
      if (toggle instanceof HTMLButtonElement) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const nextValue = !toggle.classList.contains("is-on");
        localStorage.setItem(`profile-setting-${toggle.dataset.toggleKey}`, String(nextValue));
        updateSettingToggle(toggle, nextValue);
        showCopyToast("settings.saved");
        return;
      }

      if (target.closest("[data-context-menu-open]")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openDialog("[data-context-mode-dialog]");
        return;
      }

      if (target.closest("[data-cookie-settings-open]")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showCookieSettingsDialog();
        return;
      }

      if (target.closest("[data-context-mode-close]")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeDialog("[data-context-mode-dialog]");
        return;
      }

      if (target.closest("[data-cookie-settings-close]")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeCookieSettingsDialog();
        return;
      }

      const contextMenuChoice = target.closest("[data-context-menu-choice]");
      if (contextMenuChoice instanceof HTMLButtonElement) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setContextMenuModeEarly(contextMenuChoice.dataset.contextMenuChoice);
        showCopyToast("settings.saved");
        return;
      }

      const triggerConfig = selectConfigs.find((config) => target.closest(config.triggerSelector));
      if (triggerConfig) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openMenu(triggerConfig);
        return;
      }

      const choiceConfig = selectConfigs.find((config) => target.closest(config.choiceSelector));
      if (choiceConfig) {
        const choice = target.closest(choiceConfig.choiceSelector);
        if (!(choice instanceof HTMLButtonElement)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (choice.dataset.premiumPlan) {
          const note = document.querySelector("[data-premium-note]");
          if (note) note.hidden = false;
        } else {
          const value = choice.dataset[choiceConfig.dataKey];
          if (choiceConfig.storageKey === "profile-language") {
            setLanguage(value);
          } else {
            choiceConfig.apply(value);
          }
          setChoiceActive(choiceConfig, value);
          showCopyToast("settings.saved");
        }
        closeMenus();
        return;
      }

      if (!target.closest(".setting-select")) closeMenus();
    },
    true,
  );
};

setupSettingsPageEarlyRecovery();

const createPageLoader = () => {
  if (document.querySelector("[data-page-loader]")) {
    return document.querySelector("[data-page-loader]");
  }

  const loader = document.createElement("div");
  loader.className = "page-loader";
  loader.dataset.pageLoader = "";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-live", "polite");
  loader.innerHTML = `
    <div class="page-loader-panel">
      <span class="page-loader-spinner" aria-hidden="true"></span>
      <span class="sr-only">Loading page</span>
    </div>
  `;
  document.body.append(loader);
  return loader;
};

const pageLoader = createPageLoader();
