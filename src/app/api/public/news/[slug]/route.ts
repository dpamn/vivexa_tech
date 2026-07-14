import { fail, ok } from "@/lib/api-response";
import { getNewsBySlug } from "@/services/public-content";

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const item = await getNewsBySlug(slug);
  return item ? ok(item) : fail("News article not found", 404);
}
