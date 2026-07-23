export default function Stats() {
  const stats = [
    {
      number: "10K+",
      description: "Professionals Trained For Exceptional Career Success",
    },
    {
      number: "200+",
      description: "Sessions Delivered With Unmatched Learning Excellence",
    },
    {
      number: "5K+",
      description: "Active Learners Engaged In Dynamic Courses",
    },
  ];

  return (
    <section style={{ marginTop: "100px" }} className="py-24 mt-12 ">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-[#1B2340]">Our </span>
            <span className="text-[#2563EB]">Track Record</span>
          </h2>

          <p
            style={{ marginTop: "10px" }}
            className="mt-4 text-lg md:text-xl text-gray-700"
          >
            The Numbers Behind{" "}
            <span className="text-[#2563EB] font-medium">Our Success</span>
          </p>
        </div>

        {/* Stats */}
        <div
          style={{ marginTop: "50px" }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3"
        >
          {stats.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center px-10 ${
                index !== stats.length - 1 ? "md:border-r border-gray-200" : ""
              }`}
            >
              {/* Badge */}
              <div className="bg-[#E8F1FF] rounded-full px-8 py-3">
                <h3 className="text-[#2563EB] text-3xl md:text-4xl font-bold">
                  {item.number}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-8 text-lg md:text-xl leading-9 text-[#1B2340] max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
