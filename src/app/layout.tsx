import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.intro,
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.intro,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <div className="backdrop" aria-hidden />
        {children}
      </body>
    </html>
  );
}
