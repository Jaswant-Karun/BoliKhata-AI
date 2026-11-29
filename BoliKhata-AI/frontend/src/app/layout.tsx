import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ToastProvider } from "@/components/ui";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "BoliKhata AI — Your Business Ledger. Just by Speaking.",
    template: "%s | BoliKhata AI",
  },
  description:
    "Voice-first credit and repayment management for India's small merchants, kirana shopkeepers, and street vendors.",
  openGraph: {
    title: "BoliKhata AI — Your Business Ledger. Just by Speaking.",
    description:
      "Manage customer credit and repayments using natural speech in English and regional Indian languages.",
    type: "website",
    locale: "en_IN",
    siteName: "BoliKhata AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-slate-900 flex flex-col">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
