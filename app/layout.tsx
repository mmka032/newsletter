import type { Metadata } from "next";
import { Oi, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Header } from "./components/layouts/header/Header";
import { Footer } from "./components/layouts/footer/Footer";

const oi = Oi({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-oi",
});

const noto = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Vantan`s Newsletter app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${oi.variable} ${noto.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header/>
        <main className="flex justify-center items-center px-4 py-11 flex-1">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}