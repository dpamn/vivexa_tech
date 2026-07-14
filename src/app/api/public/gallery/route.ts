import { ok } from "@/lib/api-response";
import { getGallery } from "@/services/public-content";

export async function GET() {
  return ok(await getGallery());
}
