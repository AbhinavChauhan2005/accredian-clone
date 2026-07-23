import {
  MonitorCheck,
  MonitorX,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

export default function WhoShouldJoin() {
  const items = [
    {
      icon: <MonitorCheck size={42} color="white" />,
      title: "Tech Professionals",
      desc: "Enhance expertise, embrace tech, drive innovation.",
    },
    {
      icon: <MonitorX size={42} color="white" />,
      title: "Non-Tech Professionals",
      desc: "Adapt digitally, collaborate in tech environments.",
    },
    {
      icon: <GraduationCap size={42} color="white" />,
      title: "Emerging Professionals",
      desc: "Develop powerful skills for rapid career growth.",
    },
    {
      icon: <BriefcaseBusiness size={42} color="white" />,
      title: "Senior Professionals",
      desc: "Strengthen leadership, enhance strategic decisions.",
    },
  ];

  return (
    <section
      style={{
        maxWidth: "1150px",
        height: "430px",
        margin: "40px auto",
        backgroundColor: "#2d72e3",
        borderRadius: "12px",
        padding: "35px 45px",
        color: "white",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          height: "100%",
        }}
      >
        {/* Left Side */}
        <div
          style={{
            width: "38%",
            position: "relative",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              margin: 0,
              marginBottom: "10px",
            }}
          >
            Who Should Join?
          </p>

          <h2
            style={{
              fontSize: "42px",
              fontWeight: 700,
              lineHeight: "1.1",
              margin: 0,
            }}
          >
            Strategic Skill
            <br />
            Enhancement
          </h2>

          <img
            src="/imagehuman.png"
            alt="professionals"
            style={{
              width: "280px",
              position: "absolute",
              bottom: "-15px",
              left: "0",
            }}
          />
        </div>

        {/* Right Side */}
        <div
          style={{
            width: "62%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "35px 50px",
            alignContent: "center",
          }}
        >
          {items.map((item, index) => (
            <div key={index}>
              <div style={{ marginBottom: "12px" }}>{item.icon}</div>

              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  margin: "0 0 8px 0",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.5",
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
