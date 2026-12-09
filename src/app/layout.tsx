import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ImageLightboxProvider } from "@/components/ui/image-lightbox-provider";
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
      url: "/vemdetarot/favicon.ico",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/vemdetarot/favicon.png",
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
      <body className="min-h-screen flex flex-col text-slate-900">
        <ImageLightboxProvider>
          <Header />
          <main className="min-w-0 flex-1">{children}</main>
          <Footer />
        </ImageLightboxProvider>
      </body>
    </html>
  );
}
