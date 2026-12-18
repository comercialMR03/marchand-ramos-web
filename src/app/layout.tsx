import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import { OG_IMAGE, organizationJsonLd } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

// Fuentes del logo: Pirulen (titular y cifras) y Caviar Dreams (resto).
// PENDIENTE: confirmar licencia web antes de subir los archivos al repo (es público).
const pirulen = localFont({
  src: "../fonts/pirulen.ttf",
  variable: "--font-pirulen",
  display: "swap",
});

const caviar = localFont({
  src: [
    { path: "../fonts/CaviarDreams.ttf", weight: "400", style: "normal" },
    { path: "../fonts/CaviarDreams_Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-caviar",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    locale: "es_PE",
    type: "website",
    images: [OG_IMAGE],
  },
  verification: { google: "q7A6ebucAtMIaaEDQ8bNtYcw33nb5fw7UdOxQW0SWqU" },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${pirulen.variable} ${caviar.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <JsonLd data={organizationJsonLd} />
        {children}
      </body>
    </html>
  );
}
