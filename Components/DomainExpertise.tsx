import {
  Lightbulb,
  Brain,
  Users,
  BarChart3,
  Settings,
  Globe,
  CreditCard,
} from "lucide-react";

export default function DomainExpertise() {
  const cards = [
    {
      icon: <Lightbulb size={50} color="#2f5ee5" />,
      title: "Product & Innovation Hub",
    },
    {
      icon: <Brain size={50} color="#2f5ee5" />,
      title: "Gen-AI Mastery",
    },
    {
      icon: <Users size={50} color="#2f5ee5" />,
      title: "Leadership Elevation",
    },
    {
      icon: <BarChart3 size={50} color="#2f5ee5" />,
      title: "Tech & Data Insights",
    },
    {
      icon: <Settings size={50} color="#2f5ee5" />,
      title: "Operations Excellence",
    },
    {
      icon: <Globe size={50} color="#2f5ee5" />,
      title: "Digital Enterprise",
    },
    {
      icon: <CreditCard size={50} color="#2f5ee5" />,
      title: "Fintech Innovation Lab",
    },
  ];

  return (
    <section
      style={{
        padding: "1px 20px",
        background: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Heading */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "52px",
            fontWeight: "700",
            margin: 0,
          }}
        >
          Our{" "}
          <span
            style={{
              color: "#2f5ee5",
            }}
          >
            Domain Expertise
          </span>
        </h1>

        <p
          style={{
            marginTop: "12px",
            fontSize: "24px",
            color: "#444",
          }}
        >
          <span style={{ color: "#2f5ee5" }}>Specialized Programs</span>{" "}
          Designed to Fuel Innovation
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "22px",
        }}
      >
        {cards.slice(0, 6).map((card, index) => (
          <div
            key={index}
            style={{
              height: "110px",
              background: "#fff",
              borderRadius: "16px",
              border: "1px solid #e7e7e7",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {card.icon}

            <h3
              style={{
                margin: 0,
                fontSize: "22px",
                fontWeight: "600",
                color: "#222",
              }}
            >
              {card.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Last Center Card */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "22px",
        }}
      >
        <div
          style={{
            width: "340px",
            height: "110px",
            background: "#fff",
            borderRadius: "16px",
            border: "1px solid #e7e7e7",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {cards[6].icon}

          <h3
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: "600",
            }}
          >
            {cards[6].title}
          </h3>
        </div>
      </div>
    </section>
  );
}
