import { requireAdmin } from "@/lib/auth";
import { handleApiError, ok } from "@/lib/api-response";
import { getDashboardStats } from "@/services/admin-content";

export async function GET() {
  try {
    await requireAdmin();
    return ok(await getDashboardStats());
  } catch (error) {
    return handleApiError(error);
  }
}
