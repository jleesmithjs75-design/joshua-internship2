import React from "react";

export default function Footer() {
  const footerColumns = [
    {
      title: "Actions",
      links: [
        "Summarist Magazine",
        "Cancel Subscription",
        "Help",
        "Contact us",
      ],
    },
    {
      title: "Useful Links",
      links: [
        "Pricing",
        "Summarist Business",
        "Gift Cards",
        "Authors & Publishers",
      ],
    },
    {
      title: "Company",
      links: [
        "About",
        "Careers",
        "Partners",
        "Code of Conduct",
      ],
    },
    {
      title: "Other",
      links: [
        "Sitemap",
        "Legal Notice",
        "Terms of Service",
        "Privacy Policies",
      ],
    },
  ];

  return (
    <footer className="bg-gray-200 text-gray-900 mt-12">
      <div className="max-w-5xl mx-auto px-6 py-14">
        {/* 4-Column Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-14">
          {footerColumns.map((column, index) => (
            <div key={index}>
              <h4 className="font-semibold text-lg mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="text-sm text-gray-700 hover:underline cursor-not-allowed"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Centered Copyright */}
        <div className="text-center font-medium text-sm text-gray-800">
          Copyright &copy; 2023 Summarist.
        </div>
      </div>
    </footer>
  );
}
