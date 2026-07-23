"use client";
import React, { useState } from "react";

// Tab Option Type
type TabType = "course" | "delivery" | "miscellaneous";

// FAQ Item Interface
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [activeTab, setActiveTab] = useState<TabType>("course");
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  // FAQ Content for each category
  const faqData: Record<TabType, FAQItem[]> = {
    course: [
      {
        id: 1,
        question:
          "What types of corporate training programs does Accredian offer?",
        answer:
          "Accredian offers tailored corporate training in Data Science, AI, Product Management, and Business Analytics designed to upskill teams efficiently.",
      },
      {
        id: 2,
        question: "What domain specializations are available?",
        answer:
          "We offer specializations across Analytics, Machine Learning, Deep Learning, Cloud Computing, and Executive Leadership.",
      },
    ],
    delivery: [
      {
        id: 3,
        question: "How are the training sessions delivered?",
        answer:
          "Programs can be delivered via live interactive online sessions, blended learning models, or on-site workshops depending on organizational needs.",
      },
      {
        id: 4,
        question: "Can the curriculum be customized for our enterprise?",
        answer:
          "Yes, all modules and case studies can be customized according to your industry vertical and skill requirements.",
      },
    ],
    miscellaneous: [
      {
        id: 5,
        question: "What is the duration of the corporate programs?",
        answer:
          "Program durations vary from 2-day intensive bootcamps to multi-month comprehensive skill transformation initiatives.",
      },
      {
        id: 6,
        question: "Is certification provided upon program completion?",
        answer:
          "Yes, participants receive industry-recognized credentials backed by Accredian upon successfully completing the program criteria.",
      },
    ],
  };

  const toggleAccordion = (id: number) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <section style={styles.sectionContainer}>
      {/* Title */}
      <h2 style={styles.title}>
        Frequently Asked <span style={styles.blueText}>Questions</span>
      </h2>

      {/* Main Content Grid: Tabs Left, Accordion Right */}
      <div style={styles.gridContainer}>
        {/* Left Tabs Column */}
        <div style={styles.tabList}>
          <button
            onClick={() => {
              setActiveTab("course");
              setOpenAccordion(null);
            }}
            style={{
              ...styles.tabButton,
              ...(activeTab === "course"
                ? styles.activeTab
                : styles.inactiveTab),
            }}
          >
            About the Course
          </button>

          <button
            onClick={() => {
              setActiveTab("delivery");
              setOpenAccordion(null);
            }}
            style={{
              ...styles.tabButton,
              ...(activeTab === "delivery"
                ? styles.activeTab
                : styles.inactiveTab),
            }}
          >
            About the Delivery
          </button>

          <button
            onClick={() => {
              setActiveTab("miscellaneous");
              setOpenAccordion(null);
            }}
            style={{
              ...styles.tabButton,
              ...(activeTab === "miscellaneous"
                ? styles.activeTab
                : styles.inactiveTab),
            }}
          >
            Miscellaneous
          </button>
        </div>

        {/* Right Accordion Column */}
        <div style={styles.accordionContainer}>
          {faqData[activeTab].map((item) => {
            const isOpen = openAccordion === item.id;
            return (
              <div key={item.id} style={styles.accordionItem}>
                <button
                  onClick={() => toggleAccordion(item.id)}
                  style={styles.accordionHeader}
                >
                  <span style={styles.questionText}>{item.question}</span>
                  {/* Dropdown Arrow Icon */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease-in-out",
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {/* Collapsible Answer Block */}
                {isOpen && (
                  <div style={styles.answerText}>
                    <p style={{ margin: 0 }}>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Enquire Now Button */}
      <div style={styles.buttonWrapper}>
        <button style={styles.enquireBtn}>Enquire Now</button>
      </div>
    </section>
  );
}

/* ==========================================
   UPDATED INLINE STYLES (ZERO BOTTOM SPACE)
   ========================================== */

const styles: { [key: string]: React.CSSProperties } = {
  sectionContainer: {
    width: "100%",
    maxWidth: "1100px",
    margin: "0 auto",
    marginTop: "0px",
    marginBottom: "0px", // Completely removed bottom margin
    paddingTop: "40px",
    paddingLeft: "20px",
    paddingRight: "20px",
    paddingBottom: "0px", // Completely removed bottom padding
    backgroundColor: "#FFFFFF",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "36px",
    fontWeight: "800",
    color: "#0F172A",
    margin: "0 0 40px 0",
    textAlign: "left",
    letterSpacing: "-0.5px",
  },
  blueText: {
    color: "#1877F2",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "260px 1fr",
    gap: "50px",
    alignItems: "start",
    marginBottom: "30px", // Tightened grid bottom space
  },
  tabList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  tabButton: {
    width: "100%",
    padding: "16px 20px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    textAlign: "center",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
    color: "#1877F2",
    border: "1px solid #E2E8F0",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
  },
  inactiveTab: {
    backgroundColor: "#FFFFFF",
    color: "#64748B",
    border: "1.5px solid #CBD5E1",
    boxShadow: "none",
  },
  accordionContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    paddingTop: "10px",
  },
  accordionItem: {
    borderBottom: "none",
  },
  accordionHeader: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "transparent",
    border: "none",
    padding: "0",
    cursor: "pointer",
    textAlign: "left",
  },
  questionText: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#0F172A",
    lineHeight: "1.4",
  },
  answerText: {
    marginTop: "12px",
    fontSize: "14.5px",
    color: "#475569",
    lineHeight: "1.6",
  },
  buttonWrapper: {
    display: "flex",
    justifyContent: "center",
    width: "100%",
    marginTop: "10px",
    marginBottom: "0px", // Removed bottom margin from button wrapper
    paddingBottom: "0px",
  },
  enquireBtn: {
    backgroundColor: "#1877F2",
    color: "#FFFFFF",
    padding: "12px 32px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(24, 119, 242, 0.3)",
    transition: "background-color 0.2s ease",
    margin: "0",
  },
};
