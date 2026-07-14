"use client";

import { useEffect, useMemo, useState } from "react";
import type { AdminResourceConfig } from "@/components/admin/resource-config";

type ApiResult = {
  ok: boolean;
  data?: unknown;
  message?: string;
};

type RecordValue = string | number | boolean | Record<string, unknown> | undefined;
type AdminRecord = Record<string, RecordValue> & { _id?: string };

const baseInput =
  "h-11 rounded-md border border-slate-300 px-3 text-sm outline-none focus:ring-2 focus:ring-orange-500";

function getNestedUrl(value: RecordValue) {
  if (typeof value === "object" && value && "url" in value && typeof value.url === "string") {
    return value.url;
  }
  return "";
}

function normalizeDate(value: RecordValue) {
  if (!value || typeof value !== "string") {
    return "";
  }
  return value.slice(0, 10);
}

function getRecordStatus(item: AdminRecord, resource: string) {
  if (resource === "members") {
    return item.mobileVerified ? "verified" : "unverified";
  }

  return String(item.isActive ?? item.isPublished ?? item.isRead ?? item.status ?? "-");
}

export function ResourceManager({ config }: { config: AdminResourceConfig }) {
  const [items, setItems] = useState<AdminRecord[]>([]);
  const [editing, setEditing] = useState<AdminRecord | null>(null);
  const [form, setForm] = useState<AdminRecord>({});
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const canCreate = config.canCreate !== false;
  const canEdit = config.canEdit !== false;
  const canDelete = config.canDelete !== false;
  const showEditor = canCreate || canEdit;

  const imageFields = useMemo(
    () => config.fields.filter((field) => field.type === "image"),
    [config.fields]
  );

  async function loadItems(search = query, activeFilters = filters) {
    setStatus("Loading...");
    const params = new URLSearchParams();
    if (search) {
      params.set("q", search);
    }
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      }
    });
    const response = await fetch(`/api/admin/${config.resource}${params.size ? `?${params.toString()}` : ""}`);
    const result = (await response.json()) as ApiResult;
    if (result.ok) {
      setItems((result.data as AdminRecord[]) ?? []);
      setStatus("");
    } else {
      setStatus(result.message ?? "Unable to load items");
    }
  }

  useEffect(() => {
    loadItems();
    setEditing(null);
    setForm({});
    setFilters({});
  }, [config.resource]);

  function startCreate() {
    if (!canCreate) {
      return;
    }
    const defaults = Object.fromEntries(
      config.fields.map((field) => [
        field.name,
        field.type === "checkbox" ? true : field.type === "number" ? 0 : ""
      ])
    ) as AdminRecord;
    setEditing(null);
    setForm(defaults);
  }

  function startEdit(item: AdminRecord) {
    if (!canEdit) {
      return;
    }
    setEditing(item);
    setForm(item);
  }

  async function upload(fieldName: string, folder?: string, file?: File) {
    if (!file || !folder) {
      return;
    }

    setStatus("Uploading image...");
    const data = new FormData();
    data.append("file", file);
    data.append("folder", folder);
    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: data
    });
    const result = (await response.json()) as ApiResult;
    if (result.ok) {
      setForm((current) => ({ ...current, [fieldName]: result.data as Record<string, unknown> }));
      setStatus("");
    } else {
      setStatus(result.message ?? "Upload failed");
    }
  }

  async function save() {
    setStatus("Saving...");
    const method = editing?._id ? "PUT" : "POST";
    const endpoint = editing?._id
      ? `/api/admin/${config.resource}/${editing._id}`
      : `/api/admin/${config.resource}`;
    const response = await fetch(endpoint, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(form)
    });
    const result = (await response.json()) as ApiResult;
    if (result.ok) {
      setStatus("Saved");
      setEditing(null);
      setForm({});
      await loadItems();
    } else {
      setStatus(result.message ?? "Save failed");
    }
  }

  async function remove(item: AdminRecord) {
    if (!item._id || !confirm("Delete this item?")) {
      return;
    }

    setStatus("Deleting...");
    const response = await fetch(`/api/admin/${config.resource}/${item._id}`, {
      method: "DELETE"
    });
    const result = (await response.json()) as ApiResult;
    if (result.ok) {
      await loadItems();
    } else {
      setStatus(result.message ?? "Delete failed");
    }
  }

  return (
    <div className={showEditor ? "grid gap-6 xl:grid-cols-[1fr_0.9fr]" : "grid gap-6"}>
      <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950">Records</h2>
            <p className="text-sm text-slate-500">{items.length} items loaded</p>
          </div>
          {canCreate ? (
            <button
              type="button"
              onClick={startCreate}
              className="h-10 rounded-md bg-orange-600 px-4 text-sm font-bold text-white"
            >
              Add New
            </button>
          ) : null}
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            className={baseInput}
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            type="button"
            className="h-11 rounded-md border border-slate-300 px-4 text-sm font-bold"
            onClick={() => loadItems(query)}
          >
            Search
          </button>
          {config.filters?.map((filter) => (
            <label key={filter.name} className="grid gap-1 text-xs font-bold uppercase text-slate-500">
              {filter.label}
              <select
                className={baseInput}
                value={filters[filter.name] ?? ""}
                onChange={(event) => {
                  const nextFilters = { ...filters, [filter.name]: event.target.value };
                  setFilters(nextFilters);
                  loadItems(query, nextFilters);
                }}
              >
                {filter.options.map((option) => (
                  <option key={option.value || option.label} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {config.canExport ? (
            <>
              <a className="grid h-11 place-items-center rounded-md border border-slate-300 px-4 text-sm font-bold" href="/api/admin/members/export?format=csv">
                Export CSV
              </a>
              <a className="grid h-11 place-items-center rounded-md border border-slate-300 px-4 text-sm font-bold" href="/api/admin/members/export?format=xlsx">
                Export Excel
              </a>
            </>
          ) : null}
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-2 pr-4">Title</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-t border-slate-100">
                  <td className="py-3 pr-4 font-semibold text-slate-950">
                    {String(item[config.primaryField] ?? "Untitled")}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    {getRecordStatus(item, config.resource)}
                  </td>
                  <td className="py-3 pr-4">
                    {canEdit || canDelete ? (
                      <div className="flex gap-2">
                        {canEdit ? (
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            className="rounded-md border border-slate-300 px-3 py-1.5 font-bold"
                          >
                            Edit
                          </button>
                        ) : null}
                        {canDelete ? (
                          <button
                            type="button"
                            onClick={() => remove(item)}
                            className="rounded-md bg-red-600 px-3 py-1.5 font-bold text-white"
                          >
                            Delete
                          </button>
                        ) : null}
                      </div>
                    ) : (
                      <span className="text-slate-400">View only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showEditor ? (
      <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-black text-slate-950">
          {editing ? "Edit Record" : "Create Record"}
        </h2>
        <div className="mt-5 grid gap-4">
          {config.fields.map((field) => {
            const value = form[field.name];

            if (field.type === "textarea") {
              return (
                <label key={field.name} className="grid gap-2 text-sm font-bold text-slate-700">
                  {field.label}
                  <textarea
                    className="min-h-28 rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                    value={String(value ?? "")}
                    onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
                  />
                </label>
              );
            }

            if (field.type === "select") {
              return (
                <label key={field.name} className="grid gap-2 text-sm font-bold text-slate-700">
                  {field.label}
                  <select
                    className={baseInput}
                    value={String(value ?? "")}
                    onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
                  >
                    <option value="">Select</option>
                    {field.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }

            if (field.type === "checkbox") {
              return (
                <label key={field.name} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(value)}
                    onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.checked }))}
                  />
                  {field.label}
                </label>
              );
            }

            if (field.type === "image") {
              return (
                <label key={field.name} className="grid gap-2 text-sm font-bold text-slate-700">
                  {field.label}
                  <input
                    className={baseInput}
                    type="url"
                    placeholder="Image URL or upload below"
                    value={getNestedUrl(value)}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: { url: event.target.value, secureUrl: event.target.value } }))
                    }
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => upload(field.name, field.folder, event.target.files?.[0])}
                    className="text-sm"
                  />
                </label>
              );
            }

            return (
              <label key={field.name} className="grid gap-2 text-sm font-bold text-slate-700">
                {field.label}
                <input
                  className={baseInput}
                  type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                  value={field.type === "date" ? normalizeDate(value) : String(value ?? "")}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      [field.name]: field.type === "number" ? Number(event.target.value) : event.target.value
                    }))
                  }
                />
              </label>
            );
          })}
          <button
            type="button"
            onClick={save}
            className="h-11 rounded-md bg-slate-950 px-4 text-sm font-bold text-white"
          >
            Save
          </button>
          {status ? <p className="text-sm font-semibold text-slate-600">{status}</p> : null}
          {imageFields.length ? (
            <p className="text-xs leading-5 text-slate-500">
              Image uploads use Cloudinary when environment variables are configured. Direct image URLs can be used during local setup.
            </p>
          ) : null}
        </div>
      </section>
      ) : null}
    </div>
  );
}
