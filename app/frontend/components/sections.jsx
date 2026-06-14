/* sections.jsx — Secciones del landing: TopBar, Hero, SabíasQue, CómoDonar, EnVivo, Empresas, FAQ, Footer */

import React from 'react'
import {
  fmtCLP,
  MetaCounter,
  DonationPanel,
  LiveDonations,
  LiveTicker,
} from './shared.jsx'
import { Scene } from './scene.jsx'

// ──────────────────────────────────────────────────────────────────
// TopBar
// ──────────────────────────────────────────────────────────────────
function TopBar({ onDonate }) {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="brand" href="#top">
          <span className="brand-text">
            Bomberos Quilpué
            <small>Campaña #MecánicaParaQuilpué</small>
          </span>
        </a>
        <nav className="topnav">
          <a href="#por-que">Por qué</a>
          <a href="#como">Cómo donar</a>
          <a href="#en-vivo">En vivo</a>
          <a href="#compartir">Compartir</a>
          <a href="#empresas">Empresas</a>
          <a href="#faq">Preguntas</a>
        </nav>
        <button className="topbar-cta" onClick={onDonate}>Donar ahora</button>
      </div>
    </header>
  );
}

// ──────────────────────────────────────────────────────────────────
// Hero — variante nocturna (cinemática)
// ──────────────────────────────────────────────────────────────────
function HeroNight({ campaign, onScrollTo, theme = "night" }) {
  const pct = campaign.raised / campaign.goal;
  return (
    <section id="top" style={{ paddingTop: 48, paddingBottom: 80 }}>
      <div className="wrap">
        <div
          className="hero-grid"
          style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 56, alignItems: "center" }}
        >
          {/* Columna izquierda — copy */}
          <div className="fade-up">
            <div className="eyebrow" style={{ marginBottom: 22 }}>
              <span className="dot" />
              Campaña activa · meta $800.000.000
            </div>
            <h1
              style={{
                fontFamily: "var(--display)", textTransform: "uppercase",
                fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 0.95,
                margin: "0 0 28px", maxWidth: 640, letterSpacing: 0,
              }}
            >
              Con tu aporte <em style={{ fontFamily: "var(--script)", color: "var(--gold)", textTransform: "none", fontStyle: "normal" }}>llegaremos</em> más alto
            </h1>
            <p className="lead" style={{ marginBottom: 20, fontSize: 18 }}>
              Quilpué no tiene una escala mecánica. Desde el año 2014, los bomberos voluntarios
              atienden emergencias <span style={{ color: "var(--alert)", fontWeight: 700 }}>sin cobertura aérea</span>.
              Han pasado más de 10 años y la ciudad sigue creciendo en pisos.
            </p>
            <p className="lead" style={{ marginBottom: 20 }}>
              Tu donación va <span className="accent">directamente</span> a la adquisición de un carro
              escala telescópica de <strong>32 metros</strong> — una herramienta crítica para rescatar
              personas en altura, controlar incendios industriales que requieren gran caudal de agua a
              distancia, asistir trabajos en techos y, también, rescatar animales atrapados en zonas
              elevadas.
            </p>
            <p className="lead" style={{ marginBottom: 32 }}>
              Devolverle a Quilpué la capacidad de responder donde hoy no llegamos.
            </p>

            <MetaCounter
              raised={campaign.raised}
              goal={campaign.goal}
              donors={campaign.donors}
              daysLeft={campaign.daysLeft}
            />

            <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <button className="btn btn-primary btn-lg" onClick={() => onScrollTo("como")}>
                Donar ahora
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => onScrollTo("por-que")}>
                ¿Por qué importa? ↓
              </button>
            </div>
          </div>

          {/* Columna derecha — la escena */}
          <div className="fade-up delay-1">
            <Scene
              progress={pct}
              lastDonor={campaign.lastDonor}
              theme="night"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// Hero — variante documental (modo día, editorial)
// ──────────────────────────────────────────────────────────────────
function HeroDay({ campaign, onScrollTo, theme = "day" }) {
  const pct = campaign.raised / campaign.goal;
  return (
    <section id="top" style={{ paddingTop: 48, paddingBottom: 64 }}>
      <div className="wrap">
        <div className="fade-up" style={{ textAlign: "center", marginBottom: 32 }}>
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            <span className="dot" />
            Cuerpo de Bomberos de Quilpué · Fundado 1925
          </div>
        </div>

        <div className="fade-up" style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <h1
            style={{
              fontFamily: "var(--display)", textTransform: "uppercase",
              fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.95,
              margin: 0, maxWidth: 720, textAlign: "center", letterSpacing: 0,
            }}
          >
            Con tu aporte <em style={{ fontFamily: "var(--script)", color: "var(--gold)", textTransform: "none", fontStyle: "normal" }}>llegaremos</em> más alto
          </h1>
        </div>

        <p className="lead fade-up delay-1" style={{ margin: "0 auto 56px", textAlign: "center", fontSize: 19, maxWidth: 680 }}>
          Quilpué no tiene escala mecánica desde hace más de una década. Una ciudad de
          <strong> más de 350.000 personas</strong> depende hoy del apoyo de comunas vecinas.
        </p>

        <div
          className="hero-grid fade-up delay-2"
          style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 40, alignItems: "stretch" }}
        >
          <div>
            <Scene progress={pct} lastDonor={campaign.lastDonor} theme="day" />
          </div>
          <div className="card-elev" style={{ padding: 32, display: "flex", flexDirection: "column", gap: 24, justifyContent: "center" }}>
            <MetaCounter
              raised={campaign.raised}
              goal={campaign.goal}
              donors={campaign.donors}
              daysLeft={campaign.daysLeft}
            />
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-primary btn-lg" onClick={() => onScrollTo("como")}>
                Donar ahora
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => onScrollTo("por-que")}>
                ¿Por qué importa?
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// ¿Sabías que? — el problema, en datos
// ──────────────────────────────────────────────────────────────────
function SabiasQue() {
  const facts = [
    { v: "10+",     l: "Años sin escala mecánica en Quilpué" },
    { v: "55",      l: "Torres de 10 a 18 pisos en el centro" },
    { v: "32 m",    l: "Alcance del nuevo carro proyectado" },
    { v: "350K",    l: "Personas que dependen del servicio" },
  ];
  return (
    <section id="por-que" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow"><span className="dot" />¿Sabías qué?</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Quilpué <span style={{ color: "var(--alert)" }}>no tiene</span> escala mecánica.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 0,
            borderTop: "1px solid var(--line-2)",
            borderBottom: "1px solid var(--line-2)",
            marginBottom: 64,
          }}
        >
          {facts.map((f, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                padding: "32px 24px",
                borderRight: i < facts.length - 1 ? "1px solid var(--line)" : "none",
                animationDelay: `${i * 0.08}s`,
              }}
            >
              <div className="big-counter tabular" style={{ fontSize: 56 }}>{f.v}</div>
              <div className="kicker" style={{ marginTop: 6, lineHeight: 1.4 }}>{f.l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 56, alignItems: "start" }} className="hero-grid">
          <div>
            <div className="num-card">
              <span className="n">01</span>
              <div>
                <h3>Más de una década sin escala mecánica</h3>
                <p>
                  La Segunda Compañía mantiene la especialidad en altura desde hace más de
                  <strong> 80 años</strong>. Históricamente contó con unidades que daban cobertura a
                  Quilpué y a las comunas vecinas. Hoy, la <strong>especialidad sigue, pero sin material mayor</strong>.
                </p>
              </div>
            </div>
            <div className="num-card">
              <span className="n">02</span>
              <div>
                <h3>Una herramienta para más que altura</h3>
                <p>
                  Una escala mecánica no solo rescata personas en pisos altos. También permite atacar
                  <strong> incendios industriales</strong> que requieren gran caudal de agua a
                  distancia, asistir <strong>trabajos en techos</strong> y <strong>rescates en zonas
                  elevadas</strong> — desde personas atrapadas en obras hasta animales en árboles.
                  Es una capacidad operativa que hoy Quilpué simplemente no tiene.
                </p>
              </div>
            </div>
            <div className="num-card">
              <span className="n">03</span>
              <div>
                <h3>La ayuda más cercana llega tarde</h3>
                <p>
                  Quilpué depende hoy de escalas mecánicas ubicadas en comunas vecinas. En el mejor
                  de los casos, la respuesta supera los <strong>20 minutos</strong> en horario de alta
                  congestión. En un incendio en altura, cada minuto es <em>decisivo</em>.
                </p>
              </div>
            </div>
          </div>
          <div style={{ position: "sticky", top: 100 }}>
            <div className="card" style={{ padding: 28 }}>
              <div className="kicker" style={{ marginBottom: 14 }}>Cobertura aérea en la región</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 22, lineHeight: 1.05, textTransform: "uppercase", marginBottom: 22 }}>
                ¿Qué comunas tienen escala mecánica?
              </div>

              <div style={{ marginBottom: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, fontSize: 11.5, color: "var(--fg-dim)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
                  Provincia de Marga Marga
                </div>
                <CoverageRow city="Limache"        ok note="Tiene escala" />
                <CoverageRow city="Quilpué"        ok={false} note="NO TIENE · esta campaña" />
                <CoverageRow city="Villa Alemana"  ok={false} note="No tiene" />
                <CoverageRow city="Olmué"          ok={false} note="No tiene" />
              </div>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, fontSize: 11.5, color: "var(--fg-dim)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
                  Provincia de Valparaíso (vecinas)
                </div>
                <CoverageRow city="Viña del Mar" ok note="Tiene escala" />
                <CoverageRow city="Valparaíso"   ok note="Tiene escala" />
                <CoverageRow city="Concón"       ok note="Tiene escala" />
              </div>

              <div style={{ marginTop: 22, paddingTop: 16, borderTop: "1px solid var(--line)", fontSize: 12.5, color: "var(--fg-dim)", lineHeight: 1.55 }}>
                Cuando hay una emergencia en altura en Quilpué, dependemos de las unidades de comunas
                vecinas, con tiempos que pueden superar los 20 minutos en horario de alta congestión.
              </div>
            </div>
          </div>
        </div>

        {/* CTA dentro de la sección */}
        <div
          className="card fade-up"
          style={{
            marginTop: 56,
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 18,
            background: "linear-gradient(135deg, rgba(232,169,59,0.12), rgba(230,57,70,0.05))",
            borderColor: "var(--line-2)",
          }}
        >
          <div>
            <div className="kicker" style={{ marginBottom: 6 }}>¿Quieres cambiar esta realidad?</div>
            <div style={{ fontFamily: "var(--display)", fontSize: 26, lineHeight: 1, textTransform: "uppercase" }}>
              Cada aporte <span style={{ color: "var(--gold)" }}>sube</span> la escala unos centímetros más.
            </div>
          </div>
          <a
            href="#como"
            className="btn btn-primary btn-lg"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("como");
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
            }}
          >
            Donar ahora →
          </a>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// Cómo donar — donation panel + métodos
// ──────────────────────────────────────────────────────────────────
function ComoDonar({ campaign }) {
  return (
    <section id="como" style={{ background: "var(--bg-sunken)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow"><span className="dot" />Cómo donar</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Cada moneda <em>cuenta</em>.
          </h2>
        </div>

        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, alignItems: "start" }}>
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
              <BulletPoint
                title="100% transparente"
                text="Cada peso recaudado se publica en el feed en vivo. Los movimientos quedan registrados y auditados por la Junta Nacional de Bomberos."
              />
              <BulletPoint
                title="Datos bancarios oficiales"
                text="Cuerpo de Bomberos de Quilpué · Banco Estado · Cta. Cte. 12345678 · RUT 70.123.456-7 · contacto@bomberosquilpue.cl"
              />
              <BulletPoint
                title="Boleta y certificado"
                text="Las empresas reciben certificado de donación (Ley 19.885). Personas reciben boleta de honor por correo."
              />
              <BulletPoint
                title="Donación recurrente"
                text="¿Quieres aportar todos los meses? Activa el aporte mensual desde Webpay y conviértete en sostenedor."
              />
            </div>

            <div className="card" style={{ padding: 24 }}>
              <div className="kicker" style={{ marginBottom: 12 }}>Datos bancarios</div>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", rowGap: 8, columnGap: 16, fontSize: 14 }}>
                <div style={{ color: "var(--fg-dim)" }}>Razón social</div>
                <div style={{ fontWeight: 600 }}>Cuerpo de Bomberos de Quilpué</div>
                <div style={{ color: "var(--fg-dim)" }}>RUT</div>
                <div style={{ fontWeight: 600, fontFamily: "var(--mono)" }}>70.123.456-7</div>
                <div style={{ color: "var(--fg-dim)" }}>Banco</div>
                <div style={{ fontWeight: 600 }}>Banco Estado</div>
                <div style={{ color: "var(--fg-dim)" }}>Cta. Corriente</div>
                <div style={{ fontWeight: 600, fontFamily: "var(--mono)" }}>12345678</div>
                <div style={{ color: "var(--fg-dim)" }}>Email</div>
                <div style={{ fontWeight: 600 }}>aportes@bomberosquilpue.cl</div>
                <div style={{ color: "var(--fg-dim)" }}>Glosa</div>
                <div style={{ fontWeight: 600, color: "var(--gold)" }}>"Mecánica Para Quilpué"</div>
              </div>
            </div>
          </div>

          <div style={{ position: "sticky", top: 100 }}>
            <DonationPanel onDonate={campaign.donate} />
          </div>
        </div>
      </div>
    </section>
  );
}

function CoverageRow({ city, ok, time, note }) {
  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "8px 0",
        borderBottom: "1px dashed var(--line)",
      }}
    >
      <span
        style={{
          width: 16, height: 16, borderRadius: "50%",
          background: ok ? "var(--gold)" : "transparent",
          border: ok ? "none" : `1.5px solid var(--alert)`,
          display: "grid", placeItems: "center",
          flexShrink: 0,
        }}
      >
        {ok ? (
          <svg width="9" height="9" viewBox="0 0 9 9">
            <path d="M 1.5 4.5 L 3.5 6.5 L 7.5 2" stroke="#0b0a08" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="8" height="8" viewBox="0 0 8 8">
            <line x1="1.5" y1="1.5" x2="6.5" y2="6.5" stroke="var(--alert)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="6.5" y1="1.5" x2="1.5" y2="6.5" stroke="var(--alert)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <div style={{ flex: 1, fontSize: 14, fontWeight: 600, color: ok ? "var(--fg)" : "var(--fg-mute)" }}>
        {city}
      </div>
      <div style={{ fontSize: 11.5, color: ok ? "var(--fg-dim)" : "var(--alert)", fontFamily: "var(--mono)", letterSpacing: "0.02em", textAlign: "right" }}>
        {note || time}
      </div>
    </div>
  );
}

function BulletPoint({ title, text }) {
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
      <div
        style={{
          width: 22, height: 22, borderRadius: "50%",
          background: "var(--accent-soft)", color: "var(--gold)",
          display: "grid", placeItems: "center",
          flexShrink: 0, marginTop: 2,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12">
          <path d="M 2 6 L 5 9 L 10 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: "var(--fg-mute)", lineHeight: 1.55 }}>{text}</div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────
// En vivo — feed y ticker
// ──────────────────────────────────────────────────────────────────
function EnVivo({ campaign }) {
  return (
    <section id="en-vivo">
      <div className="wrap">
        <div className="section-head fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 36 }}>
          <div>
            <div className="eyebrow"><span className="dot" />En vivo</div>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              Los aportes <em>en tiempo real</em>
            </h2>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <div>
              <div className="kicker">Aportes totales</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 28, color: "var(--fg)" }}>{fmtCLP(campaign.donors)}</div>
            </div>
            <div>
              <div className="kicker">Aporte promedio</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 28, color: "var(--fg)" }}>
                ${fmtCLP(Math.round(campaign.raised / campaign.donors))}
              </div>
            </div>
          </div>
        </div>

        <LiveDonations items={campaign.donations.slice(0, 8)} now={campaign.now} />

        <div style={{ marginTop: 56, padding: "24px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          <LiveTicker items={campaign.donations.slice(0, 14)} />
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// Empresas / Condominios
// ──────────────────────────────────────────────────────────────────
function Empresas() {
  const tiers = [
    {
      tier: "Vecino",
      from: "Desde $3.000",
      benefits: ["Tu aporte en el feed en vivo", "Boleta de honor por email", "Certificado digital al final de la campaña"],
      featured: false,
    },
    {
      tier: "Condominio",
      from: "Desde $100.000",
      benefits: ["Capacitación gratuita en autocuidado para residentes", "Plaqueta de reconocimiento en hall", "Visita guiada al cuartel para vecinos", "Tu condominio en el ticker y el feed"],
      featured: true,
    },
    {
      tier: "Empresa",
      from: "Desde $500.000",
      benefits: ["Certificado Ley 21.440 (beneficio tributario)", "Logo en el sitio y agradecimiento institucional", "Auditoría de seguridad gratuita en una sede", "Acceso a charlas de prevención para tu equipo"],
      featured: false,
    },
  ];
  return (
    <section id="empresas" style={{ background: "var(--bg-sunken)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow"><span className="dot" />Empresas, condominios y juntas de vecinos</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            <em>Sumemos</em> en grande.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="hero-grid">
          {tiers.map((t, i) => (
            <div
              key={i}
              className="card fade-up"
              style={{
                padding: 28,
                animationDelay: `${i * 0.08}s`,
                background: t.featured ? "var(--bg-elev)" : "transparent",
                borderColor: t.featured ? "var(--gold)" : "var(--line)",
                position: "relative",
              }}
            >
              {t.featured && (
                <div
                  style={{
                    position: "absolute", top: -10, left: 24,
                    background: "var(--gold)", color: "#0b0a08",
                    padding: "4px 10px", borderRadius: 4,
                    fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase"
                  }}
                >
                  Más elegido
                </div>
              )}
              <h3 className="h-card" style={{ marginBottom: 6 }}>{t.tier}</h3>
              <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: 16, marginBottom: 24 }}>{t.from}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {t.benefits.map((b, j) => (
                  <li key={j} style={{ display: "flex", gap: 10, fontSize: 13.5, color: "var(--fg-mute)", lineHeight: 1.5 }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" style={{ flexShrink: 0, marginTop: 4 }}>
                      <path d="M 2 7 L 6 11 L 12 4" stroke="var(--gold)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <button
                className={t.featured ? "btn btn-primary" : "btn btn-ghost"}
                style={{ width: "100%", marginTop: 24 }}
              >
                Quiero aportar
              </button>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: 40, padding: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontFamily: "var(--display)", fontSize: 24, lineHeight: 1, textTransform: "uppercase", marginBottom: 8 }}>
              ¿Aporte corporativo grande?
            </div>
            <div style={{ fontSize: 14, color: "var(--fg-mute)" }}>
              Conversemos. Equipo institucional de Bomberos Quilpué te atiende personalmente.
            </div>
          </div>
          <a href="mailto:empresas@bomberosquilpue.cl" className="btn btn-primary">
            Hablar con el equipo
          </a>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// Galería — la campaña en redes
// ──────────────────────────────────────────────────────────────────
function Galeria() {
  return (
    <section style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap" }}>
          <div>
            <div className="eyebrow">#MecánicaParaQuilpué</div>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              La campaña <em>en redes</em>
            </h2>
          </div>
          <a className="btn btn-ghost btn-sm" href="https://instagram.com" target="_blank" rel="noopener">
            Síguenos en Instagram →
          </a>
        </div>

        <div className="photo-strip">
          {[
            "Con tu aporte llegaremos más alto",
            "La escala de monedas frente a la iglesia",
            "La escala de monedas hacia la ventana",
          ].map((label, i) => (
            <div className="photo-card" key={i}>
              <div
                style={{
                  aspectRatio: "4 / 5", display: "grid", placeItems: "center",
                  background: "linear-gradient(135deg, rgba(232,169,59,0.12), rgba(230,57,70,0.06))",
                  border: "1px solid var(--line-2)", borderRadius: 12, padding: 24,
                  textAlign: "center", color: "var(--fg-mute)", fontSize: 13, lineHeight: 1.5,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// FAQ
// ──────────────────────────────────────────────────────────────────
function FAQItem({ q, a, open, onClick }) {
  return (
    <div
      style={{
        borderBottom: "1px solid var(--line)",
        padding: "20px 0",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
        <h3 style={{ fontFamily: "var(--display)", fontSize: 22, margin: 0, textTransform: "uppercase", letterSpacing: 0, lineHeight: 1.15, color: open ? "var(--gold)" : "var(--fg)" }}>
          {q}
        </h3>
        <span
          style={{
            width: 28, height: 28, borderRadius: "50%",
            border: "1px solid var(--line-2)",
            display: "grid", placeItems: "center",
            flexShrink: 0,
            color: open ? "var(--gold)" : "var(--fg-mute)",
            transform: open ? "rotate(45deg)" : "rotate(0)",
            transition: "transform .2s, color .2s",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12">
            <line x1="6" y1="2" x2="6" y2="10" stroke="currentColor" strokeWidth="1.5" />
            <line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </div>
      {open && (
        <div
          style={{
            marginTop: 12, fontSize: 14.5, color: "var(--fg-mute)", lineHeight: 1.6,
            maxWidth: "70ch", animation: "fadeUp .3s ease both"
          }}
        >
          {a}
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────
// Confianza y seguridad — antes del FAQ
// ──────────────────────────────────────────────────────────────────
function TrustBadge({ title, body, icon }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div
        style={{
          width: 44, height: 44, borderRadius: 10,
          background: "var(--accent-soft)",
          display: "grid", placeItems: "center",
          flexShrink: 0,
          color: "var(--gold)",
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "var(--display)", fontSize: 18, textTransform: "uppercase", lineHeight: 1.05, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: "var(--fg-mute)", lineHeight: 1.55, maxWidth: 38 + "ch" }}>{body}</div>
      </div>
    </div>
  );
}

function Confianza() {
  const ICONS = {
    shield: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 L20 5 V12 C20 17 16 21 12 22 C8 21 4 17 4 12 V5 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 12 L11 14 L15 10" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    lock: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="10" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 10 V7 a4 4 0 0 1 8 0 v3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    eye: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M2 12 C5 6 9 5 12 5 S19 6 22 12 C19 18 15 19 12 19 S5 18 2 12 Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    receipt: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M6 3 H18 V21 L15 19 L12 21 L9 19 L6 21 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="9" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.8" />
        <line x1="9" y1="13" x2="15" y2="13" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  };

  return (
    <section id="confianza" style={{ background: "var(--bg-sunken)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow">Confianza y seguridad</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Tu aporte llega <em>seguro</em>.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 28,
            marginBottom: 40,
          }}
          className="hero-grid"
        >
          <TrustBadge
            icon={ICONS.lock}
            title="Pago encriptado · Webpay / Flow"
            body="Las transacciones se procesan a través de Webpay (Transbank) y Flow, las pasarelas más seguras de Chile. Tu tarjeta nunca pasa por nuestros servidores: viaja directamente a la pasarela bajo HTTPS y certificado SSL premium."
          />
          <TrustBadge
            icon={ICONS.shield}
            title="Datos protegidos · Ley 21.719"
            body="El sitio cumple con la Ley N° 21.719 de Protección de Datos Personales. Tu información solo se usa para los fines declarados de la campaña. Puedes solicitar la eliminación de tus datos en cualquier momento."
          />
          <TrustBadge
            icon={ICONS.eye}
            title="Cuenta exclusiva y trazable"
            body="Todos los aportes ingresan a una cuenta corriente exclusiva del proyecto, separada del presupuesto operacional del Cuerpo de Bomberos. Cada movimiento se publica en el feed en vivo y se rinde ante el Directorio."
          />
          <TrustBadge
            icon={ICONS.receipt}
            title="Beneficio tributario · Ley 21.440"
            body="Los Cuerpos de Bomberos están incluidos como donatarios elegibles bajo la Ley N° 21.440. Las empresas pueden descontar hasta el 10% del aporte como gasto de su renta líquida imponible. El certificado SII se emite automáticamente."
          />
        </div>

        <div className="card" style={{ padding: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ fontSize: 13, color: "var(--fg-mute)" }}>
            ¿Tienes una duda sobre seguridad, datos o impuestos?{" "}
            <a href="mailto:donaciones@bomberosquilpue.cl" style={{ color: "var(--gold)", textDecoration: "none", fontWeight: 700 }}>
              Escríbenos a donaciones@bomberosquilpue.cl
            </a>
          </div>
          <a href="#legal" className="btn btn-ghost btn-sm">Ver políticas completas →</a>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// FAQ — expandido en 6 categorías
// ──────────────────────────────────────────────────────────────────
const FAQ_DATA = [
  {
    cat: "El proyecto",
    items: [
      ["¿Qué es la campaña #MecanicaParaQuilpue?",
        "Es una campaña de recaudación del Cuerpo de Bomberos de Quilpué para adquirir un carro de escala mecánica — el vehículo que permite a los bomberos llegar a los pisos altos de un edificio en una emergencia."],
      ["¿Por qué Quilpué necesita una escala mecánica?",
        "Quilpué y Villa Alemana son las únicas ciudades importantes de la Provincia de Marga Marga que no cuentan con este equipo. Valparaíso, Viña del Mar y Limache ya tienen. Marga Marga lleva más de una década sin cobertura aérea propia en emergencias."],
      ["¿Qué tan urgente es esto?",
        "Quilpué concentra cerca de 55 torres residenciales de 10 a 18 pisos en su zona céntrica, otras 40 edificaciones de 8 a 12 pisos en Valencia y Paso Hondo, y más de 200 blocks en El Belloto. Sin escala mecánica, ante un incendio en altura los bomberos deben esperar el apoyo de unidades de otras comunas."],
      ["¿A quién protege la escala mecánica?",
        "A toda la Provincia de Marga Marga — Quilpué, Villa Alemana y comunas vecinas. Son más de 294.000 personas que hoy no cuentan con cobertura aérea local."],
    ],
  },
  {
    cat: "El equipo a adquirir",
    items: [
      ["¿Qué tipo de carro van a comprar?",
        "Un carro de escala mecánica certificado bajo norma NFPA 1901, configuración Quint: combina bomba, estanque, escala telescópica de hasta 32 m con monitor elevado, y banco de escalas manuales. Puede alcanzar entre 10 y 11 pisos."],
      ["¿Cuánto cuesta?",
        "Entre $600.000.000 y $800.000.000 CLP dependiendo del modelo, equipamiento y condiciones de importación. La meta de la campaña se fijó en $800.000.000 para cubrir el costo total incluyendo importación, equipamiento complementario y capacitación de la dotación."],
      ["¿Ya tienen el carro elegido?",
        "El proyecto institucional contempla varias alternativas evaluadas técnicamente bajo norma NFPA 1901. La decisión final del modelo se tomará una vez asegurado el financiamiento y según la evaluación final del equipo técnico del Cuerpo de Bomberos."],
      ["¿Cuándo llegaría el carro a Quilpué?",
        "Según el cronograma del proyecto, si la meta se alcanza en octubre 2026, el carro estaría operativo en el cuartel de la Segunda Compañía hacia fines de 2026 o comienzos de 2027."],
    ],
  },
  {
    cat: "Las donaciones",
    items: [
      ["¿Cómo puedo donar?",
        "Directamente en este portal con tarjeta de débito, crédito, prepago, Mercado Pago o transferencia bancaria. La donación mínima es de $3.000 pesos."],
      ["¿Cuál es la donación mínima?",
        "$3.000 pesos. No hay tope máximo."],
      ["¿Puedo donar de forma anónima?",
        "Sí. Al momento de donar puedes elegir aparecer como ‘Anónimo’ o ‘Un quilpueíno’ en el feed de donaciones. Tu identidad nunca se hace pública sin tu consentimiento explícito."],
      ["¿Cómo sé que mi donación llegó?",
        "Recibirás un correo de confirmación inmediato con el monto, la fecha y el avance actual de la meta. Tu aporte también aparece en tiempo real en el feed del portal."],
      ["¿Puedo donar como empresa?",
        "Sí. Las donaciones de empresas tienen beneficio tributario bajo la Ley N° 21.440. Recibes el certificado de donación para el SII en las 24 horas siguientes a la transferencia."],
      ["¿Qué pasa si no se alcanza la meta?",
        "Los fondos se acumulan en una cuenta corriente exclusiva para este proyecto. No hay fecha de vencimiento: el objetivo es adquirir el carro, y la campaña continúa hasta lograrlo."],
      ["¿Cómo sé que el dinero se usa correctamente?",
        "El portal muestra en tiempo real el total recaudado y cada aporte. La cuenta corriente es exclusiva para este proyecto y se rinde ante el Directorio del Cuerpo de Bomberos de Quilpué y la Junta Nacional de Bomberos de Chile."],
    ],
  },
  {
    cat: "Medios de pago",
    items: [
      ["¿Con qué medios de pago puedo donar?",
        "Aceptamos tarjeta de débito RedCompra, tarjeta de crédito (Visa, Mastercard, American Express), tarjeta prepago (MACH, FAN, Cuenta RUT BancoEstado), Mercado Pago y transferencia bancaria directa."],
      ["¿Es seguro pagar con tarjeta en este portal?",
        "Sí. Los pagos se procesan a través de Webpay (Transbank) y Flow — las pasarelas más seguras de Chile. El portal nunca almacena datos de tu tarjeta. Toda la transacción ocurre en un entorno encriptado bajo HTTPS con certificado SSL premium."],
      ["¿Puedo donar por transferencia bancaria?",
        "Sí. Transfiere a la cuenta exclusiva de la campaña y envía el comprobante a donaciones@bomberosquilpue.cl con el asunto ‘Donación [tu nombre]’. Recibirás la confirmación en máximo 24 horas hábiles."],
      ["¿Puedo donar desde el extranjero?",
        "Sí, con tarjeta de crédito internacional o por transferencia. Si el monto supera USD $10.000, se aplican requisitos adicionales de reporte al SII."],
      ["¿Hay comisión por donar?",
        "No. El 100% de tu aporte va al proyecto. Las comisiones de la pasarela de pago son absorbidas por la campaña."],
      ["¿Qué pasa si mi pago falla?",
        "Si el pago no se procesa, no se realiza ningún cargo. Puedes intentarlo nuevamente o contactarnos a donaciones@bomberosquilpue.cl."],
      ["¿Cuánto demora en verse mi donación en el portal?",
        "Pagos con tarjeta y Mercado Pago aparecen en el feed en tiempo real — menos de 1 minuto. Transferencias bancarias aparecen dentro de las 24 horas hábiles siguientes a su acreditación."],
    ],
  },
  {
    cat: "Los bomberos",
    items: [
      ["¿Los bomberos de Quilpué son voluntarios?",
        "Sí. El 100% de los bomberos de Chile son voluntarios — no cobran nada por su servicio."],
      ["¿Cuántas compañías tiene el Cuerpo de Bomberos de Quilpué?",
        "5 compañías más una brigada en formación. La escala mecánica prestará servicio desde el cuartel de la Segunda Compañía y atenderá a toda la provincia."],
      ["¿Cómo puedo contactar a los bomberos?",
        "Emergencias: 132 · Web: www.bomberosquilpue.cl · Campaña: donaciones@bomberosquilpue.cl"],
    ],
  },
  {
    cat: "Cómo ayudar más",
    items: [
      ["¿Cómo puedo ayudar además de donar?",
        "Comparte la campaña. Cada persona que se entera es un potencial donante. Usa el hashtag #MecanicaParaQuilpue en tus redes y suma a tu condominio, junta de vecinos o empresa."],
      ["¿Puedo ver quién ha donado?",
        "Sí. El portal muestra en tiempo real el feed de donaciones con nombres o anónimos según la elección de cada donante."],
      ["No encontré lo que buscaba.",
        "Escríbenos a donaciones@bomberosquilpue.cl o visita www.bomberosquilpue.cl. También puedes llamar al cuartel de la Segunda Compañía."],
    ],
  },
];

function FAQ() {
  const [activeCat, setActiveCat] = React.useState(0);
  const [openIdx, setOpenIdx] = React.useState(0);

  function pickCat(i) {
    setActiveCat(i);
    setOpenIdx(0);
  }

  const items = FAQ_DATA[activeCat].items;

  return (
    <section id="faq">
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow">Preguntas frecuentes</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Antes de <em>donar</em>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 48, alignItems: "start" }} className="hero-grid">
          {/* Categorías */}
          <nav style={{ position: "sticky", top: 100, display: "flex", flexDirection: "column", gap: 4 }}>
            {FAQ_DATA.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => pickCat(i)}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: 8,
                  border: "1px solid",
                  borderColor: activeCat === i ? "var(--gold)" : "transparent",
                  background: activeCat === i ? "var(--accent-soft)" : "transparent",
                  color: activeCat === i ? "var(--fg)" : "var(--fg-mute)",
                  fontFamily: "var(--sans)",
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  transition: "color .15s, background-color .15s, border-color .15s",
                }}
              >
                <span>{c.cat}</span>
                <span style={{ color: "var(--fg-dim)", fontFamily: "var(--mono)", fontSize: 11 }}>
                  {String(c.items.length).padStart(2, "0")}
                </span>
              </button>
            ))}
          </nav>

          {/* Preguntas */}
          <div style={{ borderTop: "1px solid var(--line)" }}>
            {items.map((it, i) => (
              <FAQItem
                key={`${activeCat}-${i}`}
                q={it[0]}
                a={it[1]}
                open={openIdx === i}
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// CTA cierre
// ──────────────────────────────────────────────────────────────────
function CTACierre({ onScrollTo }) {
  return (
    <section style={{ paddingTop: 0, paddingBottom: 80, borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div
          style={{
            position: "relative",
            padding: "72px 48px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(232,169,59,0.10), rgba(230,57,70,0.06))",
            border: "1px solid var(--line-2)",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: 18 }}>
            ¡Súmate a la campaña!
          </div>
          <h2 className="pullquote" style={{ maxWidth: 18 + "ch", margin: "0 auto", marginBottom: 28 }}>
            Con tu aporte <em>llegaremos</em> más alto.
          </h2>
          <button className="btn btn-primary btn-lg" onClick={() => onScrollTo("como")}>
            Quiero ser parte de la escala
          </button>
          <div className="kicker" style={{ marginTop: 16 }}>#MecánicaParaQuilpué</div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// Footer
// ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <a className="brand" href="#top" style={{ marginBottom: 20 }}>
              <span className="brand-text">
                Bomberos Quilpué
                <small>Desde 1925</small>
              </span>
            </a>
            <p style={{ color: "var(--fg-mute)", fontSize: 13.5, lineHeight: 1.6, maxWidth: 32 + "ch", marginTop: 20 }}>
              Cuerpo de Bomberos de Quilpué. Voluntarios al servicio de la comunidad desde 1925.
              5 compañías más una brigada en formación. Una sola misión.
            </p>
          </div>
          <div>
            <h4>Campaña</h4>
            <ul>
              <li><a href="#por-que">¿Por qué importa?</a></li>
              <li><a href="#como">Cómo donar</a></li>
              <li><a href="#en-vivo">Donaciones en vivo</a></li>
              <li><a href="#empresas">Empresas</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li><a href="mailto:aportes@bomberosquilpue.cl">aportes@bomberosquilpue.cl</a></li>
              <li><a href="mailto:empresas@bomberosquilpue.cl">empresas@bomberosquilpue.cl</a></li>
              <li><a href="tel:+56322000000">+56 32 200 0000</a></li>
              <li><a href="#">Cuartel Central, Quilpué</a></li>
            </ul>
          </div>
          <div>
            <h4>Síguenos</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">X (Twitter)</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <div>© 2026 Cuerpo de Bomberos de Quilpué · Personalidad jurídica vigente</div>
          <div>Sitio mantenido por el equipo de campaña #MecánicaParaQuilpué</div>
        </div>
      </div>
    </footer>
  );
}

// ──────────────────────────────────────────────────────────────────
// Legal — Términos, Privacidad, Manejo de Datos
// ──────────────────────────────────────────────────────────────────
function LegalBlock({ title, eyebrow, children }) {
  return (
    <div>
      <div className="kicker" style={{ marginBottom: 10 }}>{eyebrow}</div>
      <h3
        style={{
          fontFamily: "var(--display)",
          fontSize: 24,
          textTransform: "uppercase",
          lineHeight: 1.05,
          margin: "0 0 16px",
          letterSpacing: 0,
        }}
      >
        {title}
      </h3>
      <div style={{ fontSize: 14, color: "var(--fg-mute)", lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}

function Legal() {
  return (
    <section id="legal" style={{ paddingTop: 64, paddingBottom: 64, borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow">Información legal</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Términos, privacidad <em>y datos</em>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }} className="hero-grid">
          <LegalBlock title="Términos y condiciones" eyebrow="Uso del portal">
            <p>
              Este portal es operado por el <strong>Cuerpo de Bomberos de Quilpué</strong>, persona jurídica de derecho privado
              con personalidad jurídica vigente, con el único fin de recaudar fondos para la adquisición de un carro de escala mecánica
              destinado a la Segunda Compañía.
            </p>
            <p>
              Al donar declaras que los fondos provienen de fuentes lícitas y que aceptas la operatoria de la plataforma. Los aportes
              son <strong>irrevocables</strong> y se destinan íntegramente al proyecto. Si por alguna razón el proyecto se reasigna,
              los fondos permanecerán dentro del patrimonio del Cuerpo de Bomberos de Quilpué.
            </p>
            <p>
              El uso del sitio implica la aceptación de estos términos. Los contenidos, marcas, logotipos y piezas gráficas son de
              propiedad de sus respectivos titulares y están protegidos por la legislación chilena de propiedad intelectual.
            </p>
          </LegalBlock>

          <LegalBlock title="Política de privacidad" eyebrow="Tus datos">
            <p>
              Recopilamos solo los datos necesarios para procesar tu aporte y emitir el comprobante o certificado: nombre, RUT
              (cuando lo requiere la pasarela), correo electrónico y monto. <strong>Nunca recibimos los datos de tu tarjeta</strong>:
              esos viajan directamente a Webpay (Transbank) o Flow.
            </p>
            <p>
              Cumplimos con la <strong>Ley N° 21.719 de Protección de Datos Personales</strong>. Tus datos solo se usan para los fines
              declarados en la campaña: confirmación de aporte, emisión de certificado, comunicación de avances. Puedes solicitar el
              acceso, rectificación o eliminación de tus datos escribiendo a{" "}
              <a href="mailto:datos@bomberosquilpue.cl" style={{ color: "var(--gold)" }}>datos@bomberosquilpue.cl</a>.
            </p>
            <p>
              No vendemos ni compartimos tus datos con terceros. Si eliges donar anónimamente, tu nombre nunca se publica en el feed
              ni se entrega a otros. Las cookies usadas son técnicas — necesarias para el funcionamiento del sitio — y de medición
              agregada, sin identificación personal.
            </p>
          </LegalBlock>

          <LegalBlock title="Seguridad y manejo de pagos" eyebrow="Ciberseguridad">
            <p>
              El portal opera bajo <strong>HTTPS con certificado SSL premium</strong>. Toda la información sensible se transmite
              encriptada. La autenticación del panel administrativo usa <strong>doble factor</strong> y los respaldos son diarios.
            </p>
            <p>
              Las transacciones con tarjeta se procesan a través de <strong>Webpay (Transbank)</strong> y <strong>Flow</strong> — ambas
              pasarelas certificadas por la SBIF. Nuestro sitio no almacena ningún dato de tarjeta. Cumplimos con la
              <strong> Ley Marco de Ciberseguridad</strong> en sus aspectos aplicables a portales de donación civil.
            </p>
            <p>
              Si detectas un comportamiento sospechoso o sufres un problema con un pago, escríbenos de inmediato a{" "}
              <a href="mailto:seguridad@bomberosquilpue.cl" style={{ color: "var(--gold)" }}>seguridad@bomberosquilpue.cl</a>
              {" "}o a{" "}
              <a href="mailto:donaciones@bomberosquilpue.cl" style={{ color: "var(--gold)" }}>donaciones@bomberosquilpue.cl</a>.
              Investigamos toda alerta dentro de las 24 horas hábiles.
            </p>
          </LegalBlock>
        </div>

        <div
          className="card"
          style={{
            marginTop: 40,
            padding: 24,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}
        >
          <div>
            <div className="kicker">Última actualización</div>
            <div style={{ fontSize: 13.5, marginTop: 4 }}>Mayo 2026</div>
          </div>
          <div>
            <div className="kicker">Régimen tributario</div>
            <div style={{ fontSize: 13.5, marginTop: 4 }}>Ley N° 21.440</div>
          </div>
          <div>
            <div className="kicker">Protección de datos</div>
            <div style={{ fontSize: 13.5, marginTop: 4 }}>Ley N° 21.719</div>
          </div>
          <div>
            <div className="kicker">Pasarelas</div>
            <div style={{ fontSize: 13.5, marginTop: 4 }}>Webpay · Flow</div>
          </div>
        </div>

        <div style={{ marginTop: 24, fontSize: 12, color: "var(--fg-dim)", lineHeight: 1.55, maxWidth: 80 + "ch" }}>
          La información publicada en este portal tiene carácter informativo. Para asuntos tributarios específicos, te recomendamos
          consultar con tu contador o asesor de confianza. El Cuerpo de Bomberos de Quilpué se reserva el derecho de actualizar
          estos textos cuando corresponda; toda modificación se publica en esta misma página con su fecha.
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// VideoSpotlight — pieza dinámica de la campaña en video
// ──────────────────────────────────────────────────────────────────
function VideoSpotlight() {
  const ref = React.useRef(null);
  const [playing, setPlaying] = React.useState(true);

  React.useEffect(() => {
    const v = ref.current;
    if (!v || typeof v.play !== "function") return;
    // Forzar silencio absoluto pase lo que pase
    v.muted = true;
    v.volume = 0;
    const reMute = () => { v.muted = true; v.volume = 0; };
    v.addEventListener("volumechange", reMute);
    v.addEventListener("play", reMute);
    v.addEventListener("loadeddata", reMute);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("volumechange", reMute);
      v.removeEventListener("play", reMute);
      v.removeEventListener("loadeddata", reMute);
    };
  }, []);

  function togglePlay() {
    const v = ref.current;
    if (!v || typeof v.play !== "function") return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  }

  return (
    <section id="video" style={{ paddingTop: 64, paddingBottom: 96 }}>
      <div className="wrap">
        <div className="section-head fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
          <div>
            <div className="eyebrow">El concepto en movimiento</div>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              Cada moneda, <em>un paso</em> más cerca.
            </h2>
          </div>
          <p style={{ fontSize: 14.5, color: "var(--fg-mute)", maxWidth: 38 + "ch", margin: 0, lineHeight: 1.55 }}>
            La metáfora de la campaña, en acción. Las monedas que aporta la comunidad se convierten
            en la escala que permite llegar a quienes están en altura.
          </p>
        </div>

        <div
          className="fade-up"
          style={{
            position: "relative",
            borderRadius: 24,
            overflow: "hidden",
            border: "1px solid var(--line-2)",
            background: "#000",
            boxShadow: "0 30px 80px -30px rgba(0,0,0,.6)",
            aspectRatio: "16 / 9",
          }}
        >
          <div
            ref={ref}
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              display: "grid",
              placeItems: "center",
              background:
                "radial-gradient(circle at 50% 40%, rgba(232,169,59,0.18), rgba(11,10,8,1) 70%)",
              color: "var(--fg-dim)",
              fontFamily: "var(--mono)",
              fontSize: 12,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Video de campaña próximamente
          </div>

          {/* Cover del sello generación IA — gradiente negro en toda la franja inferior */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0, right: 0, bottom: 0,
              height: "45%",
              background:
                "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.55) 35%, rgba(0,0,0,.95) 75%, rgba(0,0,0,1) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Gradiente sutil para legibilidad de overlay */}
          <div
            style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,.55) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Overlay con título de campaña */}
          <div
            style={{
              position: "absolute",
              left: 28, bottom: 24, right: 28,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 16,
              pointerEvents: "none",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 12px",
                  borderRadius: 999,
                  background: "rgba(11,10,8,.6)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  color: "#fff",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)" }} />
                #MecanicaParaQuilpue
              </div>
              <div
                style={{
                  fontFamily: "var(--display)",
                  fontSize: 36,
                  lineHeight: 1,
                  textTransform: "uppercase",
                  color: "#fff",
                  letterSpacing: 0,
                  textShadow: "0 2px 16px rgba(0,0,0,.5)",
                }}
              >
                Con tu aporte <em style={{ fontFamily: "var(--script)", color: "var(--gold)", textTransform: "none", fontSize: 32 }}>llegaremos</em> más alto.
              </div>
            </div>

            {/* Controles */}
            <div style={{ display: "flex", gap: 10, pointerEvents: "auto" }}>
              <button
                onClick={togglePlay}
                aria-label={playing ? "Pausar video" : "Reproducir video"}
                style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: "rgba(11,10,8,.65)",
                  border: "1px solid rgba(255,255,255,.2)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  cursor: "pointer",
                  display: "grid", placeItems: "center",
                  color: "#fff",
                }}
              >
                {playing ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                    <rect x="3" y="2" width="3" height="10" rx="0.5" />
                    <rect x="8" y="2" width="3" height="10" rx="0.5" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                    <path d="M 3 2 L 12 7 L 3 12 Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────
// Compartir — descarga piezas oficiales + canales de redes
// ──────────────────────────────────────────────────────────────────
function ShareCampaign() {
  const [copied, setCopied] = React.useState(false);
  const url = "https://mecanicaparaquilpue.cl";
  const shareText =
    "En Quilpué los bomberos llegan a todo — menos a los pisos altos. Hoy aporto lo mío para que tengan su nueva escala mecánica. ¿Me acompañas?";

  const PIECES = [
    { src: "assets/post-a.png",      label: "Post · Mensaje principal",  size: "1080×1350",  fmt: "post",   file: "MecanicaParaQuilpue_Post_A.png" },
    { src: "assets/post-b.png",      label: "Post · La escala que falta", size: "1080×1350", fmt: "post",   file: "MecanicaParaQuilpue_Post_B.png" },
    { src: "assets/story-2.jpg",     label: "Historia · La urgencia",     size: "1080×1920", fmt: "story",  file: "MecanicaParaQuilpue_Historia_02.jpg" },
    { src: "assets/story-1.jpg",     label: "Historia · Llamado",         size: "1080×1920", fmt: "story",  file: "MecanicaParaQuilpue_Historia_01.jpg" },
  ];

  function copyMsg() {
    const full = `${shareText}\n\nmecanicaparaquilpue.cl\n#MecanicaParaQuilpue`;
    navigator.clipboard?.writeText(full).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const fullForChannels = `${shareText} mecanicaparaquilpue.cl #MecanicaParaQuilpue`;
  const wa  = `https://wa.me/?text=${encodeURIComponent(fullForChannels)}`;
  const tw  = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareText} #MecanicaParaQuilpue`)}&url=${encodeURIComponent(url)}`;
  const fb  = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const lin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <section id="compartir" style={{ paddingTop: 96, paddingBottom: 96, background: "var(--bg-sunken)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="section-head fade-up">
          <div className="eyebrow"><span className="dot" />Súmate y comparte</div>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            <em>Yo apoyo</em> a los bomberos de Quilpué.
          </h2>
          <p className="lead" style={{ marginTop: 20, maxWidth: "62ch" }}>
            Descarga las piezas oficiales de la campaña y compártelas en tus redes con el hashtag{" "}
            <strong style={{ color: "var(--gold)" }}>#MecanicaParaQuilpue</strong>. Mientras más vecinos
            sepan, más cerca estamos de devolverle a Quilpué la capacidad de responder en altura.
          </p>
        </div>

        {/* Grilla de piezas descargables */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
            marginBottom: 48,
          }}
          className="share-grid"
        >
          {PIECES.map((p, i) => (
            <ShareCard key={i} piece={p} />
          ))}
        </div>

        {/* Canales y mensaje */}
        <div
          className="card-elev"
          style={{ padding: 32, display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 40, alignItems: "stretch" }}
        >
          <div>
            <div className="kicker" style={{ marginBottom: 10 }}>Mensaje listo para copiar</div>
            <div
              style={{
                background: "var(--bg-sunken)",
                border: "1px solid var(--line)",
                borderRadius: 12,
                padding: 18,
                fontSize: 13.5,
                color: "var(--fg-mute)",
                lineHeight: 1.65,
                marginBottom: 14,
                fontFamily: "var(--sans)",
              }}
            >
              "En Quilpué los bomberos llegan a todo — menos a los pisos altos. Hoy aporto lo mío
              para que tengan su nueva escala mecánica. <strong>¿Me acompañas?</strong>"
              <br />
              <span style={{ color: "var(--gold)", fontWeight: 700 }}>#MecanicaParaQuilpue</span>{" "}
              <span style={{ color: "var(--fg-dim)" }}>· mecanicaparaquilpue.cl</span>
            </div>
            <button onClick={copyMsg} className="btn btn-primary">
              {copied ? "¡Copiado! ✓" : "Copiar mensaje + enlace"}
            </button>
          </div>

          <div>
            <div className="kicker" style={{ marginBottom: 12 }}>Compartir directo en</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="share-btn">
                <ShareIcon kind="whatsapp" /><span>WhatsApp</span>
              </a>
              <a href={tw} target="_blank" rel="noopener noreferrer" className="share-btn">
                <ShareIcon kind="x" /><span>X / Twitter</span>
              </a>
              <a href={fb} target="_blank" rel="noopener noreferrer" className="share-btn">
                <ShareIcon kind="facebook" /><span>Facebook</span>
              </a>
              <a href={lin} target="_blank" rel="noopener noreferrer" className="share-btn">
                <ShareIcon kind="linkedin" /><span>LinkedIn</span>
              </a>
            </div>
            <div style={{ fontSize: 12, color: "var(--fg-dim)", lineHeight: 1.55, padding: "10px 12px", background: "var(--accent-soft)", borderRadius: 10 }}>
              <strong style={{ color: "var(--fg)" }}>Tip:</strong> usa el sticker en tus historias de
              Instagram con la mención <strong style={{ color: "var(--gold)" }}>@bomberosquilpue</strong>{" "}
              y te lo republicamos.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShareCard({ piece }) {
  // Aspect ratio cards según formato
  const ratio = piece.fmt === "story" ? "9/16"
              : piece.fmt === "square" ? "1/1"
              : piece.fmt === "banner" ? "16/9"
              : "4/5";
  return (
    <div className="share-card">
      <div className="share-card-preview" style={{ aspectRatio: ratio }}>
        <div
          aria-label={piece.label}
          style={{
            width: "100%", height: "100%", display: "grid", placeItems: "center",
            background: "linear-gradient(135deg, rgba(232,169,59,0.12), rgba(230,57,70,0.06))",
            color: "var(--fg-mute)", fontSize: 12, textAlign: "center", padding: 16, lineHeight: 1.4,
          }}
        >
          {piece.label}
        </div>
        <a
          href={piece.src}
          download={piece.file}
          className="share-card-overlay"
          aria-label={`Descargar ${piece.label}`}
        >
          <span className="share-card-download-pill">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M 7 1 V 9 M 3 6 L 7 10 L 11 6 M 2 12 H 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Descargar
          </span>
        </a>
      </div>
      <div className="share-card-meta">
        <div className="share-card-label">{piece.label}</div>
        <div className="share-card-size">{piece.size}</div>
      </div>
    </div>
  );
}

function ShareIcon({ kind }) {
  const map = {
    whatsapp: <path d="M12 2 C6.5 2 2 6.5 2 12 c0 1.8 .5 3.5 1.4 5 L 2 22 l 5.2 -1.4 c1.5 .8 3.1 1.3 4.8 1.3 c 5.5 0 10 -4.5 10 -10 S 17.5 2 12 2 Z M 8.5 7.5 c .2 -.3 .4 -.4 .6 -.4 c .2 0 .4 0 .5 0 c .2 0 .4 0 .6 .4 c .2 .5 .6 1.5 .7 1.6 c .1 .2 .1 .3 0 .5 c -.1 .2 -.2 .3 -.4 .5 c -.2 .2 -.4 .4 -.5 .6 c -.2 .2 -.3 .3 -.1 .6 c .2 .3 .9 1.4 1.9 2.3 c 1.3 1.1 2.4 1.5 2.7 1.6 c .3 .1 .5 .1 .7 -.1 c .2 -.2 .8 -.9 1 -1.2 c .2 -.3 .4 -.2 .6 -.1 c .3 .1 1.6 .8 1.9 .9 c .3 .2 .5 .2 .6 .4 c .1 .1 .1 .8 -.2 1.5 c -.3 .8 -1.6 1.5 -2.3 1.6 c -.6 .1 -1.3 .1 -2.1 -.1 c -.5 -.2 -1.1 -.4 -1.9 -.7 c -3.3 -1.4 -5.5 -4.8 -5.7 -5 c -.2 -.2 -1.4 -1.8 -1.4 -3.4 c 0 -1.6 .8 -2.4 1.1 -2.7 Z" fill="currentColor" />,
    x: <path d="M 4 4 L 10.5 13 L 4 20 L 6.5 20 L 11.7 14.4 L 15.5 20 L 20 20 L 13.2 10.5 L 19.5 4 L 17 4 L 12 9.3 L 8.5 4 Z" fill="currentColor" />,
    facebook: <path d="M14 22 v -8 h 2.7 l .4 -3.1 H 14 V 8.7 c 0 -.9 .3 -1.5 1.6 -1.5 H 17 V 4.4 c -.3 0 -1.3 -.1 -2.4 -.1 c -2.4 0 -4.1 1.5 -4.1 4.1 v 2.3 H 8 v 3.1 h 2.5 V 22 Z" fill="currentColor" />,
    linkedin: (
      <g fill="currentColor">
        <rect x="3" y="9" width="3.6" height="11" />
        <circle cx="4.8" cy="5.2" r="2" />
        <path d="M 9 9 H 12.5 V 10.6 c .5 -.9 1.6 -1.9 3.5 -1.9 c 3.5 0 4 2.4 4 5.4 V 20 H 16 V 14.7 c 0 -1.3 0 -3 -1.9 -3 c -1.9 0 -2.2 1.5 -2.2 3 V 20 H 9 Z" />
      </g>
    ),
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">{map[kind]}</svg>;
}

export {
  TopBar,
  HeroNight,
  HeroDay,
  SabiasQue,
  VideoSpotlight,
  ComoDonar,
  EnVivo,
  Empresas,
  ShareCampaign,
  Galeria,
  Confianza,
  FAQ,
  Legal,
  CTACierre,
  Footer,
};
