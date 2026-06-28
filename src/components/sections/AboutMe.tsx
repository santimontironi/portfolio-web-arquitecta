"use client";

import { motion } from "motion/react";
import AboutMeStat from "../ui/AboutMeStat";
import { staggerContainer, fadeUpItem, viewport } from "@/config/motion.config";

const AboutMe = () => {
  return (
    <section
      id="sobre-mi"
      className="relative w-full bg-[#0f0f0f] overflow-hidden px-6 py-24 md:py-32 xl:py-40 xl:px-15 2xl:px-20"
    >

      <div className="absolute top-6 left-6 md:top-8 md:left-8 w-8 h-8 md:w-10 md:h-10 border-l border-t border-[#f9f9f9]/10 pointer-events-none" />
      <div className="absolute top-6 right-6 md:top-8 md:right-8 w-8 h-8 md:w-10 md:h-10 border-r border-t border-[#f9f9f9]/10 pointer-events-none" />
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-8 h-8 md:w-10 md:h-10 border-l border-b border-[#f9f9f9]/10 pointer-events-none" />
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-8 h-8 md:w-10 md:h-10 border-r border-b border-[#f9f9f9]/10 pointer-events-none" />

      <div className="absolute bottom-0 left-[-12%] xl:left-[-8%] w-72 h-72 md:w-md md:h-112 rounded-full border border-[#E42278]/20 pointer-events-none" />

      {/* Resplandor magenta sutil para dar profundidad. */}
      <div className="absolute -bottom-20 left-[-10%] w-80 h-80 rounded-full bg-[#E42278]/10 blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-3xl xl:max-w-6xl mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_1fr] gap-12 xl:gap-24 items-start">

          <motion.div
            className="flex flex-col gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.div variants={fadeUpItem} className="flex items-center gap-3">
              <p className="text-[#E42278] text-xs tracking-[0.5em] uppercase">
                Sobre mí
              </p>
            </motion.div>

            <motion.h2 variants={fadeUpItem} className="text-[#f9f9f9] text-3xl md:text-4xl xl:text-5xl leading-tight">
              Construyendo espacios,{" "}
              <span className="text-[#E42278]">construyendo</span> un{" "}
              <span className="text-[#E42278]">sueño</span>
            </motion.h2>

            <motion.div variants={fadeUpItem} className="flex items-center gap-3">
              <div className="w-8 md:w-14 h-px bg-[#E42278]/60" />
              <div className="w-1 h-1 rounded-full bg-[#E42278]/60" />
            </motion.div>

            <motion.div variants={fadeUpItem} className="flex flex-col gap-4 text-[#f9f9f9]/65 text-sm md:text-base leading-relaxed tracking-wide">
              <p>
                Soy María Eugenia Agretti, estudiante avanzada de Arquitectura apasionada por
                el diseño de espacios que combinan estética, funcionalidad y emoción. A lo largo
                de mi carrera fui desarrollando una mirada propia, sensible a los detalles y
                comprometida con cada proyecto.
              </p>
              <p>
                Mi camino aún está en construcción, y eso es exactamente lo que me impulsa:
                crear arquitectura que cuente historias y transforme la manera en que las
                personas habitan el mundo.
              </p>
            </motion.div>

            <motion.div variants={fadeUpItem} className="pt-2">
              <a
                href="#contacto"
                className="group inline-flex items-center gap-3 border border-[#E42278]/70 text-[#E42278] text-xs tracking-[0.25em] uppercase px-8 py-3 hover:bg-[#E42278] hover:text-[#f9f9f9] hover:border-[#E42278] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-12px_rgba(228,34,120,0.5)] transition-all duration-300"
              >
                Hablemos
                <i className="bi bi-arrow-down-right text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex flex-col gap-8 xl:pt-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.span variants={fadeUpItem} className="titleHomeSection text-[#E42278]/90 text-3xl md:text-4xl leading-none xl:text-5xl [text-shadow:0_0_40px_rgba(228,34,120,0.25)]">
              “Diseñar es decidir.”
            </motion.span>

            <div className="flex flex-col">
              <motion.div variants={fadeUpItem}>
                <AboutMeStat value="2" label="Años para recibirse" />
              </motion.div>
              <motion.div variants={fadeUpItem}>
                <AboutMeStat value="+3" label="Años de carrera" />
              </motion.div>
              <motion.div variants={fadeUpItem}>
                <AboutMeStat value="100%" label="Dedicación y pasión" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
