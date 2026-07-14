import { SettingsManager } from "@/components/admin/settings-manager";

export default function SettingsAdminPage() {
  return (
    <>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-orange-700">CMS</p>
        <h1 className="text-3xl font-black text-slate-950">Website Settings</h1>
        <p className="mt-2 text-slate-600">
          Manage party name, logo, contact information, social links, president message, vision, mission, and footer content.
        </p>
      </div>
      <SettingsManager />
    </>
  );
}
