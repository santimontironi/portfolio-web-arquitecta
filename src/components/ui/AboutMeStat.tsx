import type { AboutMeStatProp } from "@/types";

const AboutMeStat = ({ value, label }: AboutMeStatProp) => {
  return (
    <div className="group flex items-center gap-5 md:gap-6 py-4 md:py-5 border-t border-[#f9f9f9]/10 hover:border-[#E42278]/50 transition-colors duration-300">
      <span className="text-[#E42278] text-2xl md:text-3xl xl:text-4xl font-semibold tabular-nums shrink-0 transition-transform duration-300 group-hover:translate-x-1.5">
        {value}
      </span>
      <span className="text-[#f9f9f9]/40 text-[11px] md:text-xs tracking-[0.2em] uppercase whitespace-pre-line leading-snug group-hover:text-[#f9f9f9]/70 transition-colors duration-300">
        {label}
      </span>
    </div>
  );
};

export default AboutMeStat;
