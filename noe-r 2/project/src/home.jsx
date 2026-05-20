// home.jsx — Coming Soon hero with video + countdown · monochrome (no red)

const { useState: hS, useEffect: hE, useRef: hR } = React;

function HomeApp() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  hE(() => {applyTheme(t.palette, t.typePair);writeSavedTweaks(t);window.__noerTweaks = t;}, [t]);

  const [cartCount, addToCart] = useCart();
  useReveal();
  const videoRef = hR(null);

  // Load the mp4 as a blob and assign via object-URL.
  // The static server doesn't advertise byte-range support, which makes some
  // browsers refuse to play <video src="…">. Fetching the file fully and
  // handing it to the element as a blob URL sidesteps the range requirement.
  hE(() => {
    const v = videoRef.current;
    if (!v) return;
    let cancelled = false;
    let objectUrl;

    (async () => {
      try {
        const r = await fetch("assets/hero.mp4");
        if (!r.ok) throw new Error("HTTP " + r.status);
        const blob = await r.blob();
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        v.src = objectUrl;
        v.muted = true;
        v.playsInline = true;
        v.loop = true;
        v.load();
        const tryPlay = () => v.play().catch(() => {});
        tryPlay();
      } catch (err) {
        console.warn("hero video failed to load, falling back to image:", err);
      }
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <>
      <CustomCursor enabled={t.customCursor} />
      <Nav active="home" cart={cartCount} />

      <main className="page" data-screen-label="01 Home">
        {/* ---------------- HERO — full-bleed video ---------------- */}
        <section
          style={{
            position: "relative",
            minHeight: "100vh",
            overflow: "hidden",
            display: "grid",
            placeItems: "center",
            padding: "120px 24px 80px",
            background: "#000",
            color: "#fff"
          }}>
          
          {/* Looping silent video */}
          <video
            ref={videoRef}
            className="hero-bg-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="assets/hero-lineup.jpg" />
          
          <div className="hero-veil" aria-hidden="true" />
          <div className="hero-noise" aria-hidden="true" />

          {/* Centered content */}
          <div
            style={{
              position: "relative",
              textAlign: "center",
              zIndex: 2,
              maxWidth: 1100,
              width: "100%"
            }}>
            
            <div
              className="eyebrow reveal accent"
              style={{
                marginBottom: 22,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontWeight: 600,
                color: "#fff"
              }}>
              
              <span
                style={{
                  width: 8,
                  height: 8,
                  background: "#fff",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "pulseDot 1.8s ease-in-out infinite"
                }} />
              
              NOE-R · Online · Pre-launch
            </div>

            <h1
              className="display reveal"
              style={{
                "--rd": "80ms",

                margin: 0,
                color: "#fff",
                textShadow: "0 4px 60px rgba(0,0,0,.4)", fontSize: "150px", textAlign: "center", fontFamily: "\"Permanent Marker\""
              }}>
              
              <em style={{ fontSize: "130px", fontFamily: '"Permanent Marker"' }}>COMING SOON</em>
            </h1>

            {/* Countdown — directly under the heading */}
            <div
              className="reveal"
              style={{
                "--rd": "180ms",
                marginTop: 44,
                display: "flex",
                justifyContent: "center"
              }}>
              
              <Countdown light compact />
            </div>

            <p
              className="reveal"
              style={{
                "--rd": "260ms",
                marginTop: 40,
                color: "rgba(255,255,255,.78)",
                fontSize: 16,
                lineHeight: 1.6,
                maxWidth: 560,
                marginInline: "auto",
                fontWeight: 400
              }}>
              
              Six considered formulas. One quiet ritual. The doors open
              September 21 — be the first inside.
            </p>

            <div
              className="reveal"
              style={{
                "--rd": "340ms",
                marginTop: 36,
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap"
              }}>
              
              <Magnetic>
                <a className="btn" href="contact.html">
                  Join the first 100 <span className="arrow">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn ghost" href="products.html">
                  See the collection
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Scroll cue */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 24,
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "var(--mono)",
              fontSize: 10,
              letterSpacing: ".24em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.55)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              zIndex: 2
            }}>
            
            Scroll
            <span
              style={{
                width: 1,
                height: 40,
                background: "linear-gradient(180deg, rgba(255,255,255,.6), transparent)",
                animation: "kbHint 2.4s ease-in-out infinite"
              }} />
            
          </div>

          <style>{`
            @keyframes kbHint {
              0%, 100% { transform: scaleY(.4); transform-origin: top; opacity: .4; }
              50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
            }
            .hero-bg-video {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              z-index: 0;
              filter: brightness(.85) contrast(1.05);
              pointer-events: none;
            }
          `}</style>
        </section>

        {/* ---------------- MARQUEE (tagline) ---------------- */}
        <Marquee />

        {/* ---------------- WHY THIS BRAND (3 points) ---------------- */}
        <section
          className="value-strip"
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "140px 32px 100px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 56
          }}>
          
          <div style={{ gridColumn: "1 / -1", marginBottom: 24 }}>
            <div className="eyebrow reveal" style={{ marginBottom: 20 }}>
              Why NOE-R
            </div>
            <h2
              className="display reveal--letter"
              style={{ "--rd": "100ms", fontSize: "clamp(40px, 6vw, 88px)", margin: 0, maxWidth: 900 }}>
              
              Less, <em>longer.</em>
            </h2>
          </div>
          {[
          ["01", "Refillable by design", "Every NOE-R vessel is made to return. We refill, you keep the glass — closed-loop from formula to bottle."],
          ["02", "Twelve actives, no fillers", "What's in the bottle is what we'd put on our own skin. Full INCI, full provenance, nothing else."],
          ["03", "Made in small batches", "Direct from the lab to your door. Slow, by intention — and shipped worldwide."]].
          map(([n, title, desc], i) =>
          <div
            key={n}
            className="reveal"
            style={{
              "--rd": `${i * 100}ms`,
              paddingTop: 28,
              borderTop: "1px solid var(--ink)"
            }}>
            
              <div className="eyebrow" style={{ marginBottom: 18 }}>— {n}</div>
              <h3
              style={{
                fontFamily: "var(--serif)",
                fontWeight: 600,
                fontSize: 28,
                margin: "0 0 14px",
                lineHeight: 1.15,
                letterSpacing: "-.01em",
                textTransform: "uppercase"
              }}>
              
                {title}
              </h3>
              <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.65, fontSize: 14 }}>
                {desc}
              </p>
            </div>
          )}
        </section>

        {/* ---------------- TWO TO BEGIN WITH (white section) ---------------- */}
        <section className="section-light" style={{ padding: "60px 32px 140px" }}>
         <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              marginBottom: 48,
              gap: 24,
              flexWrap: "wrap"
            }}>
            
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>The Edit · Begin here</div>
              <h2 className="display reveal--mask" style={{ fontSize: "clamp(40px, 7vw, 96px)", margin: 0 }}>
                Two to <em>begin</em> with.
              </h2>
            </div>
            <Magnetic>
              <a
                href="products.html"
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 12,
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  borderBottom: "1px solid var(--ink)",
                  color: "var(--ink)",
                  paddingBottom: 4,
                  fontWeight: 600
                }}>
                
                All Six →
              </a>
            </Magnetic>
          </div>

          <div
            className="featured-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            
            {PRODUCTS.slice(0, 2).map((p, i) =>
            <a
              key={p.id}
              href="products.html"
              className="reveal product-tile"
              style={{ "--rd": `${i * 140}ms`, display: "block", textDecoration: "none" }}>
              
                <img src={p.img} alt={p.name} className="product-img" />
                <div
                style={{
                  position: "absolute",
                  left: 18,
                  top: 18,
                  fontFamily: "var(--mono)",
                  fontSize: 10,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: "#fff",
                  fontWeight: 600
                }}>
                
                  /{p.id}
                </div>
                <div
                style={{
                  position: "absolute",
                  left: 18,
                  right: 18,
                  bottom: 18,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: 12,
                  color: "#fff"
                }}>
                
                  <div>
                    <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 10,
                      letterSpacing: ".22em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,.7)",
                      marginBottom: 6
                    }}>
                    
                      {p.category} · {p.vol}
                    </div>
                    <h3
                    style={{
                      fontFamily: "var(--serif)",
                      fontWeight: 600,
                      fontSize: 26,
                      margin: 0,
                      lineHeight: 1.1
                    }}>
                    
                      {p.name}
                    </h3>
                  </div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 600 }}>
                    ${p.price}
                  </div>
                </div>
              </a>
            )}
          </div>

          {/* Descriptions below */}
          <div
            className="featured-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 24 }}>
            
            {PRODUCTS.slice(0, 2).map((p) =>
            <p
              key={p.id}
              className="reveal reveal--fade"
              style={{
                margin: 0,
                color: "var(--muted)",
                fontSize: 14,
                lineHeight: 1.65,
                maxWidth: 480
              }}>
              
                {p.desc}
              </p>
            )}
          </div>
         </div>
        </section>

        {/* ---------------- NOTE FROM THE LAB ---------------- */}
        <section
          style={{
            background: "var(--bg)",
            color: "var(--ink)",
            padding: "140px 32px",
            borderTop: "1px solid var(--ink)",
            position: "relative"
          }}>
          
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div className="eyebrow reveal" style={{ marginBottom: 36 }}>
              A note from the lab
            </div>
            <p
              className="display reveal"
              style={{
                "--rd": "120ms",
                fontSize: "clamp(28px, 4.4vw, 60px)",
                lineHeight: 1.15,
                margin: 0,
                fontWeight: 400
              }}>
              
              We don't believe in <em>everything.</em> We believe in six bottles,
              the ritual of returning to them, and the kind of skin that comes
              from doing less, longer. —{" "}
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontStyle: "normal",
                  fontSize: 14,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: "var(--ink)",
                  fontWeight: 800
                }}>
                
                N·R, Founder
              </span>
            </p>
          </div>
        </section>
      </main>

      <NextPage from="home" />
      <Footer />
      <TweaksPanelHost t={t} setTweak={setTweak} />

      <style>{`
        @media (max-width: 900px) {
          .featured-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .value-strip { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </>);

}

window.HomeApp = HomeApp;