import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const font = localFont({
  src: "./fonts/work-sans-latin.woff2",
  variable: "--font-work-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Teddy Cubaka — Du code. Du sens. Du caractère.",
  description:
    "Teddy Cubaka Birhingingwa, ingénieur web fullstack à Kinshasa. Conseil, applications web et mobiles, architecture, UI/UX et DevOps : de votre idée à sa mise en ligne.",
  icons: { icon: "/favicons.ico" },
};

import { ThemeProvider } from "../components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={font.variable}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
