import React from "react";

export default function Numbers() {
  const stats = [
    {
      icon: (
        <svg className="w-11 h-11 text-[#0365f2]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
        </svg>
      ),
      number: "3 Million",
      description: <>Downloads on all <br /> platforms</>,
    },
    {
      icon: (
        <div className="flex items-center gap-0.5 text-[#0365f2] h-11">
          {[...Array(4)].map((_, i) => (
            <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          {/* Half Star */}
          <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
            <defs>
              <linearGradient id="halfStar">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#93c5fd" />
              </linearGradient>
            </defs>
            <path
              fill="url(#halfStar)"
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        </div>
      ),
      number: "4.5 Stars",
      description: <>Average ratings on iOS <br /> and Google Play</>,
    },
    {
      icon: (
        <svg className="w-11 h-11 text-[#0365f2]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
        </svg>
      ),
      number: "97%",
      description: <>Of Summarist <br /> members create a <br /> better reading habit</>,
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-10">
        Start growing with Summarist now
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-[#d7e9ff] rounded-xl px-6 py-10 flex flex-col items-center text-center"
          >
            <div className="mb-3">{stat.icon}</div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {stat.number}
            </h3>
            <p className="text-gray-700 font-light max-w-[220px]">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
