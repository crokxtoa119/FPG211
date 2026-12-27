// Home tabs, the site search dialog and the search page.

const selectHomeTab = (selectedTab) => {
  if (!selectedTab) return;

  homeTabs.forEach((button) => {
    const isActive = button.dataset.homeTab === selectedTab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  homePanels.forEach((panel) => {
    const isActive = panel.dataset.homePanel === selectedTab;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
};

const searchRecentKey = "profile-search-recent";
const searchFilterLabels = {
  pages: "search.filterPages",
  settings: "search.filterSettings",
  help: "search.filterHelp",
  legal: "search.filterLegal",
};

const normalizeSearchText = (value) => value.toLowerCase().replace(/\s+/g, " ").trim();

const getSearchCategory = (item) => {
  const url = item.url || "";
  if (url === "/settings" || url === "/trust#accessibility") return "settings";
  if (["/FAQ", "/feedback", "/community", "/updates", "/activity"].includes(url)) return "help";
  if (url === "/trust" || url.startsWith("/trust#")) return "legal";
  return "pages";
};

const getStoredRecentSearches = () => {
  try {
    const values = JSON.parse(localStorage.getItem(searchRecentKey) || "[]");
    return Array.isArray(values) ? values.filter(Boolean).slice(0, 5) : [];
  } catch (error) {
    return [];
  }
};

const saveRecentSearch = (query) => {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return;

  const displayQuery = String(query || "").trim().slice(0, 48);
  const nextValues = [
    displayQuery,
    ...getStoredRecentSearches().filter((item) => normalizeSearchText(item) !== normalizedQuery),
  ].slice(0, 5);
  localStorage.setItem(searchRecentKey, JSON.stringify(nextValues));
};

const getSearchResultsMarkup = (query = "", filter = "all") => {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) {
    return `<p class="search-empty">${translate("search.empty")}</p>`;
  }

  const results = siteSearchIndex
    .map((item) => {
      const searchable = normalizeSearchText(
        [
          translate(item.titleKey),
          translate(item.bodyKey),
          item.keywords.ko,
          item.keywords.en,
        ].join(" "),
      );
      const score = searchable.includes(normalizedQuery) ? normalizedQuery.length : 0;
      return { ...item, category: getSearchCategory(item), score };
    })
    .filter((item) => item.score > 0)
    .filter((item) => filter === "all" || item.category === filter)
    .sort((a, b) => b.score - a.score);

  if (!results.length) {
    return `<p class="search-empty">${translate("search.noResults")}</p>`;
  }

  return results
    .map(
      (item) => `
        <button type="button" class="search-result" data-search-url="${item.url}">
          <span class="search-result-meta">${translate(searchFilterLabels[item.category] || "search.filterPages")}</span>
          <strong>${translate(item.titleKey)}</strong>
          <span>${translate(item.bodyKey)}</span>
        </button>
      `,
    )
    .join("");
};

const renderSearchResults = (query = "") => {
  const resultsContainer = document.querySelector("[data-site-search-results]");
  if (!resultsContainer) return;

  resultsContainer.innerHTML = getSearchResultsMarkup(query);
};

const renderSearchPageResults = (query = "", filter = "all") => {
  const resultsContainer = document.querySelector("[data-search-page-results]");
  if (!resultsContainer) return;

  resultsContainer.innerHTML = getSearchResultsMarkup(query, filter);
};

const renderRecentSearches = () => {
  const recentContainer = document.querySelector("[data-search-recent-list]");
  if (!recentContainer) return;

  const recentSearches = getStoredRecentSearches();
  const suggestions = ["Creator", "Privacy", "Accessibility", "FAQ"];
  const values = recentSearches.length ? recentSearches : suggestions;

  recentContainer.innerHTML = "";
  values.forEach((value) => {
    const button = document.createElement("button");
    const label = document.createElement("span");
    button.type = "button";
    button.dataset.searchRecentQuery = String(value);
    label.textContent = String(value);
    button.appendChild(label);
    recentContainer.appendChild(button);
  });
};

const showSiteSearchDialog = () => {
  const dialog = document.querySelector("[data-site-search-dialog]");
  const input = document.querySelector("[data-site-search-input]");
  if (!dialog || !input) return;

  window.profilePageFeatures?.recordActivity?.("action", translate("activity.openSearch"));
  dialog.classList.remove("is-closing");
  dialog.hidden = false;
  input.value = "";
  renderSearchResults();
  window.setTimeout(() => input.focus(), 40);
};

const closeSiteSearchDialog = () => {
  const dialog = document.querySelector("[data-site-search-dialog]");
  if (!dialog || dialog.hidden) return;

  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    dialog.hidden = true;
    dialog.classList.remove("is-closing");
  }, 170);
};

const setupSiteSearch = () => {
  const dialog = document.querySelector("[data-site-search-dialog]");
  const input = document.querySelector("[data-site-search-input]");
  const closeButton = document.querySelector("[data-site-search-close]");
  const resultsContainer = document.querySelector("[data-site-search-results]");
  const openButtons = [...document.querySelectorAll("[data-site-search-open]")];

  openButtons.forEach((button) => button.addEventListener("click", showSiteSearchDialog));
  input?.addEventListener("input", () => renderSearchResults(input.value));
  closeButton?.addEventListener("click", closeSiteSearchDialog);
  dialog?.addEventListener("click", (event) => {
    if (event.button === 0 && event.target === dialog) closeSiteSearchDialog();
  });
  resultsContainer?.addEventListener("click", (event) => {
    const result = event.target.closest?.("[data-search-url]");
    if (!result) return;
    closeSiteSearchDialog();
    window.location.href = result.dataset.searchUrl;
  });
};

const setupMobileQuickActions = () => {
  const bar = document.querySelector("[data-mobile-quick-actions]");
  if (!bar) return;

  bar.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-mobile-quick-action]");
    if (!button) return;

    const action = button.dataset.mobileQuickAction;
    if (action === "search") {
      showSiteSearchDialog();
      return;
    }

    if (action === "share") {
      showShareDialog();
      return;
    }

    if (action === "profile") {
      openUserProfileDialog();
    }

  });
};

const setupSearchPage = () => {
  const input = document.querySelector("[data-search-page-input]");
  const resultsContainer = document.querySelector("[data-search-page-results]");
  const filterButtons = [...document.querySelectorAll("[data-search-page-filter]")];
  const recentContainer = document.querySelector("[data-search-recent-list]");
  if (!input || !resultsContainer) return;

  const params = new URLSearchParams(window.location.search);
  let activeFilter = "all";
  input.value = params.get("q") || "";
  renderSearchPageResults(input.value, activeFilter);
  renderRecentSearches();

  input.addEventListener("input", () => {
    renderSearchPageResults(input.value, activeFilter);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      saveRecentSearch(input.value);
      renderRecentSearches();
    }
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.searchPageFilter || "all";
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });
      renderSearchPageResults(input.value, activeFilter);
    });
  });

  resultsContainer.addEventListener("click", (event) => {
    const result = event.target.closest?.("[data-search-url]");
    if (!result) return;
    saveRecentSearch(input.value || result.innerText || "");
    closeSiteSearchDialog();
    window.location.href = result.dataset.searchUrl;
  });

  recentContainer?.addEventListener("click", (event) => {
    const recentButton = event.target.closest?.("[data-search-recent-query]");
    if (!recentButton) return;
    input.value = recentButton.dataset.searchRecentQuery || "";
    input.focus();
    renderSearchPageResults(input.value, activeFilter);
  });
};
