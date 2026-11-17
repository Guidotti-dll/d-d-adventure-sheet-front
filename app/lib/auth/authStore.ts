import type { User } from "@/types/user";
import { clearSession, getAccessToken, saveSession } from "@/lib/auth/session";

export type AuthState = { token: string | null; user: User | null };

const USER_KEY = "dnd-adventure-sheet:user";
let state: AuthState = { token: null, user: null };
const listeners = new Set<() => void>();

function isBrowser() {
  return typeof window !== "undefined";
}

function readState(): AuthState {
  if (!isBrowser()) return state;
  const rawUser = window.localStorage.getItem(USER_KEY) ?? window.sessionStorage.getItem(USER_KEY);
  let user: User | null = null;
  try {
    user = rawUser ? (JSON.parse(rawUser) as User) : null;
  } catch {
    user = null;
  }
  return { token: getAccessToken(), user };
}

function publish(nextState: AuthState) {
  state = nextState;
  listeners.forEach((listener) => listener());
}

export const authStore = {
  getState() {
    return state;
  },
  hydrate() {
    publish(readState());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  setSession(token: string, user: User, persist: boolean) {
    saveSession(token, persist);
    const storage = persist ? window.localStorage : window.sessionStorage;
    storage.setItem(USER_KEY, JSON.stringify(user));
    publish({ token, user });
  },
  clear() {
    clearSession();
    window.localStorage.removeItem(USER_KEY);
    window.sessionStorage.removeItem(USER_KEY);
    publish({ token: null, user: null });
  },
};
