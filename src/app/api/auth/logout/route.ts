import { authCookieName } from "@/lib/auth";
import { ok } from "@/lib/api-response";

export async function POST() {
  const response = ok({ loggedOut: true });
  response.cookies.set(authCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0
  });
  return response;
}
