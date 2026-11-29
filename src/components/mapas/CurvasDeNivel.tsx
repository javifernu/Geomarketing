/** Fondo decorativo de curvas de nivel (como en un mapa topográfico). */
function curva(cx: number, cy: number, radio: number, fase: number) {
  const puntos = 64;
  const coords = Array.from({ length: puntos }, (_, i) => {
    const a = (i / puntos) * Math.PI * 2;
    const r =
      radio *
      (1 + 0.12 * Math.sin(3 * a + fase) + 0.07 * Math.cos(5 * a - fase * 1.3) + 0.04 * Math.sin(7 * a));
    return `${(cx + r * Math.cos(a) * 1.35).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${coords.join("L")}Z`;
}

export function CurvasDeNivel({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  const centros = [
    { x: 160, y: 120, n: 9, fase: 0.4 },
    { x: 900, y: 360, n: 11, fase: 1.7 },
  ];
  return (
    <svg viewBox="0 0 1100 500" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {centros.map((c) =>
        Array.from({ length: c.n }, (_, k) => (
          <path
            key={`${c.x}-${k}`}
            d={curva(c.x, c.y, 24 + k * 26, c.fase + k * 0.15)}
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
        )),
      )}
    </svg>
  );
}
