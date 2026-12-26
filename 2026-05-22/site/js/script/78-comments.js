// Comment widget (Giscus) on the community page. The widget is a frame from
// giscus.app, so it cannot see the site's theme or language: this file starts
// it with both and tells it when either changes.

const commentsThemeName = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";
const commentsLanguageName = () =>
  document.documentElement.lang.toLowerCase().startsWith("ko") ? "ko" : "en";

const setupComments = () => {
  const shell = document.querySelector("[data-comments]");
  if (!shell) return;

  let theme = commentsThemeName();
  let language = commentsLanguageName();
  const client = document.createElement("script");
  client.src = "https://giscus.app/client.js";
  client.async = true;
  client.crossOrigin = "anonymous";
  Object.entries({
    repo: shell.dataset.repo,
    repoId: shell.dataset.repoId,
    category: shell.dataset.category,
    categoryId: shell.dataset.categoryId,
    mapping: "pathname",
    strict: "1",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "top",
    theme,
    lang: language,
    loading: "lazy",
  }).forEach(([name, value]) => {
    client.dataset[name] = value;
  });
  shell.append(client);

  new MutationObserver(() => {
    const nextTheme = commentsThemeName();
    const nextLanguage = commentsLanguageName();
    if (nextTheme === theme && nextLanguage === language) return;
    theme = nextTheme;
    language = nextLanguage;
    shell.querySelector("iframe.giscus-frame")?.contentWindow?.postMessage(
      { giscus: { setConfig: { theme, lang: language } } },
      "https://giscus.app",
    );
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "lang"],
  });
};
