// Reads go through Firestore's REST API (a plain fetch) so the public page doesn't ship the
// ~300 KB Firestore SDK. Writes (admin only) lazy-load the SDK.
import { CV_ABOUT, CV_EXPERIENCE, CV_PROJECTS, CV_SETTINGS, CV_SKILLS } from "./cvData";

export interface AboutData {
   name: string;
   bio: string;
   location: string;
   when: string;
   storyDescription: string;
   email: string;
   resumeLink: string;
}

export interface SkillItem {
   name: string;
   logoUrl?: string;
}

export interface SkillCategory {
   id: string;
   label: string;
   items: SkillItem[];
}

export type SkillsData = SkillCategory[];

export interface ExperienceItem {
   id: string;
   company: string;
   logoUrl?: string;
   role: string;
   startDate: string;
   endDate: string;
   description: string;
   current: boolean;
}

export interface ProjectItem {
   id: string;
   thumb: string;
   name: string;
   date: string;
   description: string;
   role: string;
   technologies: string;
   type: "web" | "app";
   link?: string;
   ios?: string;
   android?: string;
}

export interface SettingsData {
   siteTitle: string;
   contactEmail: string;
   resumeLink: string;
   githubUrl: string;
   linkedinUrl: string;
   instagramUrl: string;
}

export const DEFAULT_ABOUT: AboutData = CV_ABOUT;

export const DEFAULT_SKILLS: SkillsData = CV_SKILLS;

const OLD_LABELS: Record<string, string> = {
   technical: "Technical",
   frameworks: "Frameworks",
   libraries: "Libraries",
   tools: "Tools",
   projectManagement: "Project Management",
   others: "Others",
};

export const DEFAULT_PROJECTS: ProjectItem[] = CV_PROJECTS;
export const DEFAULT_EXPERIENCE: ExperienceItem[] = CV_EXPERIENCE;

export const DEFAULT_SETTINGS: SettingsData = CV_SETTINGS;

function normalizeSkillItem(raw: unknown): SkillItem {
   if (typeof raw === "string") return { name: raw };
   if (raw && typeof raw === "object" && "name" in raw) return raw as SkillItem;
   return { name: String(raw) };
}

function normalizeSkills(raw: unknown): SkillsData {
   if (!raw || typeof raw !== "object") return DEFAULT_SKILLS;
   const r = raw as Record<string, unknown>;

   // New format: { categories: [...] }
   if (Array.isArray(r.categories)) {
      return (r.categories as Record<string, unknown>[]).map((c) => ({
         id: String(c.id ?? crypto.randomUUID()),
         label: String(c.label ?? c.id ?? "Category"),
         items: Array.isArray(c.items) ? c.items.map(normalizeSkillItem) : [],
      }));
   }

   // Legacy format: { technical: [...], frameworks: [...], ... }
   const keys = Object.keys(r).filter((k) => Array.isArray(r[k]));
   if (keys.length > 0) {
      return keys.map((k) => ({
         id: k,
         label: OLD_LABELS[k] ?? k,
         items: (r[k] as unknown[]).map(normalizeSkillItem),
      }));
   }

   return DEFAULT_SKILLS;
}

// ── Firestore helpers ──────────────────────────────────────────────────────────

const PROJECT_ID = "portfolio-b9f1e";
const REST_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/portfolio`;

type RestValue = {
   stringValue?: string;
   booleanValue?: boolean;
   integerValue?: string;
   doubleValue?: number;
   nullValue?: null;
   arrayValue?: { values?: RestValue[] };
   mapValue?: { fields?: Record<string, RestValue> };
};

function fromRest(v: RestValue): unknown {
   if ("stringValue" in v) return v.stringValue;
   if ("booleanValue" in v) return v.booleanValue;
   if ("integerValue" in v) return Number(v.integerValue);
   if ("doubleValue" in v) return v.doubleValue;
   if ("arrayValue" in v) return (v.arrayValue?.values ?? []).map(fromRest);
   if ("mapValue" in v) return fieldsToObject(v.mapValue?.fields);
   return null;
}

function fieldsToObject(fields: Record<string, RestValue> = {}) {
   return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, fromRest(v)]));
}

/** Returns the document's data, or null when it doesn't exist. Throws on network errors. */
async function fetchDoc(docId: string): Promise<Record<string, unknown> | null> {
   const res = await fetch(`${REST_BASE}/${docId}`);
   if (res.status === 404) return null;
   if (!res.ok) throw new Error(`Firestore REST ${res.status}`);
   const json = (await res.json()) as { fields?: Record<string, RestValue> };
   return fieldsToObject(json.fields);
}

async function getDoc_<T>(docId: string, fallback: T): Promise<T> {
   try {
      const data = await fetchDoc(docId);
      return data ? (data as T) : fallback;
   } catch {
      return fallback;
   }
}

async function setDoc_<T extends object>(docId: string, data: T): Promise<void> {
   const [{ doc, setDoc }, { db }] = await Promise.all([import("firebase/firestore"), import("./firebase")]);
   await setDoc(doc(db, "portfolio", docId), data);
}

export const getAbout = () => getDoc_<AboutData>("about", DEFAULT_ABOUT);
export const setAbout = (data: AboutData) => setDoc_("about", data);

export const getSkills = async (): Promise<SkillsData> => {
   try {
      const normalized = normalizeSkills(await fetchDoc("skills"));
      return normalized.sort((a, b) => {
         if (a.id === "technical" || a.label.toLowerCase() === "technical") return -1;
         if (b.id === "technical" || b.label.toLowerCase() === "technical") return 1;
         return 0;
      });
   } catch {
      return DEFAULT_SKILLS;
   }
};
export const setSkills = (data: SkillsData) => setDoc_("skills", { categories: data });

export const getExperience = async (): Promise<ExperienceItem[]> => {
   const d = await getDoc_<{ items: ExperienceItem[] }>("experience", { items: DEFAULT_EXPERIENCE });
   return d.items ?? DEFAULT_EXPERIENCE;
};
export const setExperience = (items: ExperienceItem[]) => setDoc_("experience", { items });

export const getProjects = async (): Promise<ProjectItem[]> => {
   const d = await getDoc_<{ items: ProjectItem[] }>("projects", { items: DEFAULT_PROJECTS });
   return d.items ?? DEFAULT_PROJECTS;
};
export const setProjects = (items: ProjectItem[]) => setDoc_("projects", { items });

export const getSettings = () => getDoc_<SettingsData>("settings", DEFAULT_SETTINGS);
export const setSettings = (data: SettingsData) => setDoc_("settings", data);
