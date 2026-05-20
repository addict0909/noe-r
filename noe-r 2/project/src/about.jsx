// about.jsx — About / values page

const { useState: aS, useEffect: aE } = React;

function AboutApp() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  aE(() => { applyTheme(t.palette, t.typePair); writeSavedTweaks(t); window.__noerTweaks = t; }, [t]);

  const [cartCount] = useCart();
  useReveal();

  return (
    <>
      <CustomCursor enabled={t.customCursor} />
      <Nav active="about" cart={cartCount} />

      <main className="page" data-screen-label="03 About">
        {/* HEADER */}
        <section style={{ padding: "150px 32px 60px", maxWidth: 1440, margin: "0 auto" }}>
          <div className="eyebrow reveal" style={{ marginBottom: 28 }}>
            The Studio — Est. 2026
          </div>
          <h1
            className="display reveal--letter"
            style={{ "--rd": "80ms", fontSize: "clamp(56px, 10vw, 180px)", margin: 0 }}
          >
            We make <em>less,</em>
            <br />
            on purpose.
          </h1>
        </section>

        {/* INTRO */}
        <section
          className="about-intro"
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "40px 32px 120px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "start",
          }}
        >
          <div
            className="reveal"
            style={{ aspectRatio: "4/5", overflow: "hidden", background: "var(--bg-2)" }}
          >
            <img
              src="assets/about-lineup.png"
              alt="NOE-R studio — the complete lineup with formulation notes"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
          <div className="reveal" style={{ "--rd": "120ms", paddingTop: 24 }}>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 300,
                fontSize: 32,
                lineHeight: 1.25,
                margin: 0,
              }}
            >
              NOE·R began with a single, unglamorous observation: a bathroom shelf
              crowded with half-used promises. We wanted the <em>opposite.</em>
            </p>
            <p
              style={{
                marginTop: 28,
                color: "var(--muted)",
                lineHeight: 1.7,
                fontSize: 15,
              }}
            >
              Six bottles you'd actually finish. A ritual you'd keep. Skin that
              quietly improved while no one was watching. Founded by a former
              formulating chemist and a textile designer, NOE·R is what happens
              when a laboratory and a quiet room start trading notes.
            </p>
            <p
              style={{
                marginTop: 18,
                color: "var(--muted)",
                lineHeight: 1.7,
                fontSize: 15,
              }}
            >
              We formulate in small batches, refill what we sell, and have made
              a quiet promise to ourselves not to launch the seventh product.
            </p>
          </div>
        </section>

        {/* VALUES */}
        <section style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto", padding: "100px 32px" }}>
            <h2
              className="display reveal--mask"
              style={{ fontSize: "clamp(40px, 6vw, 88px)", margin: "0 0 72px" }}
            >
              What we <em>keep.</em>
            </h2>
            <div
              className="values-grid"
              style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}
            >
              {[
                ["Slow", "We formulate at the speed of the lab, not the calendar. A new product only ships when it has earned its place."],
                ["Closed", "Every bottle is refillable. Every refill is recyclable. We send empties back to the lab — never to landfill."],
                ["Quiet", "No miracles. No trend ingredients. No marketing claims we couldn't defend in writing."],
                ["Honest", "Full INCI on every bottle. Full provenance on every active. Full price, no flash sales, ever."],
              ].map(([title, desc], i) => (
                <div key={title} className="reveal" style={{ "--rd": `${i * 90}ms` }}>
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 11,
                      letterSpacing: ".18em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      marginBottom: 20,
                    }}
                  >
                    / 0{i + 1}
                  </div>
                  <h3 className="display" style={{ fontSize: 56, margin: "0 0 16px", lineHeight: 1 }}>
                    <em>{title}.</em>
                  </h3>
                  <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 14, lineHeight: 1.6 }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS NUMBERS */}
        <section style={{ maxWidth: 1440, margin: "0 auto", padding: "120px 32px" }}>
          <div className="eyebrow reveal" style={{ marginBottom: 32 }}>
            By the numbers
          </div>
          <div
            className="numbers-row reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 32,
              borderTop: "1px solid var(--ink)",
              paddingTop: 28,
            }}
          >
            {[
              ["6", "products in the line — and only six"],
              ["12+", "months of testing before any launch"],
              ["100%", "refillable vessels, every formula"],
            ].map(([n, l], i) => (
              <div key={n} className="reveal" style={{ "--rd": `${i * 100}ms` }}>
                <div
                  className="display"
                  style={{ fontSize: "clamp(72px, 11vw, 200px)", lineHeight: 1 }}
                >
                  {n}
                </div>
                <div
                  style={{
                    marginTop: 14,
                    color: "var(--muted)",
                    fontSize: 14,
                    maxWidth: 280,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* IMAGE STRIP */}
        <section
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "0 32px 120px",
            display: "grid",
            gridTemplateColumns: "1fr 2fr 1fr",
            gap: 24,
          }}
          className="image-strip"
        >
          <div className="reveal" style={{ aspectRatio: "3/4", alignSelf: "end", overflow: "hidden", background: "var(--bg-2)" }}>
            <img src="assets/about-serum.png" alt="NOE-R Serum — the drop" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div className="reveal" style={{ aspectRatio: "5/4", overflow: "hidden", background: "var(--bg-2)", "--rd": "120ms" }}>
            <img src="assets/about-bench.png" alt="NOE-R — the formulation bench" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div className="reveal" style={{ aspectRatio: "3/4", "--rd": "240ms", alignSelf: "start", marginTop: 60, overflow: "hidden", background: "var(--bg-2)" }}>
            <img src="assets/about-hand.png" alt="NOE-R — in hand" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </section>

        {/* QUOTE */}
        <section style={{ background: "var(--ink)", color: "var(--bg)", padding: "120px 32px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div className="eyebrow reveal" style={{ color: "var(--muted-2)", marginBottom: 28 }}>
              — Noé Renaud, founder
            </div>
            <p
              className="display reveal--blur"
              style={{
                "--rd": "100ms",
                fontSize: "clamp(28px, 4.4vw, 60px)",
                lineHeight: 1.15,
                margin: 0,
                fontWeight: 300,
              }}
            >
              "The best skincare is the bottle you reach for without thinking.
              That's the only metric we trust — <em>did you come back?"</em>
            </p>
          </div>
        </section>
      </main>

      <NextPage from="about" />
      <Footer />
      <TweaksPanelHost t={t} setTweak={setTweak} />

      <style>{`
        @media (max-width: 900px) {
          .about-intro { grid-template-columns: 1fr !important; gap: 48px !important; }
          .values-grid { grid-template-columns: 1fr 1fr !important; gap: 48px !important; }
          .numbers-row { grid-template-columns: 1fr !important; gap: 48px !important; }
          .image-strip  { grid-template-columns: 1fr 1fr !important; }
          .image-strip > :nth-child(3) { display: none; }
        }
        @media (max-width: 560px) {
          .values-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

window.AboutApp = AboutApp;
