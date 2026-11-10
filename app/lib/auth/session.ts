const TOKEN_KEY = "dnd-adventure-sheet:token";
const EMAIL_KEY = "dnd-adventure-sheet:email";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function saveSession(token: string, persist: boolean) {
  if (!canUseStorage()) {
    return;
  }

  clearSession();
  const storage = persist ? window.localStorage : window.sessionStorage;
  storage.setItem(TOKEN_KEY, token);
}

export function getAccessToken() {
  if (!canUseStorage()) {
    return null;
  }

  return (
    window.localStorage.getItem(TOKEN_KEY) ??
    window.sessionStorage.getItem(TOKEN_KEY)
  );
}

export function clearSession() {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(TOKEN_KEY);
  window.sessionStorage.removeItem(TOKEN_KEY);
}

export function saveRememberedEmail(email: string) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(EMAIL_KEY, email);
}

export function getRememberedEmail() {
  if (!canUseStorage()) {
    return "";
  }

  return window.localStorage.getItem(EMAIL_KEY) ?? "";
}

export function clearRememberedEmail() {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(EMAIL_KEY);
}
