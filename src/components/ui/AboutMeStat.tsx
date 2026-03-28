import type { AboutMeStatProp } from "@/types";

const AboutMeStat = ({ value, label }: AboutMeStatProp) => {
  return (
    <div key={label} className="flex flex-col gap-1">
      <span className="text-[#E42278] text-2xl md:text-3xl xl:text-4xl">{value}</span>
      <span className="text-[#f9f9f9]/40 text-xs tracking-wide whitespace-pre-line leading-snug">
        {label}
      </span>
    </div>
  )
}

export default AboutMeStat