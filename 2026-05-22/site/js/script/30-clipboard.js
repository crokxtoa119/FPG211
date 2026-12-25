// Clipboard history, copy toast, menu click sound.

const CLIPBOARD_HISTORY_KEY = "profile-clipboard-history";
const MAX_CLIPBOARD_ITEMS = 8;

const getClipboardHistory = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(CLIPBOARD_HISTORY_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => item?.text).slice(0, MAX_CLIPBOARD_ITEMS) : [];
  } catch {
    return [];
  }
};

const getClipboardKindLabel = (kind = "text") =>
  translate(
    {
      link: "clipboard.itemLink",
      title: "clipboard.itemTitle",
      source: "clipboard.itemSource",
      selection: "clipboard.itemSelection",
      qr: "clipboard.itemQr",
      share: "clipboard.itemShare",
      manual: "clipboard.itemManual",
    }[kind] || "clipboard.itemText",
  );

const formatClipboardTime = (timestamp) => {
  try {
    return new Intl.DateTimeFormat(currentLanguage === "ko" ? "ko-KR" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(timestamp));
  } catch {
    return "";
  }
};

const saveClipboardHistory = (items) => {
  localStorage.setItem(CLIPBOARD_HISTORY_KEY, JSON.stringify(items.slice(0, MAX_CLIPBOARD_ITEMS)));
};

const renderClipboardCenter = () => {
  if (!clipboardList || !clipboardStatus || !clipboardClear) return;

  const items = getClipboardHistory();
  clipboardList.innerHTML = "";
  clipboardClear.disabled = items.length === 0;
  clipboardStatus.textContent = items.length
    ? `${translate("clipboard.latest")} · ${formatClipboardTime(items[0].createdAt)}`
    : translate("clipboard.empty");

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "clipboard-empty";
    empty.textContent = translate("clipboard.empty");
    clipboardList.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("article");
    row.className = "clipboard-item";
    row.innerHTML = `
      <div>
        <span>${getClipboardKindLabel(item.kind)}</span>
        <strong></strong>
        <small>${formatClipboardTime(item.createdAt)}</small>
      </div>
      <button type="button" class="button cache-confirm-button" data-clipboard-copy="${item.id}" data-i18n="clipboard.copyAgain">${translate("clipboard.copyAgain")}</button>
    `;
    row.querySelector("strong").textContent = item.text;
    clipboardList.appendChild(row);
  });
};

const rememberClipboardItem = (text, kind = "text") => {
  const cleaned = String(text || "").trim();
  if (!cleaned) return;

  const compact = cleaned.length > 500 ? `${cleaned.slice(0, 500)}...` : cleaned;
  const items = getClipboardHistory().filter((item) => item.text !== compact);
  items.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text: compact,
    kind,
    createdAt: Date.now(),
    path: window.location.pathname || "/",
  });
  saveClipboardHistory(items);
  renderClipboardCenter();
};

const showCopyToast = (messageKey = "toast.copyText") => {
  const message = translate(messageKey);
  let toast = document.querySelector("[data-copy-toast]");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "copy-toast";
    toast.dataset.copyToast = "";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  window.clearTimeout(copyToastTimeoutId);
  const tone = SUCCESS_TOAST_KEYS.has(messageKey)
    ? "success"
    : WARNING_TOAST_KEYS.has(messageKey)
      ? "warning"
      : ERROR_TOAST_KEYS.has(messageKey)
        ? "error"
        : "default";
  const isImportant = tone === "warning" || tone === "error";
  toast.textContent = message;
  toast.dataset.toastTone = tone;
  toast.setAttribute("role", isImportant ? "alert" : "status");
  toast.setAttribute("aria-live", isImportant ? "assertive" : "polite");
  toast.hidden = false;
  toast.classList.remove("is-hiding");
  toast.classList.add("is-visible");
  copyToastTimeoutId = window.setTimeout(() => {
    toast.classList.add("is-hiding");
    toast.classList.remove("is-visible");
    copyToastTimeoutId = window.setTimeout(() => {
      toast.hidden = true;
      toast.classList.remove("is-hiding");
    }, 180);
  }, tone === "error" ? 3800 : tone === "warning" ? 3000 : tone === "success" ? 2200 : 1700);
};

const selectionContainsImage = () => {
  const selection = window.getSelection?.();
  if (!selection || selection.rangeCount === 0) return false;

  for (let index = 0; index < selection.rangeCount; index += 1) {
    const fragment = selection.getRangeAt(index).cloneContents();
    if (fragment.querySelector?.("img")) return true;
  }

  return false;
};

const getCurrentNativeCopyToastKey = (target = document.activeElement) => {
  const selectedText = getEditableSelectionText(target) || window.getSelection?.().toString().trim() || "";
  if (selectedText) return "toast.copyText";
  if (selectionContainsImage()) return "toast.copyImage";
  return "";
};

const rememberNativeCopyTarget = (target = document.activeElement) => {
  const messageKey = getCurrentNativeCopyToastKey(target);
  if (!messageKey) return;

  lastNativeCopyToastKey = messageKey;
  lastNativeCopyToastAt = Date.now();
};

const getNativeCopyToastKey = (event) => {
  const selectedKey = getCurrentNativeCopyToastKey(event.target);
  if (selectedKey) return selectedKey;

  if (event.target?.closest?.("img:not(.brand-logo img)")) return "toast.copyImage";

  const clipboardTypes = [...(event.clipboardData?.types || [])];
  if (clipboardTypes.some((type) => type.startsWith("image/"))) return "toast.copyImage";
  if (selectionContainsImage()) return "toast.copyImage";
  if (Date.now() - lastNativeCopyToastAt < 12000) return lastNativeCopyToastKey;

  return "";
};

const showNativeCopyToastSoon = (messageKey) => {
  if (!messageKey || Date.now() < copyEventSuppressedUntil) return;

  window.setTimeout(() => {
    if (Date.now() < copyEventSuppressedUntil) return;
    showCopyToast(messageKey);
  }, 60);
};

const getContextMenuAudioContext = () => {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;

  if (!contextMenuAudioContext) {
    contextMenuAudioContext = new AudioContextConstructor();
  }

  return contextMenuAudioContext;
};

const playContextMenuClickSound = () => {
  try {
    const audioContext = getContextMenuAudioContext();
    if (!audioContext) return;

    audioContext.resume?.().catch(() => {});

    const start = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(720, start);
    oscillator.frequency.exponentialRampToValueAtTime(1040, start + 0.045);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.055, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.07);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.075);
  } catch {
    contextMenuAudioContext = null;
  }
};
