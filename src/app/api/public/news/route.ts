import { ok } from "@/lib/api-response";
import { getNews } from "@/services/public-content";

export async function GET() {
  return ok(await getNews());
}
