import { connectDb } from "@/lib/db";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { contactSchema } from "@/lib/validators";
import { Contact } from "@/models";

export async function POST(request: Request) {
  try {
    await connectDb();
    const payload = contactSchema.parse(await request.json());
    const contact = await Contact.create(payload);
    return ok(contact, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("MONGODB_URI")) {
      return fail("Contact form requires MongoDB configuration", 503);
    }
    return handleApiError(error);
  }
}
