// Right-click menu: targets, clipboard actions and the action handler.

const closeContextMenu = () => {
  if (!contextMenu || contextMenu.hidden) return;
  window.clearTimeout(contextMenuCloseTimeoutId);
  contextMenu.classList.remove("is-more-open");
  contextMenu.querySelector("[data-context-more-toggle]")?.setAttribute("aria-expanded", "false");
  if (contextMoreMenu) contextMoreMenu.hidden = true;
  contextMenu.classList.add("is-closing");
  contextMenuCloseTimeoutId = window.setTimeout(() => {
    contextMenu.hidden = true;
    contextMenu.classList.remove("is-closing");
    contextTargetLink = null;
    contextTargetImage = null;
  }, 130);
};

const isNativeContextTarget = (target) =>
  Boolean(
    target.closest?.(
      "select, .share-link-field, .share-link-field *",
    ),
  );

const shouldUseNativeContextMenu = () =>
  window.matchMedia?.("(max-width: 760px)").matches;

const isEditableTextTarget = (target) =>
  Boolean(target?.matches?.("input:not([type]), input[type='text'], input[type='search'], input[type='email'], input[type='url'], input[type='tel'], textarea, [contenteditable='true']"));

const isKeyboardInputTarget = (target) =>
  Boolean(target?.closest?.("input, textarea, select, [contenteditable='true']"));

const getEditableSelectionText = (target) => {
  if (!isEditableTextTarget(target) || typeof target.selectionStart !== "number") return "";
  return target.value.slice(target.selectionStart, target.selectionEnd).trim();
};

const getSelectedText = () =>
  getEditableSelectionText(contextTargetElement) || window.getSelection?.().toString().trim() || "";

const getContextImageTarget = (target) => {
  const image = target.closest?.("img");
  if (!image || image.closest(".brand-logo")) return null;
  return image;
};

const getImageDownloadName = (image) => {
  try {
    const url = new URL(image.currentSrc || image.src, window.location.href);
    const fileName = decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() || "");
    return fileName || "image";
  } catch {
    return "image";
  }
};

const saveContextImage = () => {
  if (!contextTargetImage) return;

  const imageUrl = contextTargetImage.currentSrc || contextTargetImage.src;
  if (!imageUrl) return;

  const link = document.createElement("a");
  link.href = imageUrl;
  link.download = getImageDownloadName(contextTargetImage);
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  showCopyToast("toast.imageSaved");
};

const readClipboardText = async () => {
  if (!navigator.clipboard?.readText) return "";
  try {
    return (await navigator.clipboard.readText()).trim();
  } catch {
    return "";
  }
};

const updateContextMenuSeparators = () => {
  [contextMenu, contextMoreMenu].filter(Boolean).forEach((menu) => {
    let hasVisibleActionBefore = false;
    let pendingSeparator = null;

    Array.from(menu.children).forEach((item) => {
      if (item.classList?.contains("context-menu-separator")) {
        item.hidden = true;
        pendingSeparator = item;
        return;
      }

      const isVisibleAction = item.matches?.("button") && !item.hidden;
      if (!isVisibleAction) return;

      if (pendingSeparator && hasVisibleActionBefore) {
        pendingSeparator.hidden = false;
      }

      pendingSeparator = null;
      hasVisibleActionBefore = true;
    });
  });
};

const setPasteButtonState = (button, text) => {
  contextClipboardText = text;
  button.hidden = text.length === 0;
  button.disabled = text.length === 0;
  button.setAttribute("aria-disabled", String(text.length === 0));
  updateContextMenuSeparators();
};

const canCastPage = () =>
  "PresentationRequest" in window && Boolean(navigator.presentation);

const updateContextCastState = () => {
  const castButton = contextMenu?.querySelector('[data-context-action="cast"]');
  if (!castButton) return;

  const canCast = canCastPage();
  castButton.hidden = !canCast;
  castButton.disabled = !canCast;
  castButton.setAttribute("aria-disabled", String(!canCast));
  updateContextMenuSeparators();
};

const updateContextPasteState = async () => {
  const pasteButton = contextMenu?.querySelector('[data-context-action="paste"]');
  if (!pasteButton) return;

  const checkId = ++contextClipboardCheckId;
  setPasteButtonState(pasteButton, "");
  const text = await readClipboardText();
  if (checkId === contextClipboardCheckId && !contextMenu?.hidden) {
    setPasteButtonState(pasteButton, text);
  }
};

const showContextMenu = (event) => {
  if (
    !contextMenu ||
    event.defaultPrevented ||
    shouldUseNativeContextMenu() ||
    !normalizeBooleanSetting(localStorage.getItem("profile-setting-custom-context-menu"), true) ||
    isNativeContextTarget(event.target)
  ) {
    return;
  }

  event.preventDefault();
  contextTargetElement = event.target;
  contextTargetLink = event.target.closest?.("a[href]") || null;
  contextTargetImage = getContextImageTarget(event.target);
  window.clearTimeout(contextMenuCloseTimeoutId);
  contextMenu.classList.remove("is-closing");
  contextMenu.classList.remove("is-more-open");
  contextMenu.querySelector("[data-context-more-toggle]")?.setAttribute("aria-expanded", "false");
  if (contextMoreMenu) contextMoreMenu.hidden = true;
  contextMenu.hidden = false;

  const selectedText = getSelectedText();
  const editableSelectionText = getEditableSelectionText(contextTargetElement);
  const copySelectionButton = contextMenu.querySelector('[data-context-action="copy-selection"]');
  if (copySelectionButton) copySelectionButton.hidden = selectedText.length === 0;
  const cutButton = contextMenu.querySelector('[data-context-action="cut"]');
  if (cutButton) cutButton.hidden = editableSelectionText.length === 0;
  const openLinkButton = contextMenu.querySelector('[data-context-action="open-link"]');
  const copyLinkButton = contextMenu.querySelector('[data-context-action="copy-link"]');
  const saveImageButton = contextMenu.querySelector('[data-context-action="save-image"]');
  if (openLinkButton) openLinkButton.hidden = !contextTargetLink;
  if (copyLinkButton) copyLinkButton.hidden = !contextTargetLink;
  if (saveImageButton) {
    saveImageButton.hidden = !contextTargetImage;
    saveImageButton.disabled = !contextTargetImage;
    saveImageButton.setAttribute("aria-disabled", String(!contextTargetImage));
  }
  updateContextMenuSeparators();

  const menuRect = contextMenu.getBoundingClientRect();
  const margin = 10;
  const x = Math.min(event.clientX, window.innerWidth - menuRect.width - margin);
  const y = Math.min(event.clientY, window.innerHeight - menuRect.height - margin);

  contextMenu.style.left = `${Math.max(margin, x)}px`;
  contextMenu.style.top = `${Math.max(margin, y)}px`;
  updateContextPasteState();
  updateContextCastState();
};

const writeClipboardText = async (text, messageKey = "toast.copyText", clipboardKind = "text") => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const fallback = document.createElement("textarea");
    fallback.value = text;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.appendChild(fallback);
    fallback.select();
    copyEventSuppressedUntil = Date.now() + 500;
    document.execCommand?.("copy");
    fallback.remove();
  }
  rememberClipboardItem(text, clipboardKind);
  showCopyToast(messageKey);
};

const getPageTextForCopy = () => {
  const contentRoot = document.querySelector("main") || document.body;
  const textSelectors = "h1, h2, h3, h4, p, li, dt, dd, blockquote, figcaption, th, td";
  const textItems = [...contentRoot.querySelectorAll(textSelectors)]
    .filter((element) => !element.closest("nav, form, dialog, .cache-dialog, .context-menu, .mobile-quick-actions"))
    .map((element) => element.innerText.trim().replace(/\s+/g, " "))
    .filter(Boolean);
  const title = document.querySelector("h1")?.innerText?.trim() || document.title;
  const uniqueItems = textItems.filter((item, index) => textItems.indexOf(item) === index);

  return [title, ...uniqueItems.filter((item) => item !== title)].filter(Boolean).join("\n");
};

const copyPageLink = async () => {
  await writeClipboardText(window.location.href, "toast.copyLink", "link");
};

const pasteClipboardText = async () => {
  const text = contextClipboardText || (await readClipboardText());
  if (!text || !isEditableTextTarget(contextTargetElement)) return;

  contextTargetElement.focus?.();

  if (document.execCommand?.("insertText", false, text)) return;

  const start = contextTargetElement.selectionStart ?? contextTargetElement.value.length;
  const end = contextTargetElement.selectionEnd ?? start;
  const currentValue = contextTargetElement.value ?? "";
  contextTargetElement.value = `${currentValue.slice(0, start)}${text}${currentValue.slice(end)}`;
  const cursor = start + text.length;
  contextTargetElement.setSelectionRange?.(cursor, cursor);
  contextTargetElement.dispatchEvent(new Event("input", { bubbles: true }));
};

const selectAllContextText = () => {
  if (isEditableTextTarget(contextTargetElement)) {
    contextTargetElement.focus?.();
    if (typeof contextTargetElement.select === "function") {
      contextTargetElement.select();
      return;
    }
    const length = contextTargetElement.value?.length ?? contextTargetElement.textContent?.length ?? 0;
    contextTargetElement.setSelectionRange?.(0, length);
    return;
  }

  const targetRoot = document.querySelector("main") || document.body;
  const selection = window.getSelection?.();
  if (!selection || !targetRoot) return;

  const range = document.createRange();
  range.selectNodeContents(targetRoot);
  selection.removeAllRanges();
  selection.addRange(range);
};

const cutSelectedText = async () => {
  if (!isEditableTextTarget(contextTargetElement) || typeof contextTargetElement.selectionStart !== "number") return;

  const start = contextTargetElement.selectionStart;
  const end = contextTargetElement.selectionEnd ?? start;
  if (end <= start) return;

  const currentValue = contextTargetElement.value ?? "";
  const selectedText = currentValue.slice(start, end);
  if (!selectedText.trim()) return;

  await writeClipboardText(selectedText, "toast.cutText", "selection");
  contextTargetElement.focus?.();
  contextTargetElement.value = `${currentValue.slice(0, start)}${currentValue.slice(end)}`;
  contextTargetElement.setSelectionRange?.(start, start);
  contextTargetElement.dispatchEvent(new Event("input", { bubbles: true }));
};

const castCurrentPage = async () => {
  if (!canCastPage()) return;

  const request = new PresentationRequest([window.location.href]);
  navigator.presentation.defaultRequest = request;
  await request.start();
};

const handleContextMenuAction = async (action) => {
  closeContextMenu();

  if (action === "close") return;

  if (action === "copy") {
    await copyPageLink();
    return;
  }

  if (action === "copy-selection") {
    const selectedText = getSelectedText();
    if (selectedText) await writeClipboardText(selectedText, "toast.copyText", "selection");
    return;
  }

  if (action === "text-copy") {
    const pageText = getPageTextForCopy();
    if (pageText) await writeClipboardText(pageText, "toast.copyText", "text");
    return;
  }

  if (action === "select-all") {
    selectAllContextText();
    return;
  }

  if (action === "open-link") {
    if (contextTargetLink) window.open(contextTargetLink.href, "_blank", "noopener,noreferrer");
    return;
  }

  if (action === "copy-link") {
    if (contextTargetLink) await writeClipboardText(contextTargetLink.href, "toast.copyLink", "link");
    return;
  }

  if (action === "save-image") {
    saveContextImage();
    return;
  }

  if (action === "copy-title") {
    await writeClipboardText(document.title || window.location.href, "toast.copyTitle", "title");
    return;
  }

  if (action === "clipboard") {
    showClipboardWarningDialog();
    return;
  }

  if (action === "paste") {
    await pasteClipboardText();
    return;
  }

  if (action === "cut") {
    await cutSelectedText();
    return;
  }

  if (action === "search") {
    showSiteSearchDialog();
    return;
  }

  if (action === "share") {
    showShareDialog();
    return;
  }

  if (action === "qr") {
    showQrDialog();
    return;
  }

  if (action === "cast") {
    await castCurrentPage();
    return;
  }

  if (action === "top") {
    scrollPageTo("top");
    return;
  }

  if (action === "refresh") {
    window.location.reload();
    return;
  }

  if (action === "back") {
    window.history.back();
    return;
  }

  if (action === "forward") {
    window.history.forward();
    return;
  }

  if (action === "print") {
    showPrintDialog();
    return;
  }

  if (action === "source") {
    await showSourceDialog();
    return;
  }

  if (action === "creator") {
    window.location.href = "/#projects";
    return;
  }

  if (action === "feedback") {
    window.location.href = "/feedback";
    return;
  }

  if (action === "settings") {
    if (!openSettingsDialog()) window.location.href = "/settings";
  }
};
