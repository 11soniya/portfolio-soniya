import type { Metadata } from "next";
import {
  Bebas_Neue,
  Caveat,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display-title",
  subsets: ["latin"],
  weight: ["400"],
});

const syne = Syne({
  variable: "--font-kinetic-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "THE DEVELOPER — An Interactive Original Series | Soniya",
  description:
    "One journey. Multiple transformations. An unfinished story. An interactive Netflix-inspired cinematic documentary portfolio of Soniya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${bebasNeue.variable} ${syne.variable} ${caveat.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#080808] font-sans text-white antialiased">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
