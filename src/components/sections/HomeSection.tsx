"use client";

import { motion } from "motion/react";
import Typewriter from "typewriter-effect";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { staggerContainer, fadeUpItem, drawLine, viewport } from "@/config/motion.config";

const initParticles = async (engine: Engine) => {
  await loadSlim(engine);
};

const particlesOptions: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  fpsLimit: 60,
  particles: {
    number: { value: 120, density: { enable: true, width: 1920, height: 1080 } },
    color: { value: "#f9f9f9" },
    links: { enable: false, color: "#ffffff", opacity: 0.5, distance: 140, width: 1 },
    opacity: {
      value: { min: 0.2, max: 0.6 },
      animation: { enable: true, speed: 0.6, sync: false },
    },
    size: { value: { min: 1, max: 15 } },
    move: {
      enable: true,
      speed: 1,
      direction: "none",
      random: true,
      straight: false,
      outModes: { default: "out" },
    },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      resize: { enable: true },
    },
    modes: {
      repulse: { distance: 120, duration: 0.4 },
    },
  },
  detectRetina: true,
};

const HomeSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#E42278]">

      <ParticlesProvider init={initParticles}>
        <Particles id="hero-particles" options={particlesOptions} className="absolute inset-0" />
      </ParticlesProvider>

      <div className="absolute top-6 left-6 md:top-8 md:left-8 w-8 h-8 md:w-10 md:h-10 border-l border-t border-[#f9f9f9]/30 pointer-events-none" />
      <div className="absolute top-6 right-6 md:top-8 md:right-8 w-8 h-8 md:w-10 md:h-10 border-r border-t border-[#f9f9f9]/30 pointer-events-none" />
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-8 h-8 md:w-10 md:h-10 border-l border-b border-[#f9f9f9]/30 pointer-events-none" />
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-8 h-8 md:w-10 md:h-10 border-r border-b border-[#f9f9f9]/30 pointer-events-none" />

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-[#c91e6a]/30 to-transparent pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(15,15,15,0.28)_100%)]" />

      <motion.div
        className="relative z-10 text-center px-6 py-24 md:py-32 xl:py-40 max-w-6xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.p variants={fadeUpItem} className="text-[#f9f9f9]/90 text-xs md:text-sm tracking-[0.5em] uppercase mb-4 md:mb-6">
          Estudiante de Arquitectura
        </motion.p>
        <motion.h1 variants={fadeUpItem} className="text-[#f9f9f9] text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl leading-tight mb-6 md:mb-8 titleHomeSection [text-shadow:0_4px_30px_rgba(15,15,15,0.25)]">
          María Eugenia Agretti
        </motion.h1>
        <motion.div variants={fadeUpItem} className="flex items-center justify-center gap-3 mb-6 md:mb-8">
          <motion.div
            className="w-8 md:w-14 h-px bg-[#f9f9f9]/70"
            style={{ transformOrigin: "left" }}
            variants={drawLine}
          />
          <div className="w-1 h-1 rounded-full bg-[#f9f9f9]/70" />
          <motion.div
            className="w-8 md:w-14 h-px bg-[#f9f9f9]/70"
            style={{ transformOrigin: "left" }}
            variants={drawLine}
          />
        </motion.div>
        <motion.div variants={fadeUpItem} className="text-[#f9f9f9]/75 text-sm md:text-base xl:text-lg max-w-xs md:max-w-xl mx-auto mb-10 md:mb-14 leading-relaxed tracking-wide min-h-7">
          <Typewriter
            options={{
              strings: [
                "Diseño espacios que cuentan historias.",
                "Transformo ideas en planos.",
                "Creo ambientes que inspiran y conectan.",
                "Arquitectura pensada para las personas.",
              ],
              autoStart: true,
              loop: true,
              delay: 45,
              deleteSpeed: 30,
            }}
          />
        </motion.div>
        <motion.a
          variants={fadeUpItem}
          href="#sobre-mi"
          className="group inline-flex items-center gap-3 border border-[#f9f9f9]/70 text-[#f9f9f9] text-xs md:text-sm tracking-[0.25em] uppercase px-8 md:px-10 py-3 md:py-4 backdrop-blur-[2px] shadow-[0_10px_30px_-12px_rgba(15,15,15,0.5)] hover:bg-[#f9f9f9] hover:text-[#E42278] hover:border-[#f9f9f9] hover:shadow-[0_14px_40px_-12px_rgba(249,249,249,0.45)] hover:-translate-y-0.5 transition-all duration-300"
        >
          Conocé mi trabajo
          <i className="bi bi-arrow-down-right text-sm md:text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HomeSection;
