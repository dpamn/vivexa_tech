import { ResourceManager } from "@/components/admin/resource-manager";
import { adminResourceConfigs } from "@/components/admin/resource-config";

export default function MobileVerificationsAdminPage() {
  const config = adminResourceConfigs.verifications;
  return (
    <>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-orange-700">CMS</p>
        <h1 className="text-3xl font-black text-slate-950">{config.title}</h1>
        <p className="mt-2 text-slate-600">{config.description}</p>
      </div>
      <ResourceManager config={config} />
    </>
  );
}
