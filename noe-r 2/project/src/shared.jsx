// shared.jsx — Footer, Marquee, MagneticButton, CustomCursor, Countdown

const { useState: uS, useEffect: uE, useRef: uR, useCallback: uCb } = React;

/* ---------------- magnetic button ---------------- */
function Magnetic({ children, strength = 0.35, radius = 90, style, ...rest }) {
  const ref = uR(null);
  uE(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e) => {
      if (window.__noerTweaks?.magnetic === false) {
        if (el.style.transform) el.style.transform = "";
        return;
      }
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const max = Math.max(r.width, r.height) / 2 + radius;
      if (dist < max) {
        const t = 1 - dist / max;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.transform = `translate(${dx * strength * t}px, ${dy * strength * t}px)`;
        });
      } else if (el.style.transform) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.transform = "";
        });
      }
    };
    const onLeave = () => {
      el.style.transform = "";
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [strength, radius]);

  return (
    <span
      ref={ref}
      style={{
        display: "inline-block",
        transition: "transform 360ms cubic-bezier(.2,.7,.2,1)",
        ...style
      }}
      {...rest}>
      
      {children}
    </span>);

}

/* ---------------- custom cursor ---------------- */
function CustomCursor({ enabled = true }) {
  uE(() => {
    if (!enabled) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = -100,my = -100;
    let rx = -100,ry = -100;
    let raf = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    };
    const onDown = () => {ring.style.transform += " scale(.85)";};
    const onUp = () => {/* reset via tick */};

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const isInteractive = (el) =>
    el && el.closest("a, button, .magnetic, input, textarea, select, [data-cursor=hover]");

    const onOver = (e) => {
      if (isInteractive(e.target)) {
        dot.classList.add("hover");
        ring.classList.add("hover");
      }
    };
    const onOut = (e) => {
      if (isInteractive(e.target)) {
        dot.classList.remove("hover");
        ring.classList.remove("hover");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      dot.remove();
      ring.remove();
    };
  }, [enabled]);
  return null;
}

/* ---------------- countdown ---------------- */
// Target a launch date in 2026
const LAUNCH_DATE = new Date("2026-09-20T09:00:00Z").getTime();

function Countdown({ light = false, compact = false }) {
  const [now, setNow] = uS(Date.now());
  uE(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, LAUNCH_DATE - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000 % 24);
  const m = Math.floor(diff / 60000 % 60);
  const s = Math.floor(diff / 1000 % 60);

  const pad = (n) => String(n).padStart(2, "0");
  const cells = [
  [pad(d), "Days"],
  [pad(h), "Hours"],
  [pad(m), "Min"],
  [pad(s), "Sec"]];


  const fg = light ? "var(--bg)" : "var(--ink)";
  const sub = light ? "var(--muted-2)" : "var(--muted)";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: compact ? "repeat(4, auto)" : "repeat(4, 1fr)",
        gap: compact ? 18 : 24,
        alignItems: "end"
      }}>
      
      {cells.map(([n, l]) =>
      <div key={l} style={{ display: "grid", gap: 6 }}>
          <div
          className="display"
          style={{ ...{
              fontSize: compact ? 44 : "clamp(56px, 8vw, 128px)",
              lineHeight: 1,
              color: fg,
              fontVariantNumeric: "tabular-nums"
            }, color: "rgb(255, 255, 255)" }}>
          
            {n}
          </div>
          <div
          style={{ ...{
              fontFamily: "var(--mono)",
              fontSize: 10,
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: sub
            }, color: "rgb(173, 173, 173)" }}>
          
            {l}
          </div>
        </div>
      )}
    </div>);

}

/* ---------------- marquee ---------------- */
function Marquee({ words = ["Shop", "Save", "Repeat"], background = "transparent", color }) {
  const run = [];
  for (let i = 0; i < 8; i++) {
    words.forEach((w, j) => {
      run.push(
        <span key={`${i}-${j}`} style={{ display: "inline-flex", alignItems: "center", gap: "3rem", color: "rgb(255, 255, 255)", fontFamily: "sans-serif", flexDirection: "row" }}>
          {w}
          <span
            style={{
              fontFamily: "var(--mono)",
              fontStyle: "normal",
              fontSize: 12,
              color: color === "var(--bg)" ? "var(--muted-2)" : "var(--muted)"
            }}>
            
            ✦
          </span>
        </span>
      );
    });
  }
  return (
    <div
      style={{
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
        overflow: "hidden",
        padding: "22px 0",
        background,
        color: color || "var(--ink)"
      }}>
      
      <div
        className="marquee"
        style={{
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontSize: "clamp(28px, 4.4vw, 60px)",
          fontWeight: 300
        }}>
        
        {run}
      </div>
    </div>);

}

/* ---------------- footer ---------------- */
function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line)",
        padding: "80px 32px 28px",
        background: "var(--bg)",
        marginTop: 80
      }}>
      
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div
          className="display"
          style={{

            lineHeight: 0.9,
            marginBottom: 60, textAlign: "center", fontSize: "100px", fontFamily: "Montserrat"
          }}>
          
          <strong style={{ fontWeight: 800 }}>Shop</strong>{" · "}<span style={{ fontWeight: 300 }}>Save</span>{" · "}<strong style={{ fontWeight: 800 }}>Repeat</strong>
        </div>

        <div
          className="footer-cols"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 32,
            paddingTop: 40,
            borderTop: "1px solid var(--line)",
            fontSize: 13,
            color: "var(--ink-2)"
          }}>
          
          <div style={{ display: "grid", gap: 10 }}>
            <div className="eyebrow">Explore</div>
            <a href="index.html">Home</a>
            <a href="products.html">Products</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            <div className="eyebrow">Customer Care</div>
            <a href="#">Shipping &amp; Returns</a>
            <a href="#">Ingredients Index</a>
            <a href="#">Sustainability</a>
            <a href="#">FAQ</a>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            <div className="eyebrow">Studio</div>
            <div>Online only — shipping worldwide</div>
            <div>Replies in 48 hrs</div>
            <a href="mailto:hello@noe-r.com">hello@noe-r.com</a>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            <div className="eyebrow">Reserve a spot</div>
            <div style={{ color: "var(--muted)", lineHeight: 1.55 }}>
              First access to the launch and ritual notes from the lab.
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.currentTarget.querySelector("input").value = "";
                const ok = e.currentTarget.querySelector(".ok");
                ok.style.opacity = "1";
                setTimeout(() => ok.style.opacity = "0", 2200);
              }}
              style={{
                display: "flex",
                borderBottom: "1px solid var(--ink)",
                paddingBottom: 6,
                marginTop: 4,
                gap: 8
              }}>
              
              <input
                type="email"
                required
                placeholder="your@email.com"
                style={{
                  flex: 1,
                  border: 0,
                  background: "transparent",
                  fontFamily: "var(--sans)",
                  fontSize: 13,
                  outline: "none",
                  padding: "4px 0",
                  color: "var(--ink)"
                }} />
              
              <button
                type="submit"
                aria-label="Subscribe"
                style={{
                  background: "transparent",
                  border: 0,
                  padding: 0,
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: ".18em",
                  textTransform: "uppercase"
                }}>
                
                →
              </button>
            </form>
            <div
              className="ok"
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "var(--ink)",
                opacity: 0,
                transition: "opacity 240ms",
                marginTop: 4
              }}>
              
              ✓ Reserved. À bientôt.
            </div>
            <SocialIcons />
          </div>
        </div>

        <div
          style={{
            marginTop: 60,
            paddingTop: 24,
            borderTop: "1px solid var(--line)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "var(--mono)",
            fontSize: 11,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "var(--muted)",
            flexWrap: "wrap",
            gap: 12
          }}>
          
          <div>© 2026 NOE·R Atelier — All rights reserved.</div>
          <div style={{ display: "flex", gap: 22 }}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .footer-cols { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
        }
        @media (max-width: 520px) {
          .footer-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>);

}

/* ---------------- shared product data ---------------- */
const PRODUCTS = [
{ id: "01", name: "Cloud Cleanse Milk", category: "Cleanser", price: 58, vol: "200 ml",
  img: "assets/product-cleanse-milk.jpg",
  note: "Camellia · Rice bran · Vitamin E",
  desc: "A hydrating, gentle-purifying milk that melts the day away without disturbing the skin's barrier or its mood." },
{ id: "02", name: "Huile TensioLift", category: "Face Oil", price: 168, vol: "30 ml",
  img: "assets/product-tensiolift-oil.jpg",
  note: "LIFT Oléoactif® 5% · Marula · Sea buckthorn",
  desc: "A firming, lifting face oil. Eighteen botanicals, one drop — worn alone for luminosity, or layered to amplify a moisturizer." },
{ id: "03", name: "Skin Barrier Boost", category: "Cream", price: 92, vol: "50 ml",
  img: "assets/product-barrier-boost.jpg",
  note: "Ceramides · Centella · Squalane",
  desc: "A rich, repairing day cream that rebuilds and quietly defends a stressed skin barrier. Velvet finish, no residue." },
{ id: "04", name: "About-You Lip Velvet", category: "Lip Care", price: 38, vol: "8 ml",
  img: "assets/product-rose-stick.jpg",
  note: "Shea butter · Murumuru · Rose wax",
  desc: "A buttery, never-glossy lip balm with the faintest tint of warm rose. We think about you. We thought about your lips." },
{ id: "05", name: "Niacinamide 10 + Zinc 1", category: "Serum", price: 64, vol: "30 ml",
  img: "assets/product-niacinamide-serum.png",
  note: "Niacinamide 10% · Zinc 1% · Hyaluronic complex",
  desc: "A high-strength clarifying serum for visible pores and uneven tone. Daily-use formula, fragrance-free, dermatologically tested." },
{ id: "06", name: "Rouge Velours Lipstick", category: "Lip Couture", price: 42, vol: "3.5 g",
  img: "assets/product-rouge-lipstick.png",
  note: "Matte finish · Buttery glide · 8-hour wear",
  desc: "A satin-matte lipstick in a single, perfectly-pitched red. Cushioned, never dry — the only red you'll keep reaching for." }];



/* ---------------- cart (localStorage) ---------------- */
function useCart() {
  const [cart, setCart] = uS(() => {
    try {
      return JSON.parse(localStorage.getItem("noer.cart") || "[]");
    } catch {return [];}
  });
  uE(() => {
    localStorage.setItem("noer.cart", JSON.stringify(cart));
  }, [cart]);
  const addToCart = (p) => setCart((c) => [...c, p.id]);
  return [cart.length, addToCart];
}

/* ---------------- shared Tweaks defaults ---------------- */
// Each page has its own EDITMODE block; we mirror values via localStorage so
// the look stays consistent when navigating between pages mid-session.

const PALETTES = {
  ink: { bg: "#000000", bg2: "#0a0a0a", bg3: "#161616", ink: "#ffffff", ink2: "#e5e5e5", muted: "#8a8a8a", muted2: "#5c5c5c", line: "#2a2a2a" },
  warm: { bg: "#f6f4ef", bg2: "#efece5", bg3: "#e6e2d8", ink: "#0d0d0c", ink2: "#2a2826", muted: "#74716a", muted2: "#a8a49a", line: "#d9d4c7" },
  gallery: { bg: "#ffffff", bg2: "#f4f4f4", bg3: "#ececec", ink: "#000000", ink2: "#222222", muted: "#7a7a7a", muted2: "#b3b3b3", line: "#e2e2e2" },
  stone: { bg: "#f2f0ee", bg2: "#e6e3df", bg3: "#d8d4cc", ink: "#111110", ink2: "#3a3936", muted: "#7a7670", muted2: "#aaa69e", line: "#d2cdc3" }
};

const TYPE_PAIRINGS = {
  montserrat: { serif: '"Montserrat", system-ui, sans-serif', sans: '"Montserrat", system-ui, sans-serif', italic: false },
  cormorant: { serif: '"Cormorant Garamond", "Times New Roman", serif', sans: '"Manrope", system-ui, sans-serif', italic: true },
  playfair: { serif: '"Playfair Display", "Times New Roman", serif', sans: '"Inter Tight", system-ui, sans-serif', italic: true },
  italiana: { serif: '"Italiana", "Times New Roman", serif', sans: '"Manrope", system-ui, sans-serif', italic: true },
  times: { serif: '"Times New Roman", serif', sans: '"Helvetica Neue", Helvetica, Arial, sans-serif', italic: true }
};

function applyTheme(palette, type) {
  const p = PALETTES[palette] || PALETTES.ink;
  const t = TYPE_PAIRINGS[type] || TYPE_PAIRINGS.montserrat;
  const r = document.documentElement.style;
  r.setProperty("--bg", p.bg);
  r.setProperty("--bg-2", p.bg2);
  r.setProperty("--bg-3", p.bg3);
  r.setProperty("--ink", p.ink);
  r.setProperty("--ink-2", p.ink2);
  r.setProperty("--muted", p.muted);
  r.setProperty("--muted-2", p.muted2);
  r.setProperty("--line", p.line);
  r.setProperty("--serif", t.serif);
  r.setProperty("--sans", t.sans);
  document.documentElement.classList.toggle("serif-italic", !!t.italic);
}

function readSavedTweaks(defaults) {
  try {
    const saved = JSON.parse(localStorage.getItem("noer.tweaks.v2") || "{}");
    return { ...defaults, ...saved };
  } catch {return defaults;}
}
function writeSavedTweaks(values) {
  localStorage.setItem("noer.tweaks.v2", JSON.stringify(values));
}

Object.assign(window, {
  Magnetic, CustomCursor, Countdown, Marquee, Footer,
  PRODUCTS, useCart,
  PALETTES, TYPE_PAIRINGS, applyTheme, readSavedTweaks, writeSavedTweaks,
  LAUNCH_DATE,
  SocialIcons, NextPage
});

/* ---------------- social icons ---------------- */
function SocialIcons() {
  return (
    <div className="social-row" aria-label="Follow NOE-R">
      <a href="https://www.instagram.com/nr.noe.r" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>
        </svg>
      </a>
      <a href="https://www.tiktok.com/@noer.nr02" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.5 3a5.5 5.5 0 0 0 5 3.7v3a8.5 8.5 0 0 1-5-1.6v6.5a6 6 0 1 1-6-6c.3 0 .6 0 .9.1v3.2a2.8 2.8 0 1 0 2 2.7V3h3.1Z"/>
        </svg>
      </a>
      <a href="https://www.facebook.com/share/1FXYvUeBiA/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5H16.7V4.4a22 22 0 0 0-2.4-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.7V21h3.1Z"/>
        </svg>
      </a>
      <a href="https://www.linkedin.com/company/noe-r/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.84v1.6h.05a4.2 4.2 0 0 1 3.78-2.08c4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.84c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.85 1.25-1.85 2.54V21h-4V9.5Z"/>
        </svg>
      </a>
    </div>
  );
}

/* ---------------- next page block ---------------- */
const PAGE_ORDER = [
  { href: "index.html",    label: "Home",     num: "01" },
  { href: "products.html", label: "Products", num: "02" },
  { href: "about.html",    label: "About",    num: "03" },
  { href: "contact.html",  label: "Contact",  num: "04" },
];
function NextPage({ from }) {
  // `from` is one of: "home" | "products" | "about" | "contact"
  const idx = { home: 0, products: 1, about: 2, contact: 3 }[from] ?? 0;
  const next = PAGE_ORDER[(idx + 1) % PAGE_ORDER.length];
  const current = PAGE_ORDER[idx];
  return (
    <a className="next-page reveal--mask" href={next.href} data-screen-label={`Next → ${next.num} ${next.label}`}>
      <div className="next-page__row">
        <div className="next-page__num">
          {current.num} → {next.num}<br/>
          <span style={{ color: "var(--muted-2)" }}>Next chapter</span>
        </div>
        <div className="next-page__title">
          {next.label}.
        </div>
        <div className="next-page__arrow">→</div>
      </div>
    </a>
  );
}