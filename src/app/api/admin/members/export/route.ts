import { requireAdmin } from "@/lib/auth";
import { handleApiError } from "@/lib/api-response";
import { exportMembers } from "@/services/admin-content";

export async function GET(request: Request) {
  try {
    await requireAdmin();
    const url = new URL(request.url);
    const format = url.searchParams.get("format") === "xlsx" ? "xlsx" : "csv";
    const exportFile = await exportMembers(format);
    const body =
      typeof exportFile.body === "string"
        ? exportFile.body
        : new Uint8Array(exportFile.body);

    return new Response(body, {
      headers: {
        "content-type": exportFile.contentType,
        "content-disposition": `attachment; filename="${exportFile.filename}"`
      }
    });
  } catch (error) {
    return handleApiError(error);
  }
}
