import { useState } from 'react';
import bookLogo from '/assets/book-logo.png';

export default function Navbar({ onOpenLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  const navLinks = [
    { label: 'Login', href: '#Login' },
    { label: 'About', href: '#About' },
    { label: 'Contact', href: '#Contact' },
    { label: 'Help', href: '#Help' },
  ];

  const handleLinkClick = (e, label) => {
    setActiveLink(label);
    setMenuOpen(false);

    if (label === 'Login') {
      e.preventDefault();
      if (onOpenLogin) {
        onOpenLogin();
      }
    }
  };

  return (
    <nav className="w-full bg-gray-50 px-6 py-4">
      <div className="w-full flex items-center">
        <a
          href="#"
          onClick={() => setActiveLink('')}
          className="flex items-center space-x-2.5 text-black"
        >
          <img
            src={bookLogo}
            alt="Summaritist"
            className="h-12 object-contain"
          />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 ml-auto">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.label)}
                className={`font-medium transition-colors ${
                  activeLink === link.label
                    ? 'text-[#2bd97c]'
                    : 'text-black hover:text-[#2bd97c]'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="md:hidden ml-auto p-2 rounded-md text-gray-800 hover:bg-gray-200 focus:outline-none"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 mt-4 space-y-4 shadow-md">
          <ul className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.label)}
                  className={`block font-medium py-1 transition-colors ${
                    activeLink === link.label
                      ? 'text-[#2bd97c]'
                      : 'text-gray-800 hover:text-[#2bd97c]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
