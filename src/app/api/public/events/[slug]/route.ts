import { fail, ok } from "@/lib/api-response";
import { getEventBySlug } from "@/services/public-content";

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const item = await getEventBySlug(slug);
  return item ? ok(item) : fail("Event not found", 404);
}
