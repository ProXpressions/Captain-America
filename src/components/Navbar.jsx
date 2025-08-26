import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    // Animate the navbar once GSAP is available
    if (window.gsap) {
      window.gsap.fromTo(
        "header",
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power3.out" }
      );
    }
  }, []);

  const navLinks = [
    { href: "/about", text: "About" },
    { href: "/missions", text: "Missions" },
    { href: "/allies", text: "Allies" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-6 bg-transparent">
      <nav className="container mx-auto flex justify-between items-center">
        <div
          className="text-3xl font-black tracking-wider text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          id="logo"
          onClick={()=>navigate('/')}
        >
          CA
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-lg font-semibold">
          {navLinks.map((link) => (
            <a
              key={link.text}
              href={link.href}
              className="relative text-white hover:text-red-400 transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] after:bottom-[-5px] after:left-1/2 after:-translate-x-1/2 after:bg-red-700 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.text}
            </a>
          ))}
        </div>
        <a
          href="/contact"
          className="hidden md:block px-6 py-2 border-2 border-red-500 text-white font-bold rounded-lg hover:bg-red-500 transition duration-300"
          id="contact-btn"
        >
          Contact
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white z-50"
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`md:hidden fixed top-0 left-0 w-full h-screen bg-[#0a192f] transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="text-white text-3xl font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
