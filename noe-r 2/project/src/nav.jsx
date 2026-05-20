// nav.jsx — Nav, reveal hook, Logo (uses image asset)

const { useState, useEffect, useRef, useCallback } = React;

/* ---------------- reveal-on-scroll ---------------- */
function useReveal() {
  useEffect(() => {
    // ── Split text of .display.reveal elements into words so each can stagger in ──
    // Skip if author opted-in to another reveal style.
    const SKIP_SPLIT = ".reveal--mask, .reveal--blur, .reveal--letter, .reveal--fade, .reveal--slide";
    const splitWordsIn = (root) => {
      if (root.dataset.split === "1") return;
      const walk = (node) => {
        if (node.nodeType === 3) {
          const text = node.textContent;
          if (!text || !text.trim()) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);
          for (const part of parts) {
            if (part === "") continue;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const wrap = document.createElement("span");
              wrap.className = "word";
              const inner = document.createElement("span");
              inner.className = "word-inner";
              inner.textContent = part;
              wrap.appendChild(inner);
              frag.appendChild(wrap);
            }
          }
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1 && !node.classList?.contains("word")) {
          [...node.childNodes].forEach(walk);
        }
      };
      [...root.childNodes].forEach(walk);
      const inners = root.querySelectorAll(".word-inner");
      inners.forEach((w, i) => {
        w.style.animationDelay = `calc(var(--rd, 0ms) + ${i * 55}ms)`;
      });
      root.dataset.split = "1";
    };

    // ── Split text of .reveal--letter elements into individual letters ──
    const splitLettersIn = (root) => {
      if (root.dataset.split === "1") return;
      const walk = (node) => {
        if (node.nodeType === 3) {
          const text = node.textContent;
          if (!text) return;
          const frag = document.createDocumentFragment();
          for (const ch of text) {
            if (ch === " ") {
              frag.appendChild(document.createTextNode(" "));
            } else {
              const span = document.createElement("span");
              span.className = "ltr";
              span.textContent = ch;
              frag.appendChild(span);
            }
          }
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1 && !node.classList?.contains("ltr")) {
          [...node.childNodes].forEach(walk);
        }
      };
      [...root.childNodes].forEach(walk);
      const ltrs = root.querySelectorAll(".ltr");
      ltrs.forEach((l, i) => {
        l.style.animationDelay = `calc(var(--rd, 0ms) + ${i * 28}ms)`;
      });
      root.dataset.split = "1";
    };

    document.querySelectorAll(".display.reveal").forEach((el) => {
      if (el.matches(SKIP_SPLIT)) return;
      splitWordsIn(el);
    });
    document.querySelectorAll(".reveal--letter").forEach(splitLettersIn);

    const els = document.querySelectorAll(".reveal, .reveal--mask, .reveal--blur, .reveal--letter, .reveal--fade, .reveal--slide");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------------- logo (image mark + wordmark) ---------------- */
function Logo({ size = 38, dark = true }) {
  // dark=true → render on dark bg → use white-NR-on-black logo
  // Use blend-mode so the image's solid background plate drops out:
  //   - dark nav (black bg) + white-on-black logo → screen → only white NR shows
  //   - light surface + black-on-white logo → multiply → only black NR shows
  const src = dark ? "assets/logo-light.jpg" : "assets/logo-dark.jpg";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <img
        src={src}
        alt="NOE-R"
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "block",
          flexShrink: 0,
          mixBlendMode: dark ? "screen" : "multiply",
        }}
      />
      <span
        style={{
          fontFamily: "var(--sans)",
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: ".42em",
          color: dark ? "var(--ink)" : "#000",
          paddingLeft: 2,
        }}
      >
        NOE-R
      </span>
    </div>
  );
}

/* ---------------- nav ---------------- */
const PAGES = [
  ["index.html", "Home", "home"],
  ["products.html", "Products", "products"],
  ["about.html", "About", "about"],
  ["contact.html", "Contact", "contact"],
];

function Nav({ active, cart = 0, transparent = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(0,0,0,.78)" : "transparent",
          backdropFilter: scrolled ? "blur(16px) saturate(140%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(140%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,.08)" : "1px solid transparent",
          transition: "all 260ms ease",
        }}
      >
        <div
          className="nav-grid"
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "14px 32px",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: 16,
          }}
        >
          <a href="index.html" aria-label="NOE·R home" style={{ justifySelf: "start" }}>
            <Logo />
          </a>

          <nav
            className="nav-links"
            style={{
              display: "flex",
              gap: 36,
              justifyContent: "center",
              fontSize: 12,
              letterSpacing: ".22em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            {PAGES.map(([href, label, key]) => (
              <a
                key={key}
                href={href}
                style={{
                  position: "relative",
                  color: active === key ? "var(--ink)" : "var(--muted)",
                  paddingBottom: 4,
                  transition: "color 200ms ease",
                }}
              >
                {label}
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 1,
                    background: "var(--accent)",
                    transform: `scaleX(${active === key ? 1 : 0})`,
                    transformOrigin: "left",
                    transition: "transform 320ms cubic-bezier(.2,.7,.2,1)",
                  }}
                />
              </a>
            ))}
          </nav>

          <div style={{ justifySelf: "end", display: "flex", alignItems: "center", gap: 18 }}>
            <span
              className="nav-cart"
              style={{
                fontSize: 11,
                letterSpacing: ".22em",
                textTransform: "uppercase",
                color: "var(--muted)",
                fontWeight: 500,
                whiteSpace: "nowrap",
              }}
            >
              Bag&nbsp;<span style={{ color: "var(--ink)" }}>({cart})</span>
            </span>
            <button
              className="menu-btn"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              style={{
                display: "none",
                background: "transparent",
                border: 0,
                padding: 6,
                color: "var(--ink)",
              }}
            >
              <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
                <path d="M0 1h22M0 13h14" stroke="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          background: "var(--bg)",
          transform: open ? "translateY(0)" : "translateY(-100%)",
          transition: "transform 480ms cubic-bezier(.2,.7,.2,1)",
          display: "flex",
          flexDirection: "column",
          padding: "18px 24px 32px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Logo />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            style={{
              background: "transparent",
              border: 0,
              padding: 6,
              fontFamily: "var(--mono)",
              fontSize: 12,
              letterSpacing: ".18em",
              textTransform: "uppercase",
              color: "var(--ink)",
            }}
          >
            Close ×
          </button>
        </div>
        <nav style={{ marginTop: "auto", marginBottom: "auto", display: "grid", gap: 20 }}>
          {PAGES.map(([href, label, key]) => (
            <a
              key={key}
              href={href}
              className="display"
              style={{
                fontSize: 64,
                color: active === key ? "var(--ink)" : "var(--muted-2)",
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="eyebrow">Pre-launch · Spring 2026</div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .nav-links { display: none !important; }
          .menu-btn { display: inline-flex !important; }
          .nav-cart { display: none !important; }
        }
      `}</style>
    </>
  );
}

Object.assign(window, { useReveal, Logo, Nav, PAGES });
