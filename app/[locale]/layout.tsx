import type { Metadata } from "next";
import "../globals.css";
import { Manrope, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConciergeWidget from "@/components/ConciergeWidget";
import { AuthProvider } from "@/contexts/AuthContext";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "AeroVoyage — Private Aviation & Elite Travel",
  description:
    "The world's most exclusive platform for private flights, luxury accommodations, bespoke experiences and VIP events.",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "de" | "es" | "fr")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${manrope.variable} ${inter.variable} bg-[#fbf9f9] text-[#1b1c1c] antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <AuthProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ConciergeWidget />
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
