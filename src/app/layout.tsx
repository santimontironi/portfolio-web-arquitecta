import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Montserrat, Hurricane } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const hurricane = Hurricane({ subsets: ["latin"], weight: "400", variable: "--font-hurricane" });

export const metadata: Metadata = {
  title: "María Eugenia Agretti | Arquitecta",
  description:
    "Portfolio profesional de María Eugenia Agretti, arquitecta. Diseño espacios que cuentan historias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${hurricane.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>

    </html>
  );
}
