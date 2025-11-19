import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat"
});

export const metadata: Metadata = {
  title: "Ángel descendiendo del Sinaí",
  description:
    "Ilustración interactiva de un ángel bajando del monte Sinaí. Inspirado en relatos bíblicos."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
