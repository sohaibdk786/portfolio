import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sohaib Nasir — Embedded AI & Robotics Engineer",
  description:
    "Embedded AI & Robotics Systems engineer — edge inference, hardware bring-up, and real-time computer vision. MSc AI, University of Hull. Open to roles in London or remote.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-[#ededed]">
        <Nav />
        <main className="pt-[56px]">{children}</main>
      </body>
    </html>
  );
}
