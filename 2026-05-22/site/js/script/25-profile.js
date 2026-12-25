// User profile, and toasts for sign-in.

const USER_PROFILE_NAME_KEY = "profile-user-name";
const USER_PROFILE_AVATAR_KEY = "profile-user-avatar";
const USER_PROFILE_VISIBILITY_KEY = "profile-setting-profile-public";
const DEFAULT_USER_PROFILE_NAME = "My name";
const DEFAULT_USER_PROFILE_AVATAR = "/assets/well-avatar.webp";

const getUserProfileName = () => {
  const value = localStorage.getItem(USER_PROFILE_NAME_KEY)?.trim();
  return value || DEFAULT_USER_PROFILE_NAME;
};

const getUserProfileAvatar = () => localStorage.getItem(USER_PROFILE_AVATAR_KEY) || DEFAULT_USER_PROFILE_AVATAR;
const getUserProfileVisibility = () => normalizeBooleanSetting(localStorage.getItem(USER_PROFILE_VISIBILITY_KEY), true);

const syncUserProfileUI = () => {
  const authUser = window.profileAuthUser || null;
  const localName = getUserProfileName();
  const localAvatar = getUserProfileAvatar();
  const name = authUser?.displayName?.trim() || authUser?.email?.split("@")[0] || localName;
  const avatar = authUser?.photoURL || localAvatar;
  const hasCustomAvatar = authUser ? Boolean(authUser.photoURL) : localAvatar !== DEFAULT_USER_PROFILE_AVATAR;
  const isVisible = getUserProfileVisibility();
  const authState = document.documentElement.dataset.authState || "loading";
  const isAuthLoading = authState === "loading" || authState === "unavailable";
  const isSignedIn = Boolean(authUser);

  document.querySelectorAll("[data-profile-name]").forEach((element) => {
    element.textContent = name;
  });
  document.querySelectorAll("[data-profile-plan]").forEach((element) => {
    element.textContent = translate("profile.memberLabel");
  });
  document.querySelectorAll("[data-sidebar-account-name]").forEach((element) => {
    element.textContent = isSignedIn ? name : translate("auth.signIn");
  });
  document.querySelectorAll("[data-sidebar-account-plan]").forEach((element) => {
    element.textContent = isSignedIn ? translate("profile.memberLabel") : translate("auth.optional");
  });
  document.querySelectorAll(".sidebar-account-avatar").forEach((image) => {
    image.src = isSignedIn ? avatar : DEFAULT_USER_PROFILE_AVATAR;
  });
  document.querySelectorAll("[data-profile-avatar-preview]").forEach((image) => {
    image.src = avatar;
  });
  document.querySelectorAll(".sidebar-account-item.is-auth-required").forEach((item) => {
    item.hidden = !isSignedIn;
    item.setAttribute("aria-hidden", String(!isSignedIn));
  });
  document.querySelectorAll("[data-mobile-profile-action]").forEach((item) => {
    item.hidden = !isSignedIn;
    item.setAttribute("aria-hidden", String(!isSignedIn));
  });
  document.querySelectorAll("[data-mobile-quick-actions]").forEach((bar) => {
    bar.classList.toggle("has-profile", isSignedIn);
  });

  const settingsProfileLabelKey = isSignedIn ? "settings.profileTab" : "settings.loginTab";
  document.querySelectorAll("[data-settings-profile-tab-label], [data-settings-profile-heading]").forEach((element) => {
    element.dataset.i18n = settingsProfileLabelKey;
    element.textContent = translate(settingsProfileLabelKey);
  });
  document.querySelectorAll("[data-settings-auth-signed-out]").forEach((element) => {
    element.hidden = isSignedIn;
  });
  document.querySelectorAll("[data-settings-auth-signed-in]").forEach((element) => {
    element.hidden = !isSignedIn;
  });

  const nameInput = document.querySelector("[data-profile-name-input]");
  if (nameInput) {
    nameInput.value = name;
    nameInput.disabled = isSignedIn;
  }

  const profileDialog = document.querySelector("[data-user-profile-dialog]");
  profileDialog?.classList.toggle("is-auth-managed", isSignedIn);
  document.querySelectorAll("[data-profile-local-control]").forEach((element) => {
    if (element instanceof HTMLButtonElement || element instanceof HTMLInputElement) {
      element.disabled = isSignedIn;
    }
  });
  const avatarInput = document.querySelector("[data-profile-avatar-input]");
  if (avatarInput) avatarInput.disabled = isSignedIn;

  document.querySelectorAll("[data-profile-auth-status]").forEach((element) => {
    element.textContent = isSignedIn
      ? `${translate("auth.signedInAs")} ${authUser.email || name}`
      : translate("auth.signedOutBody");
  });
  document.querySelectorAll('[data-sidebar-account-action="google-auth"] span, [data-profile-auth-action]').forEach((element) => {
    const labelKey = isSignedIn
      ? "auth.signOut"
      : authState === "unavailable"
        ? "auth.unavailable"
        : isAuthLoading
          ? "auth.loading"
          : "auth.signIn";
    element.dataset.i18n = labelKey;
    element.textContent = translate(labelKey);
  });
  document.querySelectorAll('[data-sidebar-account-action="google-auth"], [data-profile-auth-action]').forEach((button) => {
    button.disabled = isAuthLoading;
  });

  document.querySelectorAll("[data-profile-avatar-status]").forEach((element) => {
    element.textContent = translate(
      isSignedIn ? "auth.googlePhoto" : hasCustomAvatar ? "profileDialog.avatarCustom" : "profileDialog.avatarDefault",
    );
  });
  document.querySelectorAll("[data-profile-visibility-status]").forEach((element) => {
    element.textContent = translate(isVisible ? "profileDialog.visibilityOn" : "profileDialog.visibilityOff");
  });
  document.querySelectorAll("[data-profile-visibility-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(isVisible));
    button.setAttribute(
      "aria-label",
      `${translate("profileDialog.visibility")}: ${translate(
        isVisible ? "profileDialog.visibilityOn" : "profileDialog.visibilityOff",
      )}`,
    );
  });
};

window.addEventListener("profile-auth-change", () => {
  syncUserProfileUI();
});

const SUCCESS_TOAST_KEYS = new Set(["settings.saved", "auth.signedIn", "auth.signedOut"]);
const WARNING_TOAST_KEYS = new Set(["auth.popupClosed"]);
const ERROR_TOAST_KEYS = new Set(["auth.popupBlocked", "auth.networkError", "auth.unavailable", "auth.error"]);

window.addEventListener("profile-auth-toast", (event) => {
  showCopyToast(event.detail || "auth.error");
});

const saveUserProfileName = () => {
  const input = document.querySelector("[data-profile-name-input]");
  const nextName = input?.value.trim() || DEFAULT_USER_PROFILE_NAME;
  localStorage.setItem(USER_PROFILE_NAME_KEY, nextName);
  syncUserProfileUI();
  showCopyToast("profileDialog.saved");
};

const resetUserProfile = () => {
  localStorage.setItem(USER_PROFILE_NAME_KEY, DEFAULT_USER_PROFILE_NAME);
  localStorage.removeItem(USER_PROFILE_AVATAR_KEY);
  localStorage.setItem(USER_PROFILE_VISIBILITY_KEY, "true");
  const avatarInput = document.querySelector("[data-profile-avatar-input]");
  if (avatarInput) avatarInput.value = "";
  syncUserProfileUI();
  showCopyToast("profileDialog.resetSaved");
};

const resetUserProfileAvatar = () => {
  localStorage.removeItem(USER_PROFILE_AVATAR_KEY);
  const avatarInput = document.querySelector("[data-profile-avatar-input]");
  if (avatarInput) avatarInput.value = "";
  syncUserProfileUI();
  showCopyToast("profileDialog.photoResetSaved");
};

const toggleUserProfileVisibility = () => {
  const nextValue = !getUserProfileVisibility();
  localStorage.setItem(USER_PROFILE_VISIBILITY_KEY, String(nextValue));
  syncUserProfileUI();
  showCopyToast(nextValue ? "profileDialog.visibilitySavedOn" : "profileDialog.visibilitySavedOff");
};

const readUserProfileAvatar = (file) => {
  if (!file?.type?.startsWith("image/")) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      localStorage.setItem(USER_PROFILE_AVATAR_KEY, String(reader.result || ""));
      syncUserProfileUI();
      showCopyToast("profileDialog.photoSaved");
    } catch {
      showCopyToast("profileDialog.photoTooLarge");
    }
  });
  reader.readAsDataURL(file);
};
