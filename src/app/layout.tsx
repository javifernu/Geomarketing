import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { sitio } from "@/content/sitio";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// Cuando tengas dominio, defínelo en Vercel como NEXT_PUBLIC_SITE_URL
// (ej: https://www.tudominio.cl). Mientras tanto se usa la URL de Vercel.
const urlBase =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(urlBase),
  title: sitio.seo.titulo,
  description: sitio.seo.descripcion,
  openGraph: {
    type: "website",
    locale: "es_CL",
    title: sitio.seo.titulo,
    description: sitio.seo.descripcion,
  },
  twitter: {
    card: "summary_large_image",
    title: sitio.seo.titulo,
    description: sitio.seo.descripcion,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d3742",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${jakarta.variable} antialiased`}>
      <body className="min-h-screen bg-white font-sans text-tinta">{children}</body>
    </html>
  );
}
