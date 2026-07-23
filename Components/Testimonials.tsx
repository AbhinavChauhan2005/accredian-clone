"use client";

const testimonials = [
  {
    logo: "/adp.svg",
    text: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    logo: "/bayer.svg",
    text: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      style={{
        width: "100%",
        padding: "60px 20px",
        background: "#fff",
      }}
    >
      {/* Heading */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h2
          style={{
            fontSize: "36px",
            fontWeight: 700,
            color: "#1F2937",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Testimonials from{" "}
          <span style={{ color: "#2563EB" }}>Our Partners</span>
        </h2>

        <p
          style={{
            marginTop: "12px",
            fontSize: "18px",
            color: "#374151",
            marginBottom: 0,
          }}
        >
          What <span style={{ color: "#2563EB" }}>Our Clients</span> Are Saying
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(500px,1fr))",
          gap: "20px",
        }}
      >
        {testimonials.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #E5E7EB",
              borderRadius: "16px",
              padding: "28px 40px",
              background: "#fff",
              minHeight: "220px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <img
              src={item.logo}
              alt="logo"
              style={{
                width: "52px",
                height: "52px",
                objectFit: "contain",
                marginBottom: "20px",
              }}
            />

            <p
              style={{
                margin: 0,
                fontSize: "15px",
                lineHeight: "1.9",
                color: "#374151",
                maxWidth: "95%",
              }}
            >
              "{item.text}"
            </p>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
          marginTop: "24px",
        }}
      >
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#2563EB",
          }}
        />

        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#D1D5DB",
          }}
        />
      </div>
    </section>
  );
}
