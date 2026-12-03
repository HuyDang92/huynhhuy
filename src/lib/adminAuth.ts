import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./firebase";

// Real authentication is Firebase Auth: Firestore rules only accept writes from the admin's UID.
// The 30-minute session below is just an extra idle timeout on top of it.
const SESSION_KEY = "admin_session_started";
const SESSION_DURATION = 30 * 60 * 1000;

export async function login(email: string, password: string): Promise<boolean> {
   try {
      await signInWithEmailAndPassword(auth, email, password);
      sessionStorage.setItem(SESSION_KEY, String(Date.now()));
      return true;
   } catch {
      return false;
   }
}

export async function logout(): Promise<void> {
   sessionStorage.removeItem(SESSION_KEY);
   await signOut(auth);
}

export function getSessionTimeLeft(): number {
   const started = Number(sessionStorage.getItem(SESSION_KEY));
   if (!started) return 0;
   return Math.max(0, SESSION_DURATION - (Date.now() - started));
}

/** Waits for Firebase to restore any persisted login, then checks it and the idle timeout. */
export async function isAuthenticated(): Promise<boolean> {
   await auth.authStateReady();
   return Boolean(auth.currentUser) && getSessionTimeLeft() > 0;
}
