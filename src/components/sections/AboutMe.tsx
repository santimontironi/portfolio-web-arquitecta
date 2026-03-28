import AboutMeStat from "../ui/AboutMeStat";

const AboutMe = () => {
  return (
    <section
      id="sobre-mi"
      className="relative w-full bg-[#0f0f0f] overflow-hidden px-6 py-24 md:py-32 xl:py-40 xl:px-15 2xl:px-20"
    >
      <div className="absolute top-0 left-0 w-48 h-48 md:w-80 md:h-80 bg-[#E42278]/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#E42278]/30 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">

        <div className="flex flex-col gap-6 md:gap-8">
          <p className="text-[#E42278] text-xs tracking-[0.5em] uppercase">
            Sobre mí
          </p>

          <h2 className="text-[#f9f9f9] text-3xl md:text-4xl xl:text-5xl leading-tight">
            Construyendo espacios,{" "}
            <span className="text-[#E42278]">construyendo</span> un{" "}
            <span className="text-[#E42278]">sueño</span>
          </h2>

          <div className="flex items-center gap-3">
            <div className="w-8 md:w-14 h-px bg-[#E42278]/60" />
            <div className="w-1 h-1 rounded-full bg-[#E42278]/60" />
          </div>

          <div className="flex flex-col gap-4 text-[#f9f9f9]/60 text-sm md:text-base leading-relaxed tracking-wide">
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
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#f9f9f9]/5">
            <AboutMeStat value="2" label="Años para recibirse" />
            <AboutMeStat value="+3" label="Años de carrera" />
            <AboutMeStat value="100%" label="Dedicación y pasión" />
          </div>

          <div className="pt-2">
            <a
              href="#contacto"
              className="inline-block border border-[#E42278]/70 text-[#E42278] text-xs tracking-[0.25em] uppercase px-8 py-3 hover:bg-[#E42278] hover:text-[#f9f9f9] hover:border-[#E42278] transition-all duration-300"
            >
              Hablemos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
