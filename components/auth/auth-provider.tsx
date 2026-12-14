"use client";

import { SessionProvider } from "@/lib/auth-stub";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
