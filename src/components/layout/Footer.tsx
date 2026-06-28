"use client";

import { motion } from "motion/react";
import { staggerContainer, fadeUpItem, viewport } from "@/config/motion.config";

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

const socialLinks = [
  { icon: "bi-envelope", href: "mailto:mariaeugenia@agretti.com", label: "Email" },
  { icon: "bi-instagram", href: "https://instagram.com/me.agretti", label: "Instagram" },
  { icon: "bi-whatsapp", href: "https://wa.me/5491100000000", label: "WhatsApp" },
];

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#E42278] overflow-hidden px-6 py-10 md:py-12 xl:px-15 2xl:px-20">
      <div className="absolute top-6 left-6 md:top-8 md:left-8 w-8 h-8 border-l border-t border-[#f9f9f9]/20 pointer-events-none" />
      <div className="absolute top-6 right-6 md:top-8 md:right-8 w-8 h-8 border-r border-t border-[#f9f9f9]/20 pointer-events-none" />
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-8 h-8 border-l border-b border-[#f9f9f9]/20 pointer-events-none" />
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-8 h-8 border-r border-b border-[#f9f9f9]/20 pointer-events-none" />
      <div className="absolute -bottom-24 -right-20 w-64 h-64 md:w-80 md:h-80 rounded-full border border-[#f9f9f9]/15 pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto flex flex-col gap-8 md:gap-10"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <div className="flex flex-col gap-5 md:gap-6 pb-6 md:pb-8 border-b border-[#f9f9f9]/20">
    
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.span variants={fadeUpItem} className="titleHomeSection text-[#f9f9f9] text-4xl md:text-6xl xl:text-7xl leading-none [text-shadow:0_4px_30px_rgba(15,15,15,0.2)]">
              Hagamos algo juntos
            </motion.span>

            <motion.a
              variants={fadeUpItem}
              href="#contacto"
              className="group inline-flex items-center gap-3 border border-[#f9f9f9]/70 text-[#f9f9f9] text-xs md:text-sm tracking-[0.25em] uppercase px-8 py-3.5 hover:bg-[#f9f9f9] hover:text-[#E42278] hover:border-[#f9f9f9] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-12px_rgba(15,15,15,0.5)] transition-all duration-300 shrink-0 self-start md:self-auto"
            >
              Escribime
              <i className="bi bi-arrow-up-right text-sm md:text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <motion.div variants={fadeUpItem} className="flex flex-col gap-6">
            <a
              href="#inicio"
              className="w-fit text-sm tracking-[0.3em] uppercase font-semibold text-[#f9f9f9] hover:text-[#0f0f0f] transition-colors duration-300"
            >
              Ma. E. Agretti
            </a>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#f9f9f9]/90 hover:text-[#f9f9f9] transition-colors duration-300"
                  >
                    <span className="relative pb-1">
                      {label}
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-[#f9f9f9] transition-all duration-300 group-hover:w-full" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.ul variants={fadeUpItem} className="flex items-center gap-3">
            {socialLinks.map(({ icon, href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-[#f9f9f9]/30 text-[#f9f9f9] hover:bg-[#f9f9f9] hover:text-[#E42278] hover:border-[#f9f9f9] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(15,15,15,0.5)] transition-all duration-300"
                >
                  <i className={`bi ${icon}`} />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.p variants={fadeUpItem} className="text-[#f9f9f9]/80 text-xs tracking-wide text-center pt-6 border-t border-[#f9f9f9]/10">
          © {new Date().getFullYear()} María Eugenia Agretti — Todos los derechos reservados.
        </motion.p>
      </motion.div>
    </footer>
  );
};

export default Footer;
