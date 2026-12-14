import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PinoyPie | Identity & Access Management",
  description: "Centralized User Roles & Access Permissions System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}