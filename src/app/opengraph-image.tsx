import { ImageResponse } from "next/og";

// Imagen que aparece al compartir el enlace en WhatsApp, LinkedIn, etc.
export const alt = "Elige dónde abrir tu próximo local · Geomarketing para pymes en Chile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Imagen() {
  const puntos = Array.from({ length: 60 }, (_, i) => ({
    x: 820 + Math.cos(i * 2.4) * (20 + (i % 10) * 14),
    y: 315 + Math.sin(i * 2.4) * (20 + (i % 10) * 12),
  }));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0d3742", color: "#fff", position: "relative" }}>
        {puntos.map((p, i) => (
          <div
            key={i}
            style={{ position: "absolute", left: p.x, top: p.y, width: 12, height: 12, borderRadius: 6, background: "#ee8468", opacity: 0.7 }}
          />
        ))}
        <div style={{ position: "absolute", left: 640, top: 85, width: 460, height: 460, borderRadius: 230, border: "4px solid #ee8468" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 680 }}>
          <div style={{ fontSize: 26, color: "#f8c8b9", fontWeight: 700, letterSpacing: 2 }}>GEOMARKETING PARA PYMES</div>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, marginTop: 24 }}>Elige dónde abrir tu próximo local</div>
          <div style={{ fontSize: 28, color: "#dcecee", marginTop: 28 }}>Agenda un diagnóstico gratuito</div>
        </div>
      </div>
    ),
    size,
  );
}
