import React from "react";

const Footer = ({ setCurrentPage }) => {
  const navLinks = [
    { href: "/", text: "Home", page: "landing" },
    { href: "/about", text: "About", page: "about" },
    { href: "/missions", text: "Missions", page: "missions" },
    { href: "/allies", text: "Allies", page: "allies" },
    { href: "/contact", text: "Contact", page: "contact" },
  ];

  const handleNavClick = (page) => {
    if (setCurrentPage) {
      setCurrentPage(page);
    }
  };

  return (
    <footer className="bg-gray-900/50 border-t-2 border-red-700/50 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="text-4xl font-black tracking-wider text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] mb-4">
            CAPTAIN AMERICA
          </div>

          {/* Quote */}
          <p className="text-lg italic text-gray-200 mb-6">
            "I can do this all day."
          </p>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8">
            {navLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                onClick={() => handleNavClick(link.page)}
                className="font-semibold hover:text-red-400 transition-colors duration-300"
              >
                {link.text}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-gray-400 border-t border-gray-800 pt-6 w-full max-w-lg mx-auto">
            <p>
              &copy; {new Date().getFullYear()} The Official Archives of Captain
              Steve Rogers. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
