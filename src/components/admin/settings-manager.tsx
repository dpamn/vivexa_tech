"use client";

import { useEffect, useState } from "react";
import { fallbackSettings } from "@/data/fallback-cms";
import type { SiteSettings } from "@/types/cms";

const inputClass =
  "h-11 rounded-md border border-slate-300 px-3 text-sm outline-none focus:ring-2 focus:ring-orange-500";
const labelClass = "grid gap-2 text-sm font-bold text-slate-700";

export function SettingsManager() {
  const [settings, setSettings] = useState<SiteSettings>(fallbackSettings);
  const [socialLinksText, setSocialLinksText] = useState(
    JSON.stringify(fallbackSettings.socialLinks, null, 2)
  );
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((response) => response.json())
      .then((result) => {
        if (result.ok && result.data) {
          setSettings(result.data);
          setSocialLinksText(JSON.stringify(result.data.socialLinks ?? [], null, 2));
        }
      });
  }, []);

  async function save() {
    setStatus("Saving...");
    let socialLinks = settings.socialLinks;
    try {
      socialLinks = JSON.parse(socialLinksText) as SiteSettings["socialLinks"];
    } catch {
      setStatus("Social links must be valid JSON");
      return;
    }

    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...settings, socialLinks })
    });
    const result = await response.json();
    setStatus(result.ok ? "Settings saved" : result.message ?? "Save failed");
  }

  return (
    <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className={labelClass}>
          Party Name
          <input className={inputClass} value={settings.partyName} onChange={(event) => setSettings({ ...settings, partyName: event.target.value })} />
        </label>
        <label className={labelClass}>
          Logo URL
          <input className={inputClass} value={settings.logo?.url ?? ""} onChange={(event) => setSettings({ ...settings, logo: { url: event.target.value, secureUrl: event.target.value } })} />
        </label>
        <label className={labelClass}>
          Email
          <input className={inputClass} value={settings.email} onChange={(event) => setSettings({ ...settings, email: event.target.value })} />
        </label>
        <label className={labelClass}>
          Phone
          <input className={inputClass} value={settings.phone} onChange={(event) => setSettings({ ...settings, phone: event.target.value })} />
        </label>
      </div>
      <label className={`${labelClass} mt-4`}>
        Address
        <textarea className="min-h-24 rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500" value={settings.address} onChange={(event) => setSettings({ ...settings, address: event.target.value })} />
      </label>
      <label className={`${labelClass} mt-4`}>
        Footer Content
        <textarea className="min-h-24 rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500" value={settings.footerContent} onChange={(event) => setSettings({ ...settings, footerContent: event.target.value })} />
      </label>
      <label className={`${labelClass} mt-4`}>
        Social Media Links JSON
        <textarea className="min-h-32 rounded-md border border-slate-300 px-3 py-3 font-mono text-sm outline-none focus:ring-2 focus:ring-orange-500" value={socialLinksText} onChange={(event) => setSocialLinksText(event.target.value)} />
      </label>
      <div className="mt-6 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-black text-slate-950">President Message</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <label className={labelClass}>
            Title
            <input className={inputClass} value={settings.presidentMessage.title} onChange={(event) => setSettings({ ...settings, presidentMessage: { ...settings.presidentMessage, title: event.target.value } })} />
          </label>
          <label className={labelClass}>
            Leader Name
            <input className={inputClass} value={settings.presidentMessage.leaderName} onChange={(event) => setSettings({ ...settings, presidentMessage: { ...settings.presidentMessage, leaderName: event.target.value } })} />
          </label>
          <label className={labelClass}>
            Designation
            <input className={inputClass} value={settings.presidentMessage.designation} onChange={(event) => setSettings({ ...settings, presidentMessage: { ...settings.presidentMessage, designation: event.target.value } })} />
          </label>
          <label className={labelClass}>
            Image URL
            <input className={inputClass} value={settings.presidentMessage.image?.url ?? ""} onChange={(event) => setSettings({ ...settings, presidentMessage: { ...settings.presidentMessage, image: { url: event.target.value, secureUrl: event.target.value } } })} />
          </label>
        </div>
        <label className={`${labelClass} mt-4`}>
          Message
          <textarea className="min-h-28 rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500" value={settings.presidentMessage.message} onChange={(event) => setSettings({ ...settings, presidentMessage: { ...settings.presidentMessage, message: event.target.value } })} />
        </label>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <label className={labelClass}>
          Vision
          <textarea className="min-h-28 rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500" value={settings.vision} onChange={(event) => setSettings({ ...settings, vision: event.target.value })} />
        </label>
        <label className={labelClass}>
          Mission
          <textarea className="min-h-28 rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500" value={settings.mission} onChange={(event) => setSettings({ ...settings, mission: event.target.value })} />
        </label>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <label className={labelClass}>
          SEO Title
          <input className={inputClass} value={settings.seoDefaults.title} onChange={(event) => setSettings({ ...settings, seoDefaults: { ...settings.seoDefaults, title: event.target.value } })} />
        </label>
        <label className={labelClass}>
          SEO Description
          <input className={inputClass} value={settings.seoDefaults.description} onChange={(event) => setSettings({ ...settings, seoDefaults: { ...settings.seoDefaults, description: event.target.value } })} />
        </label>
      </div>
      <button type="button" onClick={save} className="mt-6 h-11 rounded-md bg-slate-950 px-5 text-sm font-bold text-white">
        Save Settings
      </button>
      {status ? <p className="mt-3 text-sm font-semibold text-slate-600">{status}</p> : null}
    </div>
  );
}
