import { Calles, Pin, SelloEjemplo, colores, nube } from "./base";

const W = 640;
const H = 560;

const zonas = [
  { id: "A", x: 150, y: 290, r: 66 },
  { id: "B", x: 392, y: 222, r: 84, recomendada: true },
  { id: "C", x: 548, y: 128, r: 58 },
];

const clientes = [
  ...nube(11, 80, 392, 222, 92, 82),
  ...nube(23, 26, 160, 300, 70),
  ...nube(37, 16, 548, 130, 60),
  ...nube(41, 18, 300, 380, 140, 60),
];

const competencia = [
  [120, 262], [176, 318], [138, 330], [196, 268], [104, 300], [160, 248],
  [530, 104], [566, 150], [520, 150], [575, 108],
  [372, 186], [432, 260],
];

const estaciones = [
  [60, 70], [228, 196], [420, 250], [604, 334],
];

/** Mapa grande de la portada: compara tres zonas candidatas para un nuevo local. */
export function MapaPrincipal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-labelledby="mapa-principal-titulo mapa-principal-desc"
    >
      <title id="mapa-principal-titulo">Mapa ilustrativo de ejemplo</title>
      <desc id="mapa-principal-desc">
        Un mapa de ejemplo que compara tres zonas candidatas para abrir un local. La zona B
        concentra más clientes potenciales y menos competencia, por eso aparece como recomendada.
      </desc>
      <defs>
        <clipPath id="mp-marco">
          <rect width={W} height={H} rx="24" />
        </clipPath>
        <radialGradient id="mp-brillo">
          <stop offset="0%" stopColor={colores.coral} stopOpacity="0.28" />
          <stop offset="100%" stopColor={colores.coral} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g clipPath="url(#mp-marco)">
        <rect width={W} height={H} fill={colores.manzana} />
        <Calles ancho={W} alto={H} paso={38} giro={-12} avenidas={[300, 262, 510, 100]} />

        {/* Parque */}
        <path
          d="M40 120c10-34 66-48 104-36 30 10 40 44 24 70-16 26-62 34-94 24-26-8-42-30-34-58Z"
          fill={colores.parque}
        />
        {/* Río */}
        <path
          d="M-20 482C110 430 220 516 360 462S560 396 660 420"
          stroke={colores.agua}
          strokeWidth="26"
          fill="none"
          strokeLinecap="round"
        />

        {/* Línea de metro */}
        <polyline
          points={estaciones.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke={colores.petroleoMedio}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {estaciones.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#fff" stroke={colores.petroleoMedio} strokeWidth="3" />
        ))}

        {/* Brillo de la zona recomendada */}
        <circle cx={392} cy={222} r={150} fill="url(#mp-brillo)" />

        {/* Clientes potenciales */}
        {clientes.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.2" fill={colores.coral} opacity="0.55" />
        ))}

        {/* Zonas candidatas */}
        {zonas.map((z) => (
          <circle
            key={z.id}
            cx={z.x}
            cy={z.y}
            r={z.r}
            fill={z.recomendada ? colores.coral : colores.petroleo}
            fillOpacity={z.recomendada ? 0.08 : 0.06}
            stroke={z.recomendada ? colores.coralOscuro : colores.petroleo}
            strokeWidth={z.recomendada ? 3 : 2}
            strokeDasharray={z.recomendada ? undefined : "7 6"}
          />
        ))}

        {/* Competencia */}
        {competencia.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x - 5}
            y={y - 5}
            width="10"
            height="10"
            transform={`rotate(45 ${x} ${y})`}
            fill={colores.competencia}
            stroke="#fff"
            strokeWidth="1.8"
          />
        ))}

        <Pin x={392} y={232} escala={1.25} color={colores.coralOscuro} />

        {/* Etiquetas de zonas */}
        <g fontWeight="700" fontSize="13">
          <rect x={112} y={208} width="76" height="26" rx="13" fill="#fff" stroke={colores.petroleo} />
          <text x={150} y={225.5} textAnchor="middle" fill={colores.petroleo}>Zona A</text>

          <rect x={308} y={118} width="168" height="30" rx="15" fill={colores.coralOscuro} />
          <text x={392} y={137.5} textAnchor="middle" fill="#fff">Zona B · Recomendada</text>

          <rect x={510} y={52} width="76" height="26" rx="13" fill="#fff" stroke={colores.petroleo} />
          <text x={548} y={69.5} textAnchor="middle" fill={colores.petroleo}>Zona C</text>
        </g>

        {/* Leyenda */}
        <g transform="translate(20 418)">
          <rect width="214" height="122" rx="14" fill="#fff" opacity="0.96" />
          <text x="16" y="26" fontSize="12" fontWeight="700" fill={colores.petroleo} letterSpacing="0.06em">
            LEYENDA
          </text>
          <g fontSize="12.5" fill="#17262b">
            <circle cx="24" cy="48" r="4.5" fill={colores.coral} opacity="0.7" />
            <text x="40" y="52.5">Clientes potenciales</text>
            <rect x="19" y="65" width="10" height="10" transform="rotate(45 24 70)" fill={colores.competencia} />
            <text x="40" y="74.5">Competencia</text>
            <circle cx="24" cy="92" r="7" fill="none" stroke={colores.petroleo} strokeWidth="1.8" strokeDasharray="3 3" />
            <text x="40" y="96.5">Zona candidata</text>
            <line x1="14" y1="110" x2="34" y2="110" stroke={colores.petroleoMedio} strokeWidth="4" />
            <text x="40" y="114.5">Línea de metro</text>
          </g>
        </g>

        {/* Norte y escala */}
        <g transform="translate(588 486)">
          <circle r="18" fill="#fff" opacity="0.96" />
          <path d="M0-11 6 6 0 2-6 6Z" fill={colores.petroleo} />
          <text y="-21" textAnchor="middle" fontSize="11" fontWeight="700" fill={colores.petroleo}>N</text>
        </g>
        <g transform="translate(470 532)">
          <rect x="-8" y="-16" width="102" height="24" rx="12" fill="#fff" opacity="0.96" />
          <line x1="4" y1="-2" x2="64" y2="-2" stroke={colores.petroleo} strokeWidth="2.5" />
          <line x1="4" y1="-6" x2="4" y2="2" stroke={colores.petroleo} strokeWidth="2" />
          <line x1="64" y1="-6" x2="64" y2="2" stroke={colores.petroleo} strokeWidth="2" />
          <text x="70" y="2" fontSize="11" fill={colores.petroleo}>500 m</text>
        </g>

        <SelloEjemplo x={20} y={20} />
      </g>
      <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="24" fill="none" stroke="#000" strokeOpacity="0.06" />
    </svg>
  );
}
