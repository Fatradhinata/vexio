import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Unbounded } from "next/font/google";
import { VexioProvider } from "@/lib/vexio-store";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-unbounded",
});

export const metadata: Metadata = {
  title: "Vexio | Platform Katalog & Pembukuan Konveksi Se-Indonesia",
  description:
    "Marketplace katalog jasa konveksi se-Indonesia dengan sistem invoice otomatis dan pembukuan sederhana.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`scroll-smooth ${plusJakartaSans.variable} ${unbounded.variable}`}
    >
      <body className="font-sans antialiased bg-white text-terra-black selection:bg-terra-blue selection:text-terra-black">
        <VexioProvider>{children}</VexioProvider>
      </body>
    </html>
  );
}
