import type { Metadata } from "next";
import { Archivo, Work_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const fontDisplay = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const fontBody = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const fontMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — US Computer-Based Testing, Proctoring & Credentialing ERP`,
  description: `High-stakes online exams, AI-assisted live US proctoring, ADA-compliant US test centers, psychometric IRT scoring, and verifiable digital credentials powered by ${BRAND_LOGO_TEXT}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body className="font-sans bg-[#F4F7FB] text-[#0F172A] antialiased selection:bg-[#BEF264] selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
