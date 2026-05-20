// contact.jsx — "First 100 Members" reservation form + atelier details

const { useState: cS, useEffect: cE } = React;

function ContactApp() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  cE(() => { applyTheme(t.palette, t.typePair); writeSavedTweaks(t); window.__noerTweaks = t; }, [t]);

  const [cartCount] = useCart();
  const [form, setForm] = cS({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = cS({});
  const [state, setState] = cS("idle"); // idle | sending | sent
  const [memberNumber, setMemberNumber] = cS(0);
  useReveal();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.email.trim()) errs.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Doesn't look quite right";
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setState("sending");
    setTimeout(() => {
      setMemberNumber(Math.floor(7 + Math.random() * 84));
      setState("sent");
    }, 900);
  };

  return (
    <>
      <CustomCursor enabled={t.customCursor} />
      <Nav active="contact" cart={cartCount} />

      <main className="page" data-screen-label="04 Contact · First 100">
        {/* ============ HERO BAND ============ */}
        <section
          style={{
            position: "relative",
            padding: "150px 24px 60px",
            background: "#000",
            color: "#fff",
            overflow: "hidden",
          }}
        >
          {/* Watermark "100" */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-4vw",
              top: "32%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
              userSelect: "none",
              opacity: .14,
            }}
          >
            <div
              className="display"
              style={{
                fontSize: "clamp(280px, 50vw, 880px)",
                lineHeight: .85,
                color: "var(--accent)",
                letterSpacing: "-.06em",
                fontWeight: 800,
              }}
            >
              100.
            </div>
          </div>

          <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative", zIndex: 2 }}>
            <div
              className="eyebrow reveal accent"
              style={{
                marginBottom: 28,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  background: "var(--accent)",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "pulseDot 1.8s ease-in-out infinite",
                }}
              />
              Limited · Pre-launch · Members only
            </div>
            <h1
              className="display reveal--mask"
              style={{
                "--rd": "80ms",
                fontSize: "clamp(64px, 11vw, 200px)",
                margin: 0,
                color: "#fff",
                lineHeight: .92,
              }}
            >
              The first<br /><em className="accent">100 members.</em>
            </h1>
            <p
              className="reveal"
              style={{
                "--rd": "160ms",
                maxWidth: 640,
                marginTop: 32,
                fontSize: 18,
                lineHeight: 1.55,
                color: "rgba(255,255,255,.78)",
              }}
            >
              We are inviting one hundred people to live with the line before it
              ships. Fill the form and unlock <span style={{ color: "var(--accent)", fontWeight: 600 }}>30% off the full
              collection</span> at launch, free engraving on your bottles, and
              a handwritten note from the lab.
            </p>
          </div>
        </section>

        {/* ============ MCQ SECTION — white background ============ */}
        <MCQSection />

        {/* ============ FORM SECTION ============ */}
        <section
          style={{
            background: "var(--bg)",
            padding: "100px 24px 140px",
            borderTop: "1px solid var(--accent)",
          }}
        >
          <div
            className="contact-grid"
            style={{
              maxWidth: 1440,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1.3fr",
              gap: 96,
            }}
          >
            {/* LEFT — perks + atelier */}
            <aside className="reveal" style={{ "--rd": "60ms" }}>
              <div className="eyebrow accent" style={{ marginBottom: 18 }}>What you get</div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 56px",
                  display: "grid",
                  gap: 0,
                }}
              >
                {[
                  ["30% off", "the entire six-product collection at launch"],
                  ["Engraving", "free initials on every NOE-R bottle you order"],
                  ["First access", "48 hours before public reservations open"],
                  ["A note", "handwritten from the lab, signed N·R"],
                ].map(([title, desc], i) => (
                  <li
                    key={title}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: 18,
                      alignItems: "baseline",
                      padding: "18px 0",
                      borderTop: i === 0 ? "1px solid var(--line)" : "0",
                      borderBottom: "1px solid var(--line)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: 10,
                        letterSpacing: ".22em",
                        color: "var(--accent)",
                        fontWeight: 600,
                      }}
                    >
                      /0{i + 1}
                    </span>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--serif)",
                          fontWeight: 700,
                          fontSize: 20,
                          textTransform: "uppercase",
                          letterSpacing: "-.01em",
                          marginBottom: 4,
                        }}
                      >
                        {title}
                      </div>
                      <div style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.55 }}>
                        — {desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>Or write to</div>
                <a
                  href="mailto:hello@noe-r.com"
                  style={{
                    fontFamily: "var(--serif)",
                    fontWeight: 600,
                    fontSize: 22,
                    textTransform: "uppercase",
                    letterSpacing: ".02em",
                    borderBottom: "1px solid var(--ink)",
                    paddingBottom: 2,
                    color: "var(--ink)",
                  }}
                >
                  hello@noe-r.com
                </a>
                <div
                  style={{
                    marginTop: 28,
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    lineHeight: 1.8,
                  }}
                >
                  Online only · No retail<br />
                  Shipping worldwide<br />
                  We reply in 48 hours
                </div>
              </div>
            </aside>

            {/* RIGHT — form / success */}
            <div className="reveal" style={{ "--rd": "200ms" }}>
              {state !== "sent" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 36,
                      gap: 16,
                      flexWrap: "wrap",
                    }}
                  >
                    <h2
                      className="display"
                      style={{ fontSize: "clamp(32px, 4.4vw, 56px)", margin: 0 }}
                    >
                      Claim your <em className="accent">spot.</em>
                    </h2>
                    <MemberCounter />
                  </div>
                  <form onSubmit={submit} noValidate>
                    <Field label="Your name" error={errors.name}>
                      <input
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Cécile Moreau"
                        className={`field-input ${errors.name ? "err" : ""}`}
                      />
                    </Field>

                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="you@domain.com"
                        className={`field-input ${errors.email ? "err" : ""}`}
                      />
                    </Field>

                    <Field label="Phone (optional)">
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+33 1 23 45 67 89"
                        className="field-input"
                      />
                    </Field>

                    <Field label="A note to the lab (optional)">
                      <textarea
                        value={form.message}
                        onChange={set("message")}
                        rows={4}
                        placeholder="A skin concern, a question, a wish for the line…"
                        className="field-input"
                        style={{ resize: "vertical", minHeight: 110, paddingTop: 14, lineHeight: 1.5 }}
                      />
                    </Field>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 32,
                        gap: 12,
                        flexWrap: "wrap",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--mono)",
                          fontSize: 11,
                          letterSpacing: ".18em",
                          textTransform: "uppercase",
                          color: "var(--muted)",
                          fontWeight: 600,
                        }}
                      >
                        Spots are limited · One per person
                      </div>
                      <Magnetic>
                        <button type="submit" className="btn" disabled={state === "sending"}>
                          {state === "sending" ? "Reserving…" : "Reserve my spot"} <span className="arrow">→</span>
                        </button>
                      </Magnetic>
                    </div>
                  </form>
                </>
              )}

              {state === "sent" && (
                <div
                  style={{
                    minHeight: 540,
                    display: "grid",
                    placeItems: "center",
                    textAlign: "center",
                  }}
                >
                  <div>
                    <div
                      className="eyebrow accent"
                      style={{ marginBottom: 18, fontWeight: 600 }}
                    >
                      ✓ Reserved · à bientôt
                    </div>
                    <h2
                      className="display"
                      style={{ fontSize: "clamp(40px, 6vw, 80px)", margin: 0 }}
                    >
                      You're №<em className="accent">{String(memberNumber).padStart(2, "0")}</em>.
                    </h2>
                    <p
                      style={{
                        marginTop: 24,
                        color: "var(--ink-2)",
                        fontSize: 16,
                        lineHeight: 1.6,
                        maxWidth: 520,
                        marginInline: "auto",
                      }}
                    >
                      Welcome to the first hundred, <span style={{ color: "var(--ink)" }}>{form.name.split(" ")[0]}</span>.
                      We'll write to <span style={{ color: "var(--accent)" }}>{form.email}</span> the
                      moment the doors open — your 30% code arrives with the note.
                    </p>
                    <div
                      style={{
                        marginTop: 40,
                        display: "inline-flex",
                        gap: 12,
                        flexWrap: "wrap",
                        justifyContent: "center",
                      }}
                    >
                      <Magnetic>
                        <a href="products.html" className="btn">
                          Browse the collection <span className="arrow">→</span>
                        </a>
                      </Magnetic>
                      <Magnetic>
                        <button
                          onClick={() => {
                            setState("idle");
                            setForm({ name: "", email: "", phone: "", message: "" });
                          }}
                          className="btn ghost"
                        >
                          Refer a friend
                        </button>
                      </Magnetic>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <NextPage from="contact" />
      <Footer />
      <TweaksPanelHost t={t} setTweak={setTweak} />

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
        }
      `}</style>
    </>
  );
}

function MemberCounter() {
  // Soft "filling" indicator — purely illustrative
  const filled = 73; // 73 / 100 spots claimed
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 140,
          height: 4,
          background: "var(--line)",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: filled + "%",
            height: "100%",
            background: "var(--accent)",
          }}
        />
      </div>
      <div
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: ".22em",
          textTransform: "uppercase",
          color: "var(--ink)",
          fontWeight: 600,
        }}
      >
        {filled}/100
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <label
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 4,
        }}
      >
        <span className="eyebrow">{label}</span>
        {error && (
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "var(--warn)",
              fontWeight: 600,
            }}
          >
            {error}
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

window.ContactApp = ContactApp;

/* ============== MCQ SECTION (white bg) ============== */
const MCQS = [
  {
    q: "Are you struggling to find good skincare in Dubai?",
    options: ["Yes — constantly", "Sometimes", "Not really — I've found my brands"],
  },
  {
    q: "What does your skin need most right now?",
    options: ["Hydration", "Barrier repair", "Brightening", "Anti-aging"],
  },
  {
    q: "How often do you swap your routine?",
    options: ["Every season", "Once a year", "I keep what works"],
  },
];

function MCQSection() {
  const [answers, setAnswers] = cS({});
  const allAnswered = Object.keys(answers).length === MCQS.length;

  return (
    <section className="section-light" style={{ padding: "120px 32px", borderTop: "1px solid #fff" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="eyebrow reveal" style={{ marginBottom: 18 }}>
          Tell us about your skin
        </div>
        <h2 className="display reveal--blur" style={{ fontSize: "clamp(36px, 5vw, 72px)", margin: "0 0 56px", maxWidth: 760 }}>
          Three quick <em>questions.</em>
        </h2>

        <div>
          {MCQS.map((mcq, i) => (
            <div className="mcq-card reveal" key={i} style={{ "--rd": `${i * 80}ms` }}>
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  marginBottom: 10,
                }}
              >
                /0{i + 1}
              </div>
              <p className="mcq-q">{mcq.q}</p>
              <div className="mcq-opts">
                {mcq.options.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    className={"mcq-opt" + (answers[i] === opt ? " is-selected" : "")}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: opt }))}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {allAnswered && (
          <div
            className="reveal--fade in"
            style={{
              marginTop: 32,
              padding: "14px 18px",
              border: "1px solid var(--ink)",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              fontFamily: "var(--mono)",
              fontSize: 11,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            ✓ Noted. Reserve below to receive a tailored sample.
          </div>
        )}
      </div>
    </section>
  );
}
