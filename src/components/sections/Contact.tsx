"use client";

import { useState } from "react";
import { motion } from "motion/react";
import ContactMedium from "@/components/ui/ContactMedium";
import { useForm } from "react-hook-form";
import { sendContactForm } from "@/services/contact.service";
import type { ContactFormData } from "@/types";
import { staggerContainer, fadeUpItem, fadeUp, viewport } from "@/config/motion.config";

const inputClass =
  "w-full bg-[#161616] border border-[#f9f9f9]/10 text-[#f9f9f9] text-sm tracking-wide px-4 py-3 placeholder:text-[#f9f9f9]/25 hover:border-[#f9f9f9]/20 focus:outline-none focus:bg-[#1a1a1a] focus:border-[#E42278]/70 focus:ring-1 focus:ring-[#E42278]/30 focus:shadow-[0_0_25px_-8px_rgba(228,34,120,0.5)] transition-all duration-300";

const errorClass = "text-[#E42278] text-xs font-bold tracking-wide";


const Contact = () => {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setStatus("idle");
    try {
      await sendContactForm(data);
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contacto"
      className="relative w-full bg-[#0f0f0f] overflow-hidden px-6 py-24 md:py-32 xl:py-40 xl:px-15 2xl:px-20"
    >

      <div className="absolute top-6 left-6 md:top-8 md:left-8 w-8 h-8 md:w-10 md:h-10 border-l border-t border-[#f9f9f9]/10 pointer-events-none" />
      <div className="absolute top-6 right-6 md:top-8 md:right-8 w-8 h-8 md:w-10 md:h-10 border-r border-t border-[#f9f9f9]/10 pointer-events-none" />
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-8 h-8 md:w-10 md:h-10 border-l border-b border-[#f9f9f9]/10 pointer-events-none" />
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-8 h-8 md:w-10 md:h-10 border-r border-b border-[#f9f9f9]/10 pointer-events-none" />

      <div className="absolute top-32 -right-20 md:right-0 w-56 h-56 md:w-80 md:h-80 rounded-full border border-[#E42278]/20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 rounded-full border border-[#E42278]/10 -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-12 md:gap-16">

        <motion.div
          className="flex flex-col gap-4 md:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={fadeUpItem} className="flex items-center gap-3">
            <p className="text-[#E42278] text-xs tracking-[0.5em] uppercase">Contacto</p>
          </motion.div>
          <motion.h2 variants={fadeUpItem} className="text-[#f9f9f9] text-3xl md:text-4xl xl:text-5xl leading-tight max-w-xl">
            ¿Tenés un proyecto en mente?{" "}
            <span className="text-[#E42278]">Hablemos.</span>
          </motion.h2>
          <motion.div variants={fadeUpItem} className="flex items-center gap-3">
            <div className="w-8 md:w-14 h-px bg-[#E42278]/60" />
            <div className="w-1 h-1 rounded-full bg-[#E42278]/60" />
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 xl:gap-20 items-start">

          <motion.div
            className="flex flex-col gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.p variants={fadeUpItem} className="text-white text-xs tracking-[0.3em] uppercase mb-2">
              Medios de contacto
            </motion.p>
            <motion.div variants={fadeUpItem}>
              <ContactMedium
                icon="bi-envelope"
                label="Email"
                value="mariaeugenia@agretti.com"
                href="mailto:mariaeugenia@agretti.com"
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <ContactMedium
                icon="bi-instagram"
                label="Instagram"
                value="@me.agretti"
                href="https://instagram.com/me.agretti"
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <ContactMedium
                icon="bi-whatsapp"
                label="WhatsApp"
                value="+54 9 11 0000-0000"
                href="https://wa.me/5491100000000"
              />
            </motion.div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="relative flex flex-col gap-5 border border-[#f9f9f9]/10 bg-[#121212]/60 backdrop-blur-sm card-depth p-6 md:p-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="absolute -top-2.5 -left-2.5 w-5 h-5 border-l border-t border-[#E42278]/60" />
            <div className="absolute -top-2.5 -right-2.5 w-5 h-5 border-r border-t border-[#E42278]/60" />
            <div className="absolute -bottom-2.5 -left-2.5 w-5 h-5 border-l border-b border-[#E42278]/60" />
            <div className="absolute -bottom-2.5 -right-2.5 w-5 h-5 border-r border-b border-[#E42278]/60" />

            <p className="text-white text-xs tracking-[0.3em] uppercase mb-1">
              Formulario de contacto
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[#f9f9f9]/40 text-xs tracking-[0.2em] uppercase">
                  Nombre
                </label>
                <input
                  type="text"
                  placeholder="María"
                  className={inputClass}
                  {...register("name", { required: "El nombre es obligatorio." })}
                />
                {errors.name && <p className={errorClass}>{errors.name.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[#f9f9f9]/40 text-xs tracking-[0.2em] uppercase">
                  Apellido
                </label>
                <input
                  type="text"
                  placeholder="Pérez"
                  className={inputClass}
                  {...register("lastName", { required: "El apellido es obligatorio." })}
                />
                {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[#f9f9f9]/40 text-xs tracking-[0.2em] uppercase">
                Email
              </label>
              <input
                type="email"
                placeholder="ejemplo@mail.com"
                className={inputClass}
                {...register("email", {
                  required: "El email es obligatorio.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Ingresá un email válido.",
                  },
                })}
              />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[#f9f9f9]/40 text-xs tracking-[0.2em] uppercase">
                Teléfono
              </label>
              <input
                type="tel"
                placeholder="+54 9 11 0000-0000"
                className={inputClass}
                {...register("phone", { required: "El teléfono es obligatorio." })}
              />
              {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[#f9f9f9]/40 text-xs tracking-[0.2em] uppercase">
                Consulta
              </label>
              <textarea
                rows={4}
                placeholder="Contame sobre tu proyecto..."
                className={`${inputClass} resize-none`}
                {...register("message", { required: "La consulta es obligatoria." })}
              />
              {errors.message && <p className={errorClass}>{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group cursor-pointer mt-2 w-full flex items-center justify-center gap-3 bg-[#E42278] text-[#f9f9f9] text-xs tracking-[0.25em] uppercase px-8 py-3.5 hover:bg-transparent border border-[#E42278] hover:text-[#E42278] hover:shadow-[0_14px_40px_-12px_rgba(228,34,120,0.6)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-[#E42278] disabled:hover:text-[#f9f9f9] disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {isSubmitting ? "Enviando..." : "Enviar mensaje"}
              <i className="bi bi-send text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </button>

            {status === "success" && (
              <p className="text-emerald-400 text-xs tracking-wide text-center">
                ¡Mensaje enviado! Te responderé a la brevedad.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-xs tracking-wide text-center">
                Hubo un problema al enviar. Intentá de nuevo más tarde.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
