import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { abrilFatface, openSans } from "@/app/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Vem de Tarot",
    default: "Vem de Tarot — Consultas de Tarô Online",
  },
  description:
    "Consultas de tarô acolhedoras, claras e profissionais. Leituras online feitas com atenção e sigilo. Agende sua consulta pelo WhatsApp.",
  authors: [{ name: "Vem de Tarot" }],
  icons: [
    {
      rel: "icon",
      type: "image/x-icon",
      url: "/favicon.ico",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/favicon.png",
      sizes: "32x32",
    },
  ],
  openGraph: {
    title: "Vem de Tarot — Consultas de Tarô Online",
    description:
      "Consultas de tarô acolhedoras, claras e profissionais. Agende sua leitura online pelo WhatsApp.",
    type: "website",
    locale: "pt_BR",
    siteName: "Vem de Tarot",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className={`${openSans.variable} ${abrilFatface.variable} min-h-full flex flex-col text-slate-900`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
