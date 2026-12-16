import React from "react";
import LoginModalButton from "./login";

export default function Reviews() {
  const reviews = [
    {
      name: "Hanna M.",
      text: (
        <>
          This app has been a <span className="font-bold">game-changer</span> for me! It&apos;s saved me so much time and effort in reading and comprehending books. Highly recommend it to all book lovers.
        </>
      ),
    },
    {
      name: "David B.",
      text: (
        <>
          I love this app! It provides <span className="font-bold">concise and accurate summaries</span> of books in a way that is easy to understand. It&apos;s also very user-friendly and intuitive.
        </>
      ),
    },
    {
      name: "Nathan S.",
      text: (
        <>
          This app is a great way to get the <span className="font-bold">main takeaways</span> from a book without having to read the entire thing. The summaries are well-written and informative. Definitely worth downloading.
        </>
      ),
    },
    {
      name: "Ryan R.",
      text: (
        <>
          If you&apos;re a busy person who loves reading but <span className="font-bold">doesn&apos;t have the time</span> to read every book in full, this app is for you! The summaries are thorough and provide a great overview of the book&apos;s content.
        </>
      ),
    },
  ];

  return (
    <section className="max-w-2xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
        What our members say
      </h2>

      <div className="space-y-6">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-[#fff3d7] p-6 rounded-md space-y-2"
          >
            {/* Header row: Name + 5 Blue/Gold Stars */}
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">{review.name}</span>
              <div className="flex items-center text-[#0564f1]" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, starIndex) => (
                  <svg
                    key={starIndex}
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Review Body */}
            <p className="text-gray-700 leading-relaxed">{review.text}</p>
          </div>
        ))}
      </div>
       <div className="mt-8 flex justify-center">
        <div className="w-full max-w-[350px] [&_button]:w-full">
          <LoginModalButton />
        </div>
      </div>
    </section>
  );
}
