import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { createResource, isAdminResource, listResource } from "@/services/admin-content";

export async function GET(request: Request, context: { params: Promise<{ resource: string }> }) {
  try {
    await requireAdmin();
    const { resource } = await context.params;
    if (!isAdminResource(resource)) {
      return fail("Unknown admin resource", 404);
    }

    const url = new URL(request.url);
    return ok(
      await listResource(resource, url.searchParams.get("q") ?? undefined, {
        verified: url.searchParams.get("verified") ?? "",
        status: url.searchParams.get("status") ?? ""
      })
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request, context: { params: Promise<{ resource: string }> }) {
  try {
    await requireAdmin();
    const { resource } = await context.params;
    if (!isAdminResource(resource)) {
      return fail("Unknown admin resource", 404);
    }

    const item = await createResource(resource, await request.json());
    revalidatePath("/", "layout");
    return ok(item, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
