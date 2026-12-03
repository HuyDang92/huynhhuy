import { useAdminData } from "../../../context/AdminDataContext";
import { SettingsData } from "../../../lib/portfolioData";
import SaveButton from "../components/SaveButton";

export default function SettingsTab() {
  const { settings, setSettingsLocal, saveSettings, importFromCv, saving, savedKey, errorKey } = useAdminData();

  const handleImport = () => {
    if (window.confirm("Overwrite About, Skills, Experience, Projects and Settings in Firestore with the content from the CV?")) {
      importFromCv();
    }
  };

  const set = (key: keyof SettingsData, value: string) =>
    setSettingsLocal({ ...settings, [key]: value });

  const fields: { key: keyof SettingsData; label: string }[] = [
    { key: "siteTitle", label: "Site Title" },
    { key: "contactEmail", label: "Contact Email" },
    { key: "resumeLink", label: "Resume Google Drive Link" },
    { key: "githubUrl", label: "GitHub URL" },
    { key: "linkedinUrl", label: "LinkedIn URL" },
    { key: "instagramUrl", label: "Instagram URL" },
  ];

  return (
    <div className="w-full space-y-5">
      <h2 className="text-gray-900 text-xl font-semibold">Settings</h2>
      <div className="bg-gray-50 border border-gray-300 rounded-2xl p-5 space-y-5">
        <p className="text-[#FF5858] text-sm font-medium">Site Configuration</p>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {fields.map(({ key, label }) => (
            <div key={key}>
              <label className="text-gray-600 text-sm mb-1.5 block">{label}</label>
              <input
                type="text"
                value={settings[key]}
                onChange={(e) => set(key, e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-[#FF5858]/60 transition-colors"
              />
            </div>
          ))}
        </div>
      </div>
      <SaveButton tabKey="settings" onClick={() => saveSettings(settings)} />

      <div className="bg-gray-50 border border-gray-300 rounded-2xl p-5 space-y-3">
        <p className="text-[#FF5858] text-sm font-medium">Sync content with CV</p>
        <p className="text-gray-600 text-sm">
          Replaces every section with the content defined in <code>src/lib/cvData.ts</code> (mirrors the Full-stack Developer CV). Existing Firestore content is overwritten.
        </p>
        <button
          onClick={handleImport}
          disabled={saving}
          className="disabled:opacity-50 rounded-xl px-6 py-3 text-sm font-bold border border-[#FF5858] text-[#FF5858] hover:bg-[#FF5858]/10 transition-colors"
        >
          {saving ? "Importing…" : savedKey === "cv" ? "Imported ✓" : errorKey === "cv" ? "Failed – retry" : "Import from CV"}
        </button>
      </div>
    </div>
  );
}
