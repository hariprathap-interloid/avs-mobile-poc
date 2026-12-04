import type { LoginResponse, User } from "@/api/auth";
import * as SecureStore from "expo-secure-store";

// What the app keeps after a successful login.
export type Session = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // Unix seconds
  user: User;
};

// One key per value. Keys may only use letters, numbers, ".", "-" and "_".
// Separate keys (instead of one big JSON) avoid platform size limits on large values.
const KEYS = {
  accessToken: "auth.accessToken",
  refreshToken: "auth.refreshToken",
  expiresAt: "auth.expiresAt",
  user: "auth.user",
} as const;

/** Save the login response to secure storage. */
export async function saveSession(response: LoginResponse): Promise<Session> {
  const session: Session = {
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
    expiresAt: response.expiresAt,
    user: response.user,
  };

  // SecureStore only stores strings, so numbers and objects are converted.
  await Promise.all([
    SecureStore.setItemAsync(KEYS.accessToken, session.accessToken),
    SecureStore.setItemAsync(KEYS.refreshToken, session.refreshToken),
    SecureStore.setItemAsync(KEYS.expiresAt, String(session.expiresAt)),
    SecureStore.setItemAsync(KEYS.user, JSON.stringify(session.user)),
  ]);

  return session;
}

/** Read the saved session on app start. Returns null if there is no usable session. */
export async function getSession(): Promise<Session | null> {
  const [accessToken, refreshToken, expiresAt, user] = await Promise.all([
    SecureStore.getItemAsync(KEYS.accessToken),
    SecureStore.getItemAsync(KEYS.refreshToken),
    SecureStore.getItemAsync(KEYS.expiresAt),
    SecureStore.getItemAsync(KEYS.user),
  ]);

  if (!accessToken || !refreshToken || !expiresAt || !user) {
    await clearSession();
    return null;
  }

  const expiresAtSeconds = Number(expiresAt);

  if (
    !Number.isFinite(expiresAtSeconds) ||
    expiresAtSeconds * 1000 <= Date.now()
  ) {
    await clearSession();
    return null;
  }

  try {
    return {
      accessToken,
      refreshToken,
      expiresAt: expiresAtSeconds,
      user: JSON.parse(user),
    };
  } catch {
    await clearSession();
    return null;
  }
}

/** Remove everything (used on sign out). */
export async function clearSession(): Promise<void> {
  await Promise.all(
    Object.values(KEYS).map((key) => SecureStore.deleteItemAsync(key)),
  );
}
