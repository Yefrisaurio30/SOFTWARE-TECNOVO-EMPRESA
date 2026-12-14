import {
  auth,
  handlers,
  signIn,
  signOut,
  NextAuth,
  PrismaAdapter,
} from "@/lib/auth-stub";

export type { Role } from "./auth.config";

export const { handlers: routeHandlers, auth: serverAuth } = {
  handlers,
  auth,
};

export { signIn, signOut, NextAuth, PrismaAdapter };
export { auth };

// Compatibilidad con imports existentes
export { handlers };
