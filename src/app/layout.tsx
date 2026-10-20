import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  keywords: [
    "constructora",
    "contratistas generales",
    "construcción Lima",
    "edificaciones",
    "obras civiles",
    "viviendas",
    "Marchand Ramos",
  ],
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    locale: "es_PE",
    type: "website",
    images: ["/logo-horizontal.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${montserrat.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
