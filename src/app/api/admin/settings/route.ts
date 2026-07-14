import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { handleApiError, ok } from "@/lib/api-response";
import { getSettingsForAdmin, updateSettings } from "@/services/admin-content";

export async function GET() {
  try {
    await requireAdmin();
    return ok(await getSettingsForAdmin());
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    const item = await updateSettings(await request.json());
    revalidatePath("/", "layout");
    return ok(item);
  } catch (error) {
    return handleApiError(error);
  }
}
