export type AdminField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "date" | "checkbox" | "select" | "image";
  options?: string[];
  folder?: string;
};

export type AdminResourceConfig = {
  resource: string;
  title: string;
  description: string;
  primaryField: string;
  fields: AdminField[];
  canExport?: boolean;
  canCreate?: boolean;
  canEdit?: boolean;
  canDelete?: boolean;
  filters?: Array<{
    name: string;
    label: string;
    options: Array<{ label: string; value: string }>;
  }>;
};

export const adminResourceConfigs: Record<string, AdminResourceConfig> = {
  "hero-banners": {
    resource: "hero-banners",
    title: "Hero Banner Management",
    description: "Add, edit, delete, upload images, and activate homepage banners.",
    primaryField: "heading",
    fields: [
      { name: "heading", label: "Heading" },
      { name: "subheading", label: "Subheading", type: "textarea" },
      { name: "buttonText", label: "Button Text" },
      { name: "buttonHref", label: "Button Link" },
      { name: "image", label: "Banner Image", type: "image", folder: "hero-banners" },
      { name: "mobileImage", label: "Mobile Image", type: "image", folder: "hero-banners" },
      { name: "sortOrder", label: "Sort Order", type: "number" },
      { name: "isActive", label: "Active", type: "checkbox" }
    ]
  },
  leaders: {
    resource: "leaders",
    title: "Leadership Management",
    description: "Manage leader photos, designations, biographies, and visibility.",
    primaryField: "name",
    fields: [
      { name: "name", label: "Name" },
      { name: "designation", label: "Designation" },
      { name: "biography", label: "Biography", type: "textarea" },
      { name: "photo", label: "Photo", type: "image", folder: "leaders" },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["president", "founder", "national", "state", "office-bearer"]
      },
      { name: "sortOrder", label: "Sort Order", type: "number" },
      { name: "isActive", label: "Active", type: "checkbox" }
    ]
  },
  gallery: {
    resource: "gallery",
    title: "Gallery Management",
    description: "Upload images, manage categories, captions, and published state.",
    primaryField: "title",
    fields: [
      { name: "title", label: "Title" },
      { name: "caption", label: "Caption", type: "textarea" },
      { name: "category", label: "Category" },
      { name: "image", label: "Image", type: "image", folder: "gallery" },
      { name: "sortOrder", label: "Sort Order", type: "number" },
      { name: "isPublished", label: "Published", type: "checkbox" }
    ]
  },
  news: {
    resource: "news",
    title: "News Management",
    description: "Create, edit, delete, publish, and upload featured images for news.",
    primaryField: "title",
    fields: [
      { name: "title", label: "Title" },
      { name: "slug", label: "Slug" },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "content", label: "Content", type: "textarea" },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["press-release", "speech", "article", "update"]
      },
      { name: "featuredImage", label: "Featured Image", type: "image", folder: "news" },
      { name: "publishDate", label: "Publish Date", type: "date" },
      { name: "seoTitle", label: "SEO Title" },
      { name: "seoDescription", label: "SEO Description", type: "textarea" },
      { name: "isPublished", label: "Published", type: "checkbox" }
    ]
  },
  events: {
    resource: "events",
    title: "Events Management",
    description: "Create events with banners, locations, dates, and publish state.",
    primaryField: "title",
    fields: [
      { name: "title", label: "Title" },
      { name: "slug", label: "Slug" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "banner", label: "Event Banner", type: "image", folder: "events" },
      { name: "location", label: "Location" },
      { name: "eventDate", label: "Event Date", type: "date" },
      { name: "seoTitle", label: "SEO Title" },
      { name: "seoDescription", label: "SEO Description", type: "textarea" },
      { name: "isPublished", label: "Published", type: "checkbox" }
    ]
  },
  members: {
    resource: "members",
    title: "Membership Management",
    description: "Search, filter, export, update status, and delete member registrations.",
    primaryField: "name",
    canExport: true,
    canCreate: false,
    filters: [
      {
        name: "verified",
        label: "Verification",
        options: [
          { label: "All members", value: "" },
          { label: "Verified members", value: "true" },
          { label: "Unverified members", value: "false" }
        ]
      }
    ],
    fields: [
      { name: "name", label: "Name" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Phone" },
      { name: "mobileVerified", label: "Mobile Verified", type: "checkbox" },
      { name: "mobileVerifiedAt", label: "Verified At", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["new", "reviewed", "approved", "rejected"]
      }
    ]
  },
  verifications: {
    resource: "verifications",
    title: "Mobile Verification Management",
    description: "View verified and unverified mobile numbers, OTP status, attempts, and expiry.",
    primaryField: "phone",
    canCreate: false,
    canEdit: false,
    canDelete: false,
    filters: [
      {
        name: "status",
        label: "OTP Status",
        options: [
          { label: "All verifications", value: "" },
          { label: "Verified", value: "verified" },
          { label: "Unverified", value: "pending" },
          { label: "Failed", value: "failed" },
          { label: "Expired", value: "expired" }
        ]
      }
    ],
    fields: [
      { name: "phone", label: "Phone" },
      {
        name: "provider",
        label: "Provider",
        type: "select",
        options: ["msg91", "twilio"]
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["pending", "verified", "failed", "expired"]
      },
      { name: "attempts", label: "Attempts", type: "number" },
      { name: "expiresAt", label: "Expires At", type: "date" },
      { name: "verifiedAt", label: "Verified At", type: "date" },
      { name: "failureReason", label: "Failure Reason" }
    ]
  },
  contacts: {
    resource: "contacts",
    title: "Contact Query Management",
    description: "View contact queries, mark as read, and delete old messages.",
    primaryField: "name",
    fields: [
      { name: "name", label: "Name" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Phone" },
      { name: "subject", label: "Subject" },
      { name: "message", label: "Message", type: "textarea" },
      { name: "isRead", label: "Read", type: "checkbox" }
    ]
  }
};
