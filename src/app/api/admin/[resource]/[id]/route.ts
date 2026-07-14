import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { deleteResource, isAdminResource, updateResource } from "@/services/admin-content";

export async function PUT(request: Request, context: { params: Promise<{ resource: string; id: string }> }) {
  try {
    await requireAdmin();
    const { resource, id } = await context.params;
    if (!isAdminResource(resource)) {
      return fail("Unknown admin resource", 404);
    }

    const item = await updateResource(resource, id, await request.json());
    revalidatePath("/", "layout");
    return ok(item);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ resource: string; id: string }> }) {
  try {
    await requireAdmin();
    const { resource, id } = await context.params;
    if (!isAdminResource(resource)) {
      return fail("Unknown admin resource", 404);
    }

    const item = await deleteResource(resource, id);
    revalidatePath("/", "layout");
    return ok(item);
  } catch (error) {
    return handleApiError(error);
  }
}
