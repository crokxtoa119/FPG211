// Settings controls, tabs and search.

const setupSettingsControlRecovery = () => {
  if (!document.body.classList.contains("settings-body")) return;

  const closeSettingMenus = (except = null) => {
    [
      [themeSelect, themeTrigger, themeMenu],
      [languageSelect, languageTrigger, languageMenu],
    ].forEach(([select, trigger, menu]) => {
      if (select !== except) setSettingSelectOpen(select, trigger, menu, false);
    });
  };

  const toggleSelect = (select, trigger, menu) => {
    const isOpen = Boolean(select?.classList.contains("is-open"));
    closeSettingMenus(select);
    setSettingSelectOpen(select, trigger, menu, !isOpen);
  };

  document.addEventListener(
    "click",
    async (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const toggle = target.closest("[data-toggle-key]");
      if (toggle instanceof HTMLButtonElement && document.body.contains(toggle)) {
        event.preventDefault();
        event.stopImmediatePropagation();

        let nextValue = !toggle.classList.contains("is-on");

        localStorage.setItem(`profile-setting-${toggle.dataset.toggleKey}`, String(nextValue));
        if (toggle.dataset.toggleKey === "profile-public") {
          localStorage.setItem(USER_PROFILE_VISIBILITY_KEY, String(nextValue));
          syncUserProfileUI();
        }
        updateSettingToggle(toggle, nextValue);
        return;
      }

      if (target.closest("[data-theme-trigger]")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        toggleSelect(themeSelect, themeTrigger, themeMenu);
        return;
      }

      if (target.closest("[data-language-trigger]")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        toggleSelect(languageSelect, languageTrigger, languageMenu);
        return;
      }

      const themeChoice = target.closest("[data-theme-choice]");
      if (themeChoice instanceof HTMLButtonElement) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setTheme(themeChoice.dataset.themeChoice);
        showCopyToast("settings.saved");
        closeSettingMenus();
        return;
      }

      const languageChoice = target.closest("[data-language-choice]");
      if (languageChoice instanceof HTMLButtonElement) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setLanguage(languageChoice.dataset.languageChoice);
        showCopyToast("settings.saved");
        closeSettingMenus();
        return;
      }

      if (!target.closest(".setting-select")) closeSettingMenus();
    },
    true,
  );
};

const setupSettingsModalTabs = () => {
  const tabs = [...document.querySelectorAll("[data-settings-modal-tab]")];
  const panels = [...document.querySelectorAll("[data-settings-modal-panel]")];
  if (!tabs.length || !panels.length) return;

  const selectPanel = (panelName) => {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.settingsModalTab === panelName;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      if (isActive && window.matchMedia("(max-width: 760px)").matches) {
        tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.settingsModalPanel === panelName;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  };

  // The page and the dialog each carry their own copy of the tabs, so wire
  // them up one copy at a time: own tablist, own ids, own arrow-key ring.
  const groups = new Map();
  tabs.forEach((tab) => {
    const root = tab.closest(".settings-modal") || tab.parentElement;
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(tab);
  });

  [...groups.entries()].forEach(([root, group], groupIndex) => {
    // role="tab" needs a tablist parent. The wrapper uses display: contents
    // (see .settings-modal-tablist) so the existing nav layout is untouched.
    const tablist = document.createElement("div");
    tablist.className = "settings-modal-tablist";
    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-orientation", "vertical");
    group[0].before(tablist);
    group.forEach((tab) => tablist.append(tab));

    const syncRoving = () => group.forEach((tab) => {
      tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;
    });

    group.forEach((tab) => {
      const name = tab.dataset.settingsModalTab;
      const panel = [...root.querySelectorAll("[data-settings-modal-panel]")]
        .find((candidate) => candidate.dataset.settingsModalPanel === name);
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(tab.classList.contains("is-active")));
      if (panel) {
        tab.id = tab.id || `settings-tab-${groupIndex}-${name}`;
        panel.id = panel.id || `settings-panel-${groupIndex}-${name}`;
        tab.setAttribute("aria-controls", panel.id);
        if (!panel.hasAttribute("aria-labelledby")) panel.setAttribute("aria-labelledby", tab.id);
      }
      tab.addEventListener("click", () => {
        selectPanel(name);
        tabs.forEach((other) => { other.tabIndex = other.classList.contains("is-active") ? 0 : -1; });
      });
      tab.addEventListener("keydown", (event) => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
        let next;
        if (step) next = (group.indexOf(tab) + step + group.length) % group.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = group.length - 1;
        else return;
        event.preventDefault();
        selectPanel(group[next].dataset.settingsModalTab);
        tabs.forEach((other) => { other.tabIndex = other.classList.contains("is-active") ? 0 : -1; });
        group[next].focus();
      });
    });

    syncRoving();
  });

  panels.forEach((panel) => panel.setAttribute("role", "tabpanel"));
};

setupSettingsModalTabs();
setupSettingsControlRecovery();

// Full-page settings: filter rows across every pane while a query is typed.
const setupSettingsSearch = () => {
  const input = document.querySelector("[data-settings-search]");
  const modal = document.querySelector(".settings-full .settings-modal");
  if (!input || !modal) return;
  const empty = document.querySelector("[data-settings-search-empty]");
  const panels = [...modal.querySelectorAll(".settings-modal-panel")];

  const apply = () => {
    const query = input.value.trim().toLowerCase();
    modal.classList.toggle("is-searching", Boolean(query));
    let matches = 0;
    panels.forEach((panel) => {
      const title = (panel.querySelector("h1, h2")?.textContent || "").toLowerCase();
      let panelMatches = 0;
      panel.querySelectorAll(".settings-modal-row").forEach((row) => {
        const hit = !query || title.includes(query) || row.textContent.toLowerCase().includes(query);
        row.classList.toggle("is-search-miss", !hit);
        if (hit) panelMatches += 1;
      });
      panel.classList.toggle("is-search-empty", Boolean(query) && panelMatches === 0);
      matches += panelMatches;
    });
    if (empty) empty.hidden = !query || matches > 0;
  };

  input.addEventListener("input", apply);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      event.stopPropagation();
      input.value = "";
      apply();
    }
  });
};

setupSettingsSearch();
