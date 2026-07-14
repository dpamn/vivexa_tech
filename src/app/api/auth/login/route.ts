import { NextResponse, type NextRequest } from "next/server";
import { connectDb, hasMongoUri } from "@/lib/db";
import { authCookieName, hashPassword, signAdminToken, verifyPassword } from "@/lib/auth";
import { fail, handleApiError, ok } from "@/lib/api-response";
import { loginSchema } from "@/lib/validators";
import { User } from "@/models";

export async function POST(request: NextRequest) {
  try {
    const credentials = loginSchema.parse(await request.json());
    const envEmail = process.env.ADMIN_EMAIL;
    const envPassword = process.env.ADMIN_PASSWORD;

    if (!hasMongoUri()) {
      if (!envEmail || !envPassword) {
        return fail("MongoDB is not configured and ADMIN_EMAIL/ADMIN_PASSWORD are missing", 503);
      }

      if (credentials.email !== envEmail || credentials.password !== envPassword) {
        return fail("Invalid credentials", 401);
      }

      const token = await signAdminToken({
        userId: "env-admin",
        email: envEmail,
        role: "admin"
      });
      const response = ok({ email: envEmail, role: "admin" });
      response.cookies.set(authCookieName, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7
      });
      return response;
    }

    await connectDb();

    if (envEmail && envPassword) {
      const existing = await User.findOne({ email: envEmail.toLowerCase() });
      if (!existing) {
        await User.create({
          name: "Site Administrator",
          email: envEmail,
          passwordHash: await hashPassword(envPassword),
          role: "admin",
          isActive: true
        });
      }
    }

    const user = await User.findOne({ email: credentials.email.toLowerCase(), isActive: true });
    if (!user || !(await verifyPassword(credentials.password, user.passwordHash))) {
      return fail("Invalid credentials", 401);
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = await signAdminToken({
      userId: String(user._id),
      email: user.email,
      role: "admin"
    });

    const response = ok({ email: user.email, role: user.role });
    response.cookies.set(authCookieName, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7
    });

    return response;
  } catch (error) {
    return handleApiError(error);
  }
}
