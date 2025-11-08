import { auth } from "@/lib/auth";
import { EventHandlerRequest, type H3Event } from "h3";

export async function verifyAuth(event: H3Event<EventHandlerRequest>): Promise<{
  session: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null | undefined | undefined;
    userAgent?: string | null | undefined | undefined;
  };
  user: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null | undefined | undefined;
  };
} | null> {
  const session = await auth.api.getSession({
    headers: event.headers,
  });

  console.log(session)
  return session;
}
