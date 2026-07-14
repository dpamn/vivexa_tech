import { ok } from "@/lib/api-response";
import { getLeaders } from "@/services/public-content";

export async function GET() {
  return ok(await getLeaders());
}
