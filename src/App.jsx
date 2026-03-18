import { useState, useEffect, useRef } from "react";

const colors = {
  cream: "#FAF8F4",
  offwhite: "#F5F2ED",
  parchment: "#EDE8DF",
  navy: "#1B2F5E",
  navyLight: "#2A4480",
  navyMid: "#243870",
  red: "#C0392B",
  redLight: "#D4503F",
  gold: "#B8973E",
  goldLight: "#D4AE55",
  darkText: "#1A1A1A",
  midText: "#3D3D3D",
  lightText: "#7A7A7A",
  border: "#DDD8CF",
  white: "#FFFFFF",
};

const serif = "'Playfair Display', Georgia, serif";
const sans = "'Source Sans 3', -apple-system, BlinkMacSystemFont, sans-serif";

const globalStyles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: ${sans}; background: ${colors.cream}; color: ${colors.darkText}; -webkit-font-smoothing: antialiased; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideRight {
    from { width: 0; }
    to { width: 100%; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes starFloat {
    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
    50% { transform: translateY(-14px) rotate(180deg); opacity: 1; }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .nav-link {
    color: ${colors.cream};
    text-decoration: none;
    font-family: ${sans};
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.85;
    transition: opacity 0.2s;
  }
  .nav-link:hover { opacity: 1; }
  .nav-link-dark {
    color: ${colors.navy};
    text-decoration: none;
    font-family: ${sans};
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.8;
    transition: opacity 0.2s;
  }
  .nav-link-dark:hover { opacity: 1; }

  .btn-primary {
    background: ${colors.red};
    color: ${colors.white};
    border: none;
    padding: 14px 32px;
    font-family: ${sans};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    text-decoration: none;
    display: inline-block;
  }
  .btn-primary:hover { background: ${colors.redLight}; transform: translateY(-1px); }

  .btn-outline {
    background: transparent;
    color: ${colors.cream};
    border: 2px solid rgba(250,248,244,0.6);
    padding: 13px 30px;
    font-family: ${sans};
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-block;
  }
  .btn-outline:hover { border-color: ${colors.cream}; background: rgba(250,248,244,0.1); }

  .btn-navy {
    background: ${colors.navy};
    color: ${colors.cream};
    border: none;
    padding: 15px 36px;
    font-family: ${sans};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    text-decoration: none;
    display: inline-block;
  }
  .btn-navy:hover { background: ${colors.navyLight}; transform: translateY(-1px); }

  .section-label {
    font-family: ${sans};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: ${colors.gold};
    margin-bottom: 12px;
    display: block;
  }

  .animate-in {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .animate-in.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .loan-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(27,47,94,0.14);
  }
  .loan-card { transition: transform 0.3s, box-shadow 0.3s; }

  .star-decoration {
    display: inline-block;
    animation: starFloat 4s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    .hero-headline { font-size: 38px !important; }
    .hero-grid { grid-template-columns: 1fr !important; }
    .stats-grid { grid-template-columns: 1fr 1fr !important; }
    .loans-grid { grid-template-columns: 1fr !important; }
    .steps-grid { grid-template-columns: 1fr !important; }
    .why-grid { grid-template-columns: 1fr 1fr !important; }
    .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
    .nav-links { display: none !important; }
    .contact-grid { grid-template-columns: 1fr !important; }
    .testimonials-grid { grid-template-columns: 1fr !important; }
  }
`;

function useIntersectionObserver() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, delay = 0 }) {
  const [ref, visible] = useIntersectionObserver();
  return (
    <div ref={ref} className={`animate-in${visible ? " visible" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// ── Stars SVG decoration
function Stars({ color = colors.gold, size = 16, count = 5 }) {
  return (
    <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ opacity: 0.85 }}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
}

// ── Eagle/Shield logo mark
function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <polygon points="24,2 44,12 44,30 24,46 4,30 4,12" fill={colors.navy} />
      <polygon points="24,2 44,12 44,30 24,46 4,30 4,12" fill="none" stroke={colors.gold} strokeWidth="1.5" />
      <text x="24" y="32" textAnchor="middle" fontFamily="Georgia" fontSize="18" fontWeight="700" fill={colors.cream} letterSpacing="1">F</text>
    </svg>
  );
}

function Divider({ color = colors.border, my = 0 }) {
  return <div style={{ height: 1, background: color, margin: `${my}px 0` }} />;
}

// ── NAV
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? colors.white : "transparent",
      boxShadow: scrolled ? "0 2px 20px rgba(27,47,94,0.10)" : "none",
      transition: "background 0.35s, box-shadow 0.35s",
      borderBottom: scrolled ? `1px solid ${colors.border}` : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <LogoMark size={38} />
          <div>
            <div style={{ fontFamily: serif, fontSize: 17, fontWeight: 700, color: scrolled ? colors.navy : colors.cream, lineHeight: 1.1, letterSpacing: "0.01em" }}>
              Freedom Financial
            </div>
            <div style={{ fontFamily: sans, fontSize: 9.5, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: scrolled ? colors.gold : "rgba(250,220,100,0.9)" }}>
              Partners
            </div>
          </div>
        </div>

        {/* Nav links */}
        <div className="nav-links" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {["Loan Products", "Who We Serve", "Process", "About", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className={scrolled ? "nav-link-dark" : "nav-link"}>
              {item}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn-primary" style={{ padding: "10px 24px", fontSize: 13 }}>
          Apply Now
        </a>
      </div>
    </nav>
  );
}

// ── HERO
function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, ${colors.navy} 0%, ${colors.navyMid} 45%, #1E3060 75%, #162548 100%)`,
      position: "relative",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
      paddingTop: 72,
    }}>
      {/* Texture overlay */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 80%, rgba(184,151,62,0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(192,57,43,0.07) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      {/* Decorative stripes — right side */}
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 6, background: colors.red, opacity: 0.9 }} />
      <div style={{ position: "absolute", right: 10, top: 0, bottom: 0, width: 2, background: colors.gold, opacity: 0.5 }} />

      {/* Star field */}
      {[...Array(12)].map((_, i) => (
        <div key={i} className="star-decoration" style={{
          position: "absolute",
          left: `${8 + (i % 4) * 22}%`,
          top: `${10 + Math.floor(i / 4) * 28}%`,
          animationDelay: `${i * 0.35}s`,
          opacity: 0.25,
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill={colors.goldLight}>
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
        </div>
      ))}

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", width: "100%", position: "relative", zIndex: 2 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>

          {/* Left — copy */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, animation: "fadeIn 0.8s ease both" }}>
              <div style={{ height: 1, width: 40, background: colors.gold }} />
              <span style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: colors.goldLight }}>
                Investor Capital Solutions
              </span>
            </div>

            <h1 className="hero-headline" style={{
              fontFamily: serif,
              fontSize: 56,
              fontWeight: 800,
              color: colors.cream,
              lineHeight: 1.12,
              marginBottom: 24,
              animation: "fadeUp 0.9s ease 0.15s both",
            }}>
              Capital Partner For<br />
              <span style={{ color: colors.goldLight }}>Investors</span> Rebuilding<br />
              America
            </h1>

            <p style={{
              fontFamily: sans, fontSize: 18, color: "rgba(250,248,244,0.75)",
              lineHeight: 1.7, marginBottom: 36, maxWidth: 480,
              animation: "fadeUp 0.9s ease 0.3s both",
              fontWeight: 300,
            }}>
              Freedom Financial Partners provides institutional-grade lending to real estate investors acquiring, renovating, and refinancing distressed properties across America's growth markets.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", animation: "fadeUp 0.9s ease 0.45s both" }}>
              <a href="#contact" className="btn-primary" style={{ fontSize: 14 }}>Get Funded Today</a>
              <a href="#loan-products" className="btn-outline">View Loan Products</a>
            </div>

            {/* Trust signals */}
            <div style={{ marginTop: 48, display: "flex", gap: 32, animation: "fadeIn 1s ease 0.7s both" }}>
              {[
                { num: "$250M+", label: "Capital Deployed" },
                { num: "48 hrs", label: "Term Sheet" },
                { num: "30+", label: "States Active" },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ fontFamily: serif, fontSize: 26, fontWeight: 700, color: colors.goldLight }}>{item.num}</div>
                  <div style={{ fontFamily: sans, fontSize: 12, fontWeight: 500, color: "rgba(250,248,244,0.55)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — feature card */}
          <div style={{ animation: "fadeUp 1s ease 0.5s both" }}>
            <div style={{
              background: "rgba(250,248,244,0.07)",
              border: `1px solid rgba(250,248,244,0.15)`,
              backdropFilter: "blur(10px)",
              padding: "40px 36px",
              borderRadius: 2,
            }}>
              <div style={{ fontFamily: serif, fontSize: 22, fontWeight: 700, color: colors.cream, marginBottom: 8 }}>
                Built for the BRRRR Investor
              </div>
              <div style={{ fontFamily: sans, fontSize: 15, color: "rgba(250,248,244,0.65)", marginBottom: 28, lineHeight: 1.6 }}>
                Buy · Renovate · Rent · Refinance · Repeat — we fund every stage of your capital cycle.
              </div>

              {[
                { icon: "🏛️", label: "DSCR / Rental Loans", desc: "Up to 80% LTV, no income docs" },
                { icon: "🔨", label: "Rehab & Bridge Loans", desc: "12–24 month terms, fast close" },
                { icon: "🔄", label: "Cash-Out Refinance", desc: "Quarterly refinancing cycles" },
                { icon: "📦", label: "Portfolio Blanket Loans", desc: "10+ properties, one loan" },
              ].map(item => (
                <div key={item.label} style={{
                  display: "flex", alignItems: "flex-start", gap: 14,
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(250,248,244,0.08)",
                }}>
                  <span style={{ fontSize: 20, marginTop: 1 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: colors.cream }}>{item.label}</div>
                    <div style={{ fontFamily: sans, fontSize: 13, color: "rgba(250,248,244,0.55)" }}>{item.desc}</div>
                  </div>
                </div>
              ))}

              <a href="#contact" className="btn-primary" style={{ marginTop: 28, width: "100%", textAlign: "center", display: "block" }}>
                Get a Term Sheet in 48 Hours →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
          <path d="M0,40 C360,0 1080,60 1440,20 L1440,60 L0,60 Z" fill={colors.cream} />
        </svg>
      </div>
    </section>
  );
}

// ── STATS BAR
function StatsBar() {
  const stats = [
    { num: "$250M+", label: "Capital Deployed" },
    { num: "1,200+", label: "Loans Funded" },
    { num: "30+", label: "States Served" },
    { num: "48 hrs", label: "Average Term Sheet" },
    { num: "12%", label: "Avg Investor ROE" },
  ];
  return (
    <section style={{ background: colors.navy, padding: "28px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="stats-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0,
          alignItems: "center",
        }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              textAlign: "center",
              padding: "8px 0",
              borderRight: i < stats.length - 1 ? `1px solid rgba(250,248,244,0.12)` : "none",
            }}>
              <div style={{ fontFamily: serif, fontSize: 28, fontWeight: 700, color: colors.goldLight }}>{s.num}</div>
              <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: "rgba(250,248,244,0.55)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── LOAN PRODUCTS
function LoanProducts() {
  const loans = [
    {
      tag: "Most Popular",
      name: "DSCR Rental Loans",
      rate: "From 6.50%",
      ltv: "Up to 80% LTV",
      term: "30-Year Fixed",
      color: colors.navy,
      accent: colors.gold,
      desc: "Income-based underwriting using the property's rental income — not your personal tax returns. Ideal for buy-and-hold investors building rental portfolios.",
      bullets: ["No personal income verification", "Single-family, 2–4 units, condos", "Min DSCR 1.10x", "Qualify on day 1 rents"],
    },
    {
      tag: "Fast Close",
      name: "Rehab Bridge Loans",
      rate: "From 9.99%",
      ltv: "Up to 90% of Cost",
      term: "12–24 Months",
      color: colors.red,
      accent: colors.goldLight,
      desc: "Acquisition + renovation capital in one loan. Close in as little as 5 days with streamlined approval built for the speed of distressed property acquisitions.",
      bullets: ["Up to 100% of rehab costs", "Interest-only payments", "5–7 day close possible", "Nationwide footprint"],
    },
    {
      tag: "Scale Up",
      name: "Portfolio Blanket Loans",
      rate: "From 7.50%",
      ltv: "Up to 75% LTV",
      term: "5–30 Years",
      color: colors.navyMid,
      accent: colors.gold,
      desc: "Finance 5 to 500+ properties under a single loan structure. Simplify your balance sheet and unlock capital to fuel the next phase of portfolio growth.",
      bullets: ["10+ property minimum", "Cross-collateralized structure", "Streamlined underwriting", "Quarterly rate locks"],
    },
    {
      tag: "Pull Cash Out",
      name: "Cash-Out Refinance",
      rate: "From 6.50%",
      ltv: "Up to 75% LTV",
      term: "30-Year Fixed",
      color: colors.gold,
      accent: colors.navy,
      desc: "Recycle your equity and accelerate the BRRRR cycle. Our quarterly refinancing program is purpose-built for investors running high-velocity acquisition strategies.",
      bullets: ["No seasoning required*", "12-month lookback ARV", "Close in 21 days", "Min $50K cash-out"],
    },
    {
      tag: "New Build",
      name: "Ground-Up Construction",
      rate: "From 10.50%",
      ltv: "Up to 85% of Cost",
      term: "18–24 Months",
      color: "#2C4870",
      accent: colors.goldLight,
      desc: "Spec homes and small infill development. We fund projects where experienced builders are constructing 1–10 units in markets with strong absorption.",
      bullets: ["Licensed builder required", "Draw schedule funding", "Pre-sale or rent-up exit", "Multi-unit eligible"],
    },
    {
      tag: "New Construction",
      name: "Fix-to-Rent Bridge",
      rate: "From 9.50%",
      ltv: "Up to 85% of ARV",
      term: "12–18 Months",
      color: "#3A3060",
      accent: colors.gold,
      desc: "Transition directly from rehab to stabilized rental without refinancing twice. Bridge the gap between renovation completion and long-term DSCR placement.",
      bullets: ["No double close", "Rate lock at close", "Extends to DSCR on stabilization", "Ideal for Section 8 conversions"],
    },
  ];

  return (
    <section id="loan-products" style={{ background: colors.offwhite, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimSection>
          <span className="section-label">Capital Solutions</span>
          <h2 style={{ fontFamily: serif, fontSize: 42, fontWeight: 800, color: colors.navy, marginBottom: 14, maxWidth: 600 }}>
            Loan Products Built<br />for Real Estate Investors
          </h2>
          <p style={{ fontFamily: sans, fontSize: 17, color: colors.midText, maxWidth: 580, lineHeight: 1.7, marginBottom: 56 }}>
            Every product in our suite is designed around the investor lifecycle — from acquisition through stabilization and refinancing.
          </p>
        </AnimSection>

        <div className="loans-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {loans.map((loan, i) => (
            <AnimSection key={loan.name} delay={i * 80}>
              <div className="loan-card" style={{
                background: colors.white,
                border: `1px solid ${colors.border}`,
                borderTop: `3px solid ${loan.color}`,
                padding: "32px 28px",
                height: "100%",
                cursor: "pointer",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <span style={{
                    fontFamily: sans, fontSize: 10, fontWeight: 700, letterSpacing: "0.16em",
                    textTransform: "uppercase", color: loan.color,
                    background: `${loan.color}12`, padding: "4px 10px",
                  }}>
                    {loan.tag}
                  </span>
                  <span style={{ fontFamily: serif, fontSize: 15, fontWeight: 700, color: colors.gold }}>{loan.rate}</span>
                </div>

                <h3 style={{ fontFamily: serif, fontSize: 22, fontWeight: 700, color: colors.navy, marginBottom: 6 }}>
                  {loan.name}
                </h3>
                <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                  <span style={{ fontFamily: sans, fontSize: 12, fontWeight: 600, color: colors.lightText }}>{loan.ltv}</span>
                  <span style={{ color: colors.border }}>|</span>
                  <span style={{ fontFamily: sans, fontSize: 12, fontWeight: 600, color: colors.lightText }}>{loan.term}</span>
                </div>

                <p style={{ fontFamily: sans, fontSize: 14, color: colors.midText, lineHeight: 1.65, marginBottom: 20 }}>
                  {loan.desc}
                </p>

                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {loan.bullets.map(b => (
                    <li key={b} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <span style={{ color: loan.color, fontWeight: 700, fontSize: 14, marginTop: 1 }}>✓</span>
                      <span style={{ fontFamily: sans, fontSize: 13.5, color: colors.midText }}>{b}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${colors.border}` }}>
                  <a href="#contact" style={{
                    fontFamily: sans, fontSize: 13, fontWeight: 700, color: loan.color,
                    textDecoration: "none", letterSpacing: "0.06em", textTransform: "uppercase",
                  }}>
                    Get a Quote →
                  </a>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── WHO WE SERVE
function WhoWeServe() {
  const profiles = [
    {
      icon: "🏘️",
      title: "BRRRR Investors",
      desc: "You buy distressed, renovate, rent, and refinance. We fund every stage of your capital cycle — fast acquisition capital, rehab draws, and seamless DSCR refinancing.",
    },
    {
      icon: "📦",
      title: "Portfolio Builders",
      desc: "Whether you're at 10 doors or 200, our blanket loan products consolidate your debt and unlock equity to accelerate portfolio growth without the friction.",
    },
    {
      icon: "🏗️",
      title: "Fix & Flip Operators",
      desc: "Speed and certainty are your competitive advantage. We close in days, not weeks — with transparent terms and no surprise conditions at the table.",
    },
    {
      icon: "🏛️",
      title: "Section 8 / Affordable Housing",
      desc: "We understand the HUD FMR framework and underwrite Section 8 rental income at face value. Your government-backed tenancies are a feature, not a risk factor.",
    },
    {
      icon: "🌎",
      title: "Out-of-State Investors",
      desc: "We operate in 30+ states with local market intelligence and underwrite remotely managed portfolios. Your geography isn't a limitation.",
    },
    {
      icon: "🤝",
      title: "GP / LP Partnerships",
      desc: "We work with syndication structures and LP/GP arrangements. If you're raising capital and need a capital partner, we can structure around your waterfall.",
    },
  ];

  return (
    <section id="who-we-serve" style={{ background: colors.cream, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          {/* Left */}
          <div>
            <AnimSection>
              <span className="section-label">Who We Serve</span>
              <h2 style={{ fontFamily: serif, fontSize: 42, fontWeight: 800, color: colors.navy, lineHeight: 1.15, marginBottom: 20 }}>
                Built for the<br />
                <span style={{ color: colors.red }}>Active Investor.</span><br />
                Not the Weekend Landlord.
              </h2>
              <p style={{ fontFamily: sans, fontSize: 16, color: colors.midText, lineHeight: 1.75, marginBottom: 32 }}>
                Freedom Financial Partners was designed for operators running real capital velocity — investors who close multiple deals per quarter and need a lending partner that moves at their pace.
              </p>
              <p style={{ fontFamily: sans, fontSize: 16, color: colors.midText, lineHeight: 1.75, marginBottom: 36 }}>
                We don't slow you down with W-2 requirements, bank-level bureaucracy, or underwriters who don't understand real estate. We speak your language.
              </p>
              <a href="#contact" className="btn-navy">Start Your Application →</a>
            </AnimSection>
          </div>

          {/* Right */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {profiles.map((p, i) => (
              <AnimSection key={p.title} delay={i * 60}>
                <div style={{
                  display: "flex", gap: 18, alignItems: "flex-start",
                  background: colors.white,
                  border: `1px solid ${colors.border}`,
                  padding: "22px 24px",
                  borderLeft: `3px solid ${colors.navy}`,
                }}>
                  <span style={{ fontSize: 24, flexShrink: 0 }}>{p.icon}</span>
                  <div>
                    <div style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: colors.navy, marginBottom: 4 }}>{p.title}</div>
                    <div style={{ fontFamily: sans, fontSize: 14, color: colors.midText, lineHeight: 1.6 }}>{p.desc}</div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── HOW IT WORKS
function Process() {
  const steps = [
    {
      num: "01",
      title: "Submit Your Deal",
      desc: "Complete our 3-minute online application. Share the property address, purchase price, renovation scope, and exit strategy. No docs required at this stage.",
      color: colors.gold,
    },
    {
      num: "02",
      title: "48-Hour Term Sheet",
      desc: "Our underwriting team reviews the deal and issues a preliminary term sheet within 48 hours — with rate, LTV, term, and points clearly outlined. No surprises.",
      color: colors.red,
    },
    {
      num: "03",
      title: "Appraisal & Title",
      desc: "We order the appraisal and title search concurrently to compress timelines. Our in-house coordination team keeps you updated at every milestone.",
      color: colors.navy,
    },
    {
      num: "04",
      title: "Close & Fund",
      desc: "Sign documents electronically or at a local title company. Funds hit your account the same day for most closings. Then go buy the next deal.",
      color: colors.gold,
    },
  ];

  return (
    <section id="process" style={{
      background: `linear-gradient(175deg, ${colors.navy} 0%, ${colors.navyMid} 100%)`,
      padding: "100px 32px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Stars */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className="star-decoration" style={{
          position: "absolute",
          left: `${10 + i * 12}%`,
          top: `${15 + (i % 3) * 25}%`,
          animationDelay: `${i * 0.5}s`,
          opacity: 0.15,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill={colors.goldLight}>
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
        </div>
      ))}

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="section-label">The Freedom Process</span>
            <h2 style={{ fontFamily: serif, fontSize: 42, fontWeight: 800, color: colors.cream, marginBottom: 16 }}>
              From Application to Funded<br />in as Few as 5 Days
            </h2>
            <p style={{ fontFamily: sans, fontSize: 17, color: "rgba(250,248,244,0.65)", maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
              We built our process for the investor who needs certainty and speed — not bank timelines.
            </p>
          </div>
        </AnimSection>

        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, position: "relative" }}>
          {/* Connector line */}
          <div style={{
            position: "absolute", top: 52, left: "12.5%", right: "12.5%", height: 2,
            background: `linear-gradient(90deg, ${colors.gold}, ${colors.red}, ${colors.navy}, ${colors.gold})`,
            opacity: 0.3,
          }} />

          {steps.map((step, i) => (
            <AnimSection key={step.num} delay={i * 120}>
              <div style={{
                background: "rgba(250,248,244,0.06)",
                border: "1px solid rgba(250,248,244,0.12)",
                padding: "36px 28px",
                textAlign: "center",
                position: "relative",
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  background: step.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px",
                  fontFamily: serif, fontSize: 16, fontWeight: 800, color: colors.cream,
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontFamily: serif, fontSize: 19, fontWeight: 700, color: colors.cream, marginBottom: 12 }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: sans, fontSize: 14, color: "rgba(250,248,244,0.62)", lineHeight: 1.7 }}>
                  {step.desc}
                </p>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── WHY FREDDOME
function WhyFreedom() {
  const pillars = [
    { icon: "⚡", title: "Speed is a Feature", desc: "Term sheets in 48 hours. Closings in 5–21 days. We're built for investors who can't afford to wait 60 days for a bank." },
    { icon: "📐", title: "Investor-First Underwriting", desc: "We underwrite the asset and the market, not just your tax returns. DSCR, ARV, and rental income analysis the way a real investor would." },
    { icon: "🔁", title: "Quarterly Refinancing Cycles", desc: "We designed our refinance products around the BRRRR capital cycle — no arbitrary seasoning requirements slowing your velocity." },
    { icon: "🌎", title: "Rust Belt Specialists", desc: "We know Jackson, Pittsburgh, Louisville, Memphis, and the markets driving affordable housing demand better than anyone." },
    { icon: "🏛️", title: "Section 8 Experts", desc: "HUD FMR data informs our underwriting. We value government-backed rent streams and understand the compliance framework." },
    { icon: "🤝", title: "True Partnership Model", desc: "Your success is our pipeline. We want to fund your 2nd, 10th, and 50th deal — not just close a one-time transaction." },
  ];

  return (
    <section style={{ background: colors.parchment, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimSection>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="section-label">Why Freedom</span>
            <h2 style={{ fontFamily: serif, fontSize: 42, fontWeight: 800, color: colors.navy, marginBottom: 16 }}>
              The Lending Partner<br />Investors Actually Want
            </h2>
            <p style={{ fontFamily: sans, fontSize: 17, color: colors.midText, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              We're not a bank. We're not a broker. We're a capital partner — with skin in the game and alignment with your success.
            </p>
          </div>
        </AnimSection>

        <div className="why-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {pillars.map((p, i) => (
            <AnimSection key={p.title} delay={i * 80}>
              <div style={{
                background: colors.white,
                border: `1px solid ${colors.border}`,
                padding: "36px 30px",
                borderBottom: `3px solid ${colors.navy}`,
              }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{p.icon}</div>
                <h3 style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: colors.navy, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontFamily: sans, fontSize: 14.5, color: colors.midText, lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS
function Testimonials() {
  const testimonials = [
    {
      quote: "Freedom closed my bridge loan in 6 days while two other lenders were still asking for more documents. That speed is the difference between winning and losing a deal.",
      name: "Marcus T.",
      role: "BRRRR Investor · Pittsburgh, PA",
      deals: "62 Doors",
    },
    {
      quote: "Their Section 8 underwriting actually makes sense. They understand that a government-backed tenant paying above-market FMR is a lower risk profile, not higher.",
      name: "Denise R.",
      role: "Portfolio Investor · Memphis, TN",
      deals: "88 Units",
    },
    {
      quote: "The quarterly refinancing program is what makes my whole capital strategy work. I've recycled over $2M in equity in 18 months through Freedom.",
      name: "Jeremiah W.",
      role: "Managing Principal · Jackson, MS",
      deals: "140 Properties",
    },
  ];

  return (
    <section style={{ background: colors.offwhite, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimSection>
          <span className="section-label" style={{ textAlign: "center", display: "block" }}>Investor Stories</span>
          <h2 style={{ fontFamily: serif, fontSize: 40, fontWeight: 800, color: colors.navy, textAlign: "center", marginBottom: 56 }}>
            What Investors Are Saying
          </h2>
        </AnimSection>

        <div className="testimonials-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {testimonials.map((t, i) => (
            <AnimSection key={t.name} delay={i * 100}>
              <div style={{
                background: colors.white,
                border: `1px solid ${colors.border}`,
                padding: "36px 30px",
                height: "100%",
                display: "flex", flexDirection: "column",
                position: "relative",
              }}>
                <div style={{ color: colors.gold, fontSize: 48, lineHeight: 0.8, fontFamily: "Georgia", marginBottom: 20, opacity: 0.6 }}>
                  "
                </div>
                <p style={{ fontFamily: sans, fontSize: 15, color: colors.midText, lineHeight: 1.75, flexGrow: 1, fontStyle: "italic" }}>
                  {t.quote}
                </p>
                <div style={{ marginTop: 28, paddingTop: 20, borderTop: `1px solid ${colors.border}` }}>
                  <div style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: colors.navy }}>{t.name}</div>
                  <div style={{ fontFamily: sans, fontSize: 12, color: colors.lightText, marginBottom: 4 }}>{t.role}</div>
                  <div style={{
                    display: "inline-block", background: `${colors.navy}10`, color: colors.navy,
                    fontFamily: sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
                    textTransform: "uppercase", padding: "3px 10px",
                  }}>
                    {t.deals}
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── MARKETS
function Markets() {
  const markets = [
    { city: "Pittsburgh, PA", type: "Rust Belt", demand: "Very High" },
    { city: "Memphis, TN", type: "Southern", demand: "Very High" },
    { city: "Jackson, MS", type: "Southern", demand: "High" },
    { city: "Louisville, KY", type: "Midwest", demand: "High" },
    { city: "Cleveland, OH", type: "Rust Belt", demand: "Very High" },
    { city: "Detroit, MI", type: "Rust Belt", demand: "High" },
    { city: "Baltimore, MD", type: "Mid-Atlantic", demand: "Very High" },
    { city: "St. Louis, MO", type: "Midwest", demand: "High" },
    { city: "Birmingham, AL", type: "Southern", demand: "High" },
    { city: "Cincinnati, OH", type: "Midwest", demand: "High" },
    { city: "Kansas City, MO", type: "Midwest", demand: "High" },
    { city: "Columbus, OH", type: "Midwest", demand: "High" },
  ];

  return (
    <section style={{ background: colors.navy, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimSection>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
            <div>
              <span className="section-label">Active Markets</span>
              <h2 style={{ fontFamily: serif, fontSize: 42, fontWeight: 800, color: colors.cream }}>
                30+ States.<br />
                <span style={{ color: colors.goldLight }}>America's Best</span> Investor Markets.
              </h2>
            </div>
            <p style={{ fontFamily: sans, fontSize: 16, color: "rgba(250,248,244,0.6)", maxWidth: 340, lineHeight: 1.7 }}>
              We specialize in Rust Belt, Southern, and Midwest markets where distressed property yields and Section 8 demand converge.
            </p>
          </div>
        </AnimSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2 }}>
          {markets.map((m, i) => (
            <AnimSection key={m.city} delay={i * 50}>
              <div style={{
                background: "rgba(250,248,244,0.05)",
                border: "1px solid rgba(250,248,244,0.08)",
                padding: "22px 20px",
                display: "flex", flexDirection: "column", gap: 8,
              }}>
                <div style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: colors.cream }}>{m.city}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{
                    fontFamily: sans, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
                    textTransform: "uppercase", color: "rgba(250,248,244,0.45)",
                    background: "rgba(255,255,255,0.06)", padding: "2px 8px",
                  }}>{m.type}</span>
                  <span style={{
                    fontFamily: sans, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: m.demand === "Very High" ? colors.goldLight : "rgba(250,248,244,0.55)",
                    background: m.demand === "Very High" ? "rgba(184,151,62,0.15)" : "rgba(255,255,255,0.04)",
                    padding: "2px 8px",
                  }}>{m.demand}</span>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── ABOUT
function About() {
  return (
    <section id="about" style={{ background: colors.cream, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          {/* Left — brand statement */}
          <AnimSection>
            <span className="section-label">Our Mission</span>
            <h2 style={{ fontFamily: serif, fontSize: 42, fontWeight: 800, color: colors.navy, lineHeight: 1.15, marginBottom: 24 }}>
              Rebuilding America<br />
              One Deal at a Time
            </h2>
            <p style={{ fontFamily: sans, fontSize: 16, color: colors.midText, lineHeight: 1.8, marginBottom: 20 }}>
              Freedom Financial Partners was founded on the belief that private capital, deployed with discipline and speed, can transform America's distressed housing stock into quality homes for working families.
            </p>
            <p style={{ fontFamily: sans, fontSize: 16, color: colors.midText, lineHeight: 1.8, marginBottom: 20 }}>
              We partner with real estate investors who share that vision — operators who buy distressed, renovate with quality, and provide stable, dignified housing in communities that need it most.
            </p>
            <p style={{ fontFamily: sans, fontSize: 16, color: colors.midText, lineHeight: 1.8, marginBottom: 36 }}>
              Our capital isn't just a loan. It's alignment. We win when you win — and our products are designed to maximize your velocity, not your interest payments.
            </p>

            <div style={{ display: "flex", gap: 48 }}>
              {[
                { num: "2018", label: "Founded" },
                { num: "30+", label: "States Active" },
                { num: "1,200+", label: "Loans Closed" },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ fontFamily: serif, fontSize: 32, fontWeight: 800, color: colors.navy }}>{item.num}</div>
                  <div style={{ fontFamily: sans, fontSize: 12, fontWeight: 600, color: colors.lightText, textTransform: "uppercase", letterSpacing: "0.1em" }}>{item.label}</div>
                </div>
              ))}
            </div>
          </AnimSection>

          {/* Right — manifesto card */}
          <AnimSection delay={150}>
            <div style={{
              background: `linear-gradient(145deg, ${colors.navy}, ${colors.navyMid})`,
              padding: "48px 40px",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Decorative */}
              <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: `${colors.gold}20` }} />
              <div style={{ position: "absolute", bottom: -20, left: -20, width: 80, height: 80, borderRadius: "50%", background: `${colors.red}15` }} />

              <div style={{ position: "relative", zIndex: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
                  <LogoMark size={44} />
                  <div>
                    <div style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: colors.cream }}>Freedom Financial</div>
                    <div style={{ fontFamily: sans, fontSize: 10, fontWeight: 600, letterSpacing: "0.2em", color: colors.goldLight, textTransform: "uppercase" }}>Partners</div>
                  </div>
                </div>

                <div style={{ height: 1, background: "rgba(250,248,244,0.15)", marginBottom: 28 }} />

                <div style={{ fontFamily: serif, fontSize: 20, color: colors.cream, lineHeight: 1.6, marginBottom: 28, fontStyle: "italic" }}>
                  "Capital Partner For Investors Rebuilding America"
                </div>

                {[
                  "Asset-Based Underwriting",
                  "No Personal Income Required",
                  "Section 8 Income Accepted",
                  "Nationwide Footprint",
                  "Closes in Days, Not Weeks",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <div style={{ width: 20, height: 20, background: colors.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: colors.navy, fontSize: 11, fontWeight: 900 }}>✓</span>
                    </div>
                    <span style={{ fontFamily: sans, fontSize: 14, color: "rgba(250,248,244,0.8)" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  );
}

// ── CONTACT CTA
function Contact() {
  return (
    <section id="contact" style={{ background: colors.offwhite, padding: "100px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimSection>
          {/* Top banner */}
          <div style={{
            background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyMid} 100%)`,
            padding: "64px 56px",
            marginBottom: 48,
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: `linear-gradient(135deg, transparent, ${colors.red}18)` }} />
            <div style={{ position: "absolute", bottom: -30, left: -30, width: 160, height: 160, borderRadius: "50%", background: `${colors.gold}12` }} />

            <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
              <div>
                <span className="section-label" style={{ color: colors.goldLight }}>Ready to Move</span>
                <h2 style={{ fontFamily: serif, fontSize: 40, fontWeight: 800, color: colors.cream, maxWidth: 480, lineHeight: 1.2 }}>
                  Your Next Deal Deserves a Lender That Moves With You
                </h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <a href="mailto:lending@freedomfinancial.capital" className="btn-primary" style={{ textAlign: "center", minWidth: 220 }}>
                  Apply for Funding →
                </a>
                <a href="tel:+18005550000" className="btn-outline" style={{ textAlign: "center", minWidth: 220 }}>
                  📞 Talk to a Loan Officer
                </a>
              </div>
            </div>
          </div>
        </AnimSection>

        {/* Contact grid */}
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            {
              icon: "📧",
              title: "Email Us",
              line1: "lending@freedomfinancial.capital",
              line2: "Responses within 4 business hours",
            },
            {
              icon: "📞",
              title: "Call Us",
              line1: "(800) 555-0000",
              line2: "Mon–Fri, 8am–7pm EST",
            },
            {
              icon: "📍",
              title: "Headquarters",
              line1: "National Lending Platform",
              line2: "Operating in 30+ States",
            },
          ].map(item => (
            <AnimSection key={item.title}>
              <div style={{
                background: colors.white, border: `1px solid ${colors.border}`,
                padding: "32px 28px", textAlign: "center",
              }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                <div style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: colors.navy, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontFamily: sans, fontSize: 15, fontWeight: 600, color: colors.midText, marginBottom: 4 }}>{item.line1}</div>
                <div style={{ fontFamily: sans, fontSize: 13, color: colors.lightText }}>{item.line2}</div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FOOTER
function Footer() {
  const loanLinks = ["DSCR Rental Loans", "Rehab Bridge Loans", "Portfolio Blanket Loans", "Cash-Out Refinance", "Ground-Up Construction", "Fix-to-Rent Bridge"];
  const companyLinks = ["About", "Who We Serve", "Process", "Markets", "Contact"];
  const resourceLinks = ["Loan Calculator", "DSCR Calculator", "FMR Data by Market", "Investor FAQ", "Blog"];

  return (
    <footer style={{ background: colors.darkText, padding: "64px 32px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <LogoMark size={40} />
              <div>
                <div style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: colors.cream }}>Freedom Financial</div>
                <div style={{ fontFamily: sans, fontSize: 9, fontWeight: 700, letterSpacing: "0.2em", color: colors.gold, textTransform: "uppercase" }}>Partners</div>
              </div>
            </div>
            <p style={{ fontFamily: sans, fontSize: 14, color: "rgba(250,248,244,0.45)", lineHeight: 1.75, marginBottom: 20, maxWidth: 280 }}>
              Capital Partner For Investors Rebuilding America. Institutional-grade lending for the modern real estate operator.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {["LinkedIn", "X"].map(s => (
                <div key={s} style={{
                  background: "rgba(250,248,244,0.08)", border: "1px solid rgba(250,248,244,0.12)",
                  padding: "6px 14px", fontFamily: sans, fontSize: 12, color: "rgba(250,248,244,0.5)",
                  cursor: "pointer",
                }}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Loan Products */}
          <div>
            <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: colors.gold, marginBottom: 20 }}>Loan Products</div>
            {loanLinks.map(l => (
              <div key={l} style={{ fontFamily: sans, fontSize: 13, color: "rgba(250,248,244,0.45)", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}>
                {l}
              </div>
            ))}
          </div>

          {/* Company */}
          <div>
            <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: colors.gold, marginBottom: 20 }}>Company</div>
            {companyLinks.map(l => (
              <div key={l} style={{ fontFamily: sans, fontSize: 13, color: "rgba(250,248,244,0.45)", marginBottom: 10, cursor: "pointer" }}>
                {l}
              </div>
            ))}
          </div>

          {/* Resources */}
          <div>
            <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: colors.gold, marginBottom: 20 }}>Resources</div>
            {resourceLinks.map(l => (
              <div key={l} style={{ fontFamily: sans, fontSize: 13, color: "rgba(250,248,244,0.45)", marginBottom: 10, cursor: "pointer" }}>
                {l}
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: "rgba(250,248,244,0.08)", marginBottom: 28 }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ fontFamily: sans, fontSize: 12, color: "rgba(250,248,244,0.3)" }}>
            © 2025 Freedom Financial Partners LLC. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "NMLS Disclosure"].map(l => (
              <span key={l} style={{ fontFamily: sans, fontSize: 12, color: "rgba(250,248,244,0.3)", cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 16, fontFamily: sans, fontSize: 10, color: "rgba(250,248,244,0.18)", lineHeight: 1.6 }}>
          Freedom Financial Partners LLC is a private lending company. This is not an offer to lend. All loans subject to underwriting approval. Rates and terms subject to change without notice. Not available in all states. NMLS #XXXXXXX.
        </div>
      </div>
    </footer>
  );
}

// ── APP
export default function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <Nav />
      <Hero />
      <StatsBar />
      <LoanProducts />
      <WhoWeServe />
      <Process />
      <WhyFreedom />
      <Testimonials />
      <Markets />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
