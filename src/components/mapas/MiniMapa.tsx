import type { TipoMapa } from "@/content/sitio";
import { Calles, Pin, aleatorio, colores, nube } from "./base";

const W = 320;
const H = 190;

const descripciones: Record<TipoMapa, string> = {
  comparar: "Mapa de ejemplo que compara tres zonas candidatas y destaca la más conveniente.",
  competencia: "Mapa de ejemplo con un local, su zona de influencia y la competencia cercana.",
  personas: "Mapa de ejemplo que muestra, con colores más intensos, dónde se concentran más personas del público buscado.",
  actual: "Mapa de ejemplo con un local actual y el área desde donde llegan sus clientes.",
};

function Rombo({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x - 4.5}
      y={y - 4.5}
      width="9"
      height="9"
      transform={`rotate(45 ${x} ${y})`}
      fill={colores.competencia}
      stroke="#fff"
      strokeWidth="1.6"
    />
  );
}

function Comparar() {
  const zonas = [
    { x: 74, y: 112, r: 40, etiqueta: "A" },
    { x: 170, y: 74, r: 46, etiqueta: "B", mejor: true },
    { x: 258, y: 126, r: 38, etiqueta: "C" },
  ];
  return (
    <>
      {nube(5, 46, 170, 74, 50).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.6" fill={colores.coral} opacity="0.55" />
      ))}
      {nube(9, 14, 74, 112, 40).concat(nube(13, 10, 258, 126, 36)).map((p, i) => (
        <circle key={`o${i}`} cx={p.x} cy={p.y} r="2.6" fill={colores.coral} opacity="0.45" />
      ))}
      {zonas.map((z) => (
        <g key={z.etiqueta}>
          <circle
            cx={z.x}
            cy={z.y}
            r={z.r}
            fill={z.mejor ? colores.coral : colores.petroleo}
            fillOpacity={z.mejor ? 0.1 : 0.05}
            stroke={z.mejor ? colores.coralOscuro : colores.petroleo}
            strokeWidth={z.mejor ? 2.5 : 1.6}
            strokeDasharray={z.mejor ? undefined : "5 4"}
          />
          <circle cx={z.x + z.r * 0.7} cy={z.y - z.r * 0.7} r="11" fill={z.mejor ? colores.coralOscuro : "#fff"} stroke={z.mejor ? "none" : colores.petroleo} />
          <text
            x={z.x + z.r * 0.7}
            y={z.y - z.r * 0.7 + 4}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={z.mejor ? "#fff" : colores.petroleo}
          >
            {z.etiqueta}
          </text>
        </g>
      ))}
    </>
  );
}

function Competencia() {
  const rivales = [
    [96, 60], [228, 52], [250, 140], [80, 150], [196, 120], [128, 78], [276, 92], [52, 98],
  ];
  return (
    <>
      <circle cx="160" cy="98" r="78" fill={colores.petroleo} fillOpacity="0.05" stroke={colores.petroleo} strokeWidth="1.4" strokeDasharray="5 4" />
      <circle cx="160" cy="98" r="46" fill={colores.petroleo} fillOpacity="0.12" stroke={colores.petroleo} strokeWidth="1.6" />
      {nube(17, 36, 160, 98, 44).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.4" fill={colores.coral} opacity="0.55" />
      ))}
      {rivales.map(([x, y]) => (
        <Rombo key={`${x}-${y}`} x={x} y={y} />
      ))}
      <Pin x={160} y={104} escala={0.95} color={colores.coralOscuro} />
    </>
  );
}

function Personas() {
  const r = 13;
  const ancho = Math.sqrt(3) * r;
  const azar = aleatorio(29);
  const escala = ["#eef6f7", "#bcd9de", "#8fc0c8", "#3f8e9c", "#1b5f6e"];
  const hex = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i - 30);
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  const celdas = [];
  for (let fila = 0; fila * r * 1.5 < H + r; fila++) {
    for (let col = 0; col * ancho < W + ancho; col++) {
      const cx = col * ancho + (fila % 2 ? ancho / 2 : 0);
      const cy = fila * r * 1.5;
      const d1 = Math.hypot(cx - 205, cy - 78) / 120;
      const d2 = Math.hypot(cx - 70, cy - 150) / 90;
      const valor = Math.max(1 - d1, 0.8 * (1 - d2), 0) + (azar() - 0.5) * 0.25;
      const nivel = Math.min(4, Math.max(0, Math.floor(valor * 5)));
      celdas.push(
        <polygon key={`${fila}-${col}`} points={hex(cx, cy)} fill={escala[nivel]} fillOpacity="0.85" stroke="#fff" strokeWidth="1.2" />,
      );
    }
  }
  return (
    <>
      {celdas}
      <polyline points="20,170 120,112 205,78 310,30" fill="none" stroke={colores.coralOscuro} strokeWidth="3" strokeLinejoin="round" />
      {[[120, 112], [205, 78]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5.5" fill="#fff" stroke={colores.coralOscuro} strokeWidth="2.5" />
      ))}
      {/* Mini escala de colores */}
      <g transform="translate(206 160)">
        <rect x="-6" y="-12" width="104" height="30" rx="8" fill="#fff" opacity="0.95" />
        {escala.map((c, i) => (
          <rect key={c} x={i * 14} y="-4" width="14" height="8" fill={c} />
        ))}
        <text x="74" y="4" fontSize="9" fill={colores.petroleo}>más</text>
      </g>
    </>
  );
}

function Actual() {
  return (
    <>
      <path
        d="M160 30c38 0 76 18 92 46 14 26-2 52-24 72-24 22-62 26-92 18-32-9-58-30-60-58-2-30 22-54 46-68 12-7 24-10 38-10Z"
        fill={colores.coral}
        fillOpacity="0.1"
        stroke={colores.coralOscuro}
        strokeWidth="2"
      />
      {nube(31, 50, 168, 96, 60, 44).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.6" fill={colores.coral} opacity="0.6" />
      ))}
      <Rombo x={262} y={150} />
      <Rombo x={56} y={44} />
      <Rombo x={286} y={60} />
      <Pin x={166} y={104} escala={0.95} color={colores.petroleo} />
    </>
  );
}

const contenido: Record<TipoMapa, () => React.JSX.Element> = {
  comparar: Comparar,
  competencia: Competencia,
  personas: Personas,
  actual: Actual,
};

/** Mapa pequeño de ejemplo para cada servicio. */
export function MiniMapa({ tipo, className = "" }: { tipo: TipoMapa; className?: string }) {
  const Contenido = contenido[tipo];
  const id = `mm-${tipo}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={descripciones[tipo]}>
      <defs>
        <clipPath id={id}>
          <rect width={W} height={H} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width={W} height={H} fill={colores.manzana} />
        <Calles ancho={W} alto={H} paso={28} giro={tipo === "personas" ? 0 : -14} avenidas={[150, 100]} />
        <Contenido />
        <g transform="translate(10 10)">
          <rect width="62" height="20" rx="10" fill="#fff" opacity="0.95" />
          <text x="31" y="14" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={colores.petroleo}>
            Ejemplo
          </text>
        </g>
      </g>
    </svg>
  );
}
