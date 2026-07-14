import { requireAdmin } from "@/lib/auth";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { uploadImage } from "@/lib/cloudinary";

const folders = new Set(["hero-banners", "leaders", "gallery", "news", "events", "settings"]);

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") ?? "");

    if (!(file instanceof File)) {
      return fail("Image file is required", 422);
    }

    if (!file.type.startsWith("image/")) {
      return fail("Only image uploads are allowed", 422);
    }

    if (!folders.has(folder)) {
      return fail("Invalid Cloudinary folder", 422);
    }

    return ok(await uploadImage(file, folder), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
