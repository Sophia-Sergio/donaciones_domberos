/* scene.jsx — Hero centerpiece: edificio + escala de monedas + bombero subiendo
   Renderiza la metáfora de la campaña en vivo: cada moneda visible representa
   un tramo de la meta. Cuando llega una nueva donación, una moneda cae en su
   lugar y el bombero sube. */

const { useEffect, useMemo, useRef, useState } = React;

// ────────────────────────────────────────────────────────────
// Path de la escala: una curva de bottom-right hacia la ventana superior
// ────────────────────────────────────────────────────────────
function stairPath(i, total) {
  // Escala vertical en zigzag: las monedas se apilan en columna con
  // alternancia lateral para que se vea que se "apoyan" entre sí.
  // Inicio: base de la vereda (560, 770) — Final: ventana de rescate (230, 150)
  const t = i / (total - 1);

  // Trayectoria principal: ligeramente curvada de la base hacia la ventana
  const x_base = 560 - (560 - 230) * Math.pow(t, 1.05);
  const y_base = 770 - (770 - 150) * t;

  // Zigzag lateral apretado — efecto "escalera caracol"
  const wobble = Math.sin(i * 0.72) * 14;
  const x = x_base + wobble;
  const y = y_base;

  // Tilt alternado para que cada moneda parezca apoyarse en la siguiente
  const tilt = Math.sin(i * 0.72) * 12;

  return { x, y, tilt };
}

// ────────────────────────────────────────────────────────────
// Moneda — 500 pesos chilenas bimetálicas (anillo plata + centro dorado)
// vista desde ángulo casi de canto (elipse muy aplanada)
// ────────────────────────────────────────────────────────────
function Coin({ x, y, tilt, variant = "gold", index, isNew, scale = 1 }) {
  // Dimensiones — relación más fiel a la moneda real de $500 chilena
  const rx = 42, ry = 12;
  const thickness = 3.5;

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}
      style={
        isNew
          ? {
              animation: "coinDrop 0.9s cubic-bezier(.2,.8,.3,1.2) both",
              transformBox: "fill-box",
            }
          : {}
      }
    >
      {/* CANTO (grosor) — anillo plateado lateral con estrías */}
      <path
        d={`
          M ${-rx},0
          A ${rx} ${ry} 0 0 0 ${rx} 0
          L ${rx},${thickness}
          A ${rx} ${ry} 0 0 1 ${-rx},${thickness}
          Z
        `}
        fill="url(#coin-edge)"
      />
      {/* estrías del canto */}
      {Array.from({ length: 22 }, (_, i) => {
        const cx = -rx + (i + 0.5) * (rx * 2) / 22;
        return (
          <line
            key={i}
            x1={cx}
            y1="0.4"
            x2={cx}
            y2={thickness - 0.3}
            stroke="rgba(0,0,0,.55)"
            strokeWidth="0.35"
          />
        );
      })}

      {/* ANILLO PLATEADO exterior */}
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="url(#coin-rim-silver)" />

      {/* Hojas del laurel — pequeños trazos a izquierda y derecha del anillo */}
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.5) / 9;
        const a = -Math.PI * 0.85 + t * (Math.PI * 0.7);
        const cx = Math.cos(a) * (rx - 4.5);
        const cy = Math.sin(a) * (ry - 1.5);
        return (
          <ellipse
            key={`lL${i}`}
            cx={cx}
            cy={cy}
            rx="1.6"
            ry="0.6"
            fill="rgba(0,0,0,.35)"
            transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`}
          />
        );
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.5) / 9;
        const a = -Math.PI * 0.15 - t * (Math.PI * 0.7);
        const cx = Math.cos(a) * (rx - 4.5);
        const cy = Math.sin(a) * (ry - 1.5);
        return (
          <ellipse
            key={`lR${i}`}
            cx={cx}
            cy={cy}
            rx="1.6"
            ry="0.6"
            fill="rgba(0,0,0,.35)"
            transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`}
          />
        );
      })}

      {/* CENTRO DORADO bimetálico */}
      <ellipse cx="0" cy="-0.4" rx={rx - 7.5} ry={ry - 3.5} fill="url(#coin-core-gold)" />
      {/* borde del centro (separación bimetálica) */}
      <ellipse cx="0" cy="-0.4" rx={rx - 7.5} ry={ry - 3.5} fill="none" stroke="rgba(0,0,0,.45)" strokeWidth="0.6" />
      {/* sombra interior del bisel */}
      <ellipse cx="0" cy="-1.2" rx={rx - 7.5} ry={ry - 4} fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="0.4" />

      {/* "500" en el centro — siempre visible (decoración de la moneda) */}
      <text
        x="0"
        y="1.4"
        textAnchor="middle"
        fontFamily="Anton, sans-serif"
        fontSize="6.5"
        fill="rgba(60, 38, 10, 0.75)"
        letterSpacing="0.5"
      >
        500
      </text>

      {/* highlights metálicos (sin sombras) */}
      <ellipse cx="-12" cy="-3.4" rx="22" ry="1.8" fill="rgba(255,255,255,.55)" />
      <ellipse cx="10" cy="-3.8" rx="10" ry="0.9" fill="rgba(255,255,255,.45)" />
      <ellipse cx="-8" cy="-2.3" rx="14" ry="0.6" fill="rgba(255,255,255,.3)" />
    </g>
  );
}

// ────────────────────────────────────────────────────────────
// Definiciones de gradiente para las monedas
// ────────────────────────────────────────────────────────────
function CoinDefs() {
  return (
    <defs>
      {/* ─── Cara: anillo PLATEADO (parte exterior bimetálica) ─── */}
      <linearGradient id="coin-rim-silver" x1="0" y1="-1" x2="0" y2="1">
        <stop offset="0%"  stopColor="#f4f4f7" />
        <stop offset="40%" stopColor="#c8c8ce" />
        <stop offset="55%" stopColor="#a0a0a8" />
        <stop offset="100%" stopColor="#5e5e66" />
      </linearGradient>
      {/* ─── Centro: oro/cobre (parte interior bimetálica) ─── */}
      <radialGradient id="coin-core-gold" cx="0.35" cy="0.3" r="0.85">
        <stop offset="0%"  stopColor="#f6d176" />
        <stop offset="35%" stopColor="#d09a3a" />
        <stop offset="70%" stopColor="#8a5e1c" />
        <stop offset="100%" stopColor="#4a3010" />
      </radialGradient>
      {/* ─── Canto (lateral 3D) ─── */}
      <linearGradient id="coin-edge" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%"  stopColor="#878790" />
        <stop offset="50%" stopColor="#5b5b62" />
        <stop offset="100%" stopColor="#2c2c32" />
      </linearGradient>

      {/* Window glow */}
      <radialGradient id="window-glow" cx="0.5" cy="0.5" r="0.7">
        <stop offset="0%" stopColor="#ffe4a8" stopOpacity="1" />
        <stop offset="100%" stopColor="#f4a83a" stopOpacity="0.4" />
      </radialGradient>
      {/* Smoke */}
      <radialGradient id="smoke-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#ff7e54" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#ff7e54" stopOpacity="0" />
      </radialGradient>
      {/* Building face — hormigón claro con sombreado lateral */}
      <linearGradient id="building-face" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%"   stopColor="#5a564a" />
        <stop offset="35%"  stopColor="#4d4a40" />
        <stop offset="70%"  stopColor="#383530" />
        <stop offset="100%" stopColor="#26241f" />
      </linearGradient>
      <linearGradient id="building-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#1c1a16" />
        <stop offset="100%" stopColor="#2e2a23" />
      </linearGradient>
      {/* Iluminación tenue cálida arriba (luz urbana refleja) */}
      <linearGradient id="building-warm-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%"  stopColor="#f4a83a" stopOpacity="0.16" />
        <stop offset="60%" stopColor="#f4a83a" stopOpacity="0" />
      </linearGradient>
      {/* Banda horizontal (slab) — color claro para marcar pisos */}
      <linearGradient id="building-slab" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#787463" />
        <stop offset="100%" stopColor="#3a3730" />
      </linearGradient>
      <pattern id="concrete-noise" x="0" y="0" width="3" height="200" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="200" stroke="rgba(255,255,255,.05)" strokeWidth="0.5" />
      </pattern>
      <radialGradient id="night-haze" cx="0.5" cy="0.6" r="0.6">
        <stop offset="0%" stopColor="#3a2c1a" stopOpacity="0.55" />
        <stop offset="60%" stopColor="#1a1410" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#0a0907" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="window-rescue" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0%" stopColor="#ffb27e" stopOpacity="1" />
        <stop offset="50%" stopColor="#f47a3a" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#c8472a" stopOpacity="0.7" />
      </radialGradient>
      <linearGradient id="lobby-glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f4c869" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#c8932a" stopOpacity="0.6" />
      </linearGradient>
    </defs>
  );
}

// ────────────────────────────────────────────────────────────
// Building — edificio residencial moderno de Quilpué.
// Las luces se encienden de abajo hacia arriba a medida que
// la escala de monedas asciende (progress: 0–1).
// ────────────────────────────────────────────────────────────
function Building({ progress = 0 }) {
  // Geometría: 11 pisos visibles + planta baja (3 m por piso = 33 m, ≈ alcance de 32 m)
  const FLOORS = 11;
  const APTS_PER_FLOOR = 3;
  const baseX = 130;
  const topY = 130;
  const floorH = 50;
  const buildingW = 200;
  const buildingH = FLOORS * floorH + 60; // + planta baja
  const bottomY = topY + buildingH;
  const sideDepth = 22;

  // Iluminación según progreso: a más monedas, más pisos encendidos
  // El piso 0 = más alto (rescate, siempre con tinte cálido)
  // El piso FLOORS-1 = más bajo (planta superior 1)
  // Avanza de abajo hacia arriba a medida que progress sube
  const litFloorsBelow = Math.floor(progress * (FLOORS + 1));

  // Patrón seudo-aleatorio determinista de qué apartamentos están encendidos
  function aptLit(floorIdx, aptIdx) {
    // floorIdx 0 = arriba; FLOORS-1 = abajo
    // litFloorsBelow = cantidad de pisos lit desde abajo hacia arriba
    const fromBottom = FLOORS - 1 - floorIdx;
    if (fromBottom >= litFloorsBelow) return false;
    // patrón fijo dentro del piso
    const seed = (floorIdx * 7 + aptIdx * 3) % 5;
    return seed !== 2;
  }

  const rescueFloor = 0;
  const rescueApt = 1;

  return (
    <g>
      {/* ─── Cielo / brillo nocturno detrás del edificio ─── */}
      <rect x={baseX - 30} y={topY - 60} width={buildingW + sideDepth + 60} height={buildingH + 100} fill="url(#night-haze)" opacity="0.5" />

      {/* ─── Skyline distante (puntitos de ventanas lejanas, sin barras grises) ─── */}
      <g opacity="0.4">
        {[
          [-80, 540], [-70, 560], [-60, 545], [-50, 565], [-40, 555],
          [buildingW + sideDepth + 30, 530], [buildingW + sideDepth + 45, 555],
          [buildingW + sideDepth + 65, 545], [buildingW + sideDepth + 85, 560],
          [buildingW + sideDepth + 100, 538], [-100, 555], [-90, 562],
        ].map(([dx, dy], i) => (
          <rect key={i} x={baseX + dx} y={topY + dy} width="2" height="2" fill="#f4c869" opacity={0.5 + (i % 3) * 0.15} />
        ))}
        {/* línea de horizonte sutil */}
        <line x1="0" y1={topY + buildingH + 8} x2="600" y2={topY + buildingH + 8} stroke="rgba(255,255,255,.04)" strokeWidth="0.5" />
      </g>

      {/* ─── Cara lateral derecha (perspectiva) ─── */}
      <polygon
        points={`
          ${baseX + buildingW},${topY}
          ${baseX + buildingW + sideDepth},${topY - 6}
          ${baseX + buildingW + sideDepth},${bottomY - 6}
          ${baseX + buildingW},${bottomY}
        `}
        fill="url(#building-side)"
      />
      {/* Líneas verticales de la fachada lateral */}
      {Array.from({ length: 3 }, (_, i) => (
        <line
          key={`sv${i}`}
          x1={baseX + buildingW + (i + 1) * (sideDepth / 4)}
          x2={baseX + buildingW + (i + 1) * (sideDepth / 4)}
          y1={topY - (i + 1)}
          y2={bottomY - (i + 1)}
          stroke="rgba(255,255,255,.04)"
          strokeWidth="0.4"
        />
      ))}

      {/* ─── Cara frontal — base de hormigón ─── */}
      <rect x={baseX} y={topY} width={buildingW} height={buildingH} fill="url(#building-face)" />

      {/* Wash cálido por luz urbana en la parte superior */}
      <rect x={baseX} y={topY} width={buildingW} height={buildingH * 0.5} fill="url(#building-warm-wash)" />

      {/* Borde claro izquierdo (luz reflejada de la luna/calle) */}
      <rect x={baseX} y={topY} width="3" height={buildingH} fill="rgba(255,255,255,.16)" />
      {/* Sombra del borde derecho */}
      <rect x={baseX + buildingW - 2} y={topY} width="2" height={buildingH} fill="rgba(0,0,0,.5)" />

      {/* Sutil grano de hormigón */}
      <rect x={baseX} y={topY} width={buildingW} height={buildingH} fill="url(#concrete-noise)" opacity="0.7" />

      {/* Columnas estructurales verticales — con más relieve */}
      {Array.from({ length: APTS_PER_FLOOR + 1 }, (_, i) => {
        const colX = baseX + (i * buildingW) / APTS_PER_FLOOR;
        return (
          <g key={`col${i}`}>
            <rect x={colX - 2.5} y={topY} width="5" height={buildingH - 6} fill="rgba(0,0,0,.5)" />
            <rect x={colX - 0.5} y={topY} width="1" height={buildingH - 6} fill="rgba(255,255,255,.10)" />
          </g>
        );
      })}

      {/* Slabs horizontales (división de pisos) — color claro y bien visible */}
      {Array.from({ length: FLOORS + 1 }, (_, i) => (
        <g key={`slab${i}`}>
          <rect
            x={baseX - 2}
            y={topY + i * floorH - 2}
            width={buildingW + 4}
            height="4"
            fill="url(#building-slab)"
          />
          <rect
            x={baseX - 2}
            y={topY + i * floorH - 2}
            width={buildingW + 4}
            height="1"
            fill="rgba(255,255,255,.18)"
          />
        </g>
      ))}

      {/* ─── Pisos: cada piso tiene APTS_PER_FLOOR ventanas con balcón ─── */}
      {Array.from({ length: FLOORS }, (_, floorIdx) => {
        const fy = topY + floorIdx * floorH;
        return Array.from({ length: APTS_PER_FLOOR }, (_, aptIdx) => {
          const lit = aptLit(floorIdx, aptIdx);
          const isRescue = floorIdx === rescueFloor && aptIdx === rescueApt;
          const apX = baseX + (aptIdx * buildingW) / APTS_PER_FLOOR + 6;
          const apW = buildingW / APTS_PER_FLOOR - 12;
          const winH = floorH - 18;
          const balconyH = 8;

          // Color cálido si está encendido o si es la ventana de rescate
          const onState = lit || isRescue;
          const glowColor = isRescue ? "url(#window-rescue)" : "url(#window-glow)";
          const baseDark = "#0a0a0c";

          return (
            <g key={`apt-${floorIdx}-${aptIdx}`}>
              {/* sombra interior del vano */}
              <rect x={apX} y={fy + 6} width={apW} height={winH} fill={baseDark} />

              {/* cristalado: dos paneles */}
              <rect
                x={apX + 1}
                y={fy + 6}
                width={apW - 2}
                height={winH - balconyH}
                fill={onState ? glowColor : "#0b0c10"}
                style={onState ? { transition: "fill .8s ease" } : undefined}
              />
              {/* segundo panel inferior (puerta del balcón) */}
              <rect
                x={apX + 1}
                y={fy + 6 + winH - balconyH}
                width={apW - 2}
                height={balconyH - 1}
                fill={onState ? glowColor : "#0b0c10"}
                opacity={onState ? 0.75 : 1}
              />
              {/* mullion vertical entre paneles */}
              <line
                x1={apX + apW / 2}
                y1={fy + 6}
                x2={apX + apW / 2}
                y2={fy + 6 + winH}
                stroke="rgba(0,0,0,.5)"
                strokeWidth="1"
              />
              {/* mullion horizontal (cabezal) */}
              <line
                x1={apX + 1}
                y1={fy + 6 + winH - balconyH - 0.5}
                x2={apX + apW - 1}
                y2={fy + 6 + winH - balconyH - 0.5}
                stroke="rgba(0,0,0,.55)"
                strokeWidth="0.8"
              />

              {/* marco / dintel oscuro */}
              <rect x={apX - 0.5} y={fy + 5.5} width={apW + 1} height="1.5" fill="rgba(0,0,0,.7)" />

              {/* balcón con baranda de vidrio (cristal translúcido) */}
              <rect
                x={apX - 2}
                y={fy + 6 + winH}
                width={apW + 4}
                height="8"
                fill={onState ? "rgba(244,200,105,.18)" : "rgba(255,255,255,.04)"}
                stroke="rgba(255,255,255,.07)"
                strokeWidth="0.5"
              />
              {/* baranda inferior */}
              <line
                x1={apX - 2}
                y1={fy + 6 + winH + 7.5}
                x2={apX + apW + 2}
                y2={fy + 6 + winH + 7.5}
                stroke="rgba(0,0,0,.6)"
                strokeWidth="1"
              />

              {/* glow exterior cuando está prendido */}
              {onState && (
                <rect
                  x={apX - 4}
                  y={fy + 2}
                  width={apW + 8}
                  height={winH + 12}
                  fill={glowColor}
                  opacity="0.18"
                  style={{ pointerEvents: "none" }}
                />
              )}

              {/* persona silueta en la ventana del rescate */}
              {isRescue && (
                <g>
                  {/* cabeza */}
                  <ellipse cx={apX + apW * 0.5} cy={fy + 18} rx="3.5" ry="3.8" fill="rgba(10,8,5,.9)" />
                  {/* torso */}
                  <rect x={apX + apW * 0.5 - 4} y={fy + 21} width="8" height="14" rx="2" fill="rgba(10,8,5,.9)" />
                  {/* brazo levantado pidiendo ayuda */}
                  <rect
                    x={apX + apW * 0.5 + 4}
                    y={fy + 14}
                    width="2"
                    height="11"
                    rx="1"
                    fill="rgba(10,8,5,.9)"
                    transform={`rotate(22 ${apX + apW * 0.5 + 5} ${fy + 20})`}
                  />
                </g>
              )}
            </g>
          );
        });
      })}

      {/* ─── Planta baja (lobby moderno) ─── */}
      {(() => {
        const lobbyY = topY + FLOORS * floorH;
        const lobbyH = 60;
        const glassY = lobbyY + 10;
        const glassH = lobbyH - 18;
        return (
          <g>
            {/* base de hormigón del lobby */}
            <rect x={baseX} y={lobbyY} width={buildingW} height={lobbyH} fill="#3d3a32" />
            {/* dintel / canopy sobre la entrada */}
            <rect x={baseX - 2} y={lobbyY} width={buildingW + 4} height="6" fill="#26241f" />
            <rect x={baseX - 2} y={lobbyY} width={buildingW + 4} height="1.5" fill="rgba(255,255,255,.22)" />
            {/* fondo del vidriado (interior cálido) */}
            <rect x={baseX + 10} y={glassY} width={buildingW - 20} height={glassH} fill="url(#lobby-glow)" />
            {/* glow exterior cálido sobre la vereda */}
            <ellipse cx={baseX + buildingW / 2} cy={lobbyY + lobbyH + 4} rx={buildingW * 0.55} ry="8" fill="#f4a83a" opacity="0.18" />
            {/* siluetas interiores: dos plantas a los lados */}
            <ellipse cx={baseX + 22} cy={glassY + glassH - 4} rx="3" ry="2" fill="rgba(20,16,8,.7)" />
            <rect x={baseX + 21} y={glassY + glassH - 14} width="2" height="10" fill="rgba(20,16,8,.7)" />
            <ellipse cx={baseX + buildingW - 22} cy={glassY + glassH - 4} rx="3" ry="2" fill="rgba(20,16,8,.7)" />
            <rect x={baseX + buildingW - 23} y={glassY + glassH - 14} width="2" height="10" fill="rgba(20,16,8,.7)" />
            {/* mullions verticales del vidriado (4 paneles) */}
            {Array.from({ length: 5 }, (_, i) => {
              const mx = baseX + 10 + (i * (buildingW - 20)) / 4;
              return (
                <line
                  key={`lm${i}`}
                  x1={mx}
                  y1={glassY}
                  x2={mx}
                  y2={glassY + glassH}
                  stroke="rgba(0,0,0,.65)"
                  strokeWidth="1.2"
                />
              );
            })}
            {/* travesaño superior del vidriado */}
            <line
              x1={baseX + 10}
              y1={glassY + 1}
              x2={baseX + buildingW - 10}
              y2={glassY + 1}
              stroke="rgba(0,0,0,.55)"
              strokeWidth="1.2"
            />
            {/* travesaño inferior */}
            <line
              x1={baseX + 10}
              y1={glassY + glassH - 0.5}
              x2={baseX + buildingW - 10}
              y2={glassY + glassH - 0.5}
              stroke="rgba(0,0,0,.6)"
              strokeWidth="1.2"
            />
            {/* puerta doble central */}
            <rect
              x={baseX + buildingW / 2 - 18}
              y={glassY + 4}
              width="36"
              height={glassH - 6}
              fill="rgba(11,10,8,.55)"
              stroke="rgba(232,169,59,.7)"
              strokeWidth="0.8"
            />
            {/* línea central de la puerta doble */}
            <line
              x1={baseX + buildingW / 2}
              y1={glassY + 4}
              x2={baseX + buildingW / 2}
              y2={glassY + glassH - 2}
              stroke="rgba(232,169,59,.55)"
              strokeWidth="0.8"
            />
            {/* manillas */}
            <circle cx={baseX + buildingW / 2 - 4} cy={glassY + glassH / 2 + 1} r="1.2" fill="#E8A93B" />
            <circle cx={baseX + buildingW / 2 + 4} cy={glassY + glassH / 2 + 1} r="1.2" fill="#E8A93B" />
            {/* numerito/dirección sobre la puerta */}
            <rect
              x={baseX + buildingW / 2 - 14}
              y={lobbyY + 2}
              width="28"
              height="6"
              fill="rgba(11,10,8,.5)"
            />
            <text
              x={baseX + buildingW / 2}
              y={lobbyY + 6.5}
              textAnchor="middle"
              fontFamily="Anton, sans-serif"
              fontSize="5"
              fill="#E8A93B"
              letterSpacing="0.15em"
            >
              EDIF.
            </text>
            {/* zócalo de la vereda */}
            <rect x={baseX - 6} y={lobbyY + lobbyH - 4} width={buildingW + sideDepth + 12} height="4" fill="#1a1812" />
            <rect x={baseX - 6} y={lobbyY + lobbyH - 4} width={buildingW + sideDepth + 12} height="0.5" fill="rgba(255,255,255,.1)" />
          </g>
        );
      })()}

      {/* ─── Parapeto, antena y tinaco en la azotea ─── */}
      {/* parapeto */}
      <rect x={baseX - 4} y={topY - 10} width={buildingW + 8} height="10" fill="#3a3730" />
      <rect x={baseX - 4} y={topY - 10} width={buildingW + 8} height="1.5" fill="rgba(255,255,255,.22)" />
      {/* tinaco de agua */}
      <rect x={baseX + 20} y={topY - 32} width="36" height="22" fill="#2a2620" />
      <rect x={baseX + 20} y={topY - 32} width="36" height="2" fill="rgba(255,255,255,.18)" />
      {/* sala de máquinas */}
      <rect x={baseX + buildingW - 80} y={topY - 26} width="50" height="16" fill="#2e2a23" />
      <rect x={baseX + buildingW - 80} y={topY - 26} width="50" height="1.5" fill="rgba(255,255,255,.15)" />
      {/* antena con luz roja */}
      <line
        x1={baseX + buildingW - 30}
        y1={topY - 8}
        x2={baseX + buildingW - 30}
        y2={topY - 56}
        stroke="#1a1a1e"
        strokeWidth="1.5"
      />
      <circle cx={baseX + buildingW - 30} cy={topY - 56} r="2.2" fill="#E63946" opacity="0.85">
        <animate attributeName="opacity" values="0.85;0.15;0.85" dur="1.6s" repeatCount="indefinite" />
      </circle>
      {/* halo de luz roja del aviso */}
      <circle cx={baseX + buildingW - 30} cy={topY - 56} r="6" fill="rgba(230,57,70,.25)">
        <animate attributeName="r" values="6;9;6" dur="1.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values=".4;0;.4" dur="1.6s" repeatCount="indefinite" />
      </circle>

      {/* Glow rojo sobre la ventana del rescate (humo/peligro) */}
      <ellipse
        cx={baseX + (rescueApt + 0.5) * (buildingW / APTS_PER_FLOOR)}
        cy={topY + rescueFloor * floorH + 20}
        rx="90"
        ry="60"
        fill="url(#smoke-glow)"
        opacity="0.8"
      />
    </g>
  );
}

// ────────────────────────────────────────────────────────────
// Fuegos artificiales / sparks — burst de partículas en la moneda
// nueva cuando llega un aporte. Estilo "streaming celebration".
// ────────────────────────────────────────────────────────────
function SparkBurst({ x, y, seed = 0 }) {
  // 18 partículas distribuidas en arco hacia arriba/lados
  const particles = Array.from({ length: 18 }, (_, i) => {
    const a = ((i / 18) * Math.PI * 2) + (seed % 7) * 0.13; // ángulo
    const dist = 60 + ((i * 7 + seed * 3) % 40);
    const dx = Math.cos(a) * dist;
    const dy = Math.sin(a) * dist - 20; // sesgo hacia arriba
    const colors = ["#f4c869", "#E8A93B", "#fff5d6", "#E63946", "#ffb27e"];
    const color = colors[(i + seed) % colors.length];
    const delay = (i % 6) * 0.04;
    const size = 2 + (i % 3);
    return { dx, dy, color, delay, size, i };
  });

  return (
    <g transform={`translate(${x}, ${y})`} style={{ pointerEvents: "none" }}>
      {/* halo expanding */}
      <circle cx="0" cy="0" r="6" fill="none" stroke="#E8A93B" strokeWidth="2" opacity="0.9">
        <animate attributeName="r" from="6" to="58" dur="0.9s" fill="freeze" />
        <animate attributeName="opacity" from="0.9" to="0" dur="0.9s" fill="freeze" />
      </circle>
      <circle cx="0" cy="0" r="3" fill="none" stroke="#fff5d6" strokeWidth="1.5" opacity="1">
        <animate attributeName="r" from="3" to="40" dur="0.7s" fill="freeze" />
        <animate attributeName="opacity" from="1" to="0" dur="0.7s" fill="freeze" />
      </circle>
      {/* flash central */}
      <circle cx="0" cy="0" r="14" fill="#fff5d6" opacity="0.85">
        <animate attributeName="r" from="14" to="0" dur="0.35s" fill="freeze" />
        <animate attributeName="opacity" from="0.85" to="0" dur="0.35s" fill="freeze" />
      </circle>
      {/* sparks */}
      {particles.map((p) => (
        <g key={p.i}>
          <circle cx="0" cy="0" r={p.size} fill={p.color}>
            <animate
              attributeName="cx"
              from="0"
              to={p.dx}
              dur="1.1s"
              begin={`${p.delay}s`}
              fill="freeze"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.2 0.7 0.4 1"
            />
            <animate
              attributeName="cy"
              from="0"
              to={p.dy + 80}
              dur="1.1s"
              begin={`${p.delay}s`}
              fill="freeze"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.3 0.4 0.7 1"
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.05;0.7;1"
              dur="1.1s"
              begin={`${p.delay}s`}
              fill="freeze"
            />
            <animate
              attributeName="r"
              from={p.size}
              to="0.5"
              dur="1.1s"
              begin={`${p.delay}s`}
              fill="freeze"
            />
          </circle>
        </g>
      ))}
      {/* sparkles texto-emoji-like trails */}
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`s${i}`}
          x1="0" y1="0"
          x2={Math.cos(i * Math.PI / 2 + 0.3) * 36}
          y2={Math.sin(i * Math.PI / 2 + 0.3) * 36 - 8}
          stroke="#fff5d6"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0"
        >
          <animate attributeName="opacity" values="0;1;0" keyTimes="0;0.2;0.6" dur="0.6s" begin={`${i * 0.05}s`} fill="freeze" />
          <animate attributeName="x2" from="0" to={Math.cos(i * Math.PI / 2 + 0.3) * 36} dur="0.4s" begin={`${i * 0.05}s`} fill="freeze" />
          <animate attributeName="y2" from="0" to={Math.sin(i * Math.PI / 2 + 0.3) * 36 - 8} dur="0.4s" begin={`${i * 0.05}s`} fill="freeze" />
        </line>
      ))}
    </g>
  );
}

// ────────────────────────────────────────────────────────────
// Hint label flotante sobre el bombero
// ────────────────────────────────────────────────────────────
function ClimbHint({ x, y, label, sublabel }) {
  return (
    <g transform={`translate(${x + 40}, ${y - 50})`}>
      <line x1="-30" y1="20" x2="-6" y2="20" stroke="#E8A93B" strokeWidth="1" strokeDasharray="2 3" />
      <rect x="-4" y="0" width="138" height="40" rx="8" fill="rgba(11,10,8,.85)" stroke="rgba(232,169,59,.5)" />
      <text x="6" y="16" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#E8A93B" letterSpacing="0.06em">
        EN VIVO
      </text>
      <text x="6" y="32" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700" fill="#faf8f3">
        {label}
      </text>
    </g>
  );
}

// ────────────────────────────────────────────────────────────
// Scene principal
// ────────────────────────────────────────────────────────────
function Scene({ progress = 0.29, lastDonor = null, theme = "night" }) {
  const TOTAL = 28;
  const targetVisible = Math.max(2, Math.round(progress * TOTAL));
  const [visible, setVisible] = useState(targetVisible);
  const prevVisible = useRef(visible);

  // Animar de a una moneda cuando el target sube
  useEffect(() => {
    if (targetVisible === visible) return;
    if (targetVisible > visible) {
      const t = setTimeout(() => setVisible((v) => v + 1), 120);
      return () => clearTimeout(t);
    } else {
      setVisible(targetVisible);
    }
  }, [targetVisible, visible]);

  const coins = useMemo(
    () =>
      Array.from({ length: TOTAL }, (_, i) => {
        const { x, y, tilt } = stairPath(i, TOTAL);
        const variants = ["gold", "copper", "silver", "gold"];
        return { x, y, tilt, variant: variants[i % 4], i };
      }),
    []
  );

  // pasamos el % real a Building para que vaya encendiendo pisos
  const climbProgress = visible / TOTAL;

  const topCoin = coins[Math.min(visible - 1, TOTAL - 1)];

  return (
    <div className="scene">
      <div className="scene-stars" />
      <div className="scene-hud">
        <div className="scene-hud-tag">
          <span className="live" />
          Llevamos {(progress * META_HEIGHT_M).toFixed(1).replace(".", ",")} m de escala
        </div>
        <div className="scene-hud-tag" style={{ background: "rgba(11,10,8,.6)" }}>
          Meta {META_HEIGHT_M} m
        </div>
      </div>

      <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
        <CoinDefs />

        {/* Suelo / vereda */}
        <rect x="0" y="760" width="600" height="40" fill="#08070a" />
        <line x1="0" y1="760" x2="600" y2="760" stroke="rgba(255,255,255,.06)" strokeWidth="1" />

        {/* Edificio */}
        <Building progress={climbProgress} />

        {/* Monedas — render de abajo hacia arriba para layering */}
        {coins.map((c) => {
          const isVisible = c.i < visible;
          const isNew = c.i === visible - 1 && c.i >= prevVisible.current;
          return isVisible ? (
            <Coin
              key={c.i}
              x={c.x}
              y={c.y}
              tilt={c.tilt}
              variant={c.variant}
              index={c.i}
              isNew={c.i === prevVisible.current}
            />
          ) : (
            // huella fantasma de los tramos futuros
            <ellipse
              key={c.i}
              cx={c.x}
              cy={c.y}
              rx="34"
              ry="7"
              fill="none"
              stroke="rgba(232,169,59,.18)"
              strokeWidth="0.8"
              strokeDasharray="2 3"
              transform={`rotate(${c.tilt} ${c.x} ${c.y})`}
            />
          );
        })}

        {/* Burst de partículas cuando llega una nueva donación (estilo streaming) */}
        {lastDonor && (
          <SparkBurst
            key={lastDonor.id}
            x={topCoin.x}
            y={topCoin.y - 2}
            seed={lastDonor.id ? lastDonor.id.length : 0}
          />
        )}

        {/* Hashtag / etiqueta sutil al pie */}
        <text
          x="300"
          y="794"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          letterSpacing="0.2em"
          fill="rgba(232,169,59,.5)"
        >
          #MECANICAPARAQUILPUE
        </text>
      </svg>

      {/* Etiqueta de última donación flotante (HTML, no SVG) */}
      {lastDonor && (
        <div
          key={lastDonor.id}
          style={{
            position: "absolute",
            top: "44%",
            right: "8%",
            background: "rgba(11,10,8,.85)",
            border: "1.5px solid var(--gold)",
            borderRadius: 12,
            padding: "10px 14px",
            color: "#faf8f3",
            backdropFilter: "blur(6px)",
            animation: "donation-glow 1.8s ease-in-out infinite, fadeUp .6s cubic-bezier(.2,.7,.2,1) both",
            maxWidth: 200,
            zIndex: 6,
          }}
        >
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.06em", color: "#E8A93B", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#E8A93B" }} />
            Último aporte
          </div>
          <div style={{ fontFamily: "Manrope, sans-serif", fontSize: 13, fontWeight: 700, marginTop: 4 }}>
            {lastDonor.name}
          </div>
          <div style={{ fontFamily: "Anton, sans-serif", fontSize: 22, color: "#E8A93B", marginTop: 2, letterSpacing: "0.01em" }}>
            {lastDonor.amount}
          </div>

          {/* Confetti burst */}
          <div
            aria-hidden="true"
            style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0, pointerEvents: "none" }}
          >
            {[
              { c: "#E8A93B", dx: -90, dy: -28, dr: -45, d: 0 },
              { c: "#E63946", dx: -68, dy: 22, dr: 30, d: 0.05 },
              { c: "#fff5d6", dx: -55, dy: -42, dr: -20, d: 0.1 },
              { c: "#E8A93B", dx: -36, dy: 28, dr: 45, d: 0.15 },
              { c: "#ffb27e", dx: 100, dy: -22, dr: 25, d: 0 },
              { c: "#E8A93B", dx: 78, dy: 22, dr: -45, d: 0.08 },
              { c: "#fff5d6", dx: 64, dy: -36, dr: 60, d: 0.12 },
              { c: "#E63946", dx: 44, dy: 32, dr: -15, d: 0.18 },
              { c: "#ffb27e", dx: -100, dy: 8, dr: 35, d: 0.22 },
              { c: "#E8A93B", dx: 110, dy: 4, dr: -30, d: 0.2 },
            ].map((p, k) => (
              <span
                key={k}
                style={{
                  position: "absolute",
                  left: 0, top: 0,
                  width: 6, height: 8,
                  borderRadius: 1,
                  background: p.c,
                  animation: `confetti-fly 1.4s cubic-bezier(.2,.7,.2,1) forwards`,
                  animationDelay: `${p.d}s`,
                  "--cx": `${p.dx}px`,
                  "--cy": `${p.dy}px`,
                  "--cr": `${p.dr}deg`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Scene, Coin, Building, SparkBurst, CoinDefs, stairPath });
