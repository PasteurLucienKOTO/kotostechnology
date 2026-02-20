
import React from 'react'
import "./header.css"

export default function Header() {
  return (
  <header>  
     
    <div className='box header'>
      <img className="forma" src="/logo/logo.jpg" alt="FORMATION" />
       <h1 className='h1'>BIENVENU DANS LE SITE KOTOS TECHNOLOGY</h1>
       
    </div>
  </header>
  )
}

/*import { useState, useEffect, useRef } from "react";

// ============================================================
// STYLES INJECTÉS
// ============================================================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --h-primary: #0f172a;
    --h-accent: #f97316;
    --h-light: #f8fafc;
    --h-muted: #94a3b8;
    --h-border: #e2e8f0;
    --h-radius: 10px;
    --h-transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #f1f5f9;
    color: var(--h-primary);
  }

  /* ===== DEMO WRAPPER ===== */
  /*.demo-page {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .demo-label {
    background: #1e293b;
    color: #94a3b8;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 8px 20px;
    font-family: monospace;
  }

  .demo-label span {
    color: var(--h-accent);
    margin-right: 8px;
  }

  /* ===== SPACER ===== */
  /*.spacer {
    height: 48px;
    background: #f1f5f9;
    border-bottom: 1px dashed var(--h-border);
  }


  /* =====================================================
     HEADER 1 : MINIMALISTE ÉLÉGANT
  ===================================================== */
 /* .h1-wrap {
    background: #ffffff;
    border-bottom: 1px solid var(--h-border);
    position: relative;
    overflow: hidden;
  }

  .h1-wrap::before {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%; height: 2px;
    background: linear-gradient(90deg, var(--h-accent), #facc15, var(--h-accent));
    background-size: 200%;
    animation: shimmer 3s linear infinite;
  }

  @keyframes shimmer {
    0% { background-position: 0% 50%; }
    100% { background-position: 200% 50%; }
  }

  .h1-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .h1-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.4rem;
    color: var(--h-primary);
    text-decoration: none;
    letter-spacing: -0.5px;
  }

  .h1-logo em {
    color: var(--h-accent);
    font-style: normal;
  }

  .h1-nav {
    display: flex;
    align-items: center;
    gap: 4px;
    list-style: none;
  }

  .h1-nav a {
    padding: 6px 14px;
    border-radius: 6px;
    text-decoration: none;
    color: #475569;
    font-size: 0.9rem;
    font-weight: 500;
    transition: var(--h-transition);
  }

  .h1-nav a:hover {
    background: #f1f5f9;
    color: var(--h-primary);
  }

  .h1-nav a.active {
    background: var(--h-accent);
    color: white;
  }

  .h1-cta {
    background: var(--h-primary);
    color: white !important;
    padding: 8px 18px !important;
    border-radius: var(--h-radius) !important;
    font-weight: 500 !important;
  }

  .h1-cta:hover {
    background: var(--h-accent) !important;
    color: white !important;
  }

  .h1-burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px;
  }

  .h1-burger span {
    width: 22px; height: 2px;
    background: var(--h-primary);
    border-radius: 2px;
    transition: var(--h-transition);
    display: block;
  }

  .h1-burger.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
  .h1-burger.open span:nth-child(2) { opacity: 0; }
  .h1-burger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

  .h1-mobile {
    display: none;
    flex-direction: column;
    padding: 12px 24px 16px;
    gap: 4px;
    border-top: 1px solid var(--h-border);
    background: white;
  }

  .h1-mobile.open { display: flex; }

  .h1-mobile a {
    padding: 10px 12px;
    text-decoration: none;
    color: #475569;
    border-radius: 8px;
    font-weight: 500;
    transition: var(--h-transition);
  }

  .h1-mobile a:hover { background: #f1f5f9; color: var(--h-primary); }


  /* =====================================================
     HEADER 2 : DARK PREMIUM
  ===================================================== */
 /* .h2-wrap {
    background: #0f172a;
    position: relative;
  }

  .h2-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 20% 50%, rgba(249,115,22,0.08) 0%, transparent 60%);
    pointer-events: none;
  }

  .h2-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    z-index: 1;
  }

  .h2-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
  }

  .h2-logo-icon {
    width: 36px; height: 36px;
    background: var(--h-accent);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: bold;
    color: white;
    font-family: 'Playfair Display', serif;
  }

  .h2-logo-text {
    display: flex;
    flex-direction: column;
  }

  .h2-logo-name {
    font-size: 0.95rem;
    font-weight: 600;
    color: white;
    line-height: 1;
  }

  .h2-logo-sub {
    font-size: 0.65rem;
    color: #64748b;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  .h2-nav {
    display: flex;
    align-items: center;
    gap: 2px;
    list-style: none;
  }

  .h2-nav a {
    padding: 6px 16px;
    text-decoration: none;
    color: #94a3b8;
    font-size: 0.88rem;
    font-weight: 400;
    border-radius: 6px;
    transition: var(--h-transition);
    letter-spacing: 0.3px;
  }

  .h2-nav a:hover { color: white; background: rgba(255,255,255,0.06); }
  .h2-nav a.active { color: var(--h-accent); }

  .h2-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .h2-btn-ghost {
    background: transparent;
    border: 1px solid #334155;
    color: #94a3b8;
    padding: 7px 16px;
    border-radius: 8px;
    font-size: 0.85rem;
    cursor: pointer;
    transition: var(--h-transition);
  }

  .h2-btn-ghost:hover { border-color: var(--h-accent); color: var(--h-accent); }

  .h2-btn-solid {
    background: var(--h-accent);
    border: none;
    color: white;
    padding: 8px 18px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--h-transition);
  }

  .h2-btn-solid:hover { background: #ea6b0e; transform: translateY(-1px); }

  .h2-burger {
    display: none;
    background: rgba(255,255,255,0.06);
    border: 1px solid #1e293b;
    border-radius: 8px;
    padding: 8px 10px;
    flex-direction: column;
    gap: 4px;
    cursor: pointer;
  }

  .h2-burger span {
    width: 20px; height: 2px;
    background: #94a3b8;
    border-radius: 2px;
    display: block;
    transition: var(--h-transition);
  }

  .h2-mobile {
    display: none;
    flex-direction: column;
    background: #0f172a;
    border-top: 1px solid #1e293b;
    padding: 12px 24px 16px;
    gap: 4px;
    position: relative;
    z-index: 1;
  }

  .h2-mobile.open { display: flex; }

  .h2-mobile a {
    padding: 10px 12px;
    color: #94a3b8;
    text-decoration: none;
    border-radius: 8px;
    font-size: 0.9rem;
    transition: var(--h-transition);
  }

  .h2-mobile a:hover { background: rgba(255,255,255,0.05); color: white; }

  .h2-mobile-actions {
    display: flex;
    gap: 10px;
    margin-top: 8px;
    padding-top: 12px;
    border-top: 1px solid #1e293b;
  }

  .h2-mobile-actions button { flex: 1; }


  /* =====================================================
     HEADER 3 : CENTRÉ AVEC SOUS-NAVIGATION
  ===================================================== */
  /*.h3-wrap {
    background: white;
    border-bottom: 1px solid var(--h-border);
  }

  .h3-top {
    max-width: 1200px;
    margin: 0 auto;
    padding: 14px 24px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .h3-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    color: var(--h-primary);
    letter-spacing: -1px;
    text-decoration: none;
  }

  .h3-logo strong {
    color: var(--h-accent);
  }

  .h3-tagline {
    font-size: 0.75rem;
    color: var(--h-muted);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: -8px;
  }

  .h3-nav {
    display: flex;
    align-items: center;
    gap: 0;
    list-style: none;
    border-top: 1px solid var(--h-border);
    width: 100%;
    justify-content: center;
  }

  .h3-nav a {
    display: block;
    padding: 10px 20px;
    text-decoration: none;
    color: #475569;
    font-size: 0.88rem;
    font-weight: 500;
    letter-spacing: 0.5px;
    position: relative;
    transition: var(--h-transition);
  }

  .h3-nav a::after {
    content: '';
    position: absolute;
    bottom: 0; left: 50%;
    width: 0; height: 2px;
    background: var(--h-accent);
    transform: translateX(-50%);
    transition: var(--h-transition);
  }

  .h3-nav a:hover { color: var(--h-primary); }
  .h3-nav a:hover::after,
  .h3-nav a.active::after { width: 60%; }
  .h3-nav a.active { color: var(--h-primary); }


  /* =====================================================
     HEADER 4 : BANNIÈRE ANNONCE + NAV
  ===================================================== */
  /*.h4-banner {
    background: var(--h-accent);
    color: white;
    text-align: center;
    padding: 9px 16px;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.3px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .h4-banner-close {
    position: absolute;
    right: 16px;
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    font-size: 16px;
    opacity: 0.8;
    line-height: 1;
  }

  .h4-banner-close:hover { opacity: 1; }

  .h4-wrap {
    background: white;
    border-bottom: 1px solid var(--h-border);
  }

  .h4-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .h4-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
    color: var(--h-primary);
    text-decoration: none;
    white-space: nowrap;
  }

  .h4-search {
    flex: 1;
    max-width: 340px;
    position: relative;
  }

  .h4-search input {
    width: 100%;
    padding: 8px 14px 8px 36px;
    border: 1px solid var(--h-border);
    border-radius: 8px;
    font-size: 0.85rem;
    background: #f8fafc;
    outline: none;
    transition: var(--h-transition);
    min-height: unset;
  }

  .h4-search input:focus {
    border-color: var(--h-accent);
    background: white;
    box-shadow: 0 0 0 3px rgba(249,115,22,0.1);
  }

  .h4-search-icon {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--h-muted);
    font-size: 14px;
    pointer-events: none;
  }

  .h4-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .h4-icon-btn {
    width: 38px; height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: none;
    border: 1px solid var(--h-border);
    cursor: pointer;
    color: #475569;
    font-size: 16px;
    position: relative;
    transition: var(--h-transition);
  }

  .h4-icon-btn:hover { background: #f1f5f9; color: var(--h-primary); }

  .h4-badge {
    position: absolute;
    top: 4px; right: 4px;
    width: 8px; height: 8px;
    background: var(--h-accent);
    border-radius: 50%;
    border: 2px solid white;
  }

  .h4-avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--h-accent), #facc15);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 700;
    font-size: 0.8rem;
    cursor: pointer;
    border: 2px solid var(--h-border);
    transition: var(--h-transition);
  }

  .h4-avatar:hover { border-color: var(--h-accent); }


  /* =====================================================
     RESPONSIVE COMMUN
  ===================================================== */
  /*@media (max-width: 768px) {
    .h1-nav, .h2-nav { display: none; }
    .h2-actions { display: none; }
    .h1-burger, .h2-burger { display: flex; }

    .h3-nav {
      overflow-x: auto;
      justify-content: flex-start;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }
    .h3-nav::-webkit-scrollbar { display: none; }

    .h4-search { display: none; }
    .h4-logo { font-size: 1.1rem; }

    .h3-logo { font-size: 1.5rem; }
  }
`;

// ============================================================
// HEADER 1 : MINIMALISTE ÉLÉGANT
// ============================================================
function Header1() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Accueil");
  const links = ["Accueil", "À propos", "Services", "Blog"];

  return (
    <div className="h1-wrap">
      <div className="h1-inner">
        <a href="#" className="h1-logo">Assem<em>blée</em></a>

        <ul className="h1-nav">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className={active === l ? "active" : ""}
                onClick={(e) => { e.preventDefault(); setActive(l); }}
              >{l}</a>
            </li>
          ))}
          <li><a href="#" className="h1-cta">Connexion</a></li>
        </ul>

        <button
          className={`h1-burger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`h1-mobile ${open ? "open" : ""}`}>
        {links.map((l) => (
          <a key={l} href="#" onClick={(e) => { e.preventDefault(); setActive(l); setOpen(false); }}>
            {l}
          </a>
        ))}
        <a href="#" style={{ background: "#0f172a", color: "white", marginTop: 8 }}>Connexion</a>
      </div>
    </div>
  );
}

// ============================================================
// HEADER 2 : DARK PREMIUM
// ============================================================
function Header2() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Tableau de bord");
  const links = ["Tableau de bord", "Pasteurs", "Familles", "Rapports", "Paramètres"];

  return (
    <div className="h2-wrap">
      <div className="h2-inner">
        <a href="#" className="h2-logo">
          <div className="h2-logo-icon">A</div>
          <div className="h2-logo-text">
            <span className="h2-logo-name">Assemblée de Dieu</span>
            <span className="h2-logo-sub">Bénin · Système pastoral</span>
          </div>
        </a>

        <ul className="h2-nav">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className={active === l ? "active" : ""}
                onClick={(e) => { e.preventDefault(); setActive(l); }}
              >{l}</a>
            </li>
          ))}
        </ul>

        <div className="h2-actions">
          <button className="h2-btn-ghost">Se connecter</button>
          <button className="h2-btn-solid">+ Nouveau pasteur</button>
        </div>

        <button
          className="h2-burger"
          style={{ display: "none" }}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`h2-mobile ${open ? "open" : ""}`}>
        {links.map((l) => (
          <a key={l} href="#" onClick={(e) => { e.preventDefault(); setActive(l); setOpen(false); }}>
            {l}
          </a>
        ))}
        <div className="h2-mobile-actions">
          <button className="h2-btn-ghost">Se connecter</button>
          <button className="h2-btn-solid">+ Ajouter</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// HEADER 3 : CENTRÉ ÉDITORIAL
// ============================================================
function Header3() {
  const [active, setActive] = useState("Accueil");
  const links = ["Accueil", "Communauté", "Événements", "Médias", "Dons", "Contact"];

  return (
    <div className="h3-wrap">
      <div className="h3-top">
        <a href="#" className="h3-logo">Assem<strong>blée</strong> de Dieu</a>
        <p className="h3-tagline">Bénin · Depuis 1960</p>
        <ul className="h3-nav">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className={active === l ? "active" : ""}
                onClick={(e) => { e.preventDefault(); setActive(l); }}
              >{l}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ============================================================
// HEADER 4 : BANNIÈRE + RECHERCHE + ICÔNES
// ============================================================
function Header4() {
  const [banner, setBanner] = useState(true);

  return (
    <div>
      {banner && (
        <div className="h4-banner" style={{ position: "relative" }}>
          🎉 Conférence annuelle · Cotonou · 15 Mars 2026 — <a href="#" style={{ color: "white", fontWeight: 700 }}>S'inscrire →</a>
          <button className="h4-banner-close" onClick={() => setBanner(false)}>✕</button>
        </div>
      )}
      <div className="h4-wrap">
        <div className="h4-inner">
          <a href="#" className="h4-logo">AdDB</a>

          <div className="h4-search">
            <span className="h4-search-icon">🔍</span>
            <input type="text" placeholder="Rechercher un pasteur, une église..." />
          </div>

          <div className="h4-actions">
            <button className="h4-icon-btn" title="Notifications">
              🔔
              <span className="h4-badge" />
            </button>
            <button className="h4-icon-btn" title="Messages">💬</button>
            <div className="h4-avatar" title="Mon compte">ME</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// APP PRINCIPALE — DÉMO
// ============================================================
export default function App() {
  return (
    <>
      <style>{styles}</style>
      <div className="demo-page">

        <div className="demo-label"><span>#1</span> Minimaliste élégant — navigation avec onglet actif + CTA</div>
        <Header1 />

        <div className="spacer" />

        <div className="demo-label"><span>#2</span> Dark Premium — idéal pour app de gestion (pasteurs, stock...)</div>
        <Header2 />

        <div className="spacer" />

        <div className="demo-label"><span>#3</span> Centré éditorial — site institutionnel / église</div>
        <Header3 />

        <div className="spacer" />

        <div className="demo-label"><span>#4</span> Avec bannière annonce + barre de recherche + icônes utilisateur</div>
        <Header4 />

        <div style={{ height: 40 }} />
      </div>
    </>
  );
}
*/





