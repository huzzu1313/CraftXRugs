import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Load the Luxury Serif Font
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif', // We can use this variable in Tailwind
});

// Load the Clean Sans Font
const inter = Inter({ 
  subsets: ["latin"], 
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: "CraftX Global | Fine Rugs",
  description: "Direct from Loom to Living Room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}