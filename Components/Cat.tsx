import React from "react";

export default function CatFramework() {
  return (
    <section style={styles.sectionContainer}>
      {/* Subtle Background Radial Gradient */}
      <div style={styles.bgGlow} />

      {/* Header Area */}
      <div style={styles.header}>
        <h2 style={styles.mainTitle}>
          The <span style={styles.blueText}>CAT</span> Framework
        </h2>
        <p style={styles.subtitle}>
          Our Proven Approach to{" "}
          <span style={styles.blueText}>Learning Excellence</span>
        </p>
      </div>

      {/* Main Flow Diagram Area */}
      <div style={styles.diagramWrapper}>
        {/* Precise SVG Curved Track */}
        <svg
          viewBox="0 0 900 360"
          style={styles.svgLayer}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Circle 1 Arc: Left Loop (Concept) */}
          <path
            d="M 265,100 A 120,120 0 1 0 250,282"
            fill="none"
            stroke="#1A73E8"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Dot 1 - Top right of Circle 1 */}
          <circle cx="265" cy="100" r="7" fill="#1A73E8" />

          {/* Circle 2 Arc: Middle Loop (Application) */}
          <path
            d="M 320,225 A 120,120 0 1 0 575,100"
            fill="none"
            stroke="#1A73E8"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Dot 2 & 3 - Bottom left & Top right of Circle 2 */}
          <circle cx="320" cy="225" r="7" fill="#1A73E8" />
          <circle cx="575" cy="100" r="7" fill="#1A73E8" />

          {/* Circle 3 Arc: Right Loop (Tools) */}
          <path
            d="M 630,282 A 120,120 0 1 0 570,165"
            fill="none"
            stroke="#1A73E8"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Dot 4 - Bottom left of Circle 3 */}
          <circle cx="630" cy="282" r="7" fill="#1A73E8" />
        </svg>

        {/* 3 Content Cards Layered Exactly inside each Loop */}
        <div style={styles.cardsGrid}>
          {/* Card 1: Concept */}
          <div style={styles.card}>
            <div style={styles.iconContainer}>
              <ConceptIcon />
            </div>
            <h3 style={styles.cardTitle}>Concept</h3>
            <p style={styles.cardDesc}>
              Foundational knowledge <br />
              for deep subject <br />
              understanding.
            </p>
          </div>

          {/* Card 2: Application */}
          <div style={styles.card}>
            <div style={styles.iconContainer}>
              <ApplicationIcon />
            </div>
            <h3 style={styles.cardTitle}>Application</h3>
            <p style={styles.cardDesc}>
              Practical implementation <br />
              through real-world <br />
              scenarios.
            </p>
          </div>

          {/* Card 3: Tools */}
          <div style={styles.card}>
            <div style={styles.iconContainer}>
              <ToolsIcon />
            </div>
            <h3 style={styles.cardTitle}>Tools</h3>
            <p style={styles.cardDesc}>
              Resources and <br />
              techniques for effective <br />
              skill mastery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   EXACT SVG ICONS
   ========================================== */

function ConceptIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1A73E8"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <circle cx="12" cy="13" r="2" />
      <line x1="12" y1="11" x2="12" y2="10" />
      <line x1="12" y1="15" x2="12" y2="16" />
    </svg>
  );
}

function ApplicationIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1A73E8"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="14" rx="2" />
      <line x1="2" y1="8" x2="22" y2="8" />
      <circle cx="6" cy="6" r="0.5" fill="#1A73E8" />
      <circle cx="8" cy="6" r="0.5" fill="#1A73E8" />
      <circle cx="10" cy="6" r="0.5" fill="#1A73E8" />
      {/* Gear */}
      <circle cx="10" cy="14" r="2" />
      <path d="M10 11.5v1M10 15.5v1M7.5 14h1M11.5 14h1" />
    </svg>
  );
}

function ToolsIcon() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1A73E8"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Large Gear */}
      <circle cx="12" cy="11" r="2.5" />
      <path d="M12 7.5v1M12 13.5v1M8.5 11h1M14.5 11h1" />
      {/* Bottom Left Small Gear */}
      <circle cx="8" cy="17" r="1.8" />
      {/* Bottom Right Small Gear */}
      <circle cx="16" cy="17" r="1.8" />
    </svg>
  );
}

/* ==========================================
   REDUCED SPACING INLINE STYLES
   ========================================== */

const styles: { [key: string]: React.CSSProperties } = {
  sectionContainer: {
    position: "relative",
    width: "100%",
    paddingTop: "40px",
    paddingBottom: "10px", // Reduced from 80px to 10px
    paddingLeft: "20px",
    paddingRight: "20px",
    marginBottom: "0px", // Ensured zero bottom margin
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    boxSizing: "border-box",
    overflow: "hidden",
  },
  bgGlow: {
    position: "absolute",
    top: "40%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "750px",
    height: "350px",
    background:
      "radial-gradient(circle, rgba(219, 234, 254, 0.5) 0%, rgba(248, 250, 252, 0) 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  header: {
    textAlign: "center",
    marginBottom: "20px", // Reduced from 30px
    zIndex: 2,
  },
  mainTitle: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#0F172A",
    margin: "0 0 8px 0",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#475569",
    margin: 0,
  },
  blueText: {
    color: "#1A73E8",
  },
  diagramWrapper: {
    position: "relative",
    width: "100%",
    maxWidth: "900px",
    height: "330px", // Tightened height from 360px
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    marginBottom: "0px", // Removed extra bottom space
  },
  svgLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
    pointerEvents: "none",
  },
  cardsGrid: {
    position: "relative",
    zIndex: 2,
    width: "100%",
    height: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    alignItems: "center",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "0 10px",
  },
  iconContainer: {
    height: "55px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
  },
  cardTitle: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#0F172A",
    margin: "0 0 6px 0",
  },
  cardDesc: {
    fontSize: "13.5px",
    color: "#475569",
    lineHeight: "1.45",
    margin: 0,
    fontWeight: "400",
  },
};
