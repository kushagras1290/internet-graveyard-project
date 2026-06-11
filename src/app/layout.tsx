import type { Metadata } from "next";
import { Arimo, Bodoni_Moda, Domine } from "next/font/google";
import Link from "next/link";
import { CursorTrail } from "@/components/effects/CursorTrail";
import "./globals.css";

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-arimo",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-bodoni",
  display: "swap",
});

const domine = Domine({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-domine",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Graveyard | Reclaiming the Digital Past",
  description: "A digital mausoleum dedicated to the platforms, social networks, and experiments that once defined our online existence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${arimo.variable} ${bodoni.variable} ${domine.variable}`}>
        <CursorTrail />
        <header className="header">
          <div className="logo"><Link href="/">Aura Graveyard</Link></div>
          <div className="nav-links">
            <Link href="/archive">Archives</Link>
            <Link href="/relics">Relics</Link>
            <Link href="/timeline">Timeline</Link>
            <Link href="/rituals">Rituals</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
