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

  // The frame only hears a message once it has loaded, and it loads late
  // (when scrolled near). A change made before that is sent again when the
  // frame first reports in.
  let frameReady = false;
  let frameTheme = theme;
  let frameLanguage = language;
  const sendPreferences = () => {
    if (!frameReady || (frameTheme === theme && frameLanguage === language)) return;
    const frame = shell.querySelector("iframe.giscus-frame");
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage(
      { giscus: { setConfig: { theme, lang: language } } },
      "https://giscus.app",
    );
    frameTheme = theme;
    frameLanguage = language;
  };

  window.addEventListener("message", (event) => {
    if (event.origin !== "https://giscus.app" || frameReady) return;
    frameReady = true;
    sendPreferences();
  });

  new MutationObserver(() => {
    theme = commentsThemeName();
    language = commentsLanguageName();
    if (!shell.querySelector("iframe.giscus-frame")) {
      // The widget has not started yet: it can still start with the new values.
      client.dataset.theme = theme;
      client.dataset.lang = language;
      frameTheme = theme;
      frameLanguage = language;
      return;
    }
    sendPreferences();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "lang"],
  });
};
