# Sitio web · Geomarketing para pymes

Página de una sola sección (one-page) hecha con Next.js y Tailwind CSS. No usa base de datos ni login.

## Cómo editar los textos

**Todo el texto del sitio está en `src/content/sitio.ts`.** Cambia ahí nombres, enlaces y datos de contacto. No necesitas tocar los componentes.

Lo que falta completar está marcado con `[PENDIENTE...]` y se ve en el sitio con un resaltado amarillo:

- Nombre de la consultora (`nombre`)
- Enlace de agenda (`agendaUrl`). Mientras falte, los botones llevan a la sección de contacto.
- WhatsApp, correo, LinkedIn y zona de cobertura (`contacto`)
- Foto: copia la imagen en `public/` (por ejemplo `public/javiera.jpg`) y escribe `foto: "/javiera.jpg"` en `sobreMi`.

## Mapas

Los mapas son ilustraciones SVG de ejemplo y no muestran datos reales. Están en `src/components/mapas/`.
Cuando tengas tus mapas de QGIS o ArcGIS, expórtalos como PNG o JPG en `public/` y reemplaza los componentes correspondientes.

## Trabajar en tu computador

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Publicar en Vercel

1. Sube este repositorio a GitHub.
2. En vercel.com, elige "Add New → Project" e importa el repositorio. No hay que cambiar ninguna configuración.
3. Opcional: cuando tengas dominio, agrega la variable de entorno `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://www.tudominio.cl`).
