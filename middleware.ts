/**
 * TECNOVO — Middleware temporal (NextAuth desactivado para build en Amplify)
 * Las rutas pasan sin autenticación. Restaurar cuando se resuelva la integración.
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export default function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/distribuidores/catalogo", "/distribuidores/pedidos", "/api/:path*"],
};
