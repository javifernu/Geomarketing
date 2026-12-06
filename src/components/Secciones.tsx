import { esPendiente, sitio } from "@/content/sitio";
import { CurvasDeNivel } from "./mapas/CurvasDeNivel";
import { MapaPrincipal } from "./mapas/MapaPrincipal";
import { MiniMapa } from "./mapas/MiniMapa";
import { Antetitulo, AvisoAgendaPendiente, BotonAgenda, Contenedor, IconoCheck, Logo, Texto } from "./ui";

/* ───────────────────────────── Inicio ───────────────────────────── */

export function Inicio() {
  const t = sitio.inicio;
  return (
    <section id="inicio" className="relative overflow-hidden bg-arena-50 pb-16 pt-28 sm:pb-20 lg:pb-24 lg:pt-36">
      <CurvasDeNivel className="pointer-events-none absolute inset-0 h-full w-full text-petroleo-200/60" />
      <Contenedor className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <Antetitulo>{t.antetitulo}</Antetitulo>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-petroleo-950 sm:text-5xl lg:text-[3.4rem]">
            {t.titulo}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-suave">{t.texto}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BotonAgenda grande>{sitio.botonAgenda}</BotonAgenda>
            <a
              href="#como-trabajo"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-4 font-semibold text-petroleo-800 ring-1 ring-petroleo-300 transition hover:bg-white hover:ring-petroleo-500"
            >
              {t.botonSecundario}
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-suave">{t.nota}</p>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute -inset-4 -z-0 rotate-2 rounded-[2rem] bg-petroleo-100" />
          <MapaPrincipal className="relative h-auto w-full drop-shadow-xl" />
        </div>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Problema ───────────────────────────── */

const iconosProblema = [
  // personas
  <path key="a" d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7 1.5a3 3 0 1 0 0-6M3 20c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5m1.5-5.5c2.3.3 4 2 4.5 5" />,
  // competencia (pines)
  <path key="b" d="M8 21s-5-4.6-5-8.5a5 5 0 0 1 10 0C13 16.4 8 21 8 21Zm9-6s-3.5-3.2-3.5-6a3.5 3.5 0 0 1 7 0c0 2.8-3.5 6-3.5 6ZM8 12.5h.01M17 9h.01" />,
  // comparar
  <path key="c" d="M4 20V10m6 10V4m6 16v-7m4 7H2" />,
  // tienda
  <path key="d" d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M10 20v-5h4v5" />,
];

export function Problema() {
  const t = sitio.problema;
  return (
    <section id="problema" className="py-20 sm:py-24 lg:py-28">
      <Contenedor className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Antetitulo>{t.antetitulo}</Antetitulo>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-petroleo-950 sm:text-4xl">
            {t.titulo}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-suave">{t.texto}</p>
        </div>
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {t.puntos.map((p, i) => (
              <li key={p.titulo} className="rounded-2xl border border-arena-200 bg-white p-6 transition hover:border-petroleo-200 hover:shadow-md">
                <span className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-coral-100 text-coral-700">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {iconosProblema[i % iconosProblema.length]}
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-petroleo-950">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-suave">{p.texto}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex gap-4 rounded-2xl bg-petroleo-900 p-6 text-lg font-semibold leading-snug text-white">
            <span aria-hidden className="mt-1 inline-block h-6 w-1 shrink-0 rounded-full bg-coral-400" />
            {t.cierre}
          </p>
        </div>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Servicios ───────────────────────────── */

export function Servicios() {
  const t = sitio.servicios;
  return (
    <section id="servicios" className="bg-arena-50 py-20 sm:py-24 lg:py-28">
      <Contenedor>
        <div className="max-w-2xl">
          <Antetitulo>{t.antetitulo}</Antetitulo>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-petroleo-950 sm:text-4xl">{t.titulo}</h2>
          <p className="mt-5 text-lg leading-relaxed text-suave">{t.texto}</p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {t.lista.map((s) => (
            <li key={s.titulo} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-arena-200">
              <MiniMapa tipo={s.mapa} className="h-auto w-full" />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-xl font-bold text-petroleo-950">{s.titulo}</h3>
                <p className="mt-3 leading-relaxed text-suave">{s.texto}</p>
                <ul className="mt-6 space-y-2.5 border-t border-arena-200 pt-6">
                  {s.incluye.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] text-tinta">
                      <IconoCheck className="mt-0.5 size-5 shrink-0 text-coral-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-4 rounded-3xl border border-petroleo-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="text-lg font-semibold text-petroleo-950">¿No sabes cuál necesitas? Lo vemos en el diagnóstico gratuito.</p>
          <BotonAgenda>{sitio.botonAgenda}</BotonAgenda>
        </div>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Cómo trabajo ───────────────────────────── */

export function ComoTrabajo() {
  const t = sitio.proceso;
  return (
    <section id="como-trabajo" className="relative overflow-hidden bg-petroleo-900 py-20 text-white sm:py-24 lg:py-28">
      <CurvasDeNivel className="pointer-events-none absolute inset-0 h-full w-full text-petroleo-700/50" />
      <Contenedor className="relative">
        <div className="max-w-2xl">
          <Antetitulo claro>{t.antetitulo}</Antetitulo>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{t.titulo}</h2>
        </div>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute left-6 right-6 top-6 hidden border-t-2 border-dashed border-petroleo-500 lg:block" />
          {t.pasos.map((p, i) => (
            <li key={p.titulo} className="relative">
              <span className="relative flex size-12 items-center justify-center rounded-full bg-coral-500 text-lg font-extrabold text-white ring-8 ring-petroleo-900">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-bold">{p.titulo}</h3>
              <p className="mt-3 leading-relaxed text-petroleo-100">{p.texto}</p>
            </li>
          ))}
        </ol>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Sobre mí ───────────────────────────── */

export function SobreMi() {
  const t = sitio.sobreMi;
  return (
    <section id="sobre-mi" className="py-20 sm:py-24 lg:py-28">
      <Contenedor className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-coral-100" />
          {t.foto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.foto} alt={`Foto de ${t.nombre}`} className="relative aspect-[4/5] w-full rounded-3xl object-cover" />
          ) : (
            <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-petroleo-300 bg-petroleo-50 p-6 text-center">
              <svg viewBox="0 0 24 24" className="size-14 text-petroleo-300" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden>
                <circle cx="12" cy="8.5" r="4" />
                <path d="M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5" strokeLinecap="round" />
              </svg>
              <Texto>{"[PENDIENTE: foto profesional]"}</Texto>
            </div>
          )}
        </div>
        <div>
          <Antetitulo>{t.antetitulo}</Antetitulo>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-petroleo-950 sm:text-4xl">{t.nombre}</h2>
          <p className="mt-2 text-lg font-semibold text-coral-600">{t.rol}</p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-suave">
            {t.parrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-arena-200 ring-1 ring-arena-200 sm:grid-cols-3">
            {t.datos.map((d) => (
              <div key={d.etiqueta} className="bg-white p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-petroleo-600">{d.etiqueta}</dt>
                <dd className="mt-1.5 font-semibold leading-snug text-petroleo-950">{d.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Presentación ───────────────────────────── */

export function Presentacion() {
  const t = sitio.presentacion;
  return (
    <section id="presentacion" className="bg-arena-50 pt-20 sm:pt-24 lg:pt-28">
      <Contenedor>
        <div className="max-w-2xl">
          <Antetitulo>{t.antetitulo}</Antetitulo>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-petroleo-950 sm:text-4xl">{t.titulo}</h2>
          <p className="mt-5 text-lg leading-relaxed text-suave">{t.texto}</p>
        </div>
        {/* 16:9 desde tablet; en celular un formato más alto para que el texto se lea */}
        <div className="mt-10 aspect-[3/4] w-full overflow-hidden rounded-3xl bg-petroleo-900 shadow-xl ring-1 ring-black/5 sm:aspect-video">
          <iframe
            src={t.archivo}
            title="Presentación de GeoPym"
            loading="lazy"
            className="h-full w-full border-0"
          />
        </div>
        <a
          href={t.archivo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full font-semibold text-petroleo-800 underline-offset-4 transition hover:text-coral-600 hover:underline"
        >
          {t.enlace}
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Contacto ───────────────────────────── */

function Canal({
  etiqueta,
  valor,
  href,
  icono,
}: {
  etiqueta: string;
  valor: string;
  href: string;
  icono: React.ReactNode;
}) {
  const pendiente = esPendiente(href);
  const externo = href.startsWith("http");
  const interior = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-coral-200">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {icono}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-petroleo-200">{etiqueta}</span>
        <span className="block break-words font-semibold text-white">
          <Texto>{valor}</Texto>
        </span>
      </span>
    </>
  );
  return (
    <li>
      {pendiente ? (
        <div className="flex items-center gap-4 rounded-2xl p-3">{interior}</div>
      ) : (
        <a
          href={href}
          {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex items-center gap-4 rounded-2xl p-3 transition hover:bg-white/5"
        >
          {interior}
        </a>
      )}
    </li>
  );
}

export function Contacto() {
  const t = sitio.contactoSeccion;
  const c = sitio.contacto;
  return (
    <section id="contacto" className="bg-arena-50 py-20 sm:py-24 lg:py-28">
      <Contenedor>
        <div className="relative overflow-hidden rounded-[2rem] bg-petroleo-900 text-white">
          <CurvasDeNivel className="pointer-events-none absolute inset-0 h-full w-full text-petroleo-700/60" />
          <div className="relative grid gap-12 p-6 py-12 sm:p-12 lg:grid-cols-[1.25fr_1fr] lg:p-16">
            <div>
              <Antetitulo claro>{t.antetitulo}</Antetitulo>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{t.titulo}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-petroleo-100">{t.texto}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {t.garantias.map((g) => (
                  <li key={g} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium">
                    <IconoCheck className="size-4 text-coral-200" />
                    {g}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <BotonAgenda grande className="w-full sm:w-auto">{sitio.botonAgenda}</BotonAgenda>
                <AvisoAgendaPendiente />
              </div>
            </div>
            <div className="lg:border-l lg:border-white/15 lg:pl-12">
              <p className="mb-3 font-semibold">{t.otrosCanales}</p>
              <ul className="-mx-3 space-y-1">
                <Canal
                  etiqueta="WhatsApp"
                  valor={c.whatsappVisible}
                  href={esPendiente(c.whatsapp) ? c.whatsapp : `https://wa.me/${c.whatsapp}`}
                  icono={<path d="M4 20l1.3-4A8 8 0 1 1 8.4 19L4 20Zm5-11c0 3.5 2.5 6 6 6l1.2-1.5-2-1-1 .9a4 4 0 0 1-2.6-2.6l.9-1-1-2L9 9Z" />}
                />
                <Canal
                  etiqueta="Correo"
                  valor={c.correo}
                  href={esPendiente(c.correo) ? c.correo : `mailto:${c.correo}`}
                  icono={<path d="M3 6h18v12H3zM3 7l9 6 9-6" />}
                />
                <Canal
                  etiqueta="LinkedIn"
                  valor={esPendiente(c.linkedin) ? c.linkedin : sitio.sobreMi.nombre}
                  href={c.linkedin}
                  icono={<path d="M4 4h16v16H4zM8 10v6M8 7.5v.01M12 16v-6m0 3c0-2 1-3 2.5-3S17 11 17 13v3" />}
                />
                <Canal
                  etiqueta="Zona de trabajo"
                  valor={c.zona}
                  href=""
                  icono={<path d="M12 21s-6-5.4-6-10.5a6 6 0 0 1 12 0C18 15.6 12 21 12 21Zm0-8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />}
                />
              </ul>
            </div>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}

/* ───────────────────────────── Pie de página ───────────────────────────── */

export function Pie() {
  return (
    <footer className="bg-petroleo-950 py-12 text-petroleo-200">
      <Contenedor className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <Logo className="size-9" />
            <span className="font-bold text-white">
              <Texto>{sitio.nombre}</Texto>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{sitio.pie.texto}</p>
        </div>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {sitio.menu.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white">
              {item.texto}
            </a>
          ))}
        </nav>
      </Contenedor>
      <Contenedor className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-petroleo-300 sm:flex-row sm:justify-between">
        <p>© {sitio.sobreMi.nombre}. Todos los derechos reservados.</p>
        <p>{sitio.pie.notaMapas}</p>
      </Contenedor>
    </footer>
  );
}
