"use client";

import { useState } from "react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b-2 border-white/40">
      <nav className="w-full px-6 py-4 md:py-5 xl:py-6 xl:px-15 2xl:px-20 bg-[#0f0f0f] border-b border-[#f9f9f9]/5 flex items-center justify-between">
        <a
          href="#inicio"
          className="text-sm md:text-base tracking-[0.3em] uppercase font-semibold text-[#f9f9f9] hover:text-[#E42278] transition-colors duration-300"
        >
          M. E. Agretti
        </a>

        <ul className="hidden md:flex gap-8 xl:gap-12">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="relative text-xs tracking-[0.2em] uppercase text-[#f9f9f9]/60 hover:text-[#f9f9f9] transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#E42278] after:transition-all after:duration-300 hover:after:w-full"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menú"
        >
          <span className={`block w-5 h-px bg-[#f9f9f9] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-px bg-[#f9f9f9] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-[#f9f9f9] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0f0f0f] border-t border-[#f9f9f9]/5 ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-6 px-6 py-6">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#f9f9f9]/50 hover:text-[#f9f9f9] transition-colors duration-300 group"
                onClick={() => setMenuOpen(false)}
              >
                <span className="block w-0 h-px bg-[#E42278] group-hover:w-4 transition-all duration-300" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
