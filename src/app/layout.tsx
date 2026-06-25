import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Nunito_Sans,
  Geist_Mono,
  Poppins,
  Montserrat,
  Lora,
  Playfair_Display,
  Roboto_Slab,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import MascotGuide from "../components/mascot/MascotGuide";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ─── Polices sélectionnables pour le CV ───
const poppins = Poppins({
  variable: "--font-cv-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const montserrat = Montserrat({
  variable: "--font-cv-montserrat",
  subsets: ["latin"],
  display: "swap",
});
const lora = Lora({
  variable: "--font-cv-lora",
  subsets: ["latin"],
  display: "swap",
});
const playfair = Playfair_Display({
  variable: "--font-cv-playfair",
  subsets: ["latin"],
  display: "swap",
});
const robotoSlab = Roboto_Slab({
  variable: "--font-cv-roboto-slab",
  subsets: ["latin"],
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-cv-space",
  subsets: ["latin"],
  display: "swap",
});

const cvFontVars = [
  poppins.variable,
  montserrat.variable,
  lora.variable,
  playfair.variable,
  robotoSlab.variable,
  spaceGrotesk.variable,
].join(" ");

export const metadata: Metadata = {
  title: "Générateur de CV — Choisissez votre modèle",
  description:
    "Créez un CV au format A4 prêt à imprimer. Choisissez un modèle dans la librairie, remplissez vos informations une fois, exportez en PDF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${nunito.variable} ${geistMono.variable} ${cvFontVars} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <MascotGuide />
      </body>
    </html>
  );
}
