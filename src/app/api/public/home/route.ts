import { ok } from "@/lib/api-response";
import { getHomeContent } from "@/services/public-content";

export async function GET() {
  return ok(await getHomeContent());
}
