// Overwrites the Firestore portfolio docs with the CV content in src/lib/cvData.ts.
// Writes require the admin account (see firestore.rules):
//   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... npx tsx scripts/seed-cv.ts
// Run after deploying:  npx tsx scripts/seed-cv.ts
// Before deploying:     npx tsx scripts/seed-cv.ts --legacy-assets
//   (keeps the old .png thumbnails and Drive resume link that the currently deployed site still serves)
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getFirestore, setDoc, terminate } from "firebase/firestore";
import { CV_ABOUT, CV_EXPERIENCE, CV_PROJECTS, CV_SETTINGS, CV_SKILLS } from "../src/lib/cvData";

const app = initializeApp({
   apiKey: "AIzaSyAeEhSf4DwThw4tOCjuznx-pku5MidzrW0",
   projectId: "portfolio-b9f1e",
});
const db = getFirestore(app);
const auth = getAuth(app);

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
   await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
} else {
   console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set: writing anonymously (fails once firestore.rules are deployed).");
}
const strip = <T>(v: T): T => JSON.parse(JSON.stringify(v)); // drop undefined fields

const legacy = process.argv.includes("--legacy-assets");
const OLD_RESUME = "https://drive.google.com/drive/folders/1gOFD5L7MyDs__xAW1KDjgAp97qt41JmW?usp=sharing";
// suda-studio has no old .png on the live site, so the new .webp is used either way.
const LEGACY_THUMB: Record<string, string> = { "/newsayKidz.webp": "/newsayKidz.jpg", "/suda-studio.webp": "/suda-studio.webp" };
const projects = legacy
   ? CV_PROJECTS.map((p) => ({ ...p, thumb: LEGACY_THUMB[p.thumb] ?? p.thumb.replace(/\.webp$/, ".png") }))
   : CV_PROJECTS;
const about = legacy ? { ...CV_ABOUT, resumeLink: OLD_RESUME } : CV_ABOUT;
const settings = legacy ? { ...CV_SETTINGS, resumeLink: OLD_RESUME } : CV_SETTINGS;

await Promise.all([
   setDoc(doc(db, "portfolio", "about"), strip(about)),
   setDoc(doc(db, "portfolio", "skills"), strip({ categories: CV_SKILLS })),
   setDoc(doc(db, "portfolio", "experience"), strip({ items: CV_EXPERIENCE })),
   setDoc(doc(db, "portfolio", "projects"), strip({ items: projects })),
   setDoc(doc(db, "portfolio", "settings"), strip(settings)),
]);
console.log(`Firestore updated from CV${legacy ? " (legacy assets)" : ""}.`);
await signOut(auth);
await terminate(db);
