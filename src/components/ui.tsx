import type { ReactNode } from "react";
import { enlaceAgenda, esPendiente, sitio } from "@/content/sitio";

/**
 * Muestra un texto y resalta en amarillo cualquier fragmento "[PENDIENTE...]",
 * para que sea fácil ver qué falta completar antes de publicar.
 */
export function Texto({ children }: { children: string }) {
  const partes = children.split(/(\[PENDIENTE[^\]]*\])/g);
  return (
    <>
      {partes.map((parte, i) =>
        parte.startsWith("[PENDIENTE") ? (
          <mark
            key={i}
            className="rounded-sm bg-yellow-200 px-1 font-semibold text-yellow-950 ring-1 ring-yellow-500 ring-dashed"
          >
            {parte}
          </mark>
        ) : (
          parte
        ),
      )}
    </>
  );
}

export function Contenedor({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Antetitulo({ children, claro = false }: { children: string; claro?: boolean }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] ${
        claro ? "text-coral-200" : "text-coral-600"
      }`}
    >
      <span aria-hidden className={`h-px w-8 ${claro ? "bg-coral-200" : "bg-coral-500"}`} />
      {children}
    </p>
  );
}

const esExterno = (href: string) => href.startsWith("http");

/** Botón principal para agendar. Si el enlace de agenda está pendiente, lleva a #contacto. */
export function BotonAgenda({
  children,
  className = "",
  grande = false,
}: {
  children: string;
  className?: string;
  grande?: boolean;
}) {
  const externo = esExterno(enlaceAgenda);
  return (
    <a
      href={enlaceAgenda}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-coral-600 font-semibold text-white shadow-sm transition hover:bg-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600 ${
        grande ? "px-7 py-4 text-base sm:text-lg" : "px-5 py-3 text-sm sm:text-base"
      } ${className}`}
    >
      <IconoCalendario className="size-5 shrink-0" />
      {children}
      {externo && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
    </a>
  );
}

/** Aviso visible solo mientras falte el enlace de agenda. */
export function AvisoAgendaPendiente() {
  if (!esPendiente(sitio.agendaUrl)) return null;
  return (
    <p className="mt-3 text-sm">
      <Texto>{"[PENDIENTE: enlace de agenda — el botón lleva a esta sección mientras tanto]"}</Texto>
    </p>
  );
}

export function IconoCalendario({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  );
}

export function IconoCheck({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.2} className={className} aria-hidden>
      <path d="m5 10.5 3.2 3.2L15 6.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Logo provisorio: un pin de ubicación sobre un mapa simplificado. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#0d3742" />
      <path d="M6 27c6-3 10 2 16-1s9-5 12-3" stroke="#3f8e9c" strokeWidth="1.6" fill="none" />
      <path d="M6 32c6-3 10 2 16-1s9-5 12-3" stroke="#267585" strokeWidth="1.6" fill="none" />
      <path
        d="M20 7.5a7 7 0 0 0-7 7c0 5.2 7 12.5 7 12.5s7-7.3 7-12.5a7 7 0 0 0-7-7Z"
        fill="#e0644a"
      />
      <circle cx="20" cy="14.5" r="2.6" fill="#fff" />
    </svg>
  );
}
