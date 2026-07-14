import { ok } from "@/lib/api-response";
import { getEvents } from "@/services/public-content";

export async function GET() {
  return ok(await getEvents());
}
