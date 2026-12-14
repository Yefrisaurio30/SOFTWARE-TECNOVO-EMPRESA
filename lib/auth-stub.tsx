/**
 * TECNOVO — Auth Stub (desarrollo/temporal para AWS Amplify)
 * Simula la API de next-auth para que el build pase sin conectar a next-auth real.
 * No tiene funcionalidad de autenticación; solo evita errores de importación.
 */

// --- Tipos ---
export type Role = "SUPERADMIN" | "MAYORISTA" | "DISTRIBUIDOR" | "CLIENTE";

export type Session = {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    role: string;
  };
};

// --- Servidor (lib/auth.ts, middleware.ts, route.ts) ---

export const auth = async (): Promise<Session> => ({ user: { id: "", name: "", email: "", role: "" } });

export const handlers = {
  GET: () => Promise.resolve(new Response(null, { status: 404 })),
  POST: () => Promise.resolve(new Response(null, { status: 404 })),
};

export const signIn = (..._args: unknown[]) => Promise.resolve({ ok: false, error: "Auth disabled" });
export const signOut = (..._args: unknown[]) => Promise.resolve({ ok: false });

export function NextAuth(_config: unknown) {
  return { auth, handlers, signIn, signOut };
}

export function PrismaAdapter(_prisma: unknown) {
  return {};
}

// --- Cliente (components/auth/auth-provider.tsx, navbar, login, etc.) ---

export const SessionProvider = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export function useSession() {
  return { data: { user: { id: "", name: "", email: "", role: "" } }, status: "authenticated" };
}

export { signIn as signInClient, signOut as signOutClient };
