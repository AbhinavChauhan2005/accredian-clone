"use client";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaHeadset,
} from "react-icons/fa";

export default function FooterSection() {
  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      {/* CTA SECTION */}
      <div
        style={{
          background: "#2574EA",
          borderRadius: "18px",
          padding: "35px 50px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* circles */}
        <div
          style={{
            position: "absolute",
            right: "-100px",
            top: "-150px",
            width: "700px",
            height: "700px",
            borderRadius: "50%",
            border: "70px solid rgba(255,255,255,0.05)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "25px",
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "#fff",
              borderRadius: "16px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <FaHeadset
              style={{
                fontSize: "42px",
                color: "#2574EA",
              }}
            />
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "36px",
                fontWeight: "700",
              }}
            >
              Want to Learn More About Our Training Solutions?
            </h2>

            <p
              style={{
                marginTop: "10px",
                fontSize: "20px",
              }}
            >
              Get Expert Guidance for Your Team's Success!
            </p>
          </div>
        </div>

        <button
          style={{
            background: "#fff",
            color: "#2574EA",
            border: "none",
            borderRadius: "12px",
            padding: "16px 40px",
            fontSize: "20px",
            fontWeight: "600",
            cursor: "pointer",
            zIndex: 2,
          }}
        >
          Contact Us →
        </button>
      </div>

      {/* FOOTER */}
      <div
        style={{
          marginTop: "100px",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2
              style={{
                color: "#2574EA",
                margin: 0,
                fontSize: "52px",
                fontWeight: "700",
              }}
            >
              accredian
            </h2>

            <p
              style={{
                marginTop: "-5px",
                color: "#666",
              }}
            >
              credentials that matter
            </p>

            <div
              style={{
                display: "flex",
                gap: "18px",
                marginTop: "25px",
                fontSize: "24px",
                color: "#374151",
              }}
            >
              <FaFacebookF />
              <FaLinkedinIn />
              <FaTwitter />
              <FaInstagram />
              <FaYoutube />
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
            }}
          >
            <button
              style={{
                background: "#2574EA",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "14px 35px",
                fontSize: "24px",
                cursor: "pointer",
              }}
            >
              Enquire Now
            </button>

            <p
              style={{
                marginTop: "12px",
                color: "#444",
              }}
            >
              Speak with our Advisor
            </p>
          </div>
        </div>

        <hr
          style={{
            margin: "40px 0",
            border: "none",
            borderTop: "1px solid #ddd",
          }}
        />

        {/* Links Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "40px",
          }}
        >
          <div>
            <h3 className="font-bold">Accredian</h3>

            <p>About</p>
            <p>Blog</p>
            <p>Why Accredian</p>
          </div>

          <div>
            <h3 className="font-bold">Contact Us</h3>
            <p>
              EMAIL US :{" "}
              <span className="text-blue-500">enterprise@accredian.com</span>
            </p>{" "}
            <p
              style={{
                maxWidth: "500px",
              }}
            >
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
              Gurugram, Haryana
            </p>
          </div>
        </div>

        <hr
          style={{
            margin: "40px 0 20px",
            border: "none",
            borderTop: "1px solid #ddd",
          }}
        />

        <p
          style={{
            textAlign: "center",
            color: "#444",
            margin: 0,
          }}
        >
          © 2026 Accredian. All Rights Reserved
        </p>
      </div>
    </div>
  );
}
