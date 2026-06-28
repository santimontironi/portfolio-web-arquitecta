import type { ContactMediumProp } from "@/types";

const ContactMedium = ({ icon, label, value, href }: ContactMediumProp) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 md:gap-5 p-4 md:p-5 border border-[#f9f9f9]/10 hover:border-[#E42278]/50 hover:bg-[#E42278]/5 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(228,34,120,0.45)] transition-all duration-300"
    >
    
      <span className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-[#f9f9f9]/15 text-[#f9f9f9]/70 group-hover:border-[#E42278] group-hover:bg-[#E42278] group-hover:text-[#f9f9f9] group-hover:shadow-[0_0_22px_-4px_rgba(228,34,120,0.7)] transition-all duration-300 shrink-0">
        <i className={`bi ${icon} text-base md:text-lg`} aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-0.5">
        <span className="text-[#f9f9f9]/50 text-xs tracking-[0.2em] uppercase group-hover:text-[#E42278]/80 transition-colors duration-300">{label}</span>
        <span className="text-[#f9f9f9] text-sm tracking-wide transition-colors duration-300">
          {value}
        </span>
      </div>

      <div className="ml-auto text-[#f9f9f9]/30 group-hover:text-[#E42278] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
        <i className="bi bi-arrow-up-right text-base" aria-hidden="true" />
      </div>
    </a>
  );
};

export default ContactMedium;
