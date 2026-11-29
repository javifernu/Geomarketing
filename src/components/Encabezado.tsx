"use client";

import { useEffect, useState } from "react";
import { sitio } from "@/content/sitio";
import { BotonAgenda, Contenedor, Logo, Texto } from "./ui";

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [conSombra, setConSombra] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setConSombra(window.scrollY > 8);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur transition-shadow ${
        conSombra || abierto ? "border-arena-200 shadow-sm" : "border-transparent"
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Saltar al contenido
      </a>
      <Contenedor className="flex h-16 items-center justify-between gap-4 lg:h-18">
        <a href="#inicio" className="flex min-w-0 items-center gap-3" onClick={() => setAbierto(false)}>
          <Logo className="size-9 shrink-0" />
          <span className="min-w-0 max-w-[15rem] leading-tight">
            <span className="block truncate text-sm font-bold text-petroleo-900 sm:text-base">
              <Texto>{sitio.nombre}</Texto>
            </span>
            <span className="block text-xs text-suave">{sitio.bajada}</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {sitio.menu.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-tinta/80 transition hover:text-coral-600"
            >
              {item.texto}
            </a>
          ))}
          <BotonAgenda>Agendar diagnóstico</BotonAgenda>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full text-petroleo-900 hover:bg-petroleo-50 lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            {abierto ? (
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </Contenedor>

      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="border-t border-arena-200 bg-white lg:hidden">
          <Contenedor className="flex flex-col py-3">
            {sitio.menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setAbierto(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-tinta hover:bg-petroleo-50"
              >
                {item.texto}
              </a>
            ))}
            <div className="pb-2 pt-3" onClick={() => setAbierto(false)}>
              <BotonAgenda className="w-full">{sitio.botonAgenda}</BotonAgenda>
            </div>
          </Contenedor>
        </nav>
      )}
    </header>
  );
}
