import type { Metadata } from "next";
import { Dancing_Script, Pacifico, Great_Vibes, Caveat, Satisfy, Kalam } from "next/font/google";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  weight: ["400", "700"],
});

const pacifico = Pacifico({
  subsets: ["latin"],
  variable: "--font-pacifico",
  weight: "400",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  weight: "400",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "700"],
});

const satisfy = Satisfy({
  subsets: ["latin"],
  variable: "--font-satisfy",
  weight: "400",
});

const kalam = Kalam({
  subsets: ["latin"],
  variable: "--font-kalam",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Sign PDF Online Free | PDFForge eSign",
  description: "Sign PDF documents online for free. Draw, type, or upload your signature and place it anywhere on your PDF. No registration required.",
};

export default function ESignLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${dancingScript.variable} ${pacifico.variable} ${greatVibes.variable} ${caveat.variable} ${satisfy.variable} ${kalam.variable}`}>
      {children}
    </div>
  );
}
