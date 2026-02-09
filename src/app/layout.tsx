import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Chakra_Petch } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Griffin Diagnostics | Premium Porsche Remote Diagnostics",
  description:
    "Expert remote diagnostic services for Porsche vehicles. 17 years experience, dual Master certifications. Get straight answers and precise diagnosis from a Technical Investigator.",
  keywords: [
    "Porsche diagnostics",
    "remote car diagnostics",
    "Porsche expert",
    "technical investigator",
    "Porsche repair help",
    "automotive diagnostics",
  ],
  authors: [{ name: "Garrett Griffin" }],
  openGraph: {
    title: "Griffin Diagnostics | Premium Porsche Remote Diagnostics",
    description:
      "Expert remote diagnostic services for Porsche vehicles. Get straight answers from a Technical Investigator with 17 years experience.",
    url: "https://griffindiagnostics.com",
    siteName: "Griffin Diagnostics",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Griffin Diagnostics | Premium Porsche Remote Diagnostics",
    description:
      "Expert remote diagnostic services for Porsche vehicles. 17 years experience, dual Master certifications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${chakraPetch.variable} antialiased bg-[#0F0F0F] text-[#F0F0F0] min-h-screen`}
      >
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
