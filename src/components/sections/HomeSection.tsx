const HomeSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#E42278]">
      
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#0f0f0f]/10 rounded-full -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-48 h-48 md:w-72 md:h-72 bg-[#f9f9f9]/10 rounded-full translate-y-1/3 -translate-x-1/3" />
      <div className="absolute top-1/2 left-0 w-32 h-32 md:w-52 md:h-52 bg-[#0f0f0f]/5 rounded-full -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-24 h-24 md:w-40 md:h-40 bg-[#f9f9f9]/15 rounded-full translate-x-1/3" />

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-[#c91e6a]/30 to-transparent pointer-events-none" />

      <div className="relative z-10 text-center px-6 py-24 md:py-32 xl:py-40 max-w-4xl mx-auto">
        <p className="text-[#f9f9f9] text-xs md:text-sm tracking-[0.5em] uppercase mb-4 md:mb-6">
          Estudiante de Arquitectura
        </p>
        <h1 className="text-[#f9f9f9] text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl leading-tight mb-6 md:mb-8 titleHomeSection">
          María Eugenia Agretti
        </h1>
        <div className="flex items-center justify-center gap-3 mb-6 md:mb-8">
          <div className="w-8 md:w-14 h-px bg-[#f9f9f9]/70" />
          <div className="w-1 h-1 rounded-full bg-[#f9f9f9]/70" />
          <div className="w-8 md:w-14 h-px bg-[#f9f9f9]/70" />
        </div>
        <p className="text-[#f9f9f9]/75 text-sm md:text-base xl:text-lg max-w-xs md:max-w-sm mx-auto mb-10 md:mb-14 leading-relaxed tracking-wide">
          Diseño espacios que cuentan historias.
        </p>
        <a
          href="#sobre-mi"
          className="inline-block border border-[#f9f9f9]/70 text-[#f9f9f9] text-xs md:text-sm tracking-[0.25em] uppercase px-8 md:px-10 py-3 md:py-4 hover:bg-[#f9f9f9] hover:text-[#E42278] hover:border-[#f9f9f9] transition-all duration-300"
        >
          Conocé mi trabajo
        </a>
      </div>
    </section>
  );
};

export default HomeSection;
