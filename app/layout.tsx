import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muhammad Ikhsan Kurniawan | Portfolio",
  description:
    "Computer Engineering student at Universitas Indonesia working across backend systems, data pipelines, DevOps, and applied AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark overflow-x-hidden scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
