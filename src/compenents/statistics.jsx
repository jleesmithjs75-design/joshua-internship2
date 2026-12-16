import React from "react";

export default function Statistics() {
  const topHeadings = [
    <>Enhance your <br /> knowledge</>,
    <>Achieve greater <br />success</>,
    "Improve your health",
    <>Develop better <br /> parenting skills</>,
    "Increase happiness",
    <>Be the best version <br /> of yourself!</>,
  ];

  const bottomHeadings = [
    "Expand your learning",
    <>Accomplish your <br /> goals</>,
    <>Strengthen your <br /> vitality</>,
    <>Become a better <br /> caregiver</>,
    "Improve your mood",
    <>Maximize your <br /> abilities</>,
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-12 space-y-16">
      {/* First Block: Headings on Left, Gray Percentage Box on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
        <div className="space-y-3">
          {topHeadings.map((text, index) => (
            <h2
              key={index}
              className="text-2xl md:text-3xl font-bold text-gray-900 hover:text-[#2bd97c] transition-colors duration-200 cursor-pointer"
            >
              {text}
            </h2>
          ))}
        </div>

        <div className="bg-gray-200 p-8 rounded-lg flex flex-col justify-center space-y-6">
          <div className="flex items-start gap-4">
            <span className="text-xl font-bold text-[#0365f2]">93%</span>
            <p className="text-gray-700 text-lg">
              of Summarist members <span className="font-bold">significantly increase</span> reading frequency.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-xl font-bold text-[#0365f2]">96%</span>
            <p className="text-gray-700 text-lg">
              of Summarist members <span className="font-bold">establish better</span> habits.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-xl font-bold text-[#0365f2]">90%</span>
            <p className="text-gray-700 text-lg">
              have made <span className="font-bold">significant positive</span> change to their lives.
            </p>
          </div>
        </div>
      </div>

      {/* Second Block: Gray Percentage Box on Left, Headings on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-18 items-center">
        <div className="bg-gray-200 p-8 rounded-lg space-y-6 order-2 md:order-1">
          <div className="flex items-start gap-4">
            <span className="text-xl font-bold text-[#0365f2]">91%</span>
            <p className="text-gray-700 text-lg">
              of Summarist members <span className="font-bold">report feeling more productive</span> after incorporating the service into their daily routine.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-xl font-bold text-[#0365f2]">94%</span>
            <p className="text-gray-700 text-lg">
              of Summarist members have <span className="font-bold">noticed an improvement</span> in their overall comprehension and retention of information.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-xl font-bold text-[#0365f2]">88%</span>
            <p className="text-gray-700 text-lg">
              of Summarist members <span className="font-bold">feel more informed</span> about current events and industry trends since using the platform.
            </p>
          </div>
        </div>

        <div className="space-y-3 order-1 md:order-2 md:text-left">
          {bottomHeadings.map((text, index) => (
            <h2
              key={index}
              className="text-2xl md:text-3xl font-bold text-gray-900 hover:text-[#2bd97c] transition-colors duration-200 cursor-pointer"
            >
              {text}
            </h2>
          ))}
        </div>
      </div>
    </section>
  );
}
