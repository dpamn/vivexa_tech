import type { Model } from "mongoose";
import * as XLSX from "xlsx";
import { connectDb } from "@/lib/db";
import { Contact, Event, Gallery, HeroBanner, Leader, Member, MobileVerification, News, Settings } from "@/models";
import { resourceSchemas } from "@/lib/validators";
import type { DashboardStats } from "@/types/cms";

export type AdminResource =
  | "hero-banners"
  | "leaders"
  | "gallery"
  | "news"
  | "events"
  | "members"
  | "verifications"
  | "contacts";

type ResourceConfig = {
  model: Model<unknown>;
  defaultSort: Record<string, 1 | -1>;
};

export const adminResources: Record<AdminResource, ResourceConfig> = {
  "hero-banners": { model: HeroBanner as unknown as Model<unknown>, defaultSort: { sortOrder: 1 } },
  leaders: { model: Leader as unknown as Model<unknown>, defaultSort: { sortOrder: 1 } },
  gallery: { model: Gallery as unknown as Model<unknown>, defaultSort: { sortOrder: 1 } },
  news: { model: News as unknown as Model<unknown>, defaultSort: { publishDate: -1 } },
  events: { model: Event as unknown as Model<unknown>, defaultSort: { eventDate: 1 } },
  members: { model: Member as unknown as Model<unknown>, defaultSort: { createdAt: -1 } },
  verifications: { model: MobileVerification as unknown as Model<unknown>, defaultSort: { createdAt: -1 } },
  contacts: { model: Contact as unknown as Model<unknown>, defaultSort: { createdAt: -1 } }
};

export function isAdminResource(value: string): value is AdminResource {
  return value in adminResources;
}

function serialize<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export async function listResource(
  resource: AdminResource,
  search?: string,
  filters: Record<string, string> = {}
) {
  await connectDb();
  const { model, defaultSort } = adminResources[resource];
  const filter: Record<string, unknown> = {};

  if (search && ["leaders", "gallery", "news", "events", "members", "contacts", "verifications"].includes(resource)) {
    if (resource === "members" || resource === "verifications") {
      filter.phone = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    } else {
      filter.$text = { $search: search };
    }
  }

  if (resource === "members" && filters.verified) {
    filter.mobileVerified = filters.verified === "true";
  }

  if (resource === "verifications" && filters.status) {
    filter.status = filters.status;
  }

  const items = await model.find(filter).sort(defaultSort).limit(300).lean();
  return serialize(items);
}

export async function createResource(resource: AdminResource, payload: unknown) {
  await connectDb();
  if (resource === "members" || resource === "verifications") {
    throw new Error("Membership records must be created through mobile OTP verification");
  }
  const schema = resourceSchemas[resource];
  const parsed = schema.parse(payload);
  const item = await adminResources[resource].model.create(parsed);
  return serialize(item);
}

export async function updateResource(resource: AdminResource, id: string, payload: unknown) {
  await connectDb();
  if (resource === "verifications") {
    throw new Error("Mobile verification records are read-only");
  }
  const schema = resourceSchemas[resource];
  const parsed = schema.parse(payload);
  const item = await adminResources[resource].model.findByIdAndUpdate(id, parsed, {
    new: true,
    runValidators: true
  });

  if (!item) {
    throw new Error("Item not found");
  }

  return serialize(item);
}

export async function deleteResource(resource: AdminResource, id: string) {
  await connectDb();
  if (resource === "verifications") {
    throw new Error("Mobile verification records are read-only");
  }
  const item = await adminResources[resource].model.findByIdAndDelete(id);
  if (!item) {
    throw new Error("Item not found");
  }
  return serialize(item);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await connectDb();
  const [totalMembers, totalNews, totalEvents, totalGalleryImages, recentRegistrations] =
    await Promise.all([
      Member.countDocuments(),
      News.countDocuments(),
      Event.countDocuments(),
      Gallery.countDocuments(),
      Member.find().sort({ createdAt: -1 }).limit(6).lean()
    ]);

  return {
    totalMembers,
    totalNews,
    totalEvents,
    totalGalleryImages,
    recentRegistrations: serialize(recentRegistrations)
  };
}

export async function getSettingsForAdmin() {
  await connectDb();
  const settings = await Settings.findOne().lean();
  return serialize(settings);
}

export async function updateSettings(payload: unknown) {
  await connectDb();
  const parsed = resourceSchemas.settings.parse(payload);
  const settings = await Settings.findOneAndUpdate({}, parsed, {
    upsert: true,
    new: true,
    runValidators: true
  });
  return serialize(settings);
}

export async function exportMembers(format: "csv" | "xlsx") {
  await connectDb();
  const members = serialize<Record<string, unknown>[]>(
    await Member.find().sort({ createdAt: -1 }).lean()
  );

  if (format === "csv") {
    const worksheet = XLSX.utils.json_to_sheet(members);
    return {
      body: XLSX.utils.sheet_to_csv(worksheet),
      contentType: "text/csv",
      filename: "members.csv"
    };
  }

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(members), "Members");
  return {
    body: XLSX.write(workbook, { type: "buffer", bookType: "xlsx" }) as Buffer,
    contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    filename: "members.xlsx"
  };
}
