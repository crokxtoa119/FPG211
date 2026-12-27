// Home page: marks the sidebar link of the section being read.

const setupHomeSections = () => {
  if (normalizeNavPath(window.location.pathname) !== "/") return;
  const sections = [...document.querySelectorAll(".home-editorial > section[id]")];
  if (!sections.length) return;

  const setActive = (id) => {
    document.querySelectorAll('.nav-links a[href^="/#"]').forEach((link) => {
      const isActive = link.getAttribute("href") === `/#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    document.querySelectorAll('.nav-links a[href="/"]').forEach((link) => {
      link.classList.toggle("is-active", !id);
      if (id) link.removeAttribute("aria-current");
      else link.setAttribute("aria-current", "page");
    });
  };

  // The section being read is the last one whose top has passed a line near the top of the window;
  // at the very bottom the last section wins, since it may be too short to reach that line.
  let frame = 0;
  const update = () => {
    frame = 0;
    const line = Math.min(window.innerHeight * 0.4, 140);
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = "";
    if (atBottom) current = sections[sections.length - 1].id;
    else sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    });
    setActive(current);
  };
  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
};
