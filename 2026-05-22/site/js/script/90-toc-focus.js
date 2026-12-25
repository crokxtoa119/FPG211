// Table of contents, skip link, focus handling in dialogs.

const setupDocToc = () => {
  const toc = document.querySelector("[data-doc-toc]");
  if (!toc || !("IntersectionObserver" in window)) return;

  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const sections = links
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);
  if (!sections.length) return;

  const visible = new Set();
  const markCurrent = (id) => {
    links.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-current", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  const update = () => {
    // Short closing sections never reach the observer band, so pin the last link at the page end.
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const current = atEnd ? sections[sections.length - 1] : sections.find((section) => visible.has(section));
    if (current) markCurrent(current.id);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    update();
  }, { rootMargin: "-120px 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
  markCurrent(sections[0].id);
  window.addEventListener("scroll", update, { passive: true });
};

setupDocToc();

highlightTargets.forEach((target) => {
  target.addEventListener("pointerdown", addRipple);
});

detectAdblock();

infoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedTab = tab.dataset.infoTab;

    infoTabs.forEach((button) => {
      const isActive = button.dataset.infoTab === selectedTab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    infoPanels.forEach((panel) => {
      const isActive = panel.dataset.infoPanel === selectedTab;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  });
});

import("/assets/js/site-notifications.js?v=20260721-member-news1").catch(() => {});
import("/assets/js/firebase-auth.js?v=20260721-member-news1").catch(() => {
  document.documentElement.dataset.authState = "unavailable";
  window.profileAuthUser = null;
  window.dispatchEvent(new CustomEvent("profile-auth-change"));
});

// Skip link: jump past the sidebar and the toolbar to the page's own content.
// The sidebar sits inside <main>, so focusing <main> alone would leave the
// sidebar links next in the Tab order.
const setupSkipLink = () => {
  const main = document.getElementById("main-content");
  if (!main) return;

  const contentStart = () =>
    [...main.children].find(
      (element) =>
        !element.matches(".topbar, [data-content-toolbar], script, template, style, [hidden]") &&
        element.getClientRects().length > 0,
    ) || null;

  // The window toolbar (and, on narrow screens, the top bar) stays stuck to
  // the top while the page scrolls. Measure how far down the lowest of them
  // reaches when stuck, so the skip target lands just below it instead of
  // underneath. The sidebar is also sticky but runs down the side, so tall
  // bars are left out.
  const stickyHeaderOffset = (target) => {
    const targetRect = target.getBoundingClientRect();
    let offset = 0;
    main.querySelectorAll(":scope > .topbar, :scope > [data-content-toolbar]").forEach((bar) => {
      const style = getComputedStyle(bar);
      if (style.position !== "sticky" && style.position !== "fixed") return;
      const rect = bar.getBoundingClientRect();
      if (!rect.height || rect.height > window.innerHeight / 2) return;
      if (rect.right <= targetRect.left || rect.left >= targetRect.right) return;
      const stuckTop = Number.parseFloat(style.top) || 0;
      offset = Math.max(offset, stuckTop + rect.height);
    });
    return offset ? Math.ceil(offset + 12) : 0;
  };

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest('a.skip-link[href="#main-content"]') : null;
    if (!link) return;
    const target = contentStart();
    if (!target) return;

    event.preventDefault();
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.dataset.skipTarget = "";
    target.style.scrollMarginTop = `${stickyHeaderOffset(target)}px`;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  });

  // <main> only needed tabindex="-1" as the old skip target. Without it, a
  // click on plain text no longer sends the next Tab back to the sidebar.
  if (main.querySelector(".topbar") && contentStart()) main.removeAttribute("tabindex");
};

setupSkipLink();

// Modal dialogs: keep Tab inside the open dialog, move focus into a dialog
// when it opens, and return focus to where it was when the dialog closes.
// Dialogs that are not modal (aria-modal="false", like the first-visit
// cookie notice) are left alone.
const setupModalFocus = () => {
  const focusableSelector = [
    "a[href]",
    "area[href]",
    "button:not([disabled])",
    'input:not([disabled]):not([type="hidden"])',
    "select:not([disabled])",
    "textarea:not([disabled])",
    "summary",
    "iframe",
    '[contenteditable="true"]',
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");

  const isShown = (element) =>
    element.isConnected &&
    !element.closest("[hidden], [inert]") &&
    element.getClientRects().length > 0 &&
    getComputedStyle(element).visibility !== "hidden";

  const openModals = () =>
    [...document.querySelectorAll('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"]')].filter(
      isShown,
    );

  const focusablesIn = (root) => [...root.querySelectorAll(focusableSelector)].filter(isShown);

  const activeModal = () => {
    const modals = openModals();
    const active = document.activeElement;
    return modals.find((modal) => modal.contains(active)) || modals[modals.length - 1] || null;
  };

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
      const modal = activeModal();
      if (!modal) return;

      const items = focusablesIn(modal);
      const active = document.activeElement;
      if (!items.length) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      if (!modal.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    },
    true,
  );

  const openers = new Map();
  let known = new Set(openModals());
  let scheduled = false;

  const sync = () => {
    scheduled = false;
    const current = new Set(openModals());

    current.forEach((modal) => {
      if (known.has(modal)) return;
      const active = document.activeElement;
      if (active && active !== document.body && !modal.contains(active)) openers.set(modal, active);
      // Let the dialog's own code place focus first; step in only if it didn't.
      window.setTimeout(() => {
        if (!isShown(modal) || modal.contains(document.activeElement)) return;
        const items = focusablesIn(modal);
        const preferred = modal.querySelector("[autofocus]") || items.find((item) => item.matches("input, textarea, select")) || items[0];
        preferred?.focus();
      }, 80);
    });

    known.forEach((modal) => {
      if (current.has(modal)) return;
      const opener = openers.get(modal);
      openers.delete(modal);
      const active = document.activeElement;
      const focusLost = !active || active === document.body || !isShown(active) || modal.contains(active);
      if (focusLost && opener && isShown(opener)) opener.focus();
    });

    known = current;
  };

  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(sync);
  };

  new MutationObserver(schedule).observe(document.body, {
    attributes: true,
    attributeFilter: ["hidden", "aria-modal", "inert"],
    subtree: true,
  });
  new MutationObserver(schedule).observe(document.body, { childList: true });
};

setupModalFocus();
