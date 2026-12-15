import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ACESSHUB | Next-Gen Access & Control Platform",
  description: "Secure, fast, and centralized digital hub powered by ACESSHUB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#060913] text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950`}>
        {children}
      </body>
    </html>
  );
}