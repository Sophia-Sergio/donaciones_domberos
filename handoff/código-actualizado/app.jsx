/* app.jsx — root: orquesta variantes, tema y estado de campaña */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "variant": "cinematica",
  "theme": "auto",
  "simulateLive": true
}/*EDITMODE-END*/;

function BackToTop() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      aria-label="Volver arriba"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        zIndex: 60,
        width: 52,
        height: 52,
        borderRadius: "50%",
        background: "var(--gold)",
        color: "#0b0a08",
        border: "none",
        cursor: "pointer",
        boxShadow: "0 10px 30px rgba(0,0,0,.4), 0 0 0 1px rgba(232,169,59,.4)",
        display: "grid",
        placeItems: "center",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0) scale(1)" : "translateY(10px) scale(0.85)",
        pointerEvents: show ? "auto" : "none",
        transition: "opacity .25s, transform .25s",
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 19 V5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M5 12 L12 5 L19 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </button>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const campaign = useCampaign({ simulateLive: t.simulateLive });

  // theme: 'auto' usa night para cinemática, day para documental
  const effectiveTheme =
    t.theme === "auto" ? (t.variant === "cinematica" ? "night" : "day") : t.theme;

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 72,
        behavior: "smooth",
      });
    }
  }

  return (
    <div className={`app theme-${effectiveTheme}`}>
      <TopBar onDonate={() => scrollTo("como")} />

      {t.variant === "cinematica" ? (
        <HeroNight campaign={campaign} onScrollTo={scrollTo} theme={effectiveTheme} />
      ) : (
        <HeroDay campaign={campaign} onScrollTo={scrollTo} theme={effectiveTheme} />
      )}

      <SabiasQue />
      <VideoSpotlight />
      <ComoDonar campaign={campaign} />
      <EnVivo campaign={campaign} />
      <Empresas />
      <ShareCampaign />
      <Galeria />
      <Confianza />
      <FAQ />
      <Legal />
      <CTACierre onScrollTo={scrollTo} />
      <Footer />

      <BackToTop />

      <TweaksPanel>
        <TweakSection label="Estilo visual" />
        <TweakRadio
          label="Variante"
          value={t.variant}
          options={[
            { value: "cinematica", label: "Cinemática" },
            { value: "documental", label: "Documental" },
          ]}
          onChange={(v) => setTweak("variant", v)}
        />
        <TweakRadio
          label="Tema"
          value={t.theme}
          options={[
            { value: "auto", label: "Auto" },
            { value: "night", label: "Oscuro" },
            { value: "day", label: "Claro" },
          ]}
          onChange={(v) => setTweak("theme", v)}
        />
        <TweakSection label="Comportamiento" />
        <TweakToggle
          label="Donaciones en vivo (demo)"
          value={t.simulateLive}
          onChange={(v) => setTweak("simulateLive", v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
