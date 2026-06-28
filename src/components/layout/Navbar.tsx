"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { spinSlow } from "@/config/motion.config";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav
        className={`relative w-full px-6 py-4 md:py-5 xl:py-6 xl:px-15 2xl:px-20 flex items-center justify-between border-b transition-all duration-500 ${
          scrolled
            ? "bg-[#0f0f0f]/85 backdrop-blur-md border-[#f9f9f9]/10 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)]"
            : "bg-[#0f0f0f] border-[#f9f9f9]/5"
        }`}
      >
        {/* Línea de acento magenta que aparece al hacer scroll. */}
        <span
          className={`absolute bottom-0 left-0 h-px bg-linear-to-r from-transparent via-[#E42278]/70 to-transparent transition-all duration-700 ${
            scrolled ? "w-full opacity-100" : "w-0 opacity-0"
          }`}
        />
        <a href="#inicio" className="group flex items-center gap-3">
          <span className="relative hidden sm:flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#f9f9f9]/15 group-hover:border-[#E42278]/50 transition-colors duration-300">
            <span className="absolute w-full h-px bg-[#f9f9f9]/10" />
            <span className="absolute h-full w-px bg-[#f9f9f9]/10" />
            <motion.span
              className="absolute inset-0"
              {...spinSlow}
            >
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#E42278]" />
            </motion.span>
          </span>
          <span className="flex flex-col leading-none gap-1.5">
            <span className="text-sm md:text-base tracking-[0.3em] uppercase font-semibold text-[#f9f9f9] group-hover:text-[#E42278] transition-colors duration-300">
              M. E. Agretti
            </span>
            <span className="text-[9px] tracking-[0.45em] uppercase text-[#f9f9f9]/40 group-hover:text-[#f9f9f9]/60 transition-colors duration-300">
              Arquitectura
            </span>
          </span>
        </a>

        <ul className="hidden md:flex gap-8 xl:gap-12">
          {navLinks.map(({ label, href}) => (
            <li key={href}>
              <a
                href={href}
                className="group flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#f9f9f9]/60 hover:text-[#f9f9f9] transition-colors duration-300"
              >
                <span className="relative pb-1">
                  {label}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#E42278] transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menú"
        >
          <span className={`block w-5 h-px bg-[#f9f9f9] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2 bg-[#E42278]" : ""}`} />
          <span className={`block w-5 h-px bg-[#f9f9f9] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-[#f9f9f9] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2 bg-[#E42278]" : ""}`} />
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0f0f0f] border-t border-[#f9f9f9]/5 ${
          menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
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
        <div className="px-6 pb-5 flex items-center gap-3 text-[#f9f9f9]/20 text-[9px] tracking-[0.4em] uppercase">
          <span className="w-4 h-px bg-[#f9f9f9]/15" />
          Plano de obra
        </div>
      </div>
    </header>
  );
};

export default Navbar;
