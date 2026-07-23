export default function CourseSegmentation() {
  const courses = [
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600",
      title: "Program Specific",
      desc: "Certificate, Executive, Post Graduate Certificate",
    },
    {
      image:
        "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=600",
      title: "Industry Specific",
      desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    },
    {
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
      title: "Topic Specific",
      desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600",
      title: "Level Specific",
      desc: "Senior Leadership, Mid-Career Professionals, Freshers",
    },
  ];

  return (
    <section
      style={{
        padding: "60px 20px",
        backgroundColor: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Heading */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "50px",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            fontWeight: 700,
            margin: 0,
            color: "#1f2937",
          }}
        >
          Tailored{" "}
          <span
            style={{
              color: "#2563eb",
            }}
          >
            Course Segmentation
          </span>
        </h1>

        <p
          style={{
            marginTop: "15px",
            fontSize: "24px",
            color: "#374151",
          }}
        >
          Explore <span style={{ color: "#2563eb" }}>Custom-fit Courses</span>{" "}
          Designed to Address Every Professional Focus
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {courses.map((item, index) => (
          <div
            key={index}
            style={{
              width: "270px",
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                padding: "22px",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  color: "#2563eb",
                  fontSize: "20px",
                  fontWeight: 700,
                  marginBottom: "12px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#374151",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
