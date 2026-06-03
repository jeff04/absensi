import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sistem Absensi Salat Berjamaah Sekolah",
  description:
    "Fondasi authentication, authorization, dashboard, dan user management untuk sistem absensi salat berjamaah sekolah.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={geistSans.variable}>{children}</body>
    </html>
  );
}
