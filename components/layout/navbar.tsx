"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { signOutClient as signOut, useSession } from "@/lib/auth-stub";
import { CartButton } from "@/components/cart/cart-button";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/motos-electricas", label: "Motos" },
  { href: "/motos-usadas", label: "Motos de segunda" },
  { href: "/repuestos-accesorios", label: "Repuestos" },
  { href: "/taller", label: "Taller" },
  { href: "/capacitacion", label: "Cursos" },
  { href: "/distribuidores", label: "Distribuidores" },
];

export function Navbar() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();
  const role = session?.user?.role;
  const firstName = session?.user?.name?.split(" ")[0] ?? session?.user?.email;

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Navegación principal"
        className={cn(
          "flex w-full items-center gap-3 rounded-full border border-white/10 bg-[#29F506]/70 backdrop-blur-xl transition-all duration-200",
          compact ? "h-16 px-4 md:px-5" : "h-22 px-4 md:px-7",
        )}
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,.06)" }}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="TECNOVO inicio">
          <Image
            src="/brand/tecnovo-logo-negro.png"
            alt="TECNOVO"
            width={240}
            height={50}
            quality={80}
            priority
            // En móvil el ancho real lo manda la altura en CSS (h-7/h-9);
            // los atributos solo fijan la proporción natural del archivo.
            className={cn(
              "w-auto",
              compact ? "h-7 md:h-10" : "h-8 sm:h-9 md:h-[50px]",
            )}
          />
        </Link>
        
        <div className="hidden items-center gap-1 xl:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-[17px] font-medium text-text-muted transition hover:bg-white/5 hover:text-electric"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <form
          action="/buscar"
          method="get"
          role="search"
          className="ml-auto hidden min-w-0 flex-1 max-w-72 items-center md:flex xl:max-w-80"
        >
          <label htmlFor="nav-search" className="sr-only">
            Buscar motos y repuestos
          </label>
          <div className="flex w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
            <Search size={18} className="shrink-0 text-text-faint" aria-hidden />
            <input
              id="nav-search"
              name="q"
              type="search"
              placeholder="Buscar…"
              className="w-full bg-transparent text-[17px] text-text outline-none placeholder:text-text-faint"
            />
          </div>
        </form>

        <div className="ml-auto md:ml-0">
          <CartButton />
        </div>

        {status === "authenticated" ? (
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            {role === "SUPERADMIN" ? (
              <>
                <span className="max-w-32 truncate text-[17px] text-text-muted">Hola, {firstName}</span>
                <Link
                  href="/admin"
                  className="rounded-full bg-white px-5 py-2 text-[17px] font-medium text-[#000] transition hover:scale-[1.02]"
                >
                  Panel
                </Link>
              </>
            ) : role === "MAYORISTA" || role === "DISTRIBUIDOR" ? (
              <Link
                href="/distribuidores/catalogo"
                className="rounded-full bg-white px-5 py-2 text-[17px] font-medium text-[#000] transition hover:scale-[1.02]"
              >
                Mayorista
              </Link>
            ) : (
              <span className="max-w-32 truncate text-[17px] text-text-muted">Hola, {firstName}</span>
            )}
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-full px-3 py-2 text-[17px] font-medium text-text-muted transition hover:bg-white/5 hover:text-text"
            >
              Salir
            </button>
          </div>
        ) : status === "unauthenticated" ? (
          <Link
            href="/login"
            className="hidden shrink-0 rounded-full border border-white/15 px-5 py-2 text-[17px] font-medium text-text transition hover:border-white/30 md:block"
          >
            Entrar
          </Link>
        ) : null}

        <button
          className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-text xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="absolute inset-x-4 top-full mt-2 z-50 rounded-2xl border border-white/10 bg-graphite p-3 xl:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base text-white hover:bg-white/5 hover:text-[#AFD262]"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 border-t border-white/10 pt-2">
            {status === "authenticated" ? (
              <>
                {role === "SUPERADMIN" ? (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-white hover:bg-white/5 hover:text-[#AFD262]"
                  >
                    Panel admin
                  </Link>
                ) : null}
                {role === "MAYORISTA" || role === "DISTRIBUIDOR" ? (
                  <Link
                    href="/distribuidores/catalogo"
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-white hover:bg-white/5 hover:text-[#AFD262]"
                  >
                    Catálogo mayorista
                  </Link>
                ) : null}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="block w-full rounded-2xl px-4 py-3 text-left text-base text-gray-300 hover:bg-white/5"
                >
                  Salir ({firstName})
                </button>
              </>
            ) : (
              <div className="flex gap-2 p-1">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-white px-4 py-2.5 text-center text-[15px] font-medium text-[#000]"
                >
                  Entrar
                </Link>
                <Link
                  href="/registro"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-[#AFD262] px-4 py-2.5 text-center text-[15px] text-white"
                >
                  Crear cuenta
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
