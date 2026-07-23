import Image from "next/image";

const features = ["Tailored Solutions", "Industry Insights", "Expert Guidance"];

export default function Hero() {
  return (
    <section
      style={{ maxWidth: "1300px", marginTop: "48px ", marginLeft: "24px" }}
      className="mt-8 pt-10 border-blue-500"
    >
      <div style={{}} className="max-w-[1360px] mx-auto px-4 lg:px-6">
        <div className="bg-blue-50 rounded-3xl shadow-[0_4px_65px_1px_rgba(0,7,43,0.15)] overflow-hidden">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 px-8 lg:px-12 py-8">
            {/* LEFT */}

            <div
              style={{ paddingLeft: "32px" }}
              className="w-full lg:w-1/2 lg:ml-7 flex flex-col justify-between gap-10 lg:pl-8 py-10"
            >
              <h1 className="text-center lg:text-left text-[60px] leading-[60px] font-bold max-w-[700px] px-8 lg:px-0">
                Next-Gen <span className="text-[#2874F0]">Expertise</span> For
                Your <span className="text-[#2874F0]">Enterprise</span>
              </h1>

              <p className="text-center lg:text-left text-2xl text-gray-700 max-w-[350px] px-8 lg:px-0">
                Cultivate high-performance teams through expert learning.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-5 px-8 lg:px-0">
                {features.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full border-2 border-green-600 flex items-center justify-center text-green-600 text-xs">
                      ✓
                    </span>

                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-center lg:justify-start px-8 lg:px-0">
                <button className="w-[170px] py-3 rounded-lg bg-[#2874F0] text-white text-xl shadow-md">
                  Enquire Now
                </button>
              </div>
            </div>

            {/* RIGHT */}

            <div className="flex justify-center lg:justify-end items-end w-full lg:w-1/2">
              <Image
                src="/logo.png"
                alt="Hero"
                width={650}
                height={520}
                priority
                className="w-[80%] h-[80%] lg:w-full lg:h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
