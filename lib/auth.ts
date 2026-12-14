import {
  auth,
  handlers,
  signIn,
  signOut,
  NextAuth,
  PrismaAdapter,
  useSession,
} from "@/lib/auth-stub";

export type { Role, Session } from "@/lib/auth-stub";

export const { handlers: routeHandlers, auth: serverAuth } = {
  handlers,
  auth,
};

export { signIn, signOut, NextAuth, PrismaAdapter, useSession, auth };

// Compatibilidad con imports existentes
export { handlers };
