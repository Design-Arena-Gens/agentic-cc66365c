import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CMA Final Exam Analyzer - Dec 2025 Preparation",
  description: "Comprehensive analysis of CMA Final exam patterns (2020-2025) with ABC analysis, topic importance ranking, and strategic preparation guide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
