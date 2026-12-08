import type { Metadata } from "next";
import SocBackground from "@/components/SocBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "Republic Airways Holiday Appreciation Gifts",
  description: "Holiday Appreciation Gift ordering for Republic Airways",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Reusing the SOC backdrop video until a holiday-specific asset is provided. */}
        <SocBackground />
        {children}
      </body>
    </html>
  );
}
