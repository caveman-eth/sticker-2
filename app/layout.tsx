import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ENS Sticker Generator",
  description: "Generate printable stickers from ENS profiles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

