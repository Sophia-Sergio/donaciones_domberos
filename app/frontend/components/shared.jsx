/* shared.jsx — Componentes compartidos: contador, progreso, donación, ticker, pagos */

import React from 'react'

const { useState: useStateS, useEffect: useEffectS, useRef: useRefS, useMemo: useMemoS } = React;

// ────────────────────────────────────────────────────────────
// Format helpers
// ────────────────────────────────────────────────────────────
function fmtCLP(n) {
  return n.toLocaleString("es-CL", { maximumFractionDigits: 0 });
}
function fmtCLPshort(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1000).toFixed(0)}K`;
  return `${n}`;
}
// Convierte un monto en CLP a altura que aporta en la escala virtual
// (meta $800M = 60 m = edificio de 20 pisos × 3 m)
const META_CLP    = 800_000_000;
const META_HEIGHT_M = 32;          // alcance real del carro escala mecánica
const FLOORS_TOTAL  = 11;          // ~3 m por piso → 11 pisos

function heightCmFromAmount(amount) {
  return (amount / META_CLP) * META_HEIGHT_M * 100; // cm
}

function fmtHeight(amount) {
  const cm = heightCmFromAmount(amount);
  if (cm < 0.1) {
    const mm = cm * 10;
    if (mm < 0.01) return "<0,01 mm";
    return `${mm.toFixed(2).replace(".", ",")} mm`;
  }
  if (cm < 1)  return `${(cm * 10).toFixed(1).replace(".", ",")} mm`;
  if (cm < 100) {
    const dec = cm < 10 ? 2 : 1;
    return `${cm.toFixed(dec).replace(".", ",")} cm`;
  }
  return `${(cm / 100).toFixed(2).replace(".", ",")} m`;
}

function totalHeightAchieved(raised) {
  // metros totales subidos
  return (raised / META_CLP) * META_HEIGHT_M;
}
function timeAgo(ms) {
  const s = Math.floor(ms / 1000);
  if (s < 60) return `hace ${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `hace ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h}h`;
  return `hace ${Math.floor(h / 24)}d`;
}

// ────────────────────────────────────────────────────────────
// Counter — anima de un valor al siguiente
// ────────────────────────────────────────────────────────────
function AnimatedNumber({ value, duration = 1400, className = "" }) {
  const [display, setDisplay] = useStateS(value);
  const fromRef = useRefS(value);
  const startRef = useRefS(0);
  const rafRef = useRefS(0);

  useEffectS(() => {
    const from = fromRef.current;
    const to = value;
    if (from === to) return;
    startRef.current = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - startRef.current) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = Math.round(from + (to - from) * eased);
      setDisplay(v);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, duration]);

  return <span className={className}>{fmtCLP(display)}</span>;
}

// ────────────────────────────────────────────────────────────
// Big counter block — el contador grande del hero
// ────────────────────────────────────────────────────────────
function MetaCounter({ raised, goal, donors, daysLeft }) {
  const pct = Math.min(100, (raised / goal) * 100);
  const altura = totalHeightAchieved(raised); // metros
  const alturaStr = altura >= 1
    ? `${altura.toFixed(1).replace(".", ",")} m`
    : `${(altura * 100).toFixed(0)} cm`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <div className="kicker">Recaudado de $800.000.000 — meta 32 m de altura</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 4 }}>
          <div className="big-counter tabular">
            <span className="currency">$</span>
            <AnimatedNumber value={raised} />
          </div>
        </div>
      </div>
      <div className="progress">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="stat-row">
        <div>
          <div className="v tabular">{alturaStr}</div>
          <div className="l">altura alcanzada</div>
        </div>
        <div>
          <div className="v tabular">{fmtCLP(donors)}</div>
          <div className="l">aportes</div>
        </div>
        <div>
          <div className="v tabular">{daysLeft}</div>
          <div className="l">días restantes</div>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Métodos de pago disponibles
// ────────────────────────────────────────────────────────────
const PAYMENT_METHODS = [
  { id: "webpay",    name: "Webpay",         sub: "Tarjeta crédito o débito", chip: "WP", brand: "#E60026" },
  { id: "mach",      name: "Mach",           sub: "Transferencia instantánea", chip: "MA", brand: "#0075B6" },
  { id: "mp",        name: "Mercado Pago",   sub: "Tarjeta o saldo MP",       chip: "MP", brand: "#00A0E6" },
  { id: "transfer",  name: "Transferencia",  sub: "Datos bancarios directos", chip: "TR", brand: "#2BAA66" },
  { id: "khipu",     name: "Khipu",          sub: "Transferencia simplificada", chip: "KP", brand: "#7B2CBF" },
  { id: "fpay",      name: "Fpay",           sub: "Pago con QR Falabella",     chip: "FP", brand: "#11A89D" },
];

function PaymentTile({ method, active, onClick }) {
  return (
    <button className={`pay-tile ${active ? "active" : ""}`} onClick={onClick} type="button">
      <span
        className="pay-tile-icon"
        style={{
          background: active ? method.brand : undefined,
          color: active ? "#fff" : undefined,
          borderColor: active ? method.brand : undefined,
        }}
      >
        {method.chip}
      </span>
      <div className="pay-tile-body">
        <div className="name">{method.name}</div>
        <div className="sub">{method.sub}</div>
      </div>
    </button>
  );
}

// ────────────────────────────────────────────────────────────
// DonationPanel — formulario de donación con montos preset
// ────────────────────────────────────────────────────────────
function DonationPanel({ onDonate, compact = false }) {
  const PRESETS = [3000, 5000, 10000, 25000, 50000, 100000, 500000];
  const [amount, setAmount] = useStateS(25000);
  const [custom, setCustom] = useStateS("");
  const [method, setMethod] = useStateS("webpay");
  const [name, setName] = useStateS("");
  const [email, setEmail] = useStateS("");
  const [step, setStep] = useStateS(1); // 1 = monto + método, 2 = datos, 3 = listo
  const [submitting, setSubmitting] = useStateS(false);
  const [error, setError] = useStateS(null);
  const [confirmedAmount, setConfirmedAmount] = useStateS(0);

  const finalAmount = custom ? Math.max(0, parseInt(custom.replace(/\D/g, ""), 10) || 0) : amount;
  const heightLabel = fmtHeight(step === 3 ? confirmedAmount : finalAmount);

  function selectPreset(v) {
    setAmount(v);
    setCustom("");
  }

  async function next() {
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      setSubmitting(true);
      setError(null);
      try {
        await onDonate?.({
          amount: finalAmount,
          method,
          name: name || "Aporte anónimo",
          email,
        });
        setConfirmedAmount(finalAmount);
        setStep(3);
      } catch (e) {
        setError(e?.message || "No pudimos procesar tu aporte. Intenta nuevamente.");
      } finally {
        setSubmitting(false);
      }
    }
  }

  function reset() {
    setStep(1);
    setName("");
    setEmail("");
    setCustom("");
    setAmount(25000);
    setError(null);
  }

  return (
    <div className="card-elev" style={{ padding: compact ? 20 : 28, position: "relative", overflow: "hidden" }}>
      {/* Step indicator */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div className="eyebrow"><span className="dot" />Hacer aporte</div>
        <div style={{ display: "flex", gap: 4 }}>
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              style={{
                width: 24, height: 3, borderRadius: 999,
                background: s <= step ? "var(--gold)" : "var(--line-2)",
                transition: "background-color .3s"
              }}
            />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <label className="kicker" style={{ marginBottom: 10, display: "block" }}>Elige un monto</label>
            <div className="amount-grid">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`amount-chip ${!custom && amount === p ? "active" : ""}`}
                  onClick={() => selectPreset(p)}
                >
                  ${fmtCLP(p)}
                  <span className="coin-eq">+ {fmtHeight(p)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="kicker" style={{ marginBottom: 8, display: "block" }}>O escribe tu monto</label>
            <div className="field-wrap">
              <span className="field-prefix">$</span>
              <input
                type="text"
                inputMode="numeric"
                value={custom}
                onChange={(e) => setCustom(e.target.value.replace(/\D/g, "") ? fmtCLP(parseInt(e.target.value.replace(/\D/g, ""), 10)) : "")}
                placeholder="Monto libre"
                className="field field-amount"
              />
            </div>
          </div>

          {/* Equivalencia en metros, prominente */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 12,
              background: "var(--accent-soft)",
              border: "1px solid var(--gold)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div>
              <div className="kicker" style={{ marginBottom: 4 }}>Tu aporte equivale a</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 32, color: "var(--gold)", lineHeight: 1, letterSpacing: "-0.005em" }}>
                {heightLabel}
              </div>
              <div style={{ fontSize: 11.5, color: "var(--fg-mute)", marginTop: 4 }}>
                de los 32 m de alcance del carro
              </div>
            </div>
            <div style={{ textAlign: "right", fontSize: 11, color: "var(--fg-dim)", lineHeight: 1.5, maxWidth: 140 }}>
              meta visual: <b style={{ color: "var(--fg)" }}>32 m</b> · alcance real de la escala mecánica
            </div>
          </div>

          <div>
            <label className="kicker" style={{ marginBottom: 10, display: "block" }}>Método de pago</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {PAYMENT_METHODS.map((m) => (
                <PaymentTile key={m.id} method={m} active={method === m.id} onClick={() => setMethod(m.id)} />
              ))}
            </div>
          </div>

          <button className="btn btn-primary btn-lg" onClick={next} disabled={finalAmount < 1000}>
            Continuar · ${fmtCLP(finalAmount)}
          </button>
          <div style={{ fontSize: 11.5, color: "var(--fg-dim)", textAlign: "center", lineHeight: 1.5 }}>
            El 100% va directo a la compra del carro escala mecánica.
          </div>
        </div>
      )}

      {step === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <button
            type="button"
            onClick={() => setStep(1)}
            style={{
              background: "transparent", border: "none", color: "var(--fg-mute)",
              fontSize: 12, padding: 0, alignSelf: "flex-start", cursor: "pointer",
              fontFamily: "var(--sans)", display: "flex", alignItems: "center", gap: 4
            }}
          >
            ← Volver
          </button>
          <div>
            <div className="kicker" style={{ marginBottom: 8 }}>Tus datos</div>
            <div style={{ fontSize: 13, color: "var(--fg-mute)", marginBottom: 14 }}>
              Para enviarte tu certificado de aporte. <i>Opcional si prefieres donar anónimamente.</i>
            </div>
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre o empresa (opcional)"
            className="field"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.cl (opcional)"
            className="field"
          />
          <div
            style={{
              padding: 14, borderRadius: 12,
              background: "var(--bg-sunken)", border: "1px solid var(--line)",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: "var(--fg-dim)", textTransform: "uppercase", letterSpacing: ".06em" }}>Total a aportar</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 32, color: "var(--gold)", lineHeight: 1 }}>
                ${fmtCLP(finalAmount)}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "var(--fg-dim)", textTransform: "uppercase", letterSpacing: ".06em" }}>vía</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>
                {PAYMENT_METHODS.find((m) => m.id === method)?.name}
              </div>
            </div>
          </div>
          {error && (
            <div
              role="alert"
              style={{
                padding: "12px 14px", borderRadius: 10,
                background: "rgba(230,57,70,0.10)", border: "1px solid var(--alert)",
                color: "var(--alert)", fontSize: 13, lineHeight: 1.5,
              }}
            >
              {error}
            </div>
          )}
          <button className="btn btn-primary btn-lg" onClick={next} disabled={submitting}>
            {submitting ? "Procesando…" : error ? "Reintentar aporte" : "Confirmar aporte"}
          </button>
        </div>
      )}

      {step === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16, textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 64, lineHeight: 1 }}>
            <svg width="64" height="64" viewBox="0 0 64 64" style={{ margin: "0 auto", display: "block" }}>
              <circle cx="32" cy="32" r="30" fill="var(--gold)" />
              <path d="M 18 32 L 28 42 L 46 22" stroke="#0b0a08" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h3 style={{ fontFamily: "var(--display)", fontSize: 28, margin: 0, textTransform: "uppercase", lineHeight: 1 }}>
              ¡Llegaste más alto!
            </h3>
            <p style={{ fontSize: 14, color: "var(--fg-mute)", margin: "12px auto 0", maxWidth: 280 }}>
              Tu aporte de <b style={{ color: "var(--fg)" }}>${fmtCLP(confirmedAmount)}</b> subió la escala
              <b style={{ color: "var(--gold)" }}> {heightLabel}</b> más cerca de los 32 m de alcance.
            </p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={reset}>
            Hacer otro aporte
          </button>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Ticker — feed en vivo de aportes
// ────────────────────────────────────────────────────────────
function LiveTicker({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="ticker">
      <div className="ticker-track">
        {doubled.map((d, i) => (
          <div className="ticker-item" key={i}>
            <span className="amt">${fmtCLP(d.amount)}</span>
            <span className="dot">·</span>
            <b>{d.name}</b>
            <span style={{ color: "var(--fg-dim)" }}>desde {d.from}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Live donations table (la lista detallada)
// ────────────────────────────────────────────────────────────
function LiveDonations({ items, now }) {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 140px 110px 130px", padding: "14px 20px", borderBottom: "1px solid var(--line)", alignItems: "center" }}>
        <div className="kicker">Aporte</div>
        <div className="kicker">Método</div>
        <div className="kicker" style={{ textAlign: "right" }}>Monto</div>
        <div className="kicker" style={{ textAlign: "right" }}>Hace</div>
      </div>
      {items.map((d, i) => {
        const isNew = i === 0;
        return (
          <div
            key={d.id}
            className={`donation-row ${isNew ? "is-new" : ""}`}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 140px 110px 130px",
              padding: "16px 20px",
              borderBottom: i < items.length - 1 ? "1px solid var(--line)" : "none",
              alignItems: "center",
              transition: "background-color .8s",
            }}
          >
            {/* Confetti burst */}
            {isNew && (
              <div className="donation-confetti" key={`conf-${d.id}`} aria-hidden="true">
                {[
                  { c: "#E8A93B", dx: -80, dy: -22, dr: -45, d: 0 },
                  { c: "#E63946", dx: -68, dy: 14, dr: 30, d: 0.05 },
                  { c: "#fff5d6", dx: -55, dy: -32, dr: -20, d: 0.1 },
                  { c: "#E8A93B", dx: -36, dy: 22, dr: 45, d: 0.15 },
                  { c: "#ffb27e", dx: 84, dy: -18, dr: 25, d: 0 },
                  { c: "#E8A93B", dx: 72, dy: 18, dr: -45, d: 0.08 },
                  { c: "#fff5d6", dx: 56, dy: -28, dr: 60, d: 0.12 },
                  { c: "#E63946", dx: 40, dy: 24, dr: -15, d: 0.18 },
                  { c: "#E8A93B", dx: -100, dy: -8, dr: -30, d: 0.2 },
                  { c: "#ffb27e", dx: 96, dy: 6, dr: 60, d: 0.22 },
                ].map((p, k) => (
                  <span
                    key={k}
                    style={{
                      background: p.c,
                      animationDelay: `${p.d}s`,
                      "--cx": `${p.dx}px`,
                      "--cy": `${p.dy}px`,
                      "--cr": `${p.dr}deg`,
                    }}
                  />
                ))}
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: "var(--bg-sunken)", border: "1px solid var(--line)",
                display: "grid", placeItems: "center",
                fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700, color: "var(--fg-mute)"
              }}>
                {d.name.slice(0, 1).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
                  {isNew && <span className="badge-nuevo">¡Nuevo!</span>}
                  <span>{d.name}</span>
                </div>
                {d.message && <div style={{ fontSize: 12, color: "var(--fg-dim)", marginTop: 2, fontStyle: "italic" }}>"{d.message}"</div>}
              </div>
            </div>
            <div style={{ fontSize: 13, color: "var(--fg-mute)" }}>
              {PAYMENT_METHODS.find((m) => m.id === d.method)?.name || d.method}
            </div>
            <div style={{ fontFamily: "var(--mono)", fontWeight: 700, color: "var(--gold)", fontSize: 14, textAlign: "right" }}>
              ${fmtCLP(d.amount)}
              <div style={{ fontSize: 10.5, fontWeight: 500, color: "var(--fg-dim)", marginTop: 2 }}>
                + {fmtHeight(d.amount)}
              </div>
            </div>
            <div style={{ fontSize: 12, color: "var(--fg-dim)", textAlign: "right" }}>
              {timeAgo(now - d.at)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// useCampaign — estado simulado de la campaña con donaciones en vivo
// ────────────────────────────────────────────────────────────
const SEED_DONATIONS = [
  { name: "Constructora Pacífico SpA", amount: 5_000_000, from: "Quilpué", method: "transfer", message: null, dt: 3 * 60 * 1000 },
  { name: "María Elena R.",           amount: 25_000,    from: "El Belloto", method: "webpay", message: "Gracias por su valentía", dt: 8 * 60 * 1000 },
  { name: "Anónimo",                  amount: 10_000,    from: "Quilpué", method: "mach", message: null, dt: 14 * 60 * 1000 },
  { name: "Cond. Edif. Las Palmas",   amount: 1_200_000, from: "Quilpué", method: "transfer", message: "De parte de los 84 deptos", dt: 22 * 60 * 1000 },
  { name: "Pedro Andrade O.",         amount: 50_000,    from: "Villa Alemana", method: "khipu", message: null, dt: 45 * 60 * 1000 },
  { name: "Farmacia Don Lucho",       amount: 200_000,   from: "Quilpué Centro", method: "transfer", message: null, dt: 95 * 60 * 1000 },
  { name: "Camila S.",                amount: 5_000,     from: "Quilpué", method: "mach", message: "Para que lleguen más alto ❤️", dt: 130 * 60 * 1000 },
  { name: "Anónimo",                  amount: 100_000,   from: "Belloto Sur", method: "webpay", message: null, dt: 180 * 60 * 1000 },
  { name: "Colegio San Agustín",      amount: 480_000,   from: "Quilpué", method: "transfer", message: "Junta de apoderados", dt: 240 * 60 * 1000 },
  { name: "Juan Carlos M.",           amount: 20_000,    from: "Quilpué", method: "mp", message: null, dt: 320 * 60 * 1000 },
];

// Genera nombres "aleatorios" deterministas para nuevas donaciones
const RANDOM_NAMES = [
  "Catalina V.", "José Miguel P.", "Anónimo", "Familia Soto", "Anónimo",
  "Patricia L.", "Diego A.", "Anónimo", "Rosa Inés H.", "Comité Vecinal",
  "Anónimo", "Felipe O.", "Sra. Bertita", "Ferretería La Estrella", "Anónimo",
];
const RANDOM_FROM = ["Quilpué", "El Belloto", "Villa Alemana", "Quilpué Centro", "Belloto Sur", "Los Pinos"];
const RANDOM_AMOUNTS = [3000, 5000, 10000, 10000, 20000, 25000, 50000, 100000];

// Mapea una donación del backend ({id,name,amount_clp,channel,anonymous,created_at})
// a la forma que consumen los componentes del feed ({id,name,from,amount,method,message,at}).
function mapDonation(d) {
  return {
    id: d.id,
    name: d.name,
    from: d.from || "Quilpué",
    amount: d.amount_clp,
    method: d.channel,
    message: null,
    at: d.created_at ? Date.parse(d.created_at) : Date.now(),
  };
}

// Mapea el medio de pago del prototipo a los canales del backend.
function methodToChannel(method) {
  if (method === "transfer") return "transfer";
  if (method === "company") return "company";
  return "online";
}

function useCampaign({ goal = META_CLP, simulateLive = false } = {}) {
  const [raised, setRaised] = useStateS(0);
  const [goalClp, setGoalClp] = useStateS(goal);
  const [donors, setDonors] = useStateS(0);
  const [donations, setDonations] = useStateS([]);
  const [now, setNow] = useStateS(Date.now());
  const [lastDonor, setLastDonor] = useStateS(null);
  const [status, setStatus] = useStateS("active");

  // tick para "hace X min"
  useEffectS(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // carga inicial desde el API + suscripción al feed en vivo (ActionCable)
  useEffectS(() => {
    let sub;
    let cancelled = false;
    (async () => {
      try {
        const [{ fetchCampaign, fetchDonations }, { subscribeDonations }] = await Promise.all([
          import("../lib/api.js"),
          import("../lib/cable.js"),
        ]);
        const [c, d] = await Promise.all([fetchCampaign(), fetchDonations()]);
        if (cancelled) return;
        setGoalClp(c.goal_clp);
        setRaised(c.raised_clp);
        setDonors(c.donations_count);
        setStatus(c.status);
        setDonations(d.map(mapDonation));
        sub = subscribeDonations({
          onDonation: ({ donation, campaign }) => {
            setRaised(campaign.raised_clp);
            setGoalClp(campaign.goal_clp);
            setStatus(campaign.status);
            setDonors((n) => n + 1);
            setDonations((prev) => {
              if (prev.some((x) => x.id === donation.id)) return prev;
              return [mapDonation(donation), ...prev].slice(0, 40);
            });
            setLastDonor({ id: donation.id, name: donation.name, amount: `$${fmtCLP(donation.amount_clp)}` });
          },
        });
      } catch (e) {
        // backend no disponible: se mantienen los contadores en cero
        // eslint-disable-next-line no-console
        console.error("No se pudo cargar la campaña", e);
      }
    })();
    return () => {
      cancelled = true;
      if (sub) sub.unsubscribe();
    };
  }, []);

  // Registra la donación en el backend; el feed/contador se actualizan vía broadcast.
  async function donate({ amount, name, email, method }) {
    const { postDonation } = await import("../lib/api.js");
    const anonymous = !name || name === "Aporte anónimo";
    await postDonation({
      amount_clp: amount,
      donor_name: anonymous ? null : name,
      anonymous,
      channel: methodToChannel(method),
    });
  }

  return { raised, goal: goalClp, donors, donations, now, lastDonor, donate, status, daysLeft: 142 };
}

export {
  fmtCLP, fmtCLPshort, timeAgo,
  META_CLP, META_HEIGHT_M, FLOORS_TOTAL,
  heightCmFromAmount, fmtHeight, totalHeightAchieved,
  AnimatedNumber, MetaCounter,
  PAYMENT_METHODS, PaymentTile,
  DonationPanel, LiveTicker, LiveDonations,
  useCampaign,
};
