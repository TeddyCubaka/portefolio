import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

const font = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Teddy Cubaka Birhingingwa",
  description:
    "Teddy Cubaka est un  developpeur web fullstack basé en République Démocratique du Congo, en particulier à kinshasa. Il fait du DevOps et peut prendre en charge un projet de développement d'application web de la conception à la maintenance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.variable} antialiased h-screen overflow-auto transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
