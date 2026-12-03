import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { firebaseConfig } from "./firebaseConfig";

export async function initAnalytics() {
   if (!(await isSupported())) return;
   getAnalytics(getApps().length ? getApp() : initializeApp(firebaseConfig));
}
