import React from "react";

// Card Data Structure
interface StepCard {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const stepsData: StepCard[] = [
  {
    number: 1,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: (
      /* Bar Chart Icon */
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
        <path d="M3 20h18" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: (
      /* Presentation Board Icon */
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="12" rx="2" />
        <path d="M12 15v5" />
        <path d="M8 21h8" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: (
      /* Video / Monitor Play Icon */
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <polygon points="10 8 16 11 10 14 10 8" fill="#FFFFFF" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
];

export default function DeliverResults() {
  return (
    <section style={styles.sectionContainer}>
      {/* Header Area */}
      <div style={styles.header}>
        <h2 style={styles.mainTitle}>
          How We <span style={styles.blueText}>Deliver Results</span> That
          Matter?
        </h2>
        <p style={styles.subtitle}>
          A Structured Three-Step Approach to{" "}
          <span style={styles.blueText}>Skill Development</span>
        </p>
      </div>

      {/* Cards Grid */}
      <div style={styles.cardsGrid}>
        {stepsData.map((step) => (
          <div key={step.number} style={styles.cardContainer}>
            {/* Left Accent Pillar */}
            <div style={styles.accentBar} />

            {/* Main Light Blue Card */}
            <div style={styles.cardInner}>
              {/* Top Left Number Badge */}
              <div style={styles.numberBadge}>{step.number}</div>

              {/* Blue Circular Icon Container */}
              <div style={styles.iconCircle}>{step.icon}</div>

              {/* Card Title */}
              <h3 style={styles.cardTitle}>{step.title}</h3>

              {/* Card Description */}
              <p style={styles.cardDesc}>{step.description}</p>
            </div>

            {/* Right Accent Pillar */}
            <div style={styles.accentBar} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==========================================
   INLINE STYLES FOR EXACT UI MATCH
   ========================================== */

const styles: { [key: string]: React.CSSProperties } = {
  sectionContainer: {
    width: "100%",
    padding: "70px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    boxSizing: "border-box",
  },
  header: {
    textAlign: "center",
    marginBottom: "50px",
  },
  mainTitle: {
    fontSize: "36px",
    fontWeight: "800",
    color: "#0F172A",
    margin: "0 0 10px 0",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#334155",
    margin: 0,
  },
  blueText: {
    color: "#1877F2",
  },
  cardsGrid: {
    width: "100%",
    maxWidth: "1080px",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "28px",
    alignItems: "stretch",
  },
  cardContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  accentBar: {
    width: "6px",
    height: "120px",
    backgroundColor: "#1877F2",
    borderRadius: "4px",
    zIndex: 1,
  },
  cardInner: {
    position: "relative",
    zIndex: 2,
    flex: 1,
    margin: "0 -3px", // Fits tightly against the side bars
    backgroundColor: "#F0F6FE", // Soft light blue card tint
    border: "1.5px solid #DCEBFE",
    borderRadius: "14px",
    padding: "36px 20px 32px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    boxShadow:
      "0 10px 25px -5px rgba(24, 119, 242, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03)",
  },
  numberBadge: {
    position: "absolute",
    top: "14px",
    left: "14px",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "#E2EEFE",
    border: "1px solid #1877F2",
    color: "#1877F2",
    fontSize: "13px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircle: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    backgroundColor: "#1877F2",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
    boxShadow: "0 6px 16px rgba(24, 119, 242, 0.3)",
  },
  cardTitle: {
    fontSize: "19px",
    fontWeight: "700",
    color: "#0F172A",
    margin: "0 0 12px 0",
    lineHeight: "1.3",
  },
  cardDesc: {
    fontSize: "13.5px",
    color: "#64748B",
    lineHeight: "1.5",
    margin: 0,
    fontWeight: "400",
    maxWidth: "240px",
  },
};
