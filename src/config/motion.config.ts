import type { Variants } from "motion/react";

const easeOut = [0.16, 1, 0.3, 1] as const;

/** Configuración de viewport: se repite cada vez que el elemento entra en pantalla. */
export const viewport = { once: false, amount: 0.3 } as const;

/** Contenedor con stagger para grupos de elementos que aparecen uno tras otro. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/** Fade + desplazamiento usado en títulos, párrafos, stats y tarjetas dentro de un grupo con stagger. */
export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

/** Fade + desplazamiento simple para elementos independientes (sin grupo con stagger). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeOut },
  },
};

/** Efecto de "dibujado" de línea horizontal para divisores, escala desde transformOrigin: left. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: easeOut, delay: 0.5 },
  },
};

/** Rotación lenta y continua para marcas de compás/orbitales. */
export const spinSlow = {
  animate: { rotate: 360 },
  transition: { duration: 28, repeat: Infinity, ease: "linear" },
} as const;
