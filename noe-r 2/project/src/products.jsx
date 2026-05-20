// products.jsx — Products grid

const { useState: pS, useEffect: pE, useMemo: pM } = React;

function ProductCard({ product, index, addToCart }) {
  const [added, setAdded] = pS(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article
      className="reveal product-card"
      style={{ "--rd": `${index % 3 * 100}ms` }}>
      
      <div className="product-tile" style={{ marginBottom: 20 }}>
        {product.img ?
        <img src={product.img} alt={product.name} className="product-img" /> :

        <div
          className="ph"
          data-label={`Drop image · ${product.name}`}
          style={{ width: "100%", height: "100%" }} />

        }
        <div
          style={{
            position: "absolute",
            left: 14,
            top: 14,
            fontFamily: "var(--mono)",
            fontSize: 10,
            letterSpacing: ".22em",
            textTransform: "uppercase",
            color: product.img ? "var(--accent)" : "var(--muted)",
            fontWeight: 600,
            zIndex: 2
          }}>
          
          — {product.id}
        </div>
        <div
          style={{
            position: "absolute",
            right: 14,
            top: 14,
            fontFamily: "var(--mono)",
            fontSize: 10,
            letterSpacing: ".22em",
            textTransform: "uppercase",
            color: product.img ? "rgba(255,255,255,.75)" : "var(--muted)",
            zIndex: 2
          }}>
          
          {product.vol}
        </div>

        <button
          onClick={handleAdd}
          className="add-btn"
          style={{
            position: "absolute",
            left: 14,
            right: 14,
            bottom: 14,
            background: "var(--accent)",

            border: 0,
            padding: "12px 14px",
            fontFamily: "var(--sans)",
            fontWeight: 600,
            fontSize: 11,
            letterSpacing: ".22em",
            textTransform: "uppercase",
            zIndex: 2, color: "rgb(0, 0, 0)"
          }}>
          
          {added ? "Added to bag ✓" : "Reserve · Add to bag"}
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 12
        }}>
        
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>{product.category}</div>
          <h3
            style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: 26,
              margin: 0,
              lineHeight: 1.1
            }}>
            
            {product.name}
          </h3>
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 13 }}>${product.price}</div>
      </div>
      <p
        style={{
          marginTop: 10,
          color: "var(--muted)",
          fontSize: 13,
          lineHeight: 1.55,
          maxWidth: 360
        }}>
        
        {product.note}
      </p>
    </article>);

}

function ProductsApp() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  pE(() => {applyTheme(t.palette, t.typePair);writeSavedTweaks(t);window.__noerTweaks = t;}, [t]);

  const [cartCount, addToCart] = useCart();
  const [filter, setFilter] = pS("all");
  const [sort, setSort] = pS("curated");
  useReveal();

  const categories = ["all", ...new Set(PRODUCTS.map((p) => p.category.toLowerCase()))];

  const filtered = pM(() => {
    let list = PRODUCTS;
    if (filter !== "all") list = list.filter((p) => p.category.toLowerCase() === filter);
    if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [filter, sort]);

  return (
    <>
      <CustomCursor enabled={t.customCursor} />
      <Nav active="products" cart={cartCount} />

      <main className="page" data-screen-label="02 Products">
        {/* HEADER */}
        <section style={{ padding: "150px 32px 56px", maxWidth: 1440, margin: "0 auto" }}>
          <div className="eyebrow reveal" style={{ marginBottom: 28 }}>
            The Collection — Six
          </div>
          <h1
            className="display reveal--mask"
            style={{ "--rd": "80ms", fontSize: "clamp(56px, 10vw, 180px)", margin: 0 }}>
            
            Every <em>formula,</em>
            <br />
            nothing more.
          </h1>
          <p
            className="reveal"
            style={{
              "--rd": "160ms",
              maxWidth: 560,
              marginTop: 36,
              color: "var(--ink-2)",
              lineHeight: 1.6,
              fontSize: 16
            }}>
            
            A complete daily ritual in six bottles. Each one is built to do one
            thing measurably well, then quietly hand off to the next.
          </p>
        </section>

        {/* CONTROLS */}
        <section
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "18px 32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            gap: 16,
            flexWrap: "wrap"
          }}>
          
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {categories.map((c) =>
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{
                border: 0,
                background: filter === c ? "var(--ink)" : "transparent",
                color: filter === c ? "var(--bg)" : "var(--ink-2)",
                padding: "8px 14px",
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: ".16em",
                textTransform: "uppercase",
                borderRadius: 999,
                transition: "all 220ms ease"
              }}>
              
                {c}
              </button>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="eyebrow">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                border: 0,
                borderBottom: "1px solid var(--ink)",
                background: "transparent",
                padding: "4px 18px 4px 4px",
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                outline: "none",
                cursor: "pointer",
                color: "var(--ink)"
              }}>
              
              <option value="curated">Curated</option>
              <option value="asc">Price ↑</option>
              <option value="desc">Price ↓</option>
            </select>
          </div>
        </section>

        {/* GRID — white section */}
        <section className="section-light" style={{ padding: "64px 32px 120px" }}>
         <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div
            className="product-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
            
            {filtered.map((p, i) =>
            <ProductCard key={p.id} product={p} index={i} addToCart={addToCart} />
            )}
          </div>
         </div>
        </section>

        {/* RITUAL — six positioned together */}
        <section style={{ background: "var(--ink)", color: "var(--bg)", padding: "120px 32px" }}>
          <div style={{ maxWidth: 1440, margin: "0 auto" }}>
            <div className="eyebrow reveal" style={{ color: "var(--muted-2)", marginBottom: 24 }}>
              The Ritual — six steps
            </div>
            <h2
              className="display reveal--blur"
              style={{ "--rd": "100ms", fontSize: "clamp(40px, 6vw, 96px)", margin: "0 0 60px", maxWidth: 1000 }}>
              
              One order, <em>morning and night.</em>
            </h2>
            <ol
              className="ritual-list"
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 0
              }}>
              
              {PRODUCTS.map((p, i) =>
              <li
                key={p.id}
                className="reveal"
                style={{
                  "--rd": `${i * 60}ms`,
                  display: "grid",
                  gridTemplateColumns: "60px 1fr auto",
                  padding: "26px 0",
                  borderTop: "1px solid rgba(246,244,239,.18)",
                  alignItems: "baseline",
                  gap: 24
                }}>
                
                  <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    letterSpacing: ".18em",
                    color: "var(--muted-2)"
                  }}>
                  
                    /{p.id}
                  </span>
                  <div>
                    <div
                    style={{
                      fontFamily: "var(--serif)",
                      fontWeight: 400,
                      fontSize: 28,
                      lineHeight: 1.1
                    }}>
                    
                      {p.name}
                    </div>
                    <div
                    style={{
                      marginTop: 6,
                      color: "var(--muted-2)",
                      fontSize: 13
                    }}>
                    
                      {p.category} · {p.vol}
                    </div>
                  </div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 13 }}>${p.price}</span>
                </li>
              )}
            </ol>
          </div>
        </section>
      </main>

      <NextPage from="products" />
      <Footer />
      <TweaksPanelHost t={t} setTweak={setTweak} />

      <style>{`
        @media (max-width: 900px) {
          .product-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
          .ritual-list { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .product-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>);

}

window.ProductsApp = ProductsApp;