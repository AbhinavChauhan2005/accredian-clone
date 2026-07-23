import React from "react";
import {
  Lightbulb,
  MessageSquare,
  RefreshCw,
  Cpu,
  Maximize2,
  Target,
  Package,
  ChevronRight,
  LucideIcon,
} from "lucide-react";

interface ProcessItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  position: "top" | "bottom";
  isLightBg?: boolean;
}

const processSteps: ProcessItem[] = [
  {
    id: 1,
    title: "Tailored Solutions",
    description:
      "Programs customized to your organization's goals and challenges.",
    icon: Lightbulb,
    position: "top",
    isLightBg: true,
  },
  {
    id: 2,
    title: "Expert Guidance",
    description: "Learn from industry leaders with real-world success.",
    icon: MessageSquare,
    position: "bottom",
  },
  {
    id: 3,
    title: "Innovative Framework",
    description:
      "Proprietary methods for impactful, application-driven results.",
    icon: RefreshCw,
    position: "top",
  },
  {
    id: 4,
    title: "Advanced Technology",
    description: "State-of-the-art LMS for seamless learning experiences.",
    icon: Cpu,
    position: "bottom",
  },
  {
    id: 5,
    title: "Diverse Offerings",
    description:
      "Courses across industries, skill levels, and emerging fields.",
    icon: Maximize2,
    position: "top",
  },
  {
    id: 6,
    title: "Proven Impact",
    description: "Trusted by leading organizations for measurable ROI.",
    icon: Target,
    position: "bottom",
  },
  {
    id: 7,
    title: "Flexible Delivery",
    description: "Online and offline options tailored to your needs.",
    icon: Package,
    position: "top",
  },
];

export default function ArcEdge() {
  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#ffffff",
        paddingTop: "30px",
        paddingBottom: "1px",
        fontFamily: "sans-serif",
        overflowX: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          minWidth: "1080px",
          margin: "0 auto",
          position: "relative",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        {/* Background Dotted Wave Line */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "40px",
            right: "40px",
            transform: "translateY(-50%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          <svg
            style={{ width: "100%", height: "120px" }}
            fill="none"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
          >
            <path
              d="M 10,60 Q 80,10 150,60 T 290,60 T 430,60 T 570,60 T 710,60 T 850,60 T 990,60"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>
        </div>

        {/* 7-Step Grid Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            position: "relative",
            zIndex: 2,
            alignItems: "center",
          }}
        >
          {processSteps.map((item, index) => {
            const Icon = item.icon;
            const isTop = item.position === "top";

            return (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  position: "relative",
                }}
              >
                {/* TOP CONTENT BLOCK */}
                {isTop && (
                  <div
                    style={{
                      height: "140px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      width: "100%",
                      paddingLeft: "12px",
                      paddingRight: "4px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginBottom: "6px",
                      }}
                    >
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "#1d5ebb",
                          display: "inline-block",
                          flexShrink: 0,
                        }}
                      />
                      <h3
                        style={{
                          margin: 0,
                          fontSize: "15px",
                          fontWeight: 700,
                          color: "#000000",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "13px",
                        color: "#4a5568",
                        lineHeight: "1.35",
                        paddingLeft: "12px",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                )}

                {/* TOP VERTICAL BLUE LINE */}
                {isTop ? (
                  <div
                    style={{
                      width: "2px",
                      height: "40px",
                      backgroundColor: "#1d5ebb",
                    }}
                  />
                ) : (
                  <div style={{ height: "180px" }} />
                )}

                {/* CIRCLE ICON BADGE WITH RINGS & SHADOW */}
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "2px 0",
                  }}
                >
                  <div
                    style={{
                      width: "90px",
                      height: "90px",
                      borderRadius: "50%",
                      backgroundColor: "#ffffff",
                      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      border: "2px solid #e2e8f0",
                    }}
                  >
                    {/* Inner Colored Circle */}
                    <div
                      style={{
                        width: "72px",
                        height: "72px",
                        borderRadius: "50%",
                        backgroundColor: item.isLightBg ? "#00beee" : "#1d5ebb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                      }}
                    >
                      <Icon size={36} strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* CHEVRON ARROW CONNECTORS */}
                  {index < processSteps.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        right: "-24px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        display: "flex",
                        alignItems: "center",
                        color: "#cbd5e1",
                        zIndex: 3,
                      }}
                    >
                      <ChevronRight
                        size={18}
                        style={{ marginRight: "-10px" }}
                      />
                      <ChevronRight size={18} />
                    </div>
                  )}
                </div>

                {/* BOTTOM VERTICAL BLUE LINE */}
                {!isTop ? (
                  <div
                    style={{
                      width: "2px",
                      height: "40px",
                      backgroundColor: "#1d5ebb",
                    }}
                  />
                ) : (
                  <div style={{ height: "180px" }} />
                )}

                {/* BOTTOM CONTENT BLOCK */}
                {!isTop && (
                  <div
                    style={{
                      height: "140px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      width: "100%",
                      paddingLeft: "12px",
                      paddingRight: "4px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginBottom: "6px",
                      }}
                    >
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "#1d5ebb",
                          display: "inline-block",
                          flexShrink: 0,
                        }}
                      />
                      <h3
                        style={{
                          margin: 0,
                          fontSize: "15px",
                          fontWeight: 700,
                          color: "#000000",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "13px",
                        color: "#4a5568",
                        lineHeight: "1.35",
                        paddingLeft: "12px",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
