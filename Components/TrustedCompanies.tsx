import Image from "next/image";

const companies = [
  "/rel.png",
  "/hcl.png",
  "/ibm.png",
  "/crif.png",
  "/adp.svg",
  "/bayer.svg",
];

export default function TrustedCompanies() {
  return (
    <section
      style={{
        paddingTop: "80px",
        paddingBottom: "1px",
      }}
    >
      {/* Heading */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <h2
          style={{
            fontSize: "40px",
            fontWeight: 700,
            color: "#182033",
          }}
        >
          Our Proven <span style={{ color: "#246BFD" }}>Partnerships</span>
        </h2>

        <p
          style={{
            marginTop: "12px",
            fontSize: "18px",
            color: "#4B5563",
          }}
        >
          Successful Collaborations With the{" "}
          <span style={{ color: "#246BFD" }}>Industry’s Best</span>
        </p>
      </div>

      {/* Logos */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 20px",
        }}
      >
        {companies.map((logo, index) => (
          <Image
            key={index}
            src={logo}
            alt="company logo"
            width={120}
            height={60}
            style={{
              objectFit: "contain",
            }}
          />
        ))}
      </div>

      {/* Next heading */}
      <div
        style={{
          textAlign: "center",
          marginTop: "90px",
        }}
      >
        <h2
          style={{
            fontSize: "40px",
            fontWeight: 700,
            color: "#182033",
          }}
        >
          The <span style={{ color: "#246BFD" }}>Accredian Edge</span>
        </h2>

        <p
          style={{
            marginTop: "12px",
            fontSize: "18px",
            color: "#4B5563",
          }}
        >
          Key Aspects of{" "}
          <span style={{ color: "#246BFD" }}>Our Strategic Training</span>
        </p>
      </div>
    </section>
  );
}
