import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-lufga",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Erin — Graphic & Product Designer",
  description:
    "Portfolio of Erin, a Graphic & Product Designer with 10+ years of experience crafting impactful digital products, UI/UX designs, and brand experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#171717] font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
