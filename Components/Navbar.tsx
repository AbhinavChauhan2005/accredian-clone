"use client";

import Link from "next/link";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Stats", href: "#stats" },
  { name: "Clients", href: "#clients" },
  { name: "Accredian Edge", href: "#accredian-edge" },
  { name: "CAT", href: "#cat" },
  { name: "How It Works", href: "#howItWorks" },
  { name: "FAQs", href: "#faqs" },
  { name: "Testimonials", href: "#testimonials" },
];
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[85rem] mx-auto h-[74px] px-4 flex items-center justify-between">
        <Link
          style={{
            marginLeft: "24px",
            display: "inline-block",
            lineHeight: "1",
          }}
          href="/"
          className="leading-none"
        >
          <h1 className="text-[26px] font-bold text-[#2874F0] ">accredian</h1>

          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "2px",
              fontSize: "8px",
              color: "#6b7280",
              margin: "4px 0 0 0",
              width: "fit-content",
            }}
            className="uppercase tracking-[2px] text-[8px] text-gray-500"
          >
            credentials that matter
          </p>
        </Link>

        <nav>
          <ul
            style={{ paddingRight: "64px", fontWeight: "bold" }}
            className="hidden lg:flex items-center gap-10 text-[17px]"
          >
            {navItems.map((item, index) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`pb-1 transition ${
                    index === 0
                      ? "text-[#2874F0] border-b-[3px] border-[#2874F0]"
                      : "hover:text-[#2874F0]"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
