import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lola Pavón – Psicóloga General Sanitaria",
  description: "Psicóloga General Sanitaria. El sentido de este espacio no es otro que facilitarte el contacto conmigo, para que puedas tener alguna información acerca de quien soy y de lo que hago.",
  keywords: ["Psicología", "Terapia", "Lola Pavón", "Psicóloga", "Crecimiento personal", "Terapia Gestalt"],
  authors: [{ name: "Lola Pavón" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Lola Pavón",
    description: "Psicóloga General Sanitaria",
    url: "https://www.lolapavon.es",
    siteName: "Lola Pavón",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${playfair.variable} antialiased bg-white text-[#121212]`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
