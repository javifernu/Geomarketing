/**
 * Piezas comunes para los mapas ilustrativos.
 * Son dibujos de ejemplo: no representan ninguna ciudad ni datos reales.
 */

export const colores = {
  tierra: "#f3efe9",
  manzana: "#e9e3d9",
  calle: "#ffffff",
  parque: "#d5e6d3",
  agua: "#bcd9de",
  petroleo: "#134a57",
  petroleoMedio: "#267585",
  petroleoClaro: "#8fc0c8",
  coral: "#e0644a",
  coralOscuro: "#c2492f",
  competencia: "#51646a",
};

/** Generador pseudoaleatorio con semilla: los puntos salen siempre iguales. */
export function aleatorio(semilla: number) {
  let a = semilla;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Puntos repartidos alrededor de un centro (distribución aproximadamente normal). */
export function nube(
  semilla: number,
  cantidad: number,
  cx: number,
  cy: number,
  radioX: number,
  radioY = radioX,
) {
  const r = aleatorio(semilla);
  return Array.from({ length: cantidad }, () => {
    const u = Math.max(r(), 1e-6);
    const v = r();
    const m = Math.sqrt(-2 * Math.log(u)) * 0.5;
    return {
      x: cx + m * Math.cos(2 * Math.PI * v) * radioX,
      y: cy + m * Math.sin(2 * Math.PI * v) * radioY,
    };
  });
}

/** Trama de calles: una grilla levemente girada, con algunas avenidas más anchas. */
export function Calles({
  ancho,
  alto,
  paso = 34,
  giro = -10,
  avenidas = [],
}: {
  ancho: number;
  alto: number;
  paso?: number;
  giro?: number;
  avenidas?: number[];
}) {
  const extra = Math.max(ancho, alto);
  const lineas = [];
  for (let p = -extra; p <= extra * 2; p += paso) {
    lineas.push(p);
  }
  return (
    <g transform={`rotate(${giro} ${ancho / 2} ${alto / 2})`}>
      {lineas.map((p) => (
        <line key={`v${p}`} x1={p} y1={-extra} x2={p} y2={extra * 2} stroke={colores.calle} strokeWidth={2.5} />
      ))}
      {lineas.map((p) => (
        <line key={`h${p}`} x1={-extra} y1={p} x2={extra * 2} y2={p} stroke={colores.calle} strokeWidth={2.5} />
      ))}
      {avenidas.map((p, i) =>
        i % 2 === 0 ? (
          <line key={`a${i}`} x1={p} y1={-extra} x2={p} y2={extra * 2} stroke={colores.calle} strokeWidth={7} />
        ) : (
          <line key={`a${i}`} x1={-extra} y1={p} x2={extra * 2} y2={p} stroke={colores.calle} strokeWidth={7} />
        ),
      )}
    </g>
  );
}

/** Pin de ubicación con punta en (x, y). */
export function Pin({ x, y, escala = 1, color = colores.coral }: { x: number; y: number; escala?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <ellipse cx="0" cy="1" rx="6" ry="2" fill="#000" opacity="0.15" />
      <path d="M0 0C-3-6-11-11-11-19a11 11 0 0 1 22 0c0 8-8 13-11 19Z" fill={color} stroke="#fff" strokeWidth="2" />
      <circle cx="0" cy="-19" r="4" fill="#fff" />
    </g>
  );
}

/** Etiqueta "Ejemplo ilustrativo". */
export function SelloEjemplo({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="118" height="24" rx="12" fill="#ffffff" stroke={colores.petroleoClaro} />
      <circle cx="14" cy="12" r="4" fill={colores.coral} />
      <text x="24" y="16.5" fontSize="11.5" fontWeight="600" fill={colores.petroleo}>
        Ejemplo ilustrativo
      </text>
    </g>
  );
}
